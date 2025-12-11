/**
 * Enhanced New Device Login Matcher
 * 
 * Specialized matcher for "I changed to a new device. Why can't I log in?" FAQ
 * Handles queries about login issues after changing/switching to a new device
 */

export default class EnhancedNewDeviceLoginMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "I changed to a new device. Why can't I log in?";
    this.targetFAQZh = "我换了新设备，为什么无法登录？";

    // Device change keywords - English
    this.deviceChangeKeywords = {
      english: {
        changeTerms: [
          'changed',
          'change',
          'changing',
          'switched',
          'switch',
          'switching',
          'got',
          'get',
          'new',
          'different',
          'another',
          'replaced',
          'replace',
          'upgraded',
          'upgrade'
        ],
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
          'machine',
          'machines'
        ],
        loginTerms: [
          'log in',
          'login',
          'logged in',
          'sign in',
          'signin',
          'access',
          'accessing',
          'can\'t log in',
          'cannot log in',
          'unable to log in',
          'can\'t login',
          'cannot login',
          'unable to login',
          'login problem',
          'login issue',
          'login error',
          'login failed',
          'login not working'
        ]
      },
      chinese: {
        changeTerms: [
          '换',
          '換',
          '更换',
          '更換',
          '换了',
          '換了',
          '更换了',
          '更換了',
          '新',
          '新的',
          '不同',
          '另一个',
          '另一個'
        ],
        deviceTerms: [
          '设备',
          '設備',
          '装置',
          '裝置',
          '电脑',
          '電腦',
          '计算机',
          '計算機',
          '手机',
          '手機',
          '平板',
          '机器',
          '機器'
        ],
        loginTerms: [
          '登录',
          '登錄',
          '登入',
          '登陆',
          '登陸',
          '无法登录',
          '無法登錄',
          '不能登录',
          '不能登錄',
          '登录不了',
          '登錄不了',
          '登不进去',
          '登不進去',
          '无法登',
          '無法登',
          '不能登',
          '登不上',
          '登不了'
        ]
      }
    };

    // Negative patterns - queries that should NOT match this matcher
    this.negativePatterns = [
      /multiple.*device/i,
      /many.*device/i,
      /several.*device/i,
      /two.*device/i,
      /three.*device/i,
      /同时.*设备/i,
      /同時.*設備/i,
      /多个.*设备/i,
      /多個.*設備/i,
      /same.*time.*device/i,
      /at.*same.*time.*device/i,
      /simultaneous.*device/i,
      /concurrent.*device/i,
      /logged.*in.*elsewhere/i,
      /logged.*out.*elsewhere/i,
      /登出.*别处/i,
      /登出.*別處/i,
      /被登出/i,
      /强制登出/i,
      /強制登出/i
    ];
  }

  /**
   * Check if query is about new device login issue
   */
  isNewDeviceLoginQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for device change terms (English)
    const hasChangeTermEn = this.deviceChangeKeywords.english.changeTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );

    // Check for device change terms (Chinese)
    const hasChangeTermZh = this.deviceChangeKeywords.chinese.changeTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for device terms (English)
    const hasDeviceTermEn = this.deviceChangeKeywords.english.deviceTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );

    // Check for device terms (Chinese)
    const hasDeviceTermZh = this.deviceChangeKeywords.chinese.deviceTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for login terms (English)
    const hasLoginTermEn = this.deviceChangeKeywords.english.loginTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );

    // Check for login terms (Chinese)
    const hasLoginTermZh = this.deviceChangeKeywords.chinese.loginTerms.some(term =>
      originalQuery.includes(term)
    );

    // Core pattern: (change term OR new/different device term) AND device term AND login term
    // Pattern 1: Explicit change + device + login
    const pattern1 = (hasChangeTermEn || hasChangeTermZh) && 
                     (hasDeviceTermEn || hasDeviceTermZh) && 
                     (hasLoginTermEn || hasLoginTermZh);

    // Pattern 2: "new device" + login (implicit change)
    const hasNewDevice = (queryLower.includes('new device') || 
                         queryLower.includes('new computer') ||
                         queryLower.includes('new laptop') ||
                         queryLower.includes('new tablet') ||
                         queryLower.includes('new phone') ||
                         originalQuery.includes('新设备') ||
                         originalQuery.includes('新設備') ||
                         originalQuery.includes('新电脑') ||
                         originalQuery.includes('新電腦'));

    const pattern2 = hasNewDevice && (hasLoginTermEn || hasLoginTermZh);

    // Pattern 3: "changed/switched to" + device + login context
    const hasChangedTo = queryLower.includes('changed to') ||
                        queryLower.includes('switched to') ||
                        queryLower.includes('changed my') ||
                        queryLower.includes('switched my') ||
                        originalQuery.includes('换到') ||
                        originalQuery.includes('換到') ||
                        originalQuery.includes('更换到') ||
                        originalQuery.includes('更換到');

    const pattern3 = hasChangedTo && (hasDeviceTermEn || hasDeviceTermZh) && 
                     (hasLoginTermEn || hasLoginTermZh);

    // Pattern 4: Device + "can't log in" / "无法登录" (implicit change context)
    const hasCantLogin = queryLower.includes("can't log in") ||
                        queryLower.includes("cannot log in") ||
                        queryLower.includes("can't login") ||
                        queryLower.includes("cannot login") ||
                        queryLower.includes("unable to log in") ||
                        queryLower.includes("unable to login") ||
                        queryLower.includes("login not working") ||
                        queryLower.includes("login problem") ||
                        queryLower.includes("login issue") ||
                        queryLower.includes("login error") ||
                        queryLower.includes("login failed") ||
                        originalQuery.includes('无法登录') ||
                        originalQuery.includes('無法登錄') ||
                        originalQuery.includes('不能登录') ||
                        originalQuery.includes('不能登錄') ||
                        originalQuery.includes('登录不了') ||
                        originalQuery.includes('登錄不了') ||
                        originalQuery.includes('登不进去') ||
                        originalQuery.includes('登不進去') ||
                        originalQuery.includes('登不上') ||
                        originalQuery.includes('登不了');

    const pattern4 = (hasDeviceTermEn || hasDeviceTermZh) && hasCantLogin;

    // Pattern 5: "after changing/switching device" + login issue
    const hasAfterChange = queryLower.includes('after changing') ||
                          queryLower.includes('after switching') ||
                          queryLower.includes('after changed') ||
                          queryLower.includes('after switched') ||
                          originalQuery.includes('更换后') ||
                          originalQuery.includes('更換後') ||
                          originalQuery.includes('换了后') ||
                          originalQuery.includes('換了後') ||
                          originalQuery.includes('更换设备后') ||
                          originalQuery.includes('更換設備後');

    const pattern5 = hasAfterChange && (hasLoginTermEn || hasLoginTermZh);

    // Pattern 6: "new device login problem" / "新设备登录问题"
    const hasLoginProblem = queryLower.includes('login problem') ||
                           queryLower.includes('login issue') ||
                           queryLower.includes('login error') ||
                           queryLower.includes('login not working') ||
                           originalQuery.includes('登录问题') ||
                           originalQuery.includes('登錄問題') ||
                           originalQuery.includes('登录问题') ||
                           originalQuery.includes('登錄問題');

    const pattern6 = (hasDeviceTermEn || hasDeviceTermZh) && 
                     (hasChangeTermEn || hasChangeTermZh || hasNewDevice) && 
                     hasLoginProblem;

    // Pattern 7: "changed/switched" + login (device term may be implicit or explicit)
    const hasChangedSwitched = queryLower.includes('changed') ||
                               queryLower.includes('switched') ||
                               queryLower.includes('switching') ||
                               queryLower.includes('got') ||
                               queryLower.includes('get') ||
                               originalQuery.includes('换') ||
                               originalQuery.includes('換') ||
                               originalQuery.includes('更换') ||
                               originalQuery.includes('更換');

    // More flexible: if we have "changed/switched" and login issue, assume device context
    const pattern7 = hasChangedSwitched && (hasLoginTermEn || hasLoginTermZh);

    // Pattern 8: "new" + login + device context (more flexible)
    const hasNew = queryLower.includes('new') || originalQuery.includes('新');
    const pattern8 = hasNew && (hasLoginTermEn || hasLoginTermZh) && 
                     (hasDeviceTermEn || hasDeviceTermZh || queryLower.includes('device') || originalQuery.includes('设备'));

    // Pattern 9: "after changing/switching" + login (very common pattern)
    const hasAfter = queryLower.includes('after') || originalQuery.includes('后') || originalQuery.includes('後');
    const pattern9 = hasAfter && hasChangedSwitched && (hasLoginTermEn || hasLoginTermZh);

    // Pattern 10: Device + login problem/issue (implicit change context)
    const pattern10 = (hasDeviceTermEn || hasDeviceTermZh) && hasLoginProblem;

    // Pattern 11: Very short queries like "new device login problem" or "changed device can't login"
    const hasShortDeviceLogin = (queryLower.includes('device') || originalQuery.includes('设备')) &&
                                (hasCantLogin || hasLoginProblem);

    return pattern1 || pattern2 || pattern3 || pattern4 || pattern5 || pattern6 || pattern7 || pattern8 || pattern9 || pattern10 || hasShortDeviceLogin;
  }

  /**
   * Find matching FAQ for new device login queries
   */
  findMatch(query, faqs) {
    if (!this.isNewDeviceLoginQuery(query)) {
      return null;
    }

    console.log('Enhanced New Device Login Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`New Device Login FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_new_device_login_match',
          reason: 'New device login query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is specifically about "new device" and "can't log in"
      const isNewDeviceLoginFAQ = (
        faqLower.includes('changed to a new device') &&
        faqLower.includes("can't log in")
      ) || (
        faqZh.includes('换了新设备') &&
        (faqZh.includes('无法登录') || faqZh.includes('無法登錄'))
      );

      if (isNewDeviceLoginFAQ) {
        console.log(`New Device Login FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_new_device_login_match',
          reason: 'New device login FAQ pattern matched'
        };
      }

      // Last resort: check answer for unique key phrases
      if (faq.answer && 
          faq.answer.includes('one device at a time') &&
          faq.answer.includes('changed to a new device') &&
          faq.answer.includes('reset the account')) {
        // Double-check it's the right FAQ by checking the question too
        if ((faqLower.includes('new device') || faqZh.includes('新设备')) &&
            (faqLower.includes("can't log in") || faqZh.includes('无法登录'))) {
          console.log(`New Device Login FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_new_device_login_match',
            reason: 'New device login FAQ identified by unique answer content'
          };
        }
      }
    }

    console.log('New device login query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = (faq.questionEn || '').toLowerCase();
    let score = 0;

    // Exact match bonus
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').trim();
    const normalizedFAQ = faqLower.replace(/[.,!?;:]/g, '').trim();
    
    if (normalizedQuery === normalizedFAQ) {
      score += 50;
    }

    // Device change keyword match
    if (this.deviceChangeKeywords.english.changeTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Device term match
    if (this.deviceChangeKeywords.english.deviceTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Login term match
    if (this.deviceChangeKeywords.english.loginTerms.some(term => 
      queryLower.includes(term.toLowerCase())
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
      
      console.log(`🎯 New Device Login Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isNewDeviceLoginQuery(query);
  }
}
