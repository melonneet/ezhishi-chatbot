/**
 * Enhanced Online Learning Program Subscription Matcher
 *
 * Ensures all queries about subscribing to the online learning program
 * map to the correct FAQ: "I'd like to subscribe to your online learning program. How do I do that?"
 */

export default class EnhancedOnlineLearningSubscriptionMatcher {
  constructor() {
    this.targetFAQ_EN = "I'd like to subscribe to your online learning program. How do I do that?";
    this.targetFAQ_ZH = "我想订阅你们的线上课程，请问怎么订？";
    this.costFAQ_EN = "How much does the online learning subscription cost?";
    this.costFAQ_ZH = "你们的线上内容是怎么收费的？";

    // Online learning program keywords
    this.onlineLearningKeywords = {
      english: [
        'online learning program',
        'online learning platform',
        'online learning course',
        'online learning courses',
        'online learning subscription',
        'online learning subscriptions',
        'online learning',  // Add standalone "online learning" for cost queries
        'online course',
        'online courses',
        'etutorlearning',
        'etutor learning',
        'e-tutor learning'
      ],
      chinese: [
        '线上课程',
        '在线学习课程',
        '在线学习平台',
        '线上学习',
        '在线学习',
        '线上学习平台',
        '线上学习课程',
        '线上学习订阅',
        '在线学习订阅'
      ]
    };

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
        'subscription for',
        'purchase',
        'purchase an account',
        'where can i purchase',
        'how much does',
        'subscription cost',
        'how to get access',
        'get access',
        'get access to',
        'how can i get access',
        'how do i get access',
        'sign up',
        'signup'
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
        '购买',
        '在哪里买',
        '怎么买',
        '如何购买',
        '怎样购买',
        '怎么收费',
        '收费',
        '价格',
        '费用'
      ]
    };
  }

  /**
   * Check if query is about online learning program subscription
   */
  isOnlineLearningSubscriptionQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Check for "online learning subscription" as a complete phrase (this satisfies both conditions)
    const hasOnlineLearningSubscriptionPhrase = queryLower.includes('online learning subscription') ||
                                                originalQuery.includes('线上学习订阅') ||
                                                originalQuery.includes('在线学习订阅');

    // Check for online learning keywords
    const hasOnlineLearningKeywordEn = this.onlineLearningKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    );

    const hasOnlineLearningKeywordZh = this.onlineLearningKeywords.chinese.some(keyword =>
      originalQuery.includes(keyword)
    );

    // Check for subscription keywords
    const hasSubscriptionKeywordEn = this.subscriptionKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    );

    const hasSubscriptionKeywordZh = this.subscriptionKeywords.chinese.some(keyword =>
      originalQuery.includes(keyword)
    );

    // Must have both online learning keyword AND subscription keyword
    // OR have the complete phrase "online learning subscription"
    const hasOnlineLearning = hasOnlineLearningKeywordEn || hasOnlineLearningKeywordZh || hasOnlineLearningSubscriptionPhrase;
    const hasSubscription = hasSubscriptionKeywordEn || hasSubscriptionKeywordZh || hasOnlineLearningSubscriptionPhrase;

    // Match if both conditions are met
    if (hasOnlineLearning && hasSubscription) {
      return true;
    }

    // Special case: "get access" queries with online learning program
    // These should match even if subscription keyword is implicit
    if (hasOnlineLearning && 
        (queryLower.includes('get access') || queryLower.includes('access to'))) {
      return true;
    }

    // Special case: queries that mention "EtutorLearning" or "etutorlearning.com" 
    // (even without explicit subscription keyword, context suggests subscription)
    // BUT exclude app identification queries (which one/what app/where is the app)
    const isAppIdentificationQuery = (
      queryLower.includes('which one') ||
      queryLower.includes('which app') ||
      queryLower.includes('what app') ||
      queryLower.includes('where is') ||
      queryLower.includes('where can i find') ||
      queryLower.includes('how to find') ||
      queryLower.includes('identify') ||
      originalQuery.includes('哪个') ||
      originalQuery.includes('哪个软件') ||
      originalQuery.includes('哪个应用') ||
      originalQuery.includes('哪个App') ||
      originalQuery.includes('在哪里') ||
      originalQuery.includes('如何找到') ||
      originalQuery.includes('怎么找到')
    );

    if ((queryLower.includes('etutorlearning') || queryLower.includes('etutor learning')) && !isAppIdentificationQuery) {
      return true;
    }

    // Special case: "Where can I purchase an account for the online learning platform?"
    // or "请问线上学习账号要在哪里买？"
    if ((hasOnlineLearningKeywordEn || hasOnlineLearningKeywordZh) &&
        (queryLower.includes('purchase') || queryLower.includes('account') || 
         originalQuery.includes('购买') || originalQuery.includes('账号'))) {
      return true;
    }

    // Special case: "How much does the online learning subscription cost?"
    // or "你们的线上内容是怎么收费的？"
    // This should match even if "online learning" keyword is implicit in "online learning subscription"
    const hasOnlineLearningSubscription = queryLower.includes('online learning subscription') || 
                                          originalQuery.includes('线上学习订阅') ||
                                          originalQuery.includes('在线学习订阅');
    
    // Check for cost/price keywords
    const hasCostKeyword = queryLower.includes('cost') || queryLower.includes('price') || 
                          queryLower.includes('fee') || queryLower.includes('how much') ||
                          (queryLower.includes('what') && (queryLower.includes('cost') || queryLower.includes('price'))) ||
                          originalQuery.includes('收费') || 
                          originalQuery.includes('价格') || originalQuery.includes('费用') ||
                          originalQuery.includes('多少钱');
    
    // Match if query has "online learning subscription" + cost keywords
    if (hasOnlineLearningSubscription && hasCostKeyword) {
      return true;
    }
    
    // Match if query has "online learning" (standalone or in phrase) + cost keywords
    // This catches queries like "How much is the subscription fee for online learning?"
    if ((hasOnlineLearningKeywordEn || hasOnlineLearningKeywordZh || queryLower.includes('online learning')) &&
        hasCostKeyword) {
      return true;
    }

    return false;
  }

  /**
   * Check if query is specifically about cost/price
   */
  isCostQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Cost/price keywords
    const costKeywords = {
      english: ['cost', 'price', 'fee', 'how much', 'what does', 'what is the cost', 'what is the price', 'what\'s the cost', 'what\'s the price', 'how much does', 'how much is', 'what does it cost', 'what is it', 'pricing'],
      chinese: ['收费', '价格', '费用', '多少钱', '怎么收费', '收费多少', '价格多少', '费用多少', '价钱', '价钱多少']
    };

    const hasCostKeywordEn = costKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    );

    const hasCostKeywordZh = costKeywords.chinese.some(keyword =>
      originalQuery.includes(keyword)
    );

    return hasCostKeywordEn || hasCostKeywordZh;
  }

  /**
   * Find matching FAQ for online learning program subscription queries
   */
  findMatch(query, faqs) {
    if (!this.isOnlineLearningSubscriptionQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Online Learning Program Subscription Matcher activated');

    // Check if this is a cost query
    const isCost = this.isCostQuery(query);

    // Find the target FAQ
    if (!Array.isArray(faqs)) {
      return null;
    }

    // First, try to match cost FAQ if it's a cost query
    if (isCost) {
      for (const faq of faqs) {
        if (!faq) continue;
        
        // Direct cost FAQ match by question
        if (faq.questionEn === this.costFAQ_EN ||
            faq.questionZh === this.costFAQ_ZH) {
          console.log(`✅ Online Learning Program Cost FAQ matched: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.99,
            score: 0.99,
            similarity: 0.99,
            matchType: 'enhanced_online_learning_subscription_cost_match',
            reason: 'Online learning program cost query detected'
          };
        }
      }
    }

    // Then try to match subscription FAQ
    for (const faq of faqs) {
      if (!faq) continue;
      
      // Direct FAQ match by question
      if (faq.questionEn === this.targetFAQ_EN ||
          faq.questionZh === this.targetFAQ_ZH) {
        console.log(`✅ Online Learning Program Subscription FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_online_learning_subscription_match',
          reason: 'Online learning program subscription query detected'
        };
      }

      // Match by answer content (contains EtutorLearning.com)
      if (faq.answer && 
          (faq.answer.includes('EtutorLearning.com') ||
           faq.answer.includes('www.EtutorLearning.com') ||
           faq.answer.includes('etutorlearning.com'))) {
        // Additional check: make sure it's about online learning program, not eZhishi
        if (!faq.answer.includes('eZhishi account') && 
            !faq.answer.includes('eZhishi subscription') &&
            (faq.category === '订阅' || 
             faq.questionEn.includes('online learning program') ||
             faq.questionZh.includes('线上课程'))) {
          
          // If it's a cost query, prefer cost FAQ over subscription FAQ
          if (isCost && (faq.questionEn === this.costFAQ_EN || faq.questionZh === this.costFAQ_ZH)) {
            console.log(`✅ Online Learning Program Cost FAQ matched by content: "${faq.questionEn}"`);
            return {
              faq: faq,
              confidence: 0.99,
              score: 0.99,
              similarity: 0.99,
              matchType: 'enhanced_online_learning_subscription_cost_match',
              reason: 'Online learning program cost FAQ identified by answer content'
            };
          }
          
          // Otherwise, return subscription FAQ
          console.log(`✅ Online Learning Program Subscription FAQ matched by content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.98,
            score: 0.98,
            similarity: 0.98,
            matchType: 'enhanced_online_learning_subscription_match',
            reason: 'Online learning program subscription FAQ identified by answer content'
          };
        }
      }
    }

    console.log('⚠️ Online learning program subscription query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    let score = 0.5; // Base score

    // Boost score if online learning keyword is present
    const hasOnlineLearningKeyword = this.onlineLearningKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    ) || this.onlineLearningKeywords.chinese.some(keyword =>
      query.includes(keyword)
    );

    if (hasOnlineLearningKeyword) {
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
