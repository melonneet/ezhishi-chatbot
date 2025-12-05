/**
 * Enhanced Data Security Matcher
 * 
 * Specialized matcher for queries about data security, privacy, and data protection on eZhishi
 * Handles queries about how secure user data is, privacy policies, and data protection measures
 */

export default class EnhancedDataSecurityMatcher {
  constructor() {
    // Data security related keywords and patterns
    this.securityKeywords = {
      english: {
        // Security-related terms
        securityTerms: [
          'secure',
          'security',
          'safe',
          'safety',
          'protected',
          'protection',
          'protect',
          'safeguard',
          'encrypted',
          'encryption'
        ],
        
        // Privacy-related terms
        privacyTerms: [
          'privacy',
          'private',
          'confidential',
          'confidentiality'
        ],
        
        // Data-related terms
        dataTerms: [
          'data',
          'information',
          'personal data',
          'personal information',
          'user data',
          'student data',
          'child data',
          'account data'
        ],
        
        // Protection-related terms
        protectionTerms: [
          'protect',
          'protection',
          'safeguard',
          'secure',
          'keep safe',
          'keep secure'
        ],
        
        // Question patterns
        questionTerms: [
          'how',
          'is',
          'are',
          'does',
          'what',
          'where',
          'who',
          'can'
        ],
        
        // Platform context
        platformTerms: [
          'ezhishi',
          'platform',
          'website',
          'system'
        ]
      },
      
      chinese: {
        // Security-related terms
        securityTerms: [
          '安全',
          '保护',
          '防护',
          '加密'
        ],
        
        // Privacy-related terms
        privacyTerms: [
          '隐私',
          '私密',
          '保密'
        ],
        
        // Data-related terms
        dataTerms: [
          '数据',
          '资料',
          '信息',
          '个人信息',
          '用户数据',
          '学生数据'
        ],
        
        // Protection-related terms
        protectionTerms: [
          '保护',
          '防护',
          '安全',
          '保障'
        ],
        
        // Platform context
        platformTerms: [
          'ezhishi',
          '知识网',
          '平台',
          '网站'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How secure is my data on eZhishi?";
    
    // Strong indicator patterns
    this.strongPatterns = [
      // English patterns - direct security questions
      /how\s+(secure|safe|protected|private)\s+(is|are)\s+(my|your|the|our)\s+(data|information|personal\s+data|personal\s+information)/i,
      /is\s+(my|your|the|our)\s+(data|information|personal\s+data|personal\s+information)\s+(secure|safe|protected|private)/i,
      /(data|information)\s+(security|safety|protection|privacy)/i,
      /(secure|safe|protect|protects|protected|protection)\s+(my|your|the|our)\s+(data|information)/i,
      /how\s+(does|do)\s+ezhishi\s+(protect|secure|safeguard)\s+(my|your|the|our)\s+(data|information)/i,
      /what\s+(security|safety|protection|privacy)\s+(measures?|does|do)\s+ezhishi\s+(have|provide|use)/i,
      /(privacy|security)\s+policy/i,
      /(data|information)\s+(protection|security|safety)/i,
      /(where|what)\s+(is|are)\s+(the|ezhishi\s+)?(privacy|security)\s+policy/i,
      /how\s+(is|are)\s+(my|your|the|our)\s+(data|information)\s+(stored|kept|handled|managed)/i,
      /(does|do)\s+ezhishi\s+(share|sell|use)\s+(my|your|the|our)\s+(data|information)/i,
      /who\s+(can|has)\s+(access|see|view)\s+(my|your|the|our)\s+(data|information)/i,
      /(is|are)\s+(my|your|the|our)\s+(data|information)\s+(encrypted|shared|sold)/i,
      /(can|may)\s+i\s+(trust|rely)\s+(on|with)\s+ezhishi\s+(with|for)\s+(my|my\s+child\'s)\s+(data|information)/i,
      /(child|student)\s+(data|information)\s+(security|safety|protection)/i,
      /(concerned|worried)\s+(about|with)\s+(data|information)\s+(security|safety|privacy)/i,
      /what\s+about\s+(my|your|the|our)\s+(privacy|data|information)/i,
      /where\s+(is|are)\s+(my|your|the|our)\s+(data|information)\s+(stored|kept|located)/i,
      /(can|may)\s+i\s+(trust|rely)\s+(on|with)\s+ezhishi\s+(with|for)\s+(my|my\s+child\'s)\s+(data|information)/i,
      /what\s+happens\s+(to|with)\s+(my|your|the|our)\s+(data|information)\s+(on|in)\s+ezhishi/i,
      
      // Chinese patterns
      /(我的|你的|我们的|学生的|孩子的)\s*(数据|资料|信息)\s*(安全|保护|隐私)/,
      /(数据|资料|信息)\s*(安全|保护|隐私)/,
      /(如何|怎样|怎么)\s*(保护|防护|保障)\s*(我的|你的|我们的|学生的|孩子的)\s*(数据|资料|信息)/,
      /(ezhishi|知识网)\s*(如何|怎样|怎么)\s*(保护|防护|保障)\s*(数据|资料|信息)/,
      /(隐私|安全)\s*政策/,
      /(数据|资料|信息)\s*(保护|安全)\s*措施/,
      /(我的|你的|我们的|学生的|孩子的)\s*(数据|资料|信息)\s*(在|在)\s*(ezhishi|知识网)\s*(上|中)\s*(安全|保护)/,
      /(数据|资料|信息)\s*(存储|保存|处理)/,
      /(隐私|安全)\s*政策\s*(在|是|哪里)/,
      /(关于|对于)\s*(我的|你的|我们的)\s*(隐私|数据|信息)/,
      /(哪里|何处)\s*(存储|保存|存放)\s*(我的|你的|我们的)\s*(数据|信息)/,
      /(可以|能)\s*(信任|相信)\s*ezhishi\s*(吗|呢)/,
      /(我的|你的|我们的)\s*(数据|信息)\s*(会|将)\s*(发生|怎么样|如何)/
    ];
  }

  /**
   * Main matching function
   */
  match(query, faqs) {
    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;
    
    // Quick check: if it doesn't contain any security/privacy/data terms, skip
    if (!this.hasSecurityTerms(queryLower, originalQuery)) {
      return null;
    }
    
    // Calculate match confidence
    const confidence = this.calculateConfidence(queryLower, originalQuery);
    
    // If confidence is high enough, return the data security FAQ
    // Lower threshold to catch more variations
    if (confidence >= 0.5) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ ||
        f.questionEn === "How secure is my data on eZhishi?" ||
        f.questionZh === "我的数据在eZhishi上安全吗？"
      );
      
      if (faq) {
        return {
          faq: faq,
          score: confidence,
          confidence: confidence,
          matchType: 'enhanced_data_security',
          reason: 'Query is about data security, privacy, or data protection on eZhishi'
        };
      }
    }
    
    return null;
  }

  /**
   * Quick check if query has security/privacy/data-related terms
   */
  hasSecurityTerms(queryLower, originalQuery) {
    // Check for strong patterns first
    if (this.strongPatterns.some(pattern => pattern.test(queryLower) || pattern.test(originalQuery))) {
      return true;
    }
    
    // Special handling for queries that mention "privacy" or "data" with eZhishi
    // These should always be considered for data security matching
    if ((queryLower.includes('privacy') || queryLower.includes('数据') || queryLower.includes('隐私')) &&
        (queryLower.includes('ezhishi') || originalQuery.includes('ezhishi') || originalQuery.includes('知识网'))) {
      return true;
    }
    
    // Special handling for "what about" + privacy/data
    if ((queryLower.includes('what about') || queryLower.includes('关于')) &&
        (queryLower.includes('privacy') || queryLower.includes('data') || queryLower.includes('隐私') || queryLower.includes('数据'))) {
      return true;
    }
    
    // Special handling for "where" + data stored
    if ((queryLower.includes('where') || queryLower.includes('哪里')) &&
        (queryLower.includes('data') || queryLower.includes('information') || queryLower.includes('数据') || queryLower.includes('信息')) &&
        (queryLower.includes('stored') || queryLower.includes('存储') || queryLower.includes('保存'))) {
      return true;
    }
    
    // Special handling for "trust" + data
    if ((queryLower.includes('trust') || queryLower.includes('信任')) &&
        (queryLower.includes('data') || queryLower.includes('information') || queryLower.includes('数据') || queryLower.includes('信息'))) {
      return true;
    }
    
    // Special handling for "what happens" + data
    if ((queryLower.includes('what happens') || queryLower.includes('发生')) &&
        (queryLower.includes('data') || queryLower.includes('information') || queryLower.includes('数据') || queryLower.includes('信息'))) {
      return true;
    }
    
    // Check for security terms
    const hasSecurityTerm = 
      this.securityKeywords.english.securityTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.securityTerms.some(term => originalQuery.includes(term));
    
    // Check for privacy terms
    const hasPrivacyTerm = 
      this.securityKeywords.english.privacyTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.privacyTerms.some(term => originalQuery.includes(term));
    
    // Check for data terms
    const hasDataTerm = 
      this.securityKeywords.english.dataTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.dataTerms.some(term => originalQuery.includes(term));
    
    // Need at least one security/privacy term AND one data term
    return (hasSecurityTerm || hasPrivacyTerm) && hasDataTerm;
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
    
    // 2. Security terms (2 points)
    const hasSecurityTerm = 
      this.securityKeywords.english.securityTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.securityTerms.some(term => originalQuery.includes(term));
    if (hasSecurityTerm) {
      score += 2;
    }
    
    // 3. Privacy terms (2 points)
    const hasPrivacyTerm = 
      this.securityKeywords.english.privacyTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.privacyTerms.some(term => originalQuery.includes(term));
    if (hasPrivacyTerm) {
      score += 2;
    }
    
    // 4. Data terms (2 points)
    const hasDataTerm = 
      this.securityKeywords.english.dataTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.dataTerms.some(term => originalQuery.includes(term));
    if (hasDataTerm) {
      score += 2;
    }
    
    // 5. Protection terms (1 point)
    const hasProtectionTerm = 
      this.securityKeywords.english.protectionTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.protectionTerms.some(term => originalQuery.includes(term));
    if (hasProtectionTerm) {
      score += 1;
    }
    
    // 6. Platform context (1 point)
    const hasPlatformTerm = 
      this.securityKeywords.english.platformTerms.some(term => queryLower.includes(term)) ||
      this.securityKeywords.chinese.platformTerms.some(term => originalQuery.includes(term));
    if (hasPlatformTerm) {
      score += 1;
    }
    
    // 7. Question format (1 point)
    const hasQuestionTerm = 
      this.securityKeywords.english.questionTerms.some(term => queryLower.startsWith(term + ' '));
    if (hasQuestionTerm || queryLower.includes('?')) {
      score += 1;
    }
    
    // Bonus: "data security" or "privacy policy" together
    if (queryLower.includes('data security') || queryLower.includes('data safety') ||
        queryLower.includes('privacy policy') || queryLower.includes('data protection') ||
        originalQuery.includes('数据安全') || originalQuery.includes('隐私政策') ||
        originalQuery.includes('数据保护')) {
      score += 2;
    }
    
    // Bonus: "how secure" or "is secure" patterns
    if (queryLower.includes('how secure') || queryLower.includes('is secure') ||
        queryLower.includes('is safe') || queryLower.includes('how safe') ||
        originalQuery.includes('安全吗') || originalQuery.includes('如何保护')) {
      score += 2;
    }
    
    // Bonus: "trust" queries (special handling)
    if (queryLower.includes('trust') && (queryLower.includes('data') || queryLower.includes('information'))) {
      score += 3; // Extra boost for trust queries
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

