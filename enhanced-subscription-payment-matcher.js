/**
 * Enhanced Subscription Payment Matcher
 * 
 * Specialized matcher for "How to pay for the eZhishi subscription fee?" FAQ
 * Handles queries about payment methods, subscription fees, and how to pay
 */

export default class EnhancedSubscriptionPaymentMatcher {
  constructor() {
    // Subscription payment related keywords and patterns
    this.paymentKeywords = {
      english: {
        paymentTerms: [
          'pay',
          'payment',
          'paying',
          'paid',
          'fee',
          'fees',
          'cost',
          'price',
          'pricing',
          'charge',
          'charges',
          'billing'
        ],
        subscriptionTerms: [
          'subscription',
          'subscribe',
          'subscribing',
          'subscription fee',
          'subscription cost'
        ],
        methodTerms: [
          'method',
          'methods',
          'way',
          'ways',
          'option',
          'options',
          'how',
          'how to',
          'how do',
          'how can'
        ],
        paymentMethodTerms: [
          'paynow',
          'pay now',
          'bank transfer',
          'edusave',
          'cash',
          'credit card',
          'debit card',
          'online payment',
          'payment method'
        ]
      },
      chinese: {
        paymentTerms: [
          '付费',
          '付款',
          '支付',
          '缴费',
          '费用',
          '收费',
          '价格',
          '价钱',
          '付费方式',
          '付款方式',
          '支付方式',
          '购买',
          '购买方式',
          '如何购买',
          '怎么购买',
          '怎样购买'
        ],
        subscriptionTerms: [
          '订阅',
          '订阅费',
          '订阅费用',
          '订阅收费',
          '订阅价格'
        ],
        methodTerms: [
          '如何',
          '怎么',
          '怎样',
          '方式',
          '方法',
          '有哪些',
          '什么'
        ],
        paymentMethodTerms: [
          'paynow',
          '银行转账',
          'edusave',
          '现金',
          '信用卡',
          '借记卡',
          '网上支付'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "How to pay for the eZhishi subscription fee?";
    this.targetFAQZh = "订阅怎样收费？有哪些付费方式？";

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /activate|activation|开通|激活/i,
      /already.*paid|已经.*付|已付/i,
      /made payment|完成付款|付款完成/i,
      /reward|points|积分|奖励/i,
      /free|免费/i,
      // Exclude queries about subscribing/getting access (these should go to subscribe matcher)
      /how.*(purchase|buy).*content|how.*(purchase|buy).*ezhishi|how.*(purchase|buy).*access/i,
      /i.*want.*(purchase|buy)|i.*want.*to.*(purchase|buy)/i,
      /how.*(can|do|to).*purchase.*content|how.*(can|do|to).*buy.*content/i
    ];
  }

  /**
   * Check if query is about subscription payment
   */
  isSubscriptionPaymentQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const queryOriginal = query.trim();
    
    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(queryOriginal)
    );
    
    if (hasNegativePattern) {
      // But allow if it's clearly about payment methods (not activation)
      const isPaymentMethodQuery = (
        (queryLower.includes('how') || queryLower.includes('what') || 
         queryOriginal.includes('如何') || queryOriginal.includes('怎么') || queryOriginal.includes('怎样')) &&
        (queryLower.includes('pay') || queryLower.includes('payment') || queryLower.includes('method') ||
         queryOriginal.includes('付费') || queryOriginal.includes('付款') || queryOriginal.includes('支付') || queryOriginal.includes('方式'))
      );
      
      if (!isPaymentMethodQuery) {
        return false;
      }
    }

    // Check for payment terms
    const hasPaymentTerm = this.paymentKeywords.english.paymentTerms.some(term =>
      queryLower.includes(term)
    ) || this.paymentKeywords.chinese.paymentTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Check for subscription terms
    const hasSubscriptionTerm = this.paymentKeywords.english.subscriptionTerms.some(term =>
      queryLower.includes(term)
    ) || this.paymentKeywords.chinese.subscriptionTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Check for method/way terms (how to pay, payment methods, etc.)
    const hasMethodTerm = this.paymentKeywords.english.methodTerms.some(term =>
      queryLower.includes(term)
    ) || this.paymentKeywords.chinese.methodTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Check for payment method terms
    const hasPaymentMethodTerm = this.paymentKeywords.english.paymentMethodTerms.some(term =>
      queryLower.includes(term)
    ) || this.paymentKeywords.chinese.paymentMethodTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Must have: (payment term OR subscription term) AND (method term OR payment method term)
    const isSubscriptionPaymentQuery = 
      (hasPaymentTerm || hasSubscriptionTerm) && 
      (hasMethodTerm || hasPaymentMethodTerm);

    // Special case: queries about "payment methods", "payment options", "ways to pay"
    const isPaymentMethodQuery = (
      (queryLower.includes('payment method') || queryLower.includes('payment option') ||
       queryLower.includes('ways to pay') || queryLower.includes('how to pay') ||
       queryOriginal.includes('付费方式') || queryOriginal.includes('付款方式') || 
       queryOriginal.includes('支付方式') || queryOriginal.includes('如何付费') ||
       queryOriginal.includes('怎么付费') || queryOriginal.includes('怎样付费') ||
       queryOriginal.includes('购买方式') || queryOriginal.includes('如何购买') ||
       queryOriginal.includes('怎么购买') || queryOriginal.includes('怎样购买'))
    );

    // Special case: queries about purchasing content/subscription
    // BUT exclude queries that are clearly about subscribing (not payment methods)
    const isPurchaseContentQuery = (
      queryOriginal.includes('购买') && 
      (queryOriginal.includes('内容') || queryOriginal.includes('知识网') || 
       queryOriginal.includes('eZhishi'))
    );
    
    // Exclude "how to purchase content" queries - these should go to subscribe matcher
    const isSubscribeQuery = (
      (queryLower.includes('how') && (queryLower.includes('purchase') || queryLower.includes('buy')) &&
       (queryLower.includes('content') || queryLower.includes('ezhishi') || queryLower.includes('access'))) ||
      (queryLower.includes('i') && queryLower.includes('want') && 
       (queryLower.includes('purchase') || queryLower.includes('buy')))
    );
    
    const isPurchaseQuery = isPurchaseContentQuery && !isSubscribeQuery;

    // Special case: queries about subscription fee payment
    const isSubscriptionFeeQuery = (
      (queryLower.includes('subscription fee') || queryLower.includes('subscription cost') ||
       queryOriginal.includes('订阅费') || queryOriginal.includes('订阅费用'))
    );

    // Exclude queries that are clearly about subscribing/getting access (not payment methods)
    // These should be handled by the subscribe account matcher
    const isSubscribeAccessQuery = (
      // "How do I purchase eZhishi content?" - about getting access
      (queryLower.includes('how') && (queryLower.includes('purchase') || queryLower.includes('buy')) &&
       (queryLower.includes('content') || queryLower.includes('ezhishi') || queryLower.includes('access'))) ||
      // "I want to purchase eZhishi content" - about getting access
      (queryLower.includes('i') && queryLower.includes('want') && 
       (queryLower.includes('purchase') || queryLower.includes('buy')) &&
       (queryLower.includes('content') || queryLower.includes('ezhishi'))) ||
      // "How can I buy eZhishi content?" - about getting access
      (queryLower.includes('how') && queryLower.includes('can') && 
       (queryLower.includes('purchase') || queryLower.includes('buy')) &&
       (queryLower.includes('content') || queryLower.includes('ezhishi')))
    );

    // Only match if it's a payment query AND not a subscribe/access query
    if (isSubscribeAccessQuery) {
      return false; // Let subscribe matcher handle these
    }

    if (isSubscriptionPaymentQuery || isPaymentMethodQuery || isSubscriptionFeeQuery || isPurchaseQuery) {
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for subscription payment queries
   */
  findMatch(query, faqs) {
    if (!this.isSubscriptionPaymentQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Subscription Payment Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Subscription Payment FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_subscription_payment_match',
          reason: 'Subscription payment query detected'
        };
      }

      // Check if this is the subscription payment FAQ by checking answer content
      if (faq.answer && 
          (faq.answer.includes('PayNow') || faq.answer.includes('bank transfer') ||
           faq.answer.includes('Edusave') || faq.answer.includes('subscription fee'))) {
        // Additional check: make sure it's about payment methods, not activation
        if (faq.answer.includes('payment methods') || 
            faq.answer.includes('school collective subscriptions') ||
            faq.answer.includes('PayNow') || faq.answer.includes('bank transfer')) {
          console.log(`✅ Subscription Payment FAQ matched by content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.95,
            matchType: 'enhanced_subscription_payment_match',
            reason: 'Subscription payment FAQ identified by answer content'
          };
        }
      }

      // Check question content patterns
      const faqLower = faq.questionEn.toLowerCase();
      const faqZh = faq.questionZh || '';
      
      const isSubscriptionPaymentFAQ = (
        (faqLower.includes('pay') || faqLower.includes('payment') || 
         faqZh.includes('付费') || faqZh.includes('付款') || faqZh.includes('支付')) &&
        (faqLower.includes('subscription') || faqLower.includes('fee') ||
         faqZh.includes('订阅') || faqZh.includes('费'))
      );

      if (isSubscriptionPaymentFAQ) {
        console.log(`✅ Subscription Payment FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.9,
          matchType: 'enhanced_subscription_payment_match',
          reason: 'Subscription payment FAQ pattern matched'
        };
      }
    }

    console.log('⚠️ Subscription payment query detected but no specific FAQ found');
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

    // Payment keyword match
    if (this.paymentKeywords.english.paymentTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Subscription keyword match
    if (this.paymentKeywords.english.subscriptionTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Method keyword match
    if (this.paymentKeywords.english.methodTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 15;
    }

    // eZhishi mention bonus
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
      
      console.log(`Subscription Payment Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isSubscriptionPaymentQuery(query);
  }
}

