/**
 * Enhanced Learning Resources Matcher
 * 
 * Specialized matcher for queries about checking/viewing which learning resources are available
 * Handles queries about what resources can be used, accessed, or viewed on eZhishi platform
 */

export default class EnhancedLearningResourcesMatcher {
  constructor() {
    // Learning resources related keywords and patterns
    this.resourceKeywords = {
      english: {
        // Action verbs for checking/viewing
        checkTerms: [
          'check',
          'see',
          'view',
          'find',
          'find out',
          'know',
          'look',
          'look at',
          'access',
          'show',
          'display',
          'identify',
          'determine',
          'tell',
          'how do i',
          'how can i',
          'how to',
          'where',
          'where can',
          'where do'
        ],
        
        // Resource-related terms
        resourceTerms: [
          'learning resources',
          'learning resource',
          'resources',
          'resource',
          'materials',
          'material',
          'content',
          'features',
          'feature',
          'modules',
          'module',
          'tools',
          'tool'
        ],
        
        // Availability/access terms
        availabilityTerms: [
          'available',
          'can use',
          'can access',
          'have access',
          'have access to',
          'available to me',
          'available to',
          'i can use',
          'i can access',
          'use',
          'access',
          'subscribed',
          'not subscribed',
          'subscription'
        ],
        
        // Digital learning resources specific
        digitalTerms: [
          'digital learning resources',
          'digital resources',
          'digital',
          'online resources',
          'online'
        ],
        
        // Question patterns
        questionTerms: [
          'what',
          'which',
          'how',
          'where',
          'can i',
          'do i',
          'can you'
        ],
        
        // Platform context
        platformTerms: [
          'ezhishi',
          'platform',
          'homepage',
          'home page',
          'dashboard'
        ]
      },
      
      chinese: {
        // Action verbs for checking/viewing
        checkTerms: [
          '查看',
          '看',
          '找',
          '找到',
          '知道',
          '了解',
          '如何',
          '怎么',
          '怎样',
          '哪里',
          '在哪'
        ],
        
        // Resource-related terms
        resourceTerms: [
          '学习资源',
          '资源',
          '材料',
          '资料',
          '内容',
          '功能',
          '模块'
        ],
        
        // Availability/access terms
        availabilityTerms: [
          '可以',
          '能',
          '可以使用',
          '可以访问',
          '可用',
          '有',
          '订阅',
          '未订阅'
        ],
        
        // Platform context
        platformTerms: [
          '知识网',
          '平台',
          '主页',
          '首页'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How do I check which learning resources I can use?";
    
    // Strong indicator patterns - these should match with high confidence
    this.strongPatterns = [
      // English patterns
      /how\s+(do|can|to)\s+(i|you)\s+check\s+(which|what)\s+learning\s+resources/i,
      /how\s+(do|can|to)\s+(i|you)\s+see\s+(which|what)\s+learning\s+resources/i,
      /how\s+(do|can|to)\s+(i|you)\s+view\s+(which|what)\s+learning\s+resources/i,
      /how\s+(do|can|to)\s+(i|you)\s+find\s+(which|what)\s+learning\s+resources/i,
      /which\s+learning\s+resources\s+(can|do)\s+(i|you)\s+(use|access|have)/i,
      /what\s+learning\s+resources\s+(can|do)\s+(i|you)\s+(use|access|have)/i,
      /how\s+(do|can|to)\s+(i|you)\s+check\s+my\s+learning\s+resources/i,
      /how\s+(do|can|to)\s+(i|you)\s+see\s+my\s+learning\s+resources/i,
      /how\s+(do|can|to)\s+(i|you)\s+know\s+(which|what)\s+learning\s+resources/i,
      /check\s+(which|what)\s+learning\s+resources/i,
      /see\s+(which|what)\s+learning\s+resources/i,
      /view\s+(which|what)\s+learning\s+resources/i,
      /digital\s+learning\s+resources/i,
      /learning\s+resources\s+(available|can use|can access)/i,
      /resources\s+(available|can use|can access)/i,
      /check\s+available\s+(learning\s+)?resources/i,
      /see\s+available\s+(learning\s+)?resources/i,
      /view\s+available\s+(learning\s+)?resources/i,
      /which\s+resources\s+(can|do)\s+(i|you)\s+(use|access)/i,
      /what\s+resources\s+(can|do)\s+(i|you)\s+(use|access)/i,
      /how\s+(do|can|to)\s+(i|you)\s+access\s+learning\s+resources/i,
      /how\s+(do|can|to)\s+(i|you)\s+find\s+learning\s+resources/i,
      /where\s+(can|do)\s+(i|you)\s+find\s+(learning\s+)?resources/i,
      /where\s+(are|is)\s+(my|the)\s+learning\s+resources/i,
      /learning\s+resources\s+access/i,
      /not\s+subscribed\s+resources/i,
      /subscribed\s+resources/i,
      
      // Chinese patterns
      /如何查看.*学习资源/,
      /如何查看.*可以使用.*学习资源/,
      /如何查看.*可用资源/,
      /如何查看.*资源/,
      /如何看.*学习资源/,
      /如何找.*学习资源/,
      /如何知道.*学习资源/,
      /我可以使用哪些学习资源/,
      /哪些学习资源.*可以使用/,
      /哪些学习资源.*可以访问/,
      /学习资源.*在哪里/,
      /学习资源.*在哪里/,
      /查看.*学习资源/,
      /看.*学习资源/,
      /找.*学习资源/,
      /资源.*在哪里/,
      /资源.*可以/,
      /未订阅.*资源/,
      /订阅.*资源/
    ];
    
    // Negative patterns - queries that should NOT match this matcher
    this.negativePatterns = [
      /reward.*point/i,
      /buddy.*point/i,
      /growth.*point/i,
      /积分/,
      /奖励/,
      /知识之星/,
      /学伴/,
      /成长点/,
      /assignment/i,
      /homework/i,
      /作业/,
      /reading\s+material/i,
      /reading\s+book/i,
      /story/i,
      /ebook/i,
      /阅读材料/,
      /故事书/
    ];
  }

  /**
   * Main matching function
   */
  match(query, faqs) {
    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;
    
    console.log(`🔍 Learning Resources Matcher: Checking query: "${originalQuery}"`);
    
    // Quick check: if it contains negative patterns, skip
    if (this.hasNegativePatterns(queryLower, originalQuery)) {
      console.log(`🚫 Learning Resources Matcher: Negative pattern detected, skipping`);
      return null;
    }
    
    // Quick check: if it doesn't contain any resource-related terms, skip
    if (!this.hasResourceTerms(queryLower, originalQuery)) {
      console.log(`🚫 Learning Resources Matcher: No resource terms detected, skipping`);
      return null;
    }
    
    console.log(`✅ Learning Resources Matcher: Resource terms detected, calculating confidence...`);
    
    // Calculate match confidence
    const confidence = this.calculateConfidence(queryLower, originalQuery);
    
    console.log(`🔍 Learning Resources Matcher: confidence=${(confidence * 100).toFixed(1)}% for query: "${originalQuery}"`);
    
    // Lower threshold to catch more variations
    // If confidence is high enough, return the learning resources FAQ
    if (confidence >= 0.4) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ ||
        f.questionEn === "How do I check which learning resources I can use?" ||
        f.questionZh === "如何查看我可以使用哪些学习资源"
      );
      
      if (faq) {
        console.log(`✅ Learning Resources Matcher: Found FAQ match with confidence ${(confidence * 100).toFixed(1)}%`);
        return {
          faq: faq,
          score: confidence,
          confidence: confidence,
          matchType: 'enhanced_learning_resources',
          reason: 'Query is about checking/viewing which learning resources are available'
        };
      } else {
        console.log(`⚠️ Learning Resources Matcher: FAQ not found in database`);
      }
    } else {
      console.log(`⚠️ Learning Resources Matcher: Confidence too low: ${(confidence * 100).toFixed(1)}%`);
    }
    
    return null;
  }

  /**
   * Check if query has negative patterns (should not match)
   */
  hasNegativePatterns(queryLower, originalQuery) {
    return this.negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
  }

  /**
   * Quick check if query has resource-related terms
   */
  hasResourceTerms(queryLower, originalQuery) {
    // Check for strong patterns first
    if (this.strongPatterns.some(pattern => pattern.test(queryLower) || pattern.test(originalQuery))) {
      return true;
    }
    
    // Check for resource terms
    const hasResourceTerm = 
      this.resourceKeywords.english.resourceTerms.some(term => queryLower.includes(term)) ||
      this.resourceKeywords.chinese.resourceTerms.some(term => originalQuery.includes(term));
    
    // Check for check/view/access terms
    const hasCheckTerm = 
      this.resourceKeywords.english.checkTerms.some(term => queryLower.includes(term)) ||
      this.resourceKeywords.chinese.checkTerms.some(term => originalQuery.includes(term));
    
    // Check for availability terms
    const hasAvailabilityTerm = 
      this.resourceKeywords.english.availabilityTerms.some(term => queryLower.includes(term)) ||
      this.resourceKeywords.chinese.availabilityTerms.some(term => originalQuery.includes(term));
    
    // Check for digital learning resources
    const hasDigitalTerm = 
      this.resourceKeywords.english.digitalTerms.some(term => queryLower.includes(term));
    
    // More lenient: if it has "learning resources" or "resources" with any check/availability term, match
    // Also match if it has "resources" + "can use" or "can access" or "available"
    if (hasResourceTerm) {
      if (hasCheckTerm || hasAvailabilityTerm || hasDigitalTerm) {
        return true;
      }
      // Also match standalone "resources" with question words
      if (queryLower.includes('resources') && (
        queryLower.includes('what') || queryLower.includes('which') || 
        queryLower.includes('how') || queryLower.includes('where') ||
        originalQuery.includes('哪些') || originalQuery.includes('什么') ||
        originalQuery.includes('如何') || originalQuery.includes('哪里')
      )) {
        return true;
      }
      
      // Match "ezhishi learning resources" or "ezhishi resources" (platform + resources)
      // This is a strong indicator of wanting to know about available resources
      if ((queryLower.includes('ezhishi') || queryLower.includes('知识网')) && 
          (queryLower.includes('learning resources') || queryLower.includes('resources'))) {
        return true;
      }
      
      // Match "learning resources" alone (strong indicator)
      if (queryLower.includes('learning resources') || originalQuery.includes('学习资源')) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Calculate confidence score for the match
   */
  calculateConfidence(queryLower, originalQuery) {
    let score = 0;
    const maxScore = 12;
    
    // 1. Strong pattern match (5 points) - highest weight
    const hasStrongPattern = this.strongPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    if (hasStrongPattern) {
      score += 5;
    }
    
    // Bonus: Exact question match (3 points)
    if (queryLower.includes('how do i check which learning resources i can use') ||
        queryLower.includes('how can i check which learning resources i can use') ||
        originalQuery.includes('如何查看我可以使用哪些学习资源')) {
      score += 3;
    }
    
    // 2. Resource terms (2 points)
    const hasResourceTerm = 
      this.resourceKeywords.english.resourceTerms.some(term => queryLower.includes(term)) ||
      this.resourceKeywords.chinese.resourceTerms.some(term => originalQuery.includes(term));
    if (hasResourceTerm) {
      score += 2;
    }
    
    // 3. Check/view/access terms (2 points)
    const hasCheckTerm = 
      this.resourceKeywords.english.checkTerms.some(term => queryLower.includes(term)) ||
      this.resourceKeywords.chinese.checkTerms.some(term => originalQuery.includes(term));
    if (hasCheckTerm) {
      score += 2;
    }
    
    // 4. Availability/access terms (2 points)
    const hasAvailabilityTerm = 
      this.resourceKeywords.english.availabilityTerms.some(term => queryLower.includes(term)) ||
      this.resourceKeywords.chinese.availabilityTerms.some(term => originalQuery.includes(term));
    if (hasAvailabilityTerm) {
      score += 2;
    }
    
    // 5. Digital learning resources (1 point)
    const hasDigitalTerm = 
      this.resourceKeywords.english.digitalTerms.some(term => queryLower.includes(term));
    if (hasDigitalTerm) {
      score += 1;
    }
    
    // 6. Question format (1 point)
    const hasQuestionTerm = 
      this.resourceKeywords.english.questionTerms.some(term => 
        queryLower.startsWith(term + ' ') || queryLower.includes(' ' + term + ' ')
      );
    if (hasQuestionTerm || queryLower.includes('?') || originalQuery.includes('？')) {
      score += 1;
    }
    
    // Bonus: "learning resources" together (3 points) - higher weight
    if (queryLower.includes('learning resources') || queryLower.includes('learning resource') ||
        originalQuery.includes('学习资源')) {
      score += 3;
    }
    
    // Bonus: Just "resources" with check/view/access context (2 points)
    if (queryLower.includes('resources') && (
      queryLower.includes('check') || queryLower.includes('see') || 
      queryLower.includes('view') || queryLower.includes('find') ||
      queryLower.includes('which') || queryLower.includes('what') ||
      queryLower.includes('available') || queryLower.includes('can use') ||
      queryLower.includes('can access') || originalQuery.includes('查看') ||
      originalQuery.includes('哪些') || originalQuery.includes('什么')
    )) {
      score += 2;
    }
    
    // Bonus: "check which" or "see which" or "view which" pattern (2 points)
    if (queryLower.includes('check which') || queryLower.includes('see which') || 
        queryLower.includes('view which') || queryLower.includes('find which') ||
        queryLower.includes('know which') || originalQuery.includes('查看') ||
        originalQuery.includes('哪些')) {
      score += 2;
    }
    
    // Bonus: "can use" or "can access" pattern (1 point)
    if (queryLower.includes('can use') || queryLower.includes('can access') ||
        queryLower.includes('have access') || originalQuery.includes('可以使用') ||
        originalQuery.includes('可以访问')) {
      score += 1;
    }
    
    // Bonus: "available" or "not subscribed" context (1 point)
    if (queryLower.includes('available') || queryLower.includes('not subscribed') ||
        queryLower.includes('subscribed') || originalQuery.includes('可用') ||
        originalQuery.includes('订阅') || originalQuery.includes('未订阅')) {
      score += 1;
    }
    
    // Normalize score to 0-1 range, but allow scores above maxScore to boost confidence
    const normalizedScore = Math.min(score / maxScore, 1.0);
    
    // If we have "learning resources" + check/view/access term, boost confidence
    if ((queryLower.includes('learning resources') || originalQuery.includes('学习资源')) &&
        (queryLower.includes('check') || queryLower.includes('see') || 
         queryLower.includes('view') || queryLower.includes('find') ||
         queryLower.includes('know') || queryLower.includes('which') ||
         queryLower.includes('what') || originalQuery.includes('查看') ||
         originalQuery.includes('哪些') || originalQuery.includes('什么'))) {
      return Math.max(normalizedScore, 0.7); // Minimum 0.7 if it has these key terms
    }
    
    return normalizedScore;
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

