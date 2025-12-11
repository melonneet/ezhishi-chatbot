/**
 * Enhanced Magazine Subscription Matcher
 *
 * Ensures all queries about subscribing to magazines (Young Scientist, Smart Mathematicians,
 * Happy Dragon, New Friends, New World, New Express, HAO PENG YOU, ZHISHIHUABAO, ZHISHIBAO)
 * map to the correct FAQ about magazine subscriptions.
 */

export default class EnhancedMagazineSubscriptionMatcher {
  constructor() {
    this.targetFAQ_EN = "I'm interested in subscribing to Young Scientist/Smart Mathematicians/Happy Dragon/New Friends/New World/ New Express/HAO PENG YOU/ZHISHIHUABAO/ZHISHIBAO/\nCould you please let me know where and how I can subscribe to these magazines?";
    this.targetFAQ_ZH = "我想订阅 Young Scientist/Smart Mathematicians/Happy Dragon/新朋友/新天地/新列车/好朋友/知识画报/知识报/想知道如何订阅呢？";

    // Magazine names in English
    this.magazineNamesEn = [
      'young scientist',
      'smart mathematicians',
      'happy dragon',
      'new friends',
      'new world',
      'new express',
      'hao peng you',
      'zhishihuabao',
      'zhishibao'
    ];

    // Magazine names in Chinese
    this.magazineNamesZh = [
      '新朋友',
      '新天地',
      '新列车',
      '好朋友',
      '知识画报',
      '知识报'
    ];

    // Subscription keywords
    this.subscriptionKeywords = {
      english: [
        'subscribe',
        'subscription',
        'subscribing',
        'how to subscribe',
        'where to subscribe',
        'how can i subscribe',
        'how do i subscribe',
        'where can i subscribe',
        'subscribe to',
        'want to subscribe',
        'interested in subscribing',
        'need information about subscribing',
        'get a subscription',
        'subscription for'
      ],
      chinese: [
        '订阅',
        '如何订阅',
        '怎样订阅',
        '怎么订阅',
        '在哪里订阅',
        '在哪里可以订阅',
        '想订阅',
        '要订阅',
        '订阅杂志',
        '订阅这些',
        '订阅信息',
        '关于订阅'
      ]
    };

    // Magazine keywords
    this.magazineKeywords = {
      english: ['magazine', 'magazines'],
      chinese: ['杂志']
    };
  }

  /**
   * Check if query is about magazine subscription
   */
  isMagazineSubscriptionQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();

    // Check for magazine names (English)
    const hasMagazineNameEn = this.magazineNamesEn.some(name => 
      queryLower.includes(name.toLowerCase())
    );

    // Check for magazine names (Chinese)
    const hasMagazineNameZh = this.magazineNamesZh.some(name => 
      query.includes(name)
    );

    // Check for subscription keywords
    const hasSubscriptionKeywordEn = this.subscriptionKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    );

    const hasSubscriptionKeywordZh = this.subscriptionKeywords.chinese.some(keyword =>
      query.includes(keyword)
    );

    // Check for magazine keyword
    const hasMagazineKeywordEn = this.magazineKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    );

    const hasMagazineKeywordZh = this.magazineKeywords.chinese.some(keyword =>
      query.includes(keyword)
    );

    // Match if:
    // 1. Has a magazine name AND subscription keyword, OR
    // 2. Has subscription keyword AND magazine keyword, OR
    // 3. Has magazine name (even without explicit subscription keyword if context suggests subscription)
    const matchCondition1 = (hasMagazineNameEn || hasMagazineNameZh) && 
                          (hasSubscriptionKeywordEn || hasSubscriptionKeywordZh);
    
    const matchCondition2 = (hasSubscriptionKeywordEn || hasSubscriptionKeywordZh) && 
                           (hasMagazineKeywordEn || hasMagazineKeywordZh);
    
    // For queries like "在哪里可以订阅新朋友杂志？" - has magazine name and subscription keyword
    const matchCondition3 = (hasMagazineNameZh || hasMagazineNameEn) && 
                            (queryLower.includes('where') || queryLower.includes('how') || 
                             query.includes('哪里') || query.includes('如何') || 
                             query.includes('怎样') || query.includes('怎么'));

    // Special case: "I need information about subscribing to Smart Mathematicians"
    const matchCondition4 = (hasSubscriptionKeywordEn || queryLower.includes('information about subscribing')) &&
                            (hasMagazineNameEn || hasMagazineNameZh);

    return matchCondition1 || matchCondition2 || matchCondition3 || matchCondition4;
  }

  /**
   * Find matching FAQ for magazine subscription queries
   */
  findMatch(query, faqs) {
    if (!this.isMagazineSubscriptionQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Magazine Subscription Matcher activated');

    // Find the target FAQ
    if (!Array.isArray(faqs)) {
      return null;
    }

    for (const faq of faqs) {
      if (!faq) continue;
      
      // Direct FAQ match by question
      if (faq.questionEn === this.targetFAQ_EN ||
          faq.questionZh === this.targetFAQ_ZH) {
        console.log(`✅ Magazine Subscription FAQ matched: "${faq.questionEn.substring(0, 80)}..."`);
        return {
          faq: faq,
          confidence: 0.99,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_magazine_subscription_match',
          reason: 'Magazine subscription query detected'
        };
      }

      // Match by answer content (contains etutormall.com/subscribe)
      if (faq.answer && 
          (faq.answer.includes('etutormall.com/subscribe') ||
           faq.answer.includes('www.etutormall.com/subscribe'))) {
        // Additional check: make sure it's about magazine subscription, not eZhishi account
        if (!faq.answer.includes('eZhishi account') && 
            !faq.answer.includes('eZhishi subscription') &&
            (faq.category === '订阅' || 
             faq.questionEn.includes('Young Scientist') ||
             faq.questionEn.includes('Smart Mathematicians') ||
             faq.questionEn.includes('Happy Dragon'))) {
          console.log(`✅ Magazine Subscription FAQ matched by content: "${faq.questionEn.substring(0, 80)}..."`);
          return {
            faq: faq,
            confidence: 0.98,
            score: 0.98,
            similarity: 0.98,
            matchType: 'enhanced_magazine_subscription_match',
            reason: 'Magazine subscription FAQ identified by answer content'
          };
        }
      }
    }

    console.log('⚠️ Magazine subscription query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    let score = 0.5; // Base score

    // Boost score if magazine name is present
    const hasMagazineName = this.magazineNamesEn.some(name => 
      queryLower.includes(name.toLowerCase())
    ) || this.magazineNamesZh.some(name => 
      query.includes(name)
    );

    if (hasMagazineName) {
      score += 0.3;
    }

    // Boost score if subscription keyword is present
    const hasSubscriptionKeyword = this.subscriptionKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    ) || this.subscriptionKeywords.chinese.some(keyword =>
      query.includes(keyword)
    );

    if (hasSubscriptionKeyword) {
      score += 0.2;
    }

    return Math.min(score, 0.99);
  }
}



