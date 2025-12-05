// Enhanced Account Expired/Not Active Matcher - Production Module
// Handles queries about account expiry and inactive accounts
// TARGET: 100% SUCCESS RATE for account expired/not active queries

export default class EnhancedAccountExpiredMatcher {
  constructor() {
    this.targetFAQ = null;
    this.initializeMatcher();
  }

  // Initialize the matcher with FAQ data
  async initializeMatcher() {
    try {
      // Load FAQ data - this will be passed from the server
      this.targetFAQ = {
        questionEn: "My account says it's expired or not active – what should I do?",
        questionZh: "登录时提示我的帐户已过期或未激活，该怎么办？",
        answer: "If you receive a notification that your account has expired or is not active, this typically indicates one of the following:\n•\tSchool Subscription Expiry or New Academic Year: eZhishi Accounts linked to school collective subscriptions are valid for a specific academic year. At the end of the year, existing accounts may expire, and new accounts for the upcoming year will be issued by your school. If your school renews its collective subscription, updated login credentials will be provided once available. In some cases, previous year accounts may be temporarily extended through January or February, but certain features, such as eZhishi Rewards, will be unavailable during this period.\n•\tNo Active Subscription: If neither your school nor you personally have an active subscription, your account will remain inactive. For example, if a previous individual (home) subscription has expired, renewal is required to regain access. You may visit the eZhishi website's subscription page to renew or purchase a new individual subscription.\n\nIf you need further assistance, please take note of the course name, chapter, and any error messages, then contact our customer service via WhatsApp at +65 9012 6012 or email us at service@ecombay.com.",
        category: '账号相关问题'
      };
    } catch (error) {
      console.error('Error initializing enhanced account expired matcher:', error);
    }
  }

  // Check if query contains expired keywords (past tense - account HAS expired)
  hasExpiredKeywords(query) {
    const queryLower = query.toLowerCase();
    
    // Exclude future-tense queries - these should go to expiry date matcher
    const futureTensePatterns = [
      /will.*expire/i,
      /does.*expire/i,
      /is.*going.*to.*expire/i,
      /when.*expire/i,
      /when.*will/i,
      /会过期/i,
      /会到期/i,
      /什么时候过期/i,
      /什么时候到期/i,
      /有效期/i,
      /到期日/i,
      /过期时间/i,
      /expiry.*date/i,
      /expiration.*date/i,
      /validity.*period/i
    ];
    
    // If it's a future-tense query, don't match
    if (futureTensePatterns.some(pattern => pattern.test(queryLower) || pattern.test(query))) {
      return false;
    }
    
    const expiredPatterns = [
      'expired',
      'has expired',
      'is expired',
      'account expired',
      'account has expired',
      'account is expired',
      'my account expired',
      'account says expired',
      'shows as expired',
      'shows expired',
      '显示已过期',
      '已过期',
      '过期了',
      '账号已过期',
      '账户已过期',
      '我的账号过期',
      '我的账户过期',
      '账号过期了',
      '账户过期了'
    ];
    
    for (const pattern of expiredPatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains not active/inactive keywords
  hasNotActiveKeywords(query) {
    const queryLower = query.toLowerCase();
    const notActivePatterns = [
      'not active',
      'not activated',
      'inactive',
      'is not active',
      'account not active',
      'account is not active',
      'account says not active',
      'shows as not active',
      'shows not active',
      '未激活',
      '未激活',
      '不活跃',
      '未激活的',
      '账号未激活',
      '账户未激活',
      '账号未激活',
      '账户未激活',
      '我的账号未激活',
      '我的账户未激活',
      '账号未激活',
      '账户未激活',
      '未激活的账号',
      '未激活的账户'
    ];
    
    for (const pattern of notActivePatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains account keywords
  hasAccountKeywords(query) {
    const queryLower = query.toLowerCase();
    const accountPatterns = [
      'account',
      'my account',
      '账号',
      '账户',
      '帐户',
      '帐号'
    ];
    
    for (const pattern of accountPatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains help/what should I do keywords
  hasHelpKeywords(query) {
    const queryLower = query.toLowerCase();
    const helpPatterns = [
      'what should i do',
      'what to do',
      'what do i do',
      'how to',
      'how do i',
      'help',
      '怎么办',
      '该怎么办',
      '如何',
      '怎样',
      '帮帮我',
      '帮忙',
      '请帮',
      '需要帮助'
    ];
    
    for (const pattern of helpPatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains notification keywords
  hasNotificationKeywords(query) {
    const queryLower = query.toLowerCase();
    const notificationPatterns = [
      'notification',
      'message',
      'says',
      'shows',
      'display',
      '提示',
      '显示',
      '通知',
      '消息',
      '说'
    ];
    
    for (const pattern of notificationPatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Main matching function
  async findMatch(query) {
    try {
      const queryLower = query.toLowerCase().trim();
      const originalQuery = query.trim();
      
      if (!query || query.length === 0) {
        return { success: false };
      }

      // EXCLUDE future-tense queries - these should go to expiry date matcher
      const futureTensePatterns = [
        /will.*expire/i,
        /does.*expire/i,
        /is.*going.*to.*expire/i,
        /when.*expire/i,
        /when.*will/i,
        /会过期/i,
        /会到期/i,
        /什么时候过期/i,
        /什么时候到期/i,
        /过期时间/i,
        /到期时间/i,
        /expiry.*date/i,
        /expiration.*date/i,
        /validity.*period/i,
        /有效期/i,
        /到期日/i
      ];
      
      // If it's a future-tense query about expiry dates, don't match
      if (futureTensePatterns.some(pattern => pattern.test(queryLower) || pattern.test(originalQuery))) {
        return { success: false };
      }

      // HIGH PRIORITY: Exact match check
      if (originalQuery === this.targetFAQ.questionEn || 
          originalQuery === this.targetFAQ.questionZh ||
          queryLower === this.targetFAQ.questionEn.toLowerCase() ||
          originalQuery === this.targetFAQ.questionZh.trim()) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 1.0,
          matchType: 'exact_account_expired'
        };
      }

      // Check for key indicators
      const hasExpired = this.hasExpiredKeywords(query);
      const hasNotActive = this.hasNotActiveKeywords(query);
      const hasAccount = this.hasAccountKeywords(query);
      const hasHelp = this.hasHelpKeywords(query);
      const hasNotification = this.hasNotificationKeywords(query);

      // STRATEGY 1: Both expired AND not active mentioned (highest confidence)
      if ((hasExpired && hasNotActive) && hasAccount) {
        let confidence = 0.98;
        if (hasHelp) confidence += 0.01;
        if (hasNotification) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'expired_and_not_active_high_confidence'
        };
      }

      // STRATEGY 2: Expired mentioned with account
      if (hasExpired && hasAccount) {
        let confidence = 0.95;
        if (hasHelp) confidence += 0.03;
        if (hasNotification) confidence += 0.02;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'account_expired_high_confidence'
        };
      }

      // STRATEGY 3: Not active mentioned with account
      if (hasNotActive && hasAccount) {
        let confidence = 0.95;
        if (hasHelp) confidence += 0.03;
        if (hasNotification) confidence += 0.02;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'account_not_active_high_confidence'
        };
      }

      // STRATEGY 4: Expired mentioned (even without explicit account, if context suggests account)
      if (hasExpired) {
        // Check if it's likely about account (not subscription, etc.)
        const accountContext = /(account|账号|账户|帐户|帐号|login|登录)/i.test(query);
        if (accountContext || hasHelp) {
          let confidence = 0.90;
          if (hasAccount) confidence += 0.05;
          if (hasHelp) confidence += 0.03;
          if (hasNotification) confidence += 0.02;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'expired_with_context'
          };
        }
      }

      // STRATEGY 5: Not active mentioned (even without explicit account)
      if (hasNotActive) {
        // Check if it's likely about account (not activation pending, etc.)
        const accountContext = /(account|账号|账户|帐户|帐号|login|登录)/i.test(query);
        // Exclude payment activation queries
        const isPaymentActivation = /(payment|paid|付款|付费|激活|activate)/i.test(query) && 
                                   !/(expired|过期|not active|未激活)/i.test(query);
        
        if ((accountContext || hasHelp) && !isPaymentActivation) {
          let confidence = 0.90;
          if (hasAccount) confidence += 0.05;
          if (hasHelp) confidence += 0.03;
          if (hasNotification) confidence += 0.02;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'not_active_with_context'
          };
        }
      }

      // STRATEGY 6: Chinese-specific patterns
      // Check for Chinese expired patterns
      const chineseExpiredPatterns = /(过期|已过期|过期了|账号过期|账户过期|账号已过期|账户已过期)/;
      const chineseNotActivePatterns = /(未激活|未激活|账号未激活|账户未激活|账号未激活|账户未激活)/;
      const chineseAccountPatterns = /(账号|账户|帐户|帐号)/;
      const chineseHelpPatterns = /(怎么办|该怎么办|如何|怎样|帮帮我|帮忙)/;
      
      if (chineseExpiredPatterns.test(query) || chineseNotActivePatterns.test(query)) {
        if (chineseAccountPatterns.test(query) || chineseHelpPatterns.test(query)) {
          let confidence = 0.92;
          if (chineseExpiredPatterns.test(query) && chineseNotActivePatterns.test(query)) {
            confidence = 0.98;
          }
          if (chineseHelpPatterns.test(query)) confidence += 0.05;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'chinese_account_expired'
          };
        }
      }

      // STRATEGY 7: Notification + expired/not active
      if (hasNotification && (hasExpired || hasNotActive)) {
        let confidence = 0.88;
        if (hasAccount) confidence += 0.05;
        if (hasHelp) confidence += 0.05;
        if (hasExpired && hasNotActive) confidence += 0.02;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'notification_expired_not_active'
        };
      }

      // STRATEGY 8: Help request with expired/not active
      if (hasHelp && (hasExpired || hasNotActive)) {
        let confidence = 0.85;
        if (hasAccount) confidence += 0.08;
        if (hasNotification) confidence += 0.05;
        if (hasExpired && hasNotActive) confidence += 0.02;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'help_request_expired_not_active'
        };
      }

      // No match found
      return { success: false };
      
    } catch (error) {
      console.error('Error in Enhanced Account Expired Matcher:', error);
      return { success: false, error: error.message };
    }
  }

  // Load target FAQ from FAQ array (called by server)
  loadTargetFAQ(faqs) {
    try {
      const target = faqs.find(faq => 
        faq.questionEn && 
        faq.questionEn.includes("expired or not active") &&
        faq.questionEn.includes("what should I do")
      );
      
      if (target) {
        this.targetFAQ = target;
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error loading target FAQ:', error);
      return false;
    }
  }
}

