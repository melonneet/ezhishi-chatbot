import { Client } from '@elastic/elasticsearch';
import { pipeline } from '@xenova/transformers';

class ElasticsearchFAQSearch {
    constructor() {
        this.client = null;
        this.model = null;
        this.indexName = 'ezhishi_faqs';
        this.embeddingDims = 384; // all-MiniLM-L6-v2 produces 384-dimensional embeddings
        this.initialized = false;
    }

    async initialize(elasticsearchUrl = 'http://localhost:9200') {
        try {
            console.log('🔍 Initializing Elasticsearch client...');
            this.client = new Client({ node: elasticsearchUrl });
            
            // Test connection
            await this.client.ping();
            console.log('✅ Elasticsearch connection successful');
            
            // Load sentence transformer model
            console.log('🤖 Loading sentence transformer model...');
            this.model = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
            
            // Create index if it doesn't exist
            await this.createIndex();
            
            this.initialized = true;
            console.log('✅ Elasticsearch FAQ search initialized');
        } catch (error) {
            console.error('❌ Elasticsearch initialization failed:', error);
            throw error;
        }
    }

    async createIndex() {
        try {
            // Check if index exists
            const indexExists = await this.client.indices.exists({
                index: this.indexName
            });

            if (!indexExists) {
                console.log('📝 Creating Elasticsearch index...');
                await this.client.indices.create({
                    index: this.indexName,
                    body: {
                        mappings: {
                            properties: {
                                questionEn: { type: 'text' },
                                questionZh: { type: 'text' },
                                answer: { type: 'text' },
                                category: { type: 'keyword' },
                                embeddingEn: {
                                    type: 'dense_vector',
                                    dims: this.embeddingDims
                                },
                                embeddingZh: {
                                    type: 'dense_vector',
                                    dims: this.embeddingDims
                                },
                                keywords: { type: 'keyword' },
                                priority: { type: 'integer' }
                            }
                        },
                        settings: {
                            analysis: {
                                analyzer: {
                                    chinese_analyzer: {
                                        type: 'standard',
                                        tokenizer: 'standard'
                                    }
                                }
                            }
                        }
                    }
                });
                console.log('✅ Index created successfully');
            }
        } catch (error) {
            console.error('❌ Error creating index:', error);
            throw error;
        }
    }

    async getEmbedding(text) {
        if (!this.model) {
            throw new Error('Model not initialized');
        }

        try {
            const output = await this.model(text, {
                pooling: 'mean',
                normalize: true
            });
            return Array.from(output.data);
        } catch (error) {
            console.error('Error getting embedding:', error);
            throw error;
        }
    }

    async indexFAQs(faqs) {
        if (!this.initialized) {
            throw new Error('Elasticsearch not initialized');
        }

        console.log(`📚 Indexing ${faqs.length} FAQs into Elasticsearch...`);

        const operations = [];
        
        for (let i = 0; i < faqs.length; i++) {
            const faq = faqs[i];
            
            try {
                // Generate embeddings for both languages
                const embeddingEn = await this.getEmbedding(faq.questionEn);
                const embeddingZh = await this.getEmbedding(faq.questionZh);
                
                // Prepare document
                const doc = {
                    questionEn: faq.questionEn,
                    questionZh: faq.questionZh,
                    answer: faq.answer,
                    category: faq.category || 'general',
                    embeddingEn,
                    embeddingZh,
                    keywords: faq.keywords || [],
                    priority: faq.priority || 1
                };

                operations.push(
                    { index: { _index: this.indexName } },
                    doc
                );

                if (i % 10 === 0) {
                    console.log(`   Processed ${i + 1}/${faqs.length} FAQs`);
                }
            } catch (error) {
                console.error(`Error processing FAQ ${i}:`, error);
            }
        }

        // Bulk index all documents
        if (operations.length > 0) {
            try {
                const result = await this.client.bulk({ body: operations });
                const indexedCount = operations.length / 2; // Each FAQ has 2 operations (index + data)
                console.log(`✅ Indexed ${indexedCount} FAQs`);
            } catch (error) {
                console.error('❌ Bulk indexing failed:', error);
                throw error;
            }
        }
    }

    async search(query, options = {}) {
        if (!this.initialized) {
            throw new Error('Elasticsearch not initialized');
        }

        const {
            topK = 5,
            language = 'en', // 'en' or 'zh'
            minScore = 0.3,
            useSemanticSearch = true,
            useKeywordSearch = true
        } = options;

        try {
            // Detect language if not specified
            const detectedLang = language === 'auto' ? 
                (query.match(/[\u4e00-\u9fa5]/) ? 'zh' : 'en') : language;

            // Generate query embedding for semantic search
            let queryEmbedding = null;
            if (useSemanticSearch) {
                queryEmbedding = await this.getEmbedding(query);
            }

            // Build search query
            const searchBody = {
                size: topK,
                query: {
                    bool: {
                        should: [],
                        must: []
                    }
                },
                _source: ['questionEn', 'questionZh', 'answer', 'category', 'score']
            };

            // Add semantic search (vector similarity)
            if (useSemanticSearch && queryEmbedding) {
                const embeddingField = detectedLang === 'zh' ? 'embeddingZh' : 'embeddingEn';
                searchBody.query.bool.should.push({
                    script_score: {
                        query: { match_all: {} },
                        script: {
                            source: "cosineSimilarity(params.query_vector, '" + embeddingField + "') + 1.0",
                            params: { query_vector: queryEmbedding }
                        }
                    }
                });
            }

            // Add keyword search (BM25)
            if (useKeywordSearch) {
                const textField = detectedLang === 'zh' ? 'questionZh' : 'questionEn';
                searchBody.query.bool.should.push({
                    multi_match: {
                        query: query,
                        fields: [textField, 'answer'],
                        type: 'best_fields',
                        fuzziness: 'AUTO'
                    }
                });
            }

            // Add category boost
            searchBody.query.bool.should.push({
                term: {
                    priority: { value: 2, boost: 1.5 }
                }
            });

            const result = await this.client.search({
                index: this.indexName,
                body: searchBody
            });

            // Process results
            const hits = result.hits?.hits || [];
            return hits
                .filter(hit => hit._score >= minScore)
                .map(hit => ({
                    faq: {
                        questionEn: hit._source.questionEn,
                        questionZh: hit._source.questionZh,
                        answer: hit._source.answer,
                        category: hit._source.category
                    },
                    score: hit._score,
                    similarity: hit._score / 2, // Normalize to 0-1 range
                    matchType: 'elasticsearch'
                }));

        } catch (error) {
            console.error('Elasticsearch search error:', error);
            throw error;
        }
    }

    async deleteIndex() {
        try {
            await this.client.indices.delete({ index: this.indexName });
            console.log('✅ Index deleted successfully');
        } catch (error) {
            console.error('❌ Error deleting index:', error);
        }
    }

    async getIndexStats() {
        try {
            const stats = await this.client.indices.stats({ index: this.indexName });
            return {
                documentCount: stats.body.indices[this.indexName].total.docs.count,
                indexSize: stats.body.indices[this.indexName].total.store.size_in_bytes,
                health: await this.client.cluster.health({ index: this.indexName })
            };
        } catch (error) {
            console.error('Error getting index stats:', error);
            return null;
        }
    }
}

export default ElasticsearchFAQSearch;
