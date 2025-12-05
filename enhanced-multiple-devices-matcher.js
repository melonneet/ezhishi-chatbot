/**
 * Enhanced Multiple Devices Matcher
 * 
 * Specialized matcher for "Can one account be used to log in on multiple devices at the same time?" FAQ
 * Handles queries about using one account on multiple devices simultaneously
 */

export default class EnhancedMultipleDevicesMatcher {
  constructor() {
    // Multiple devices related keywords and patterns
    this.deviceKeywords = {
      english: {
        deviceTerms: [
          'device',
          'devices',
          'computer',
          'computers',
          'laptop',
          'laptops',
          'tablet',
          'tablets',
          'phone',
          'phones',
          'mobile',
          'mobiles',
          'browser',
          'browsers',
          'machine',
          'machines'
        ],
        multipleTerms: [
          'multiple',
          'more than one',
          'several',
          'different',
          'various',
          'many',
          'two',
          'three',
          'few',
          'both'
        ],
        simultaneousTerms: [
          'at the same time',
          'at once',
          'simultaneously',
          'concurrently',
          'together',
          'same time',
          'concurrent',
          'parallel'
        ],
        accountTerms: [
          'account',
          'accounts',
          'login',
          'log in',
          'logged in',
          'sign in',
          'signed in',
          'access',
          'use',
          'using'
        ],
        questionTerms: [
          'can',
          'can i',
          'is it possible',
          'is it allowed',
          'may i',
          'could i',
          'would it be possible',
          'can one',
          'can the same'
        ]
      },
      chinese: {
        deviceTerms: [
          '设备',
          '台设备',
          '台机器',
          '台电脑',
          '台计算机',
          '台平板',
          '台手机',
          '台笔记本',
          '设备上',
          '机器上',
          '电脑上'
        ],
        multipleTerms: [
          '多台',
          '多个',
          '几台',
          '不同',
          '多个',
          '同时',
          '一起',
          '同时'
        ],
        simultaneousTerms: [
          '同时',
          '一起',
          '同时登录',
          '同时使用',
          '同时访问',
          '同时登入',
          '同时在线'
        ],
        accountTerms: [
          '账号',
          '账户',
          '登录',
          '登入',
          '使用',
          '访问',
          '登陆'
        ],
        questionTerms: [
          '可以',
          '能否',
          '能不能',
          '是否',
          '能',
          '能否',
          '能不能',
          '是否可能'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "Can one account be used to log in on multiple devices at the same time?";
    this.targetFAQZh = "一个账号可以同时在多台设备上登录吗？";

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents (e.g., multiple users, browser requirements)
    this.negativePatterns = [
      /multiple.*user/i,
      /multiple.*children/i,
      /multiple.*child/i,
      /multiple.*people/i,
      /multiple.*person/i,
      /same.*account.*multiple.*user/i,
      /多个.*用户/i,
      /多个.*孩子/i,
      /多个.*人/i,
      /多个.*用户.*使用/i,
      /browser.*requirement/i,
      /system.*requirement/i,
      /recommended.*browser/i,
      /浏览器.*要求/i,
      /系统.*要求/i,
      /推荐.*浏览器/i
    ];
  }

  /**
   * Check if query is about multiple devices login
   */
  isMultipleDevicesQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    
    // Check for negative patterns first (multiple users, browser requirements)
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for device terms
    const hasDeviceTerm = this.deviceKeywords.english.deviceTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.deviceKeywords.chinese.deviceTerms.some(term =>
      query.includes(term)
    );

    // Check for multiple/simultaneous terms
    const hasMultipleTerm = this.deviceKeywords.english.multipleTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.deviceKeywords.chinese.multipleTerms.some(term =>
      query.includes(term)
    );

    // Check for simultaneous terms
    const hasSimultaneousTerm = this.deviceKeywords.english.simultaneousTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.deviceKeywords.chinese.simultaneousTerms.some(term =>
      query.includes(term)
    );

    // Check for account/login terms
    const hasAccountTerm = this.deviceKeywords.english.accountTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.deviceKeywords.chinese.accountTerms.some(term =>
      query.includes(term)
    );

    // Core pattern: (device term) AND (multiple OR simultaneous term) AND (account/login term OR implicit login context)
    // Note: "log in" or "login" implies account context, so we don't always need explicit "account" term
    const hasLoginContext = queryLower.includes('log in') || queryLower.includes('login') || queryLower.includes('logged in') || 
                            queryLower.includes('sign in') || queryLower.includes('signed in') ||
                            query.includes('登录') || query.includes('登入') || query.includes('登陆');
    
    const corePattern = hasDeviceTerm && (hasMultipleTerm || hasSimultaneousTerm) && (hasAccountTerm || hasLoginContext);

    // Strong pattern: "multiple devices" + "at the same time" + (account OR login context)
    const strongPattern = (
      (hasMultipleTerm || queryLower.includes('multiple')) &&
      (hasSimultaneousTerm || queryLower.includes('same time') || queryLower.includes('at once') || queryLower.includes('simultaneously')) &&
      (hasAccountTerm || hasLoginContext) &&
      hasDeviceTerm
    );

    // Chinese patterns - also check for login context
    const chineseHasLoginContext = query.includes('登录') || query.includes('登入') || query.includes('登陆') || query.includes('使用');
    const chinesePattern = (
      (this.deviceKeywords.chinese.deviceTerms.some(term => query.includes(term))) &&
      (this.deviceKeywords.chinese.multipleTerms.some(term => query.includes(term)) || 
       this.deviceKeywords.chinese.simultaneousTerms.some(term => query.includes(term))) &&
      (this.deviceKeywords.chinese.accountTerms.some(term => query.includes(term)) || chineseHasLoginContext)
    );

    // "Can I" or "Is it possible" patterns with devices
    const questionPattern = (
      (this.deviceKeywords.english.questionTerms.some(term => queryLower.includes(term.toLowerCase())) ||
       this.deviceKeywords.chinese.questionTerms.some(term => query.includes(term))) &&
      hasDeviceTerm &&
      (hasMultipleTerm || hasSimultaneousTerm) &&
      (hasAccountTerm || hasLoginContext)
    );

    // Simple but strong patterns that should definitely match
    const simpleMultipleDevicesPattern = (
      (queryLower.includes('multiple') && queryLower.includes('device')) ||
      (queryLower.includes('more than one') && queryLower.includes('device')) ||
      (query.includes('多台设备') || query.includes('多个设备') || query.includes('几台设备'))
    );
    
    const simpleSimultaneousDevicesPattern = (
      (queryLower.includes('same time') || queryLower.includes('at once') || queryLower.includes('simultaneously')) &&
      hasDeviceTerm &&
      (hasLoginContext || hasAccountTerm)
    );

    if (corePattern || strongPattern || chinesePattern || questionPattern || 
        (simpleMultipleDevicesPattern && (hasLoginContext || hasAccountTerm)) ||
        simpleSimultaneousDevicesPattern) {
      console.log('🎯 Multiple Devices Matcher: Multiple devices query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for multiple devices queries
   */
  findMatch(query, faqs) {
    if (!this.isMultipleDevicesQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Multiple Devices Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ || faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Multiple Devices FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_multiple_devices_match',
          reason: 'Multiple devices query detected'
        };
      }

      // Check by question content
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isMultipleDevicesFAQ = (
        (faqLower.includes('multiple devices') && 
         (faqLower.includes('same time') || faqLower.includes('at the same time') || faqLower.includes('simultaneously'))) ||
        (faqZh.includes('多台设备') && faqZh.includes('同时'))
      );

      if (isMultipleDevicesFAQ) {
        console.log(`✅ Multiple Devices FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_multiple_devices_match',
          reason: 'Multiple devices FAQ pattern matched'
        };
      }

      // Check answer content for multiple devices context - be very specific to avoid false matches
      // Only match if answer contains the exact unique phrase from our target FAQ
      if (faq.answer && 
          faq.answer.includes('the same account can only be logged in on one device at a time') &&
          !faq.answer.includes('Concurrent Logins') && // Exclude "Why can't I log in" FAQ
          !faq.answer.includes('logged in elsewhere')) { // Exclude "logged in elsewhere" FAQ
        console.log(`✅ Multiple Devices FAQ matched by answer content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.97,
          matchType: 'enhanced_multiple_devices_match',
          reason: 'Multiple devices FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Multiple devices query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
    let score = 0;

    // Exact match bonus
    if (queryLower === faqLower) {
      score += 50;
    }

    // Device keyword match
    if (this.deviceKeywords.english.deviceTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Multiple/simultaneous keyword match
    if (this.deviceKeywords.english.multipleTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    ) || this.deviceKeywords.english.simultaneousTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Account/login keyword match
    if (this.deviceKeywords.english.accountTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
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
      
      console.log(`🎯 Multiple Devices Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isMultipleDevicesQuery(query);
  }
}

