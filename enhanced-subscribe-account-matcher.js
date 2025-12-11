/**
 * Enhanced Subscribe Account Matcher
 *
 * Ensures all "How to subscribe eZhishi account?" style queries
 * map to the FAQ:
 *   "How to subscribe eZhishi account?"
 */

export default class EnhancedSubscribeAccountMatcher {
  constructor() {
    this.targetFAQ_EN = 'How to subscribe eZhishi account?';
    this.targetFAQ_ZH = '如何订阅知识网账号？';

    this.keywords = {
      english: {
        subscriptionTerms: [
          'subscribe',
          'subscription',
          'subscribing',
          'sign up',
          'signup',
          'register',
          'registration',
          'create account',
          'new account',
          'get account',
          'obtain account',
          'apply',
          'application',
          'purchase',
          'buy',
          'get access',
          'get access to',
          'obtain access'
        ],
        platformTerms: [
          'ezhishi',
          'ezhish', // typo
          'ezishi', // typo
          '知识网'
        ],
        questionTerms: [
          'how',
          'how to',
          'how do',
          'how can',
          'how should',
          'way',
          'ways',
          'what',
          'where'
        ],
        accountTerms: [
          'account',
          'accounts',
          'subscription',
          'access'
        ]
      },
      chinese: {
        subscriptionTerms: [
          '订阅',
          '订购',
          '注册',
          '登记',
          '申请',
          '开通',
          '开户',
          '创建账号',
          '获得账号',
          '获取账号',
          '购买',
          '购买账号',
          '购买订阅'
        ],
        platformTerms: [
          'ezhishi',
          'eZhishi',
          '知识网',
          '平台'
        ],
        questionTerms: [
          '如何',
          '怎样',
          '怎么',
          '哪里',
          '什么'
        ],
        accountTerms: [
          '账号',
          '账户',
          '订阅',
          '访问'
        ]
      }
    };

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents
    this.negativePatterns = [
      // Home subscription (has its own matcher)
      /home.*subscription|home.*subscribe|home.*user|home.*subscriber|家庭.*订阅|家用.*订阅|家长.*订阅/i,
      // Payment (has its own matcher)
      /pay.*subscription|subscription.*fee|subscription.*payment|payment.*method|how.*pay|how.*payment|付费|付款|支付|收费/i,
      // Account activation (different intent)
      /activate.*account|account.*activate|激活.*账号|账号.*激活/i,
      // Account expired/not active (different intent)
      /account.*expired|expired.*account|account.*not.*active|账号.*过期|过期.*账号|账号.*未激活/i,
      // Login issues (different intent)
      /cannot.*login|can't.*login|unable.*login|login.*problem|login.*issue|无法.*登录|登录.*问题/i,
      // Password reset (different intent)
      /password.*reset|forgot.*password|reset.*password|忘记.*密码|重置.*密码/i,
      // Physical address / office hours queries (should not hijack subscribe intent)
      /address|office\s*hour|营业时间|办公时间|在哪里|地址|where\s+are\s+you\s+located/i
    ];
  }

  /**
   * Normalize common typos in the query
   */
  normalizeTypos(query) {
    if (!query || typeof query !== 'string') {
      return query;
    }
    
    // Common typo corrections
    const typoMap = {
      'ezhish': 'ezhishi',
      'ezishi': 'ezhishi',
      'signin': 'sign in',
      'signup': 'sign up'
    };
    
    let normalized = query.toLowerCase();
    for (const [typo, correct] of Object.entries(typoMap)) {
      normalized = normalized.replace(new RegExp(`\\b${typo}\\b`, 'gi'), correct);
    }
    
    return normalized;
  }

  /**
   * Check if query is about subscribing to eZhishi account
   */
  isSubscribeAccountQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    // Normalize typos first
    const normalizedQuery = this.normalizeTypos(query);
    const queryLower = normalizedQuery.toLowerCase().trim();
    const originalQuery = query;
    
    // Check for negative patterns first - exclude queries about other intents
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Must have subscription/account term
    const hasSubscriptionTerm = this.keywords.english.subscriptionTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.subscriptionTerms.some(term =>
      originalQuery.includes(term)
    );

    const hasAccountTerm = this.keywords.english.accountTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.accountTerms.some(term =>
      originalQuery.includes(term)
    );

    // Must have either subscription term OR account term
    if (!hasSubscriptionTerm && !hasAccountTerm) {
      return false;
    }

    // Check for question terms (optional but helps)
    const hasQuestionTerm = this.keywords.english.questionTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.questionTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for platform term (ezhishi or 知识网) - optional for general subscription queries
    const hasPlatformTerm = this.keywords.english.platformTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.platformTerms.some(term =>
      originalQuery.includes(term)
    );

    // Make sure it's not about address/office hours (exclude these explicitly)
    const isAddressQuery = /address|office\s*hour|location|where\s+are\s+you|营业时间|办公时间|地址|在哪里/i.test(queryLower);
    if (isAddressQuery) {
      return false;
    }

    // Special pattern: "购买" + "内容" (purchase + content) queries
    // e.g., "我要怎么购买知识网的内容" (How do I purchase eZhishi content)
    const hasPurchaseContentPattern = (
      (queryOriginal.includes('购买') && queryOriginal.includes('内容')) ||
      (queryLower.includes('purchase') && queryLower.includes('content')) ||
      (queryLower.includes('buy') && queryLower.includes('content'))
    );
    
    if (hasPurchaseContentPattern && hasPlatformTerm) {
      return true;
    }

    // Core pattern: platform + (subscription OR account) terms
    if (hasPlatformTerm && (hasSubscriptionTerm || hasAccountTerm)) {
      return true;
    }

    // Relaxed pattern: "subscribe" questions without platform name
    // e.g., "how to subscribe", "how can i subscribe", "how do i subscribe"
    // This catches general subscription queries that should go to the subscription FAQ
    const isGeneralSubscribeAsk =
      (hasSubscriptionTerm || hasAccountTerm) &&
      (hasQuestionTerm || queryLower.includes('subscribe') || queryLower.includes('订阅'));

    if (isGeneralSubscribeAsk) {
      return true;
    }

    return false;
  }

  /**
   * Find the exact target FAQ inside faqs array
   */
  findTargetFAQ(faqs) {
    if (!Array.isArray(faqs)) return null;

    for (const faq of faqs) {
      if (!faq) continue;
      if (faq.questionEn === this.targetFAQ_EN) return faq;
      if (faq.questionZh === this.targetFAQ_ZH) return faq;
    }

    // Fallback: pattern search by question text
    return faqs.find(
      f =>
        f &&
        f.questionEn &&
        (f.questionEn.toLowerCase().includes('subscribe') &&
          f.questionEn.toLowerCase().includes('ezhishi') &&
          f.questionEn.toLowerCase().includes('account'))
    );
  }

  /**
   * Main matching function
   */
  async findMatch(query, faqs) {
    if (!this.isSubscribeAccountQuery(query)) {
      return null;
    }

    const faq = this.findTargetFAQ(faqs);
    if (!faq) {
      return null;
    }

    console.log(
      `🎯 EnhancedSubscribeAccountMatcher matched FAQ: "${faq.questionEn}"`
    );

    return {
      faq,
      score: 0.99,
      similarity: 0.99,
      confidence: 0.99,
      matchType: 'enhanced_subscribe_account_match'
    };
  }

  /**
   * Alias for findMatch for compatibility
   */
  match(query, faqs) {
    return this.findMatch(query, faqs);
  }
}
