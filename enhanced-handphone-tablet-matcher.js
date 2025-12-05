/**
 * Enhanced Handphone/Tablet/iPad Access Matcher
 * 
 * Specialized matcher for "Can I use handphone or tablet/iPad to access my eZhishi account?" FAQ
 * Handles queries about accessing eZhishi on mobile devices, tablets, iPads, and phones.
 */

export default class EnhancedHandphoneTabletMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "Can I use handphone or tablet/iPad to access my eZhishi account?";
    this.targetFAQZh = "可以在手机或平板上学习吗？";
  }

  /**
   * Check if query is about handphone/tablet/iPad access
   */
  isHandphoneTabletQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Negative patterns - exclude queries that are clearly about other things
    // These must be checked FIRST to avoid false matches
    const negativePatterns = [
      /browser.*requirement/i,
      /system.*requirement/i,
      /recommended.*browser/i,
      /which.*browser/i,
      /what.*browser/i,
      /浏览器.*要求/i,
      /系统.*要求/i,
      /推荐.*浏览器/i,
      /哪些.*浏览器/i,
      /mobile.*app.*download/i,
      /download.*app/i,
      /应用程序/i,
      /application/i,
      /app store/i,
      /play store/i,
      /下载.*应用/i,
      /what.*are.*the.*recommended/i,
      /使用.*eZhishi.*推荐/i,
      /推荐.*使用/i
    ];

    const hasNegativePattern = negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );

    if (hasNegativePattern) {
      return false;
    }

    // Device keywords - English (specific to mobile/tablet devices)
    const deviceTermsEn = [
      'handphone',
      'hand phone',
      'hand-phone',
      'mobile phone',
      'mobile',
      'phone',
      'smartphone',
      'tablet',
      'ipad',
      'pad',
      'mobile device',
      'mobile devices'
    ];

    // Device keywords - Chinese
    const deviceTermsZh = [
      '手机',
      '平板',
      'iPad',
      '移动设备',
      '移動裝置'
    ];

    // Access/use keywords - English
    const accessTermsEn = [
      'access',
      'use',
      'using',
      'login',
      'log in',
      'can i',
      'is it possible',
      'does',
      'work',
      'works',
      'accessible',
      'available',
      'compatible',
      'study',
      'learn',
      'learning',
      'on my',
      'on a',
      'from my',
      'from a'
    ];

    // Access/use keywords - Chinese
    const accessTermsZh = [
      '可以',
      '能用',
      '使用',
      '访问',
      '訪問',
      '登录',
      '登錄',
      '学习',
      '學習',
      '能用',
      '支持',
      '支援',
      '兼容',
      '上学习',
      '上學習',
      '上访问',
      '上訪問'
    ];

    // Platform terms (optional for this FAQ)
    const platformTerms = [
      'ezhishi',
      'ezhi shi',
      '知识网',
      '知識網',
      'account'
    ];

    // Check for device terms
    const hasDeviceTermEn = deviceTermsEn.some(term => 
      queryLower.includes(term.toLowerCase())
    );

    const hasDeviceTermZh = deviceTermsZh.some(term => 
      originalQuery.includes(term)
    );

    if (!hasDeviceTermEn && !hasDeviceTermZh) {
      return false;
    }

    // Strong positive patterns for English - more flexible with articles and word order
    // Special handling for iPad queries
    const ipadPatterns = [
      /\bipad\b.*\b(access|use|login|work|works|available|accessible|compatible)\b/i,
      /\b(access|use|login|work|works|available|accessible|compatible).*\bipad\b/i,
      /\bcan\s+i\s+(use|access).*\bipad\b/i,
      /\bcan\s+i\s+(use|access)\s+(an\s+)?ipad/i,
      /\bon\s+(my\s+|an\s+)?ipad/i,
      /\bdoes\s+.*\bwork.*\bipad/i,
      /\bis\s+.*\b(accessible|available|compatible).*\bipad/i
    ];
    
    const strongEnPatterns = [
      ...ipadPatterns,
      /can\s+i\s+use\s+(an\s+|my\s+|a\s+)?(handphone|phone|mobile|tablet)/i,
      /can\s+i\s+access.*(on\s+)?(my\s+|a\s+)?(handphone|phone|mobile|tablet)/i,
      /(handphone|phone|mobile|tablet).*(access|use|login)/i,
      /access.*(handphone|phone|mobile|tablet)/i,
      /use.*(an\s+|my\s+|a\s+)?(handphone|phone|mobile|tablet)/i,
      /does.*(ezhishi|work).*(handphone|phone|mobile|tablet)/i,
      /(handphone|phone|mobile|tablet).*(accessible|available|work|works)/i,
      /(accessible|available|work|works).*(handphone|phone|mobile|tablet)/i,
      /is.*(ezhishi|it).*(accessible|available).*(handphone|phone|mobile|tablet)/i,
      /on\s+(my\s+|a\s+)?(handphone|phone|mobile|tablet)/i,
      /(handphone|phone|mobile|tablet).*to\s+access/i,
      /compatible.*(handphone|phone|mobile|tablet)/i,
      /(handphone|phone|mobile|tablet).*compatible/i
    ];

    // Strong positive patterns for Chinese - more flexible patterns
    // Very permissive patterns for Chinese queries
    const strongZhPatterns = [
      /(可以|能用).*(用|在)?(手机|平板|iPad).*(访问|登录|学习|使用)/i,
      /(可以|能用).*(用|在)?(手机|平板|iPad)/i,
      /(手机|平板|iPad).*(可以|能用).*(访问|登录|学习|使用)/i,
      /(手机|平板|iPad).*(访问|登录|学习|使用)/i,
      /在(手机|平板|iPad).*(上|中).*(学习|访问|使用)/i,
      /(手机|平板|iPad).*(上|中).*(学习|访问|使用)/i,
      /可以用(手机|平板|iPad)/i,
      /能用(手机|平板|iPad)/i,
      /(手机|平板|iPad).*(能|可以)/i,
      /eZhishi.*(支持|支援).*(手机|平板|iPad)/i,
      /(手机|平板|iPad).*(支持|支援)/i,
      /(手机|平板|iPad).*eZhishi/i,
      /(手机|平板|iPad).*访问/i,
      /(手机|平板|iPad).*登录/i,
      /(手机|平板|iPad).*学习/i,
      /(手机|平板|iPad).*使用/i
    ];

    const matchesStrongEn = strongEnPatterns.some(pattern => pattern.test(queryLower));
    const matchesStrongZh = strongZhPatterns.some(pattern => pattern.test(originalQuery));

    if (matchesStrongEn || matchesStrongZh) {
      return true;
    }

    // If we have device terms and passed negative patterns, this is very likely a handphone/tablet query
    // Be very permissive - the presence of device terms with no browser requirement keywords is sufficient
    return true;
  }

  /**
   * Match query to the handphone/tablet/iPad access FAQ
   */
  match(query, faqs) {
    if (!this.isHandphoneTabletQuery(query)) {
      return null;
    }

    // Find the target FAQ
    const targetFAQ = faqs.find(
      faq => 
        faq.questionEn === this.targetFAQ ||
        faq.questionZh === this.targetFAQZh
    );

    if (!targetFAQ) {
      return null;
    }

    const queryLower = query.toLowerCase();
    const originalQuery = query;

    // Calculate confidence based on how specific the match is
    let confidence = 0.85; // Base confidence

    // Higher confidence for direct matches
    if (
      queryLower.includes('handphone') ||
      queryLower.includes('tablet') ||
      queryLower.includes('ipad') ||
      originalQuery.includes('手机') ||
      originalQuery.includes('平板') ||
      originalQuery.includes('iPad')
    ) {
      confidence = 0.95;
    }

    // Very high confidence for exact question matches
    if (
      queryLower.includes('can i use handphone or tablet/ipad') ||
      originalQuery.includes('可以在手机或平板上学习吗')
    ) {
      confidence = 0.99;
    }

    return {
      faq: targetFAQ,
      confidence: confidence,
      matchType: 'enhanced_handphone_tablet_match',
      reason: 'Handphone/tablet/iPad access query detected'
    };
  }
}

