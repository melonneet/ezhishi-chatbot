import natural from 'natural';
import MyClassificationPipeline from './MyClassificationPipeline.js';
import path from 'path';
import fs from 'fs';

class RelatedQuestionsGenerator {
    constructor() {
        this.vectorizer = new natural.TfIdf();
        this.faqQuestions = [];
        this.faqAnswers = [];
        this.model = null;
        this.initialized = false;
    }

    async initialize() {
        try {
            console.log('🤖 Initializing related questions generator...');
            
            // Load the sentence transformer model for semantic similarity
            this.model = await MyClassificationPipeline.getInstance();
            
            this.initialized = true;
            console.log('✅ Related questions generator ready');
        } catch (error) {
            console.error('❌ Error initializing related questions generator:', error);
            this.initialized = false;
        }
    }

    loadFAQs(faqs) {
        this.faqQuestions = faqs.map(faq => faq.questionEn);
        this.faqAnswers = faqs.map(faq => faq.answer);
        
        // Build TF-IDF index
        this.faqQuestions.forEach((question, index) => {
            this.vectorizer.addDocument(question);
        });
        
        console.log(`📚 Loaded ${this.faqQuestions.length} FAQ questions for related questions generation`);
    }

    extractKeywords(text, topK = 3) {
        // Enhanced keyword extraction with better filtering and scoring
        const tokens = new natural.WordTokenizer().tokenize(text.toLowerCase());
        const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them']);
        
        // Enhanced filtering with important keywords
        const importantKeywords = new Set(['help', 'login', 'ezhishi', 'assist', 'support', 'access', 'enter', 'sign', 'get', 'available', 'need', 'want', 'can', 'could', 'please']);
        
        const filteredTokens = tokens.filter(token => 
            token.length > 2 && !stopWords.has(token) && /^[a-zA-Z]+$/.test(token)
        );
        
        // Score tokens based on importance and frequency
        const tokenScores = {};
        filteredTokens.forEach(token => {
            let score = 1;
            
            // Boost important keywords
            if (importantKeywords.has(token)) {
                score += 5;
            }
            
            // Boost longer, more meaningful words
            if (token.length > 5) {
                score += 2;
            }
            
            // Boost technical terms
            if (['ezhishi', 'login', 'password', 'account', 'username'].includes(token)) {
                score += 3;
            }
            
            tokenScores[token] = (tokenScores[token] || 0) + score;
        });
        
        // Sort by score and return top K
        return Object.entries(tokenScores)
            .sort(([,a], [,b]) => b - a)
            .slice(0, topK)
            .map(([word]) => word);
    }

    async getRelatedQuestions(userQuestion, topN = 3, topK = 3) {
        if (!this.initialized || this.faqQuestions.length === 0) {
            return [];
        }

        try {
            // Method 1: TF-IDF similarity (always reliable)
            const tfidfResults = this.getTFIDFRelatedQuestions(userQuestion, topN, topK);
            
            // Method 2: Semantic similarity (if model is available and working)
            let semanticResults = [];
            if (this.model && this.model.initialized) {
                try {
                    semanticResults = await this.getSemanticRelatedQuestions(userQuestion, topN, topK);
                } catch (semanticError) {
                    console.warn('Semantic similarity failed, using TF-IDF only:', semanticError.message);
                    // Continue with TF-IDF results only
                }
            }
            
            // Combine and deduplicate results
            const combined = this.combineResults(tfidfResults, semanticResults, topN);
            
            return combined;
        } catch (error) {
            console.error('Error generating related questions:', error);
            // Fallback to TF-IDF only
            return this.getTFIDFRelatedQuestions(userQuestion, topN, topK);
        }
    }

    getTFIDFRelatedQuestions(userQuestion, topN = 3, topK = 3) {
        // Enhanced TF-IDF similarity calculation with better ranking
        const similarities = [];
        
        for (let i = 0; i < this.faqQuestions.length; i++) {
            const question = this.faqQuestions[i];
            const similarity = this.calculateTFIDFSimilarity(userQuestion, question);
            
            // Additional boost for questions that contain key terms
            let boostedSimilarity = similarity;
            const userTokens = new Set(new natural.WordTokenizer().tokenize(userQuestion.toLowerCase()));
            const questionTokens = new Set(new natural.WordTokenizer().tokenize(question.toLowerCase()));
            
            // Boost for exact keyword matches
            const keyTerms = ['help', 'login', 'ezhishi', 'assist', 'support'];
            keyTerms.forEach(term => {
                if (userTokens.has(term) && questionTokens.has(term)) {
                    boostedSimilarity += 0.05;
                }
            });
            
            // Boost for question structure similarity
            if (userQuestion.toLowerCase().includes('help') && question.toLowerCase().includes('help')) {
                boostedSimilarity += 0.1;
            }
            
            // Special boost for "Is there help available" type queries
            if (userQuestion.toLowerCase().includes('is there') && userQuestion.toLowerCase().includes('help') && 
                question.toLowerCase().includes('help') && question.toLowerCase().includes('login')) {
                boostedSimilarity += 0.2; // Significant boost for this pattern
            }
            
            // Boost for questions that start with "I need help"
            if (question.toLowerCase().startsWith('i need help') && userQuestion.toLowerCase().includes('help')) {
                boostedSimilarity += 0.15;
            }
            
            // Boost for questions containing "available" when user asks about availability
            if (userQuestion.toLowerCase().includes('available') && question.toLowerCase().includes('help')) {
                boostedSimilarity += 0.1;
            }
            
            similarities.push({ 
                index: i, 
                similarity: Math.min(1.0, boostedSimilarity), 
                question,
                originalSimilarity: similarity
            });
        }
        
        // Sort by boosted similarity and get top N
        similarities.sort((a, b) => b.similarity - a.similarity);
        const topQuestions = similarities.slice(0, topN);
        
        // Extract keywords for each related question
        return topQuestions.map(item => ({
            question: item.question,
            keywords: this.extractKeywords(item.question, topK),
            similarity: item.similarity,
            originalSimilarity: item.originalSimilarity,
            method: 'tfidf'
        }));
    }

    async getSemanticRelatedQuestions(userQuestion, topN = 3, topK = 3) {
        try {
            // Get user question embedding
            const userEmbedding = await this.getEmbedding(userQuestion);
            
            // Calculate similarities with all FAQ questions
            const similarities = [];
            
            for (let i = 0; i < this.faqQuestions.length; i++) {
                const question = this.faqQuestions[i];
                const questionEmbedding = await this.getEmbedding(question);
                const similarity = this.cosineSimilarity(userEmbedding, questionEmbedding);
                
                similarities.push({ index: i, similarity, question });
            }
            
            // Sort by similarity and get top N
            similarities.sort((a, b) => b.similarity - a.similarity);
            const topQuestions = similarities.slice(0, topN);
            
            // Extract keywords for each related question
            return topQuestions.map(item => ({
                question: item.question,
                keywords: this.extractKeywords(item.question, topK),
                similarity: item.similarity,
                method: 'semantic'
            }));
        } catch (error) {
            console.error('Error in semantic related questions:', error);
            return [];
        }
    }

    async getEmbedding(text) {
        if (!this.model) {
            throw new Error('Model not initialized');
        }

        try {
            const output = await this.model.process(text, {
                pooling: 'mean',
                normalize: true
            });
            return Array.from(output.data);
        } catch (error) {
            console.error('Error getting embedding:', error);
            // Fallback to TF-IDF if semantic model fails
            throw error;
        }
    }

    cosineSimilarity(vecA, vecB) {
        if (vecA.length !== vecB.length) {
            throw new Error('Vectors must have same length');
        }

        let dotProduct = 0;
        let normA = 0;
        let normB = 0;

        for (let i = 0; i < vecA.length; i++) {
            dotProduct += vecA[i] * vecB[i];
            normA += vecA[i] * vecA[i];
            normB += vecB[i] * vecB[i];
        }

        normA = Math.sqrt(normA);
        normB = Math.sqrt(normB);

        if (normA === 0 || normB === 0) return 0;
        return dotProduct / (normA * normB);
    }

    calculateTFIDFSimilarity(text1, text2) {
        // Enhanced TF-IDF similarity with better tokenization and scoring
        const tokenizer = new natural.WordTokenizer();
        
        // Tokenize and normalize both texts
        const tokens1 = tokenizer.tokenize(text1.toLowerCase())
            .filter(token => token.length > 2 && /^[a-zA-Z]+$/.test(token));
        const tokens2 = tokenizer.tokenize(text2.toLowerCase())
            .filter(token => token.length > 2 && /^[a-zA-Z]+$/.test(token));
        
        // Create sets for intersection calculation
        const set1 = new Set(tokens1);
        const set2 = new Set(tokens2);
        
        // Calculate intersection and union
        const intersection = new Set([...set1].filter(x => set2.has(x)));
        const union = new Set([...set1, ...set2]);
        
        // Base Jaccard similarity
        const jaccardSimilarity = intersection.size / union.size;
        
        // Additional scoring for important keywords
        const importantKeywords = ['help', 'login', 'ezhishi', 'ezhishi', 'assist', 'support', 'access', 'enter', 'sign', 'get'];
        let keywordBonus = 0;
        
        importantKeywords.forEach(keyword => {
            if (set1.has(keyword) && set2.has(keyword)) {
                keywordBonus += 0.1; // Bonus for matching important keywords
            }
        });
        
        // Special bonus for "available" + "help" combination
        if (set1.has('available') && set2.has('help')) {
            keywordBonus += 0.15;
        }
        
        // Special bonus for "is there" + "help" combination
        if (set1.has('there') && set1.has('help') && set2.has('help')) {
            keywordBonus += 0.2;
        }
        
        // Length similarity bonus (shorter queries get slight bonus for exact matches)
        const lengthDiff = Math.abs(tokens1.length - tokens2.length);
        const lengthBonus = Math.max(0, 0.1 - (lengthDiff * 0.02));
        
        // Final similarity score
        const finalSimilarity = Math.min(1.0, jaccardSimilarity + keywordBonus + lengthBonus);
        
        return finalSimilarity;
    }

    combineResults(tfidfResults, semanticResults, topN) {
        // Combine results and remove duplicates
        const combined = [...tfidfResults, ...semanticResults];
        const seen = new Set();
        const unique = [];
        
        for (const item of combined) {
            if (!seen.has(item.question)) {
                seen.add(item.question);
                unique.push(item);
            }
        }
        
        // Sort by similarity and return top N
        unique.sort((a, b) => b.similarity - a.similarity);
        return unique.slice(0, topN);
    }

    generateRelatedQuestionsPrompt(relatedQuestions) {
        if (relatedQuestions.length === 0) {
            return null;
        }

        let prompt = "\n\n💡 Related questions you might find helpful:\n";
        
        relatedQuestions.forEach((item, index) => {
            prompt += `\n${index + 1}. ${item.question}`;
            if (item.keywords.length > 0) {
                prompt += `\n   Keywords: ${item.keywords.join(', ')}`;
            }
        });
        
        return prompt;
    }

    getStats() {
        return {
            initialized: this.initialized,
            faqCount: this.faqQuestions.length,
            modelLoaded: !!this.model
        };
    }
}

export default RelatedQuestionsGenerator; 