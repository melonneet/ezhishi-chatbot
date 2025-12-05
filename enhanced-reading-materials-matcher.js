/**
 * Enhanced Reading Materials Matcher
 * 
 * Specialized matcher for queries about Chinese reading materials, eReading, eClassic, books, and stories
 * Handles queries about what reading resources are available on eZhishi platform
 */

export default class EnhancedReadingMaterialsMatcher {
  constructor() {
    // Reading materials related keywords and patterns
    this.readingKeywords = {
      english: {
        // Reading-related terms
        readingTerms: [
          'reading',
          'read',
          'ereading',
          'e-reading',
          'eclassic',
          'e-classic'
        ],
        
        // Material/resource types
        materialTerms: [
          'materials',
          'material',
          'resources',
          'resource',
          'content',
          'texts',
          'text'
        ],
        
        // Book-related terms
        bookTerms: [
          'books',
          'book',
          'ebooks',
          'ebook',
          'e-books',
          'e-book',
          'storybooks',
          'story books',
          'picture books',
          'stories',
          'story',
          'digital books',
          'online books'
        ],
        
        // Chinese-specific terms
        chineseTerms: [
          'chinese',
          'mandarin'
        ],
        
        // Practice/learning context
        practiceTerms: [
          'practice',
          'extra',
          'supplementary',
          'additional',
          'more'
        ],
        
        // Access/availability terms
        availabilityTerms: [
          'provide',
          'provides',
          'offer',
          'offers',
          'have',
          'has',
          'available',
          'access',
          'find',
          'get',
          'where'
        ],
        
        // Specific features
        featureTerms: [
          'zhishi funland',
          'funland',
          'leveled',
          'levelled',
          'graded'
        ],
        
        // Question patterns
        questionTerms: [
          'does',
          'do',
          'can',
          'is',
          'are',
          'what',
          'where',
          'any'
        ]
      },
      
      chinese: {
        // Reading-related terms
        readingTerms: [
          '阅读',
          '读',
          '看书'
        ],
        
        // Material/resource types
        materialTerms: [
          '材料',
          '资料',
          '资源',
          '内容'
        ],
        
        // Book-related terms
        bookTerms: [
          '书',
          '书籍',
          '电子书',
          '故事书',
          '图书',
          '读物'
        ],
        
        // Chinese-specific terms
        chineseTerms: [
          '华文',
          '中文',
          '华语'
        ],
        
        // Practice/learning context
        practiceTerms: [
          '练习',
          '课外',
          '额外',
          '补充'
        ],
        
        // Access/availability terms
        availabilityTerms: [
          '提供',
          '有',
          '可以',
          '能',
          '在哪里',
          '哪里',
          '找'
        ],
        
        // Platform-specific
        platformTerms: [
          'eZhishi',
          '知识网',
          '平台'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "Does eZhishi provide Chinese reading materials for extra reading practice?";
    
    // Strong indicator patterns
    this.strongPatterns = [
      // English patterns
      /reading\s+(materials?|resources?|content|texts?)/i,
      /chinese\s+(reading|books?|stories|materials?|resources?|ebooks?)/i,
      /(ereading|eclassic|e-reading|e-classic)/i,
      /reading\s+(practice|materials?)\s+for/i,
      /extra\s+reading/i,
      /story\s*books?/i,
      /picture\s+books?/i,
      /reading\s+materials?\s+available/i,
      /chinese\s+e-?books?/i,
      /e-?books?\s+(on|in|for)\s+chinese/i,
      
      // Chinese patterns
      /阅读(材料|资料|资源|内容)/,
      /(课外|华文|中文)阅读/,
      /故事书|电子书|图书|读物/,
      /提供.*阅读/,
      /阅读.*材料/,
      /(华文|中文).*电子书/
    ];
  }

  /**
   * Main matching function
   */
  match(query, faqs) {
    const queryLower = query.toLowerCase().trim();
    
    // Quick check: if it doesn't contain any reading-related terms, skip
    if (!this.hasReadingTerms(queryLower, query)) {
      return null;
    }
    
    // Calculate match confidence
    const confidence = this.calculateConfidence(queryLower, query);
    
    // If confidence is high enough, return the reading materials FAQ
    if (confidence >= 0.6) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ ||
        f.questionEn === "Does eZhishi provide Chinese reading materials for extra reading practice?"
      );
      
      if (faq) {
        return {
          faq: faq,
          score: confidence,
          confidence: confidence,
          matchType: 'enhanced_reading_materials',
          reason: 'Query is about Chinese reading materials/resources on eZhishi'
        };
      }
    }
    
    return null;
  }

  /**
   * Quick check if query has reading-related terms
   */
  hasReadingTerms(queryLower, originalQuery) {
    // Check for strong patterns first
    if (this.strongPatterns.some(pattern => pattern.test(queryLower) || pattern.test(originalQuery))) {
      return true;
    }
    
    // Check for reading terms
    const hasReadingTerm = 
      this.readingKeywords.english.readingTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.readingTerms.some(term => originalQuery.includes(term));
    
    // Check for book terms
    const hasBookTerm = 
      this.readingKeywords.english.bookTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.bookTerms.some(term => originalQuery.includes(term));
    
    // Check for material terms
    const hasMaterialTerm = 
      this.readingKeywords.english.materialTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.materialTerms.some(term => originalQuery.includes(term));
    
    // Check for specific features
    const hasFeatureTerm = 
      this.readingKeywords.english.featureTerms.some(term => queryLower.includes(term));
    
    return hasReadingTerm || hasBookTerm || (hasMaterialTerm && queryLower.includes('read')) || hasFeatureTerm;
  }

  /**
   * Calculate confidence score for the match
   */
  calculateConfidence(queryLower, originalQuery) {
    let score = 0;
    const maxScore = 10;
    
    // 1. Strong pattern match (4 points) - highest weight
    const hasStrongPattern = this.strongPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    if (hasStrongPattern) {
      score += 4;
    }
    
    // 2. Reading terms (2 points)
    const hasReadingTerm = 
      this.readingKeywords.english.readingTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.readingTerms.some(term => originalQuery.includes(term));
    if (hasReadingTerm) {
      score += 2;
    }
    
    // 3. Material/resource terms (2 points)
    const hasMaterialTerm = 
      this.readingKeywords.english.materialTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.materialTerms.some(term => originalQuery.includes(term));
    if (hasMaterialTerm) {
      score += 2;
    }
    
    // 4. Book terms (2 points)
    const hasBookTerm = 
      this.readingKeywords.english.bookTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.bookTerms.some(term => originalQuery.includes(term));
    if (hasBookTerm) {
      score += 2;
    }
    
    // 5. Chinese context (1 point)
    const hasChineseTerm = 
      this.readingKeywords.english.chineseTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.chineseTerms.some(term => originalQuery.includes(term));
    if (hasChineseTerm) {
      score += 1;
    }
    
    // 6. Practice/extra context (1 point)
    const hasPracticeTerm = 
      this.readingKeywords.english.practiceTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.practiceTerms.some(term => originalQuery.includes(term));
    if (hasPracticeTerm) {
      score += 1;
    }
    
    // 7. Availability/access terms (1 point)
    const hasAvailabilityTerm = 
      this.readingKeywords.english.availabilityTerms.some(term => queryLower.includes(term)) ||
      this.readingKeywords.chinese.availabilityTerms.some(term => originalQuery.includes(term));
    if (hasAvailabilityTerm) {
      score += 1;
    }
    
    // 8. Question format (1 point)
    const hasQuestionTerm = 
      this.readingKeywords.english.questionTerms.some(term => queryLower.startsWith(term + ' '));
    if (hasQuestionTerm || queryLower.includes('?')) {
      score += 1;
    }
    
    // Bonus: Specific feature mentions
    if (queryLower.includes('ereading') || queryLower.includes('eclassic') || 
        queryLower.includes('funland') || queryLower.includes('e-reading')) {
      score += 2;
    }
    
    // Bonus: "reading materials" together
    if (queryLower.includes('reading materials') || queryLower.includes('reading material') ||
        originalQuery.includes('阅读材料')) {
      score += 2;
    }
    
    // Normalize score to 0-1 range
    return Math.min(score / maxScore, 1.0);
  }

  /**
   * Get confidence level description
   */
  getConfidenceLevel(score) {
    if (score >= 0.9) return 'very_high';
    if (score >= 0.7) return 'high';
    if (score >= 0.6) return 'medium';
    if (score >= 0.4) return 'low';
    return 'very_low';
  }
}

