/**
 * Enhanced Buddy Points Matcher
 * 
 * Specialized matcher for eZhishi Buddy points related questions
 * Handles queries about viewing, checking, or locating Buddy points
 */

export default class EnhancedBuddyPointsMatcher {
  constructor() {
    // Buddy points related keywords and patterns
    this.buddyPointsKeywords = {
      english: [
        'buddy points',
        'buddy point',
        'growth points',
        'growth point',
        'buddy',
        'ezhishi buddy'
      ],
      chinese: [
        '成长点',
        '学伴',
        'buddy',
        '积分'
      ],
      locationKeywords: [
        'where',
        'display',
        'displayed',
        'show',
        'shown',
        'see',
        'view',
        'find',
        'located',
        'location',
        'check',
        'access',
        'recorded',
        '哪里',
        '显示',
        '查看',
        '在哪',
        '位置'
      ]
    };

    // FAQ patterns to match
    this.targetFAQs = [
      "Where are the eZhishi Buddy points recorded or displayed?",
      "How can I check my child's points on eZhishi Buddy?"
    ];
  }

  /**
   * Check if query is about Buddy points location/viewing
   */
  isBuddyPointsQuery(query) {
    const queryLower = query.toLowerCase();
    
    // Check for Buddy points keywords
    const hasBuddyKeyword = this.buddyPointsKeywords.english.some(keyword => 
      queryLower.includes(keyword.toLowerCase())
    ) || this.buddyPointsKeywords.chinese.some(keyword => 
      query.includes(keyword)
    );

    // Check for location/viewing keywords
    const hasLocationKeyword = this.buddyPointsKeywords.locationKeywords.some(keyword => 
      queryLower.includes(keyword.toLowerCase()) || query.includes(keyword)
    );

    // Exclude queries that are asking WHAT the buddy program IS or HOW it WORKS
    // These should be handled by the general FAQ matcher, not the buddy points location matcher
    const isGeneralBuddyInfoQuery = (
      queryLower.includes('what is') ||
      queryLower.includes('what\'s') ||
      queryLower.includes('explain') ||
      queryLower.includes('tell me about') ||
      queryLower.includes('how does') ||
      queryLower.includes('how do') ||
      queryLower.includes('how it works') ||
      queryLower.includes('什么是') ||
      queryLower.includes('如何运作') ||
      queryLower.includes('怎么工作') ||
      queryLower.includes('是什么')
    ) && (
      queryLower.includes('buddy program') ||
      queryLower.includes('buddy system') ||
      queryLower.includes('学伴计划') ||
      queryLower.includes('知识学伴')
    );

    if (isGeneralBuddyInfoQuery) {
      console.log('🚫 Buddy Points Matcher: Skipping general "what is/how does" query');
      return false;
    }

    // REQUIRE both buddy keyword AND location keyword for this matcher to activate
    // This ensures we only match queries specifically about checking/viewing/finding buddy points
    return hasBuddyKeyword && hasLocationKeyword;
  }

  /**
   * Check if query has Buddy context even without explicit "buddy" keyword
   */
  hasBuddyContext(query) {
    const queryLower = query.toLowerCase();
    
    // Patterns that suggest Buddy context
    const buddyContextPatterns = [
      /growth\s+point/i,
      /buddy/i,
      /成长点/,
      /学伴/,
      /ezhishi\s+buddy/i
    ];

    return buddyContextPatterns.some(pattern => pattern.test(query));
  }

  /**
   * Find matching FAQ for Buddy points queries
   */
  findMatch(query, faqs) {
    if (!this.isBuddyPointsQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Buddy Points Matcher activated');

    const queryLower = query.toLowerCase();
    
    // Find the Buddy points location FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (this.targetFAQs.includes(faq.questionEn)) {
        console.log(`✅ Buddy Points FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_buddy_points_match',
          reason: 'Buddy points location query detected'
        };
      }

      // Check alternate questions
      if (faq.alternateQuestionsEn && faq.alternateQuestionsEn.some(alt => 
        this.targetFAQs.includes(alt)
      )) {
        console.log(`✅ Buddy Points FAQ matched via alternate: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_buddy_points_match',
          reason: 'Buddy points location query detected'
        };
      }

      // Check if FAQ is about Buddy points location
      const faqLower = faq.questionEn.toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Pattern matching for Buddy points location FAQs
      const isBuddyPointsFAQ = (
        (faqLower.includes('buddy') && faqLower.includes('point')) ||
        (faqZh.includes('成长点') && (faqZh.includes('显示') || faqZh.includes('哪里')))
      ) && (
        faqLower.includes('where') ||
        faqLower.includes('display') ||
        faqLower.includes('show') ||
        faqLower.includes('check') ||
        faqLower.includes('view') ||
        faqZh.includes('哪里') ||
        faqZh.includes('显示') ||
        faqZh.includes('查看')
      );

      if (isBuddyPointsFAQ) {
        console.log(`✅ Buddy Points FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.9,
          matchType: 'enhanced_buddy_points_match',
          reason: 'Buddy points FAQ pattern matched'
        };
      }
    }

    console.log('⚠️ Buddy Points query detected but no specific FAQ found');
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

    // Buddy keyword match
    if (this.buddyPointsKeywords.english.some(keyword => 
      queryLower.includes(keyword.toLowerCase()) && faqLower.includes(keyword.toLowerCase())
    )) {
      score += 20;
    }

    // Chinese keyword match
    if (this.buddyPointsKeywords.chinese.some(keyword => 
      query.includes(keyword) && faq.questionZh && faq.questionZh.includes(keyword)
    )) {
      score += 20;
    }

    // Location keyword match
    if (this.buddyPointsKeywords.locationKeywords.some(keyword => 
      queryLower.includes(keyword.toLowerCase()) && faqLower.includes(keyword.toLowerCase())
    )) {
      score += 15;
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
      
      console.log(`🎯 Buddy Points Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isBuddyPointsQuery(query);
  }
}

