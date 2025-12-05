/**
 * Enhanced Browser/System Requirements Matcher
 * 
 * Specialized matcher for "What are the recommended browsers or system requirements for using eZhishi?" FAQ
 * Handles queries about browsers, system requirements, device compatibility, technical requirements, etc.
 */

export default class EnhancedBrowserRequirementsMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "What are the recommended browsers or system requirements for using eZhishi?";
    this.targetFAQZh = "使用 eZhishi 平台推荐使用哪些浏览器或设备要求？";

    // Browser/system requirements related keywords and patterns
    this.keywords = {
      english: {
        browserTerms: [
          'browser',
          'browsers',
          'chrome',
          'safari',
          'edge',
          'firefox',
          'internet explorer',
          'ie',
          'opera',
          'web browser',
          'web browsers'
        ],
        systemTerms: [
          'system',
          'systems',
          'requirements',
          'requirement',
          'specs',
          'specifications',
          'spec',
          'configuration',
          'config',
          'setup',
          'settings'
        ],
        deviceTerms: [
          'device',
          'devices',
          'computer',
          'pc',
          'laptop',
          'tablet',
          'smartphone',
          'phone',
          'mobile',
          'hardware',
          'equipment',
          'machine'
        ],
        compatibilityTerms: [
          'compatible',
          'compatibility',
          'support',
          'supported',
          'supports',
          'works',
          'work',
          'working',
          'run',
          'runs',
          'running',
          'operate',
          'operates',
          'operating'
        ],
        technicalTerms: [
          'technical',
          'tech',
          'technology',
          'platform',
          'platforms',
          'software',
          'os',
          'operating system',
          'operating systems',
          'windows',
          'macos',
          'mac',
          'ios',
          'android',
          'linux'
        ],
        recommendationTerms: [
          'recommended',
          'recommend',
          'recommendation',
          'recommendations',
          'suggest',
          'suggested',
          'suggestion',
          'best',
          'preferred',
          'prefer',
          'should',
          'need',
          'needed',
          'required',
          'require',
          'requires',
          'minimum',
          'min',
          'optimal',
          'optimum'
        ],
        questionTerms: [
          'what',
          'which',
          'how',
          'can',
          'does',
          'do',
          'are',
          'is'
        ]
      },
      chinese: {
        browserTerms: [
          '浏览器',
          '瀏覽器',
          'chrome',
          'safari',
          'edge',
          '火狐',
          'ie'
        ],
        systemTerms: [
          '系统',
          '系統',
          '要求',
          '需求',
          '规格',
          '規格',
          '配置',
          '设置',
          '設置',
          '设定',
          '設定'
        ],
        deviceTerms: [
          '设备',
          '設備',
          '电脑',
          '電腦',
          '计算机',
          '計算機',
          '笔记本',
          '筆記本',
          '平板',
          '手机',
          '手機',
          '硬件',
          '硬件',
          '机器',
          '機器'
        ],
        compatibilityTerms: [
          '兼容',
          '兼容性',
          '支持',
          '支援',
          '可用',
          '能用',
          '可以',
          '能用',
          '运行',
          '運行',
          '操作'
        ],
        technicalTerms: [
          '技术',
          '技術',
          '平台',
          '软件',
          '軟件',
          '操作系统',
          '操作系統',
          'windows',
          'macos',
          'mac',
          'ios',
          'android'
        ],
        recommendationTerms: [
          '推荐',
          '推薦',
          '建议',
          '建議',
          '最好',
          '应该',
          '應該',
          '需要',
          '要求',
          '最低',
          '最优',
          '最優'
        ],
        questionTerms: [
          '什么',
          '什麼',
          '哪些',
          '哪个',
          '哪個',
          '如何',
          '怎么',
          '怎麼',
          '怎样',
          '怎樣',
          '可以',
          '能',
          '是否'
        ]
      }
    };
  }

  /**
   * Normalize common typos
   */
  normalizeTypos(query) {
    return query
      .replace(/\bbrower\b/gi, 'browser')
      .replace(/\bbrowers\b/gi, 'browsers')
      .replace(/\bsytem\b/gi, 'system')
      .replace(/\bsytems\b/gi, 'systems')
      .replace(/\brequriement\b/gi, 'requirement')
      .replace(/\brequriements\b/gi, 'requirements')
      .replace(/\brequirment\b/gi, 'requirement')
      .replace(/\brequirments\b/gi, 'requirements')
      .replace(/\bcompatiblity\b/gi, 'compatibility')
      .replace(/\bcompatable\b/gi, 'compatible');
  }

  /**
   * Check if query is about browser/system requirements
   */
  isBrowserRequirementsQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const originalQuery = query;
    const normalizedQuery = this.normalizeTypos(query);
    const queryLower = normalizedQuery.toLowerCase();

    // Check for browser terms
    const hasBrowserTerm = this.keywords.english.browserTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.browserTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for system/requirements terms
    const hasSystemTerm = this.keywords.english.systemTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.systemTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for device terms
    const hasDeviceTerm = this.keywords.english.deviceTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.deviceTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for compatibility terms
    const hasCompatibilityTerm = this.keywords.english.compatibilityTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.compatibilityTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for technical terms
    const hasTechnicalTerm = this.keywords.english.technicalTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.technicalTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for recommendation terms
    const hasRecommendationTerm = this.keywords.english.recommendationTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.recommendationTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for question terms
    const hasQuestionTerm = this.keywords.english.questionTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.questionTerms.some(term =>
      originalQuery.includes(term)
    );

    // Core patterns:
    // 1. (what/which) + (browser/browsers) + (work/supported/compatible/recommended)
    const browserPattern1 = hasBrowserTerm && (hasCompatibilityTerm || hasRecommendationTerm || hasQuestionTerm);
    
    // 2. (what/which) + (browser/browsers) + (can/do) + (use/use for)
    const browserPattern2 = hasBrowserTerm && hasQuestionTerm && (
      queryLower.includes('can') || queryLower.includes('do') || queryLower.includes('use') ||
      originalQuery.includes('可以') || originalQuery.includes('能用')
    );

    // 3. (what) + (system/device/technical) + (requirements/specs)
    const systemPattern1 = (hasSystemTerm || hasDeviceTerm || hasTechnicalTerm) && 
                          (hasSystemTerm || queryLower.includes('requirement') || queryLower.includes('spec') ||
                           originalQuery.includes('要求') || originalQuery.includes('需求'));

    // 4. (what) + (are/is) + (the) + (browser/system/device/technical) + (requirements)
    const systemPattern2 = hasQuestionTerm && (hasBrowserTerm || hasSystemTerm || hasDeviceTerm || hasTechnicalTerm) &&
                          (hasSystemTerm || hasRecommendationTerm);

    // 5. (which) + (browsers/devices/systems) + (are) + (supported/compatible)
    const compatibilityPattern = hasQuestionTerm && (hasBrowserTerm || hasDeviceTerm || hasTechnicalTerm) && 
                                hasCompatibilityTerm;

    // 6. (can) + (I/you) + (use) + (chrome/safari/edge/browser) + (with/for)
    const useBrowserPattern = (queryLower.includes('can') || originalQuery.includes('可以') || originalQuery.includes('能用')) &&
                             (hasBrowserTerm || queryLower.includes('chrome') || queryLower.includes('safari') || 
                              queryLower.includes('edge') || queryLower.includes('firefox'));

    // 7. (does) + (ezhishi) + (work) + (on) + (chrome/safari/windows/mac)
    const workOnPattern = (queryLower.includes('does') || queryLower.includes('do') || originalQuery.includes('可以')) &&
                         (queryLower.includes('work') || queryLower.includes('run') || originalQuery.includes('运行') || originalQuery.includes('運行')) &&
                         (hasBrowserTerm || hasTechnicalTerm || hasDeviceTerm);

    // 8. (what) + (browser/device/system) + (should) + (I/you) + (use)
    const shouldUsePattern = hasQuestionTerm && (hasBrowserTerm || hasDeviceTerm || hasSystemTerm) &&
                            (queryLower.includes('should') || queryLower.includes('need') || 
                             originalQuery.includes('应该') || originalQuery.includes('應該') || originalQuery.includes('需要'));

    // 9. (what) + (are/is) + (the) + (minimum/recommended) + (requirements/specs)
    const minReqPattern = hasQuestionTerm && hasRecommendationTerm && hasSystemTerm;

    // 10. (what) + (software/hardware/equipment) + (do/does) + (I/you) + (need)
    const needSoftwarePattern = hasQuestionTerm && (hasTechnicalTerm || hasDeviceTerm) &&
                               (queryLower.includes('need') || queryLower.includes('require') ||
                                originalQuery.includes('需要') || originalQuery.includes('要求'));

    // Chinese specific patterns
    const chineseBrowserPattern = this.keywords.chinese.browserTerms.some(term => originalQuery.includes(term)) &&
                                 (this.keywords.chinese.compatibilityTerms.some(term => originalQuery.includes(term)) ||
                                  this.keywords.chinese.recommendationTerms.some(term => originalQuery.includes(term)) ||
                                  this.keywords.chinese.questionTerms.some(term => originalQuery.includes(term)));

    const chineseSystemPattern = (this.keywords.chinese.systemTerms.some(term => originalQuery.includes(term)) ||
                                this.keywords.chinese.deviceTerms.some(term => originalQuery.includes(term)) ||
                                this.keywords.chinese.technicalTerms.some(term => originalQuery.includes(term))) &&
                               (this.keywords.chinese.systemTerms.some(term => originalQuery.includes(term)) ||
                                this.keywords.chinese.recommendationTerms.some(term => originalQuery.includes(term)));

    // Exact phrase matches
    const exactPhrasePattern = (
      queryLower.includes('what are the recommended browsers') ||
      queryLower.includes('what browsers work with') ||
      queryLower.includes('what are the system requirements') ||
      queryLower.includes('which browsers are supported') ||
      queryLower.includes('what browsers can i use') ||
      queryLower.includes('what are the browser requirements') ||
      queryLower.includes('what system requirements do i need') ||
      queryLower.includes('what devices are compatible') ||
      queryLower.includes('can i use chrome with') ||
      queryLower.includes('does ezhishi work on safari') ||
      queryLower.includes('what operating systems are supported') ||
      queryLower.includes('what are the technical requirements') ||
      queryLower.includes('what browser should i use') ||
      queryLower.includes('what are the device requirements') ||
      queryLower.includes('what are the minimum system requirements') ||
      queryLower.includes('what browsers are recommended') ||
      queryLower.includes('what are the system specs needed') ||
      queryLower.includes('what are the platform requirements') ||
      queryLower.includes('what are the hardware requirements') ||
      queryLower.includes('what software do i need to run') ||
      originalQuery.includes('推荐使用哪些浏览器') ||
      originalQuery.includes('支持哪些浏览器') ||
      originalQuery.includes('系统要求是什么') ||
      originalQuery.includes('需要什么浏览器') ||
      originalQuery.includes('推荐使用什么浏览器') ||
      originalQuery.includes('什么浏览器可以用') ||
      originalQuery.includes('设备要求是什么') ||
      originalQuery.includes('系统要求是什么') ||
      originalQuery.includes('需要什么设备') ||
      originalQuery.includes('可以用什么浏览器') ||
      originalQuery.includes('支持哪些操作系统') ||
      originalQuery.includes('技术要求是什么') ||
      originalQuery.includes('应该用什么浏览器') ||
      originalQuery.includes('设备兼容性要求') ||
      originalQuery.includes('最低系统要求是什么') ||
      originalQuery.includes('推荐什么浏览器') ||
      originalQuery.includes('需要什么系统配置') ||
      originalQuery.includes('平台要求是什么') ||
      originalQuery.includes('硬件要求是什么') ||
      originalQuery.includes('需要什么软件')
    );

    // More aggressive fallback patterns - if query has key terms, match it
    // Pattern: (browser/system/device/technical) + (question/recommendation/compatibility)
    const aggressivePattern1 = (hasBrowserTerm || hasSystemTerm || hasDeviceTerm || hasTechnicalTerm) &&
                              (hasQuestionTerm || hasRecommendationTerm || hasCompatibilityTerm);
    
    // Pattern: (browser/system/device/technical) + (requirements/specs/supported/compatible)
    const aggressivePattern2 = (hasBrowserTerm || hasSystemTerm || hasDeviceTerm || hasTechnicalTerm) &&
                              (hasSystemTerm || hasCompatibilityTerm || queryLower.includes('requirement') || 
                               queryLower.includes('spec') || queryLower.includes('supported') ||
                               originalQuery.includes('要求') || originalQuery.includes('支持') || 
                               originalQuery.includes('兼容'));

    // Pattern: (what/which) + (browser/system/device/technical)
    const aggressivePattern3 = hasQuestionTerm && (hasBrowserTerm || hasSystemTerm || hasDeviceTerm || hasTechnicalTerm);

    // Pattern: (can/does) + (browser/system/device/technical) + (work/use/support)
    const aggressivePattern4 = (queryLower.includes('can') || queryLower.includes('does') || 
                               originalQuery.includes('可以') || originalQuery.includes('能')) &&
                              (hasBrowserTerm || hasSystemTerm || hasDeviceTerm || hasTechnicalTerm) &&
                              (queryLower.includes('work') || queryLower.includes('use') || 
                               queryLower.includes('support') || originalQuery.includes('运行') || 
                               originalQuery.includes('使用') || originalQuery.includes('支持'));

    // Ultra-aggressive patterns - catch any query with browser/system/device/technical + any relevant term
    // Pattern: browser + (any question word or compatibility word)
    const ultraPattern1 = hasBrowserTerm && (hasQuestionTerm || hasCompatibilityTerm || hasRecommendationTerm ||
                            queryLower.includes('supported') || queryLower.includes('compatible') ||
                            queryLower.includes('work') || queryLower.includes('use') ||
                            originalQuery.includes('支持') || originalQuery.includes('兼容') ||
                            originalQuery.includes('可以') || originalQuery.includes('能用'));

    // Pattern: system/device/technical + requirements/specs
    const ultraPattern2 = (hasSystemTerm || hasDeviceTerm || hasTechnicalTerm) &&
                         (queryLower.includes('requirement') || queryLower.includes('requirements') ||
                          queryLower.includes('spec') || queryLower.includes('specs') ||
                          queryLower.includes('configuration') || queryLower.includes('config') ||
                          originalQuery.includes('要求') || originalQuery.includes('需求') ||
                          originalQuery.includes('规格') || originalQuery.includes('配置'));

    // Pattern: any browser name (chrome, safari, edge) + question/compatibility
    const ultraPattern3 = (queryLower.includes('chrome') || queryLower.includes('safari') || 
                          queryLower.includes('edge') || queryLower.includes('firefox') ||
                          queryLower.includes('opera') || queryLower.includes('internet explorer')) &&
                         (hasQuestionTerm || hasCompatibilityTerm || queryLower.includes('work') ||
                          queryLower.includes('use') || queryLower.includes('support'));

    // Pattern: operating system mention + question/compatibility
    const ultraPattern4 = (queryLower.includes('windows') || queryLower.includes('macos') || 
                          queryLower.includes('mac ') || queryLower.includes('ios') ||
                          queryLower.includes('android') || queryLower.includes('linux') ||
                          queryLower.includes('operating system') || originalQuery.includes('操作系统') ||
                          originalQuery.includes('操作系統')) &&
                         (hasQuestionTerm || hasCompatibilityTerm || queryLower.includes('support') ||
                          queryLower.includes('work') || originalQuery.includes('支持'));

    // Combined pattern check
    if (browserPattern1 || browserPattern2 || systemPattern1 || systemPattern2 || 
        compatibilityPattern || useBrowserPattern || workOnPattern || shouldUsePattern ||
        minReqPattern || needSoftwarePattern || chineseBrowserPattern || chineseSystemPattern ||
        exactPhrasePattern || aggressivePattern1 || aggressivePattern2 || aggressivePattern3 || aggressivePattern4 ||
        ultraPattern1 || ultraPattern2 || ultraPattern3 || ultraPattern4) {
      console.log('🎯 Browser Requirements Matcher: Query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for browser/system requirements queries
   */
  findMatch(query, faqs) {
    // Normalize typos before checking
    const normalizedQuery = this.normalizeTypos(query);
    if (!this.isBrowserRequirementsQuery(normalizedQuery)) {
      return null;
    }

    console.log('🎯 Enhanced Browser Requirements Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ || faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Browser Requirements FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_browser_requirements_match',
          reason: 'Browser/system requirements query detected'
        };
      }

      // Check by question content
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isBrowserRequirementsFAQ = (
        (faqLower.includes('browser') && (faqLower.includes('recommended') || faqLower.includes('system requirements'))) ||
        (faqLower.includes('system requirements') && faqLower.includes('ezhishi')) ||
        (faqLower.includes('browsers') && faqLower.includes('requirements')) ||
        (faqZh.includes('浏览器') && (faqZh.includes('推荐') || faqZh.includes('要求'))) ||
        (faqZh.includes('系统要求') || faqZh.includes('设备要求'))
      );

      if (isBrowserRequirementsFAQ) {
        console.log(`✅ Browser Requirements FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_browser_requirements_match',
          reason: 'Browser/system requirements FAQ pattern matched'
        };
      }

      // Check answer content for browser/system requirements context
      if (faq.answer && 
          ((faq.answer.includes('Google Chrome') || faq.answer.includes('Safari') || faq.answer.includes('Microsoft Edge')) &&
           (faq.answer.includes('Windows') || faq.answer.includes('macOS') || faq.answer.includes('iOS') || faq.answer.includes('Android')) &&
           (faq.answer.includes('browser') || faq.answer.includes('device') || faq.answer.includes('system')))) {
        console.log(`✅ Browser Requirements FAQ matched by answer content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.97,
          matchType: 'enhanced_browser_requirements_match',
          reason: 'Browser/system requirements FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Browser Requirements query detected but no specific FAQ found');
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

    // Key phrase matches
    if (queryLower.includes('browser') && faqLower.includes('browser')) {
      score += 40;
    }

    if (queryLower.includes('system') && faqLower.includes('system')) {
      score += 35;
    }

    if (queryLower.includes('requirement') && faqLower.includes('requirement')) {
      score += 35;
    }

    // Browser keyword match
    if (this.keywords.english.browserTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 30;
    }

    // System keyword match
    if (this.keywords.english.systemTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 25;
    }

    // Compatibility keyword match
    if (this.keywords.english.compatibilityTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 20;
    }

    // Recommendation keyword match
    if (this.keywords.english.recommendationTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 20;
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
      
      console.log(`🎯 Browser Requirements Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isBrowserRequirementsQuery(query);
  }
}

