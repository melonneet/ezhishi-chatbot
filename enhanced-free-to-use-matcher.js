/**
 * Enhanced Free to Use Matcher
 * 
 * Specialized matcher for "Is eZhishi free to use?" FAQ
 * Handles queries about pricing, cost, free access, payment requirements
 */

export default class EnhancedFreeToUseMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ_EN = "Is eZhishi free to use?";
    this.targetFAQ_ZH = "知识网是免费的吗？";

    // Free/pricing related keywords and patterns
    this.keywords = {
      english: {
        freeTerms: [
          'free',
          'free of charge',
          'no cost',
          'no charge',
          'complimentary',
          'gratis'
        ],
        costTerms: [
          'cost',
          'price',
          'pricing',
          'fee',
          'fees',
          'charge',
          'charges',
          'payment',
          'pay',
          'paid',
          'subscription',
          'money',
          'dollar',
          'dollars',
          'price',
          'pricing',
          'costs'
        ],
        questionTerms: [
          'is',
          'does',
          'do',
          'can',
          'will',
          'are',
          'how much',
          'what',
          'require',
          'need'
        ],
        platformTerms: [
          'ezhishi',
          'ezhish', // typo
          'ezishi', // typo
          '知识网'
        ],
        negativeTerms: [
          'not free',
          'not free of charge',
          'requires payment',
          'needs payment',
          'paid service',
          'subscription required'
        ]
      },
      chinese: {
        freeTerms: [
          '免费',
          '不收费',
          '不要钱',
          '不用钱',
          '无偿'
        ],
        costTerms: [
          '付费',
          '收费',
          '要钱',
          '需要钱',
          '价格',
          '价钱',
          '费用',
          '成本',
          '多少钱',
          '多少费用',
          '订阅费',
          '订阅费用'
        ],
        questionTerms: [
          '是',
          '吗',
          '需要',
          '要',
          '可以',
          '能否',
          '多少',
          '什么'
        ],
        platformTerms: [
          '知识网',
          'ezhishi',
          'eZhishi',
          '平台'
        ]
      }
    };

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /how to pay/i,
      /how to subscribe/i,
      /payment method/i,
      /付费方式/i,
      /订阅方式/i,
      /how much.*subscription/i,
      /subscription fee/i,
      /订阅费/i
    ];
  }

  /**
   * Check if query is about whether eZhishi is free to use
   */
  isFreeToUseQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Check for negative patterns first (these should go to payment/subscription FAQs)
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for platform mention (ezhishi or 知识网)
    const mentionsPlatform = 
      this.keywords.english.platformTerms.some(term => 
        queryLower.includes(term.toLowerCase())
      ) || 
      this.keywords.chinese.platformTerms.some(term => 
        originalQuery.includes(term)
      );

    if (!mentionsPlatform) {
      return false;
    }

    // Check for free-related terms
    const hasFreeTerm = 
      this.keywords.english.freeTerms.some(term => 
        queryLower.includes(term)
      ) || 
      this.keywords.chinese.freeTerms.some(term => 
        originalQuery.includes(term)
      );

    // Check for cost/pricing terms
    const hasCostTerm = 
      this.keywords.english.costTerms.some(term => 
        queryLower.includes(term)
      ) || 
      this.keywords.chinese.costTerms.some(term => 
        originalQuery.includes(term)
      );

    // Check for question terms
    const hasQuestionTerm = 
      this.keywords.english.questionTerms.some(term => 
        queryLower.includes(term)
      ) || 
      this.keywords.chinese.questionTerms.some(term => 
        originalQuery.includes(term)
      );

    // Core patterns:
    // 1. (is/does/do) + (ezhishi) + (free)
    const pattern1 = hasQuestionTerm && mentionsPlatform && hasFreeTerm;
    
    // 2. (ezhishi) + (free) + (question word)
    const pattern2 = mentionsPlatform && hasFreeTerm && hasQuestionTerm;
    
    // 3. (ezhishi) + (cost/price/payment) + (question)
    const pattern3 = mentionsPlatform && hasCostTerm && hasQuestionTerm;
    
    // 4. (how much) + (does) + (ezhishi) + (cost)
    const pattern4 = (queryLower.includes('how much') || queryLower.includes('多少钱')) && 
                     mentionsPlatform && 
                     (hasCostTerm || queryLower.includes('cost'));

    // 5. Chinese patterns: 知识网免费吗, eZhishi需要付费吗, etc.
    const chinesePattern1 = originalQuery.includes('免费') && mentionsPlatform;
    const chinesePattern2 = originalQuery.includes('付费') && mentionsPlatform && hasQuestionTerm;
    const chinesePattern3 = originalQuery.includes('收费') && mentionsPlatform && hasQuestionTerm;
    const chinesePattern4 = originalQuery.includes('要钱') && mentionsPlatform;
    const chinesePattern5 = originalQuery.includes('多少钱') && mentionsPlatform;

    // 6. Direct questions about free access
    const directFreeQuestions = [
      /is.*ezhishi.*free/i,
      /does.*ezhishi.*cost/i,
      /can.*use.*ezhishi.*free/i,
      /ezhishi.*free.*use/i,
      /free.*ezhishi/i,
      /ezhishi.*free.*platform/i,
      /ezhishi.*free.*access/i,
      /ezhishi.*free.*version/i,
      /ezhishi.*free.*tier/i,
      /ezhishi.*completely.*free/i,
      /ezhishi.*subscription.*free/i,
      /ezhishi.*available.*free/i,
      /access.*ezhishi.*without.*pay/i,
      /ezhishi.*paid.*service/i,
      /ezhishi.*require.*payment/i,
      /need.*pay.*ezhishi/i,
      /have.*pay.*ezhishi/i,
      /ezhishi.*price/i,
      /ezhishi.*cost/i,
      /how much.*ezhishi/i,
      /what.*price.*ezhishi/i
    ];

    const matchesDirectPattern = directFreeQuestions.some(pattern => 
      pattern.test(queryLower)
    );

    if (pattern1 || pattern2 || pattern3 || pattern4 || 
        chinesePattern1 || chinesePattern2 || chinesePattern3 || 
        chinesePattern4 || chinesePattern5 || matchesDirectPattern) {
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for free-to-use queries
   */
  findMatch(query, faqs) {
    if (!this.isFreeToUseQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Free to Use Matcher activated');

    // Find the target FAQ
    if (!Array.isArray(faqs)) {
      return null;
    }

    for (const faq of faqs) {
      if (!faq) continue;
      
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ_EN ||
          faq.questionZh === this.targetFAQ_ZH) {
        console.log(`✅ Free to Use FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_free_to_use_match',
          reason: 'Free to use query detected'
        };
      }

      // Check if this is the free-to-use FAQ by checking answer content
      if (faq.answer && 
          faq.answer.includes('subscription-based platform') &&
          (faq.answer.includes('trial resources') || 
           faq.answer.includes('freely accessible'))) {
        console.log(`✅ Free to Use FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          score: 0.98,
          similarity: 0.98,
          matchType: 'enhanced_free_to_use_match',
          reason: 'Free to use FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Free to use query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = faq.questionEn.toLowerCase();
    let score = 0;

    // Exact match bonus
    if (queryLower === faqLower) {
      score += 50;
    }

    // Free keyword match
    if (this.keywords.english.freeTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Cost keyword match
    if (this.keywords.english.costTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Platform mention bonus
    if (/ezhishi|ezhi\s*shi/i.test(queryLower)) {
      score += 10;
    }

    // Convert to confidence (0-1)
    return Math.min(score / 50, 1.0);
  }

  /**
   * Detailed matching with scoring
   */
  match(query, faqs) {
    if (!query || !faqs || faqs.length === 0) {
      return null;
    }

    const result = this.findMatch(query, faqs);
    
    if (result) {
      // Add additional scoring
      const confidenceScore = this.getConfidenceScore(query, result.faq);
      result.confidence = Math.max(result.confidence, confidenceScore);
      result.score = Math.max(result.score, confidenceScore);
      
      console.log(`Free to Use Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isFreeToUseQuery(query);
  }
}

