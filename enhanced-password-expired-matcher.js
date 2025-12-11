// Enhanced Password Expired Matcher - Production Module
// Handles queries about password expiration (not account expiration)
// TARGET: 100% SUCCESS RATE for password expired queries
// Target FAQ: "My daughter's ezhishi password is expired"

export default class EnhancedPasswordExpiredMatcher {
  constructor() {
    this.targetFAQ = null;
  }

  // Load target FAQ from FAQs array
  loadTargetFAQ(faqs) {
    try {
      this.targetFAQ = faqs.find(f => 
        f.questionEn === "My daughter's ezhishi password is expired" ||
        f.questionZh === "你好，我女儿的eZhishi密码过期了。"
      );
      
      if (!this.targetFAQ) {
        console.error('❌ Password expired FAQ not found in FAQs');
      } else {
        console.log(`✅ Password expired FAQ loaded: "${this.targetFAQ.questionEn}"`);
      }
    } catch (error) {
      console.error('Error loading password expired FAQ:', error);
    }
  }

  // Check if query contains password expired keywords
  hasPasswordExpiredKeywords(query) {
    const queryLower = query.toLowerCase().trim();
    const originalQuery = query.trim();
    
    // Password expired patterns - English (more flexible, handles with/without ezhishi)
    // Order matters: more specific patterns first, then broader ones
    const passwordExpiredPatternsEn = [
      // Most specific: family member + ezhishi + password + expired
      /(my|my )?(daughter|son|child|kid|children).*ezhishi.*password.*(is|has|was)?.*expired/i,
      /(daughter|son|child|kid|children).*ezhishi.*password.*(is|has|was)?.*expired/i,
      /ezhishi.*password.*(is|has|was)?.*expired/i,
      // Family member + password + expired (without ezhishi)
      /(my|my )?(daughter|son|child|kid|children).*password.*(is|has|was)?.*expired/i,
      /(daughter|son|child|kid|children).*password.*(is|has|was)?.*expired/i,
      // General password expired patterns
      /password.*(is|has|was)?.*expired/i,
      /expired.*password/i,
      /my.*password.*(is|has|was)?.*expired/i
    ];
    
    // Password expired patterns - Chinese (more comprehensive)
    // Order matters: more specific patterns first
    const passwordExpiredPatternsZh = [
      // Most specific: 你好 + 我 + family member + ezhishi + 密码 + 过期
      /你好.*我.*(女儿|儿子|孩子|小孩).*ezhishi.*密码.*(已)?过期/i,
      /你好.*我.*(女儿|儿子|孩子|小孩).*密码.*(已)?过期/i,
      // Family member + ezhishi + 密码 + 过期
      /(女儿|儿子|孩子|小孩).*ezhishi.*密码.*(已)?过期/i,
      /我.*(女儿|儿子|孩子|小孩).*ezhishi.*密码.*(已)?过期/i,
      // Family member + 密码 + 过期 (without ezhishi)
      /(女儿|儿子|孩子|小孩).*密码.*(已)?过期/i,
      /我.*(女儿|儿子|孩子|小孩).*密码.*(已)?过期/i,
      // ezhishi + 密码 + 过期
      /ezhishi.*密码.*(已)?过期/i,
      // General 密码 + 过期 patterns
      /密码.*(已)?过期/i,
      /过期.*密码/i,
      /我.*密码.*(已)?过期/i
    ];
    
    // Check English patterns
    for (const pattern of passwordExpiredPatternsEn) {
      if (pattern.test(queryLower) || pattern.test(originalQuery)) {
        return true;
      }
    }
    
    // Check Chinese patterns
    for (const pattern of passwordExpiredPatternsZh) {
      if (pattern.test(originalQuery)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains family member keywords
  hasFamilyMemberKeywords(query) {
    const queryLower = query.toLowerCase();
    const originalQuery = query;
    
    const familyMemberPatterns = [
      /(my|my )?(daughter|son|child|kid|children|女儿|儿子|孩子|小孩)/i,
      /(daughter|son|child|kid|children|女儿|儿子|孩子|小孩).*(password|密码)/i
    ];
    
    return familyMemberPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
  }

  // Check if query is about password (not account)
  isPasswordQuery(query) {
    const queryLower = query.toLowerCase();
    const originalQuery = query;
    
    // Must have password keyword
    const hasPassword = /password|密码/.test(queryLower) || /密码/.test(originalQuery);
    
    // Should NOT have account keywords (unless it's clearly about password)
    const hasAccount = /account|账号|账户|帐户|帐号/.test(queryLower) || 
                       /账号|账户|帐户|帐号/.test(originalQuery);
    
    // If it has password AND expired, it's about password expiration
    const hasExpired = /expired|过期|已过期|过期了/.test(queryLower) || 
                       /过期|已过期|过期了/.test(originalQuery);
    
    // If it has password and expired, prioritize password expired
    if (hasPassword && hasExpired) {
      return true;
    }
    
    // If it has password but no account, it's about password
    if (hasPassword && !hasAccount) {
      return true;
    }
    
    // If it has both password and account, but also has family member, it's likely password expired
    if (hasPassword && hasAccount && this.hasFamilyMemberKeywords(query)) {
      return true;
    }
    
    return false;
  }

  // Exclude queries that should go to other matchers
  shouldExclude(query) {
    const queryLower = query.toLowerCase();
    const originalQuery = query;
    
    // Exclude account expired queries (without password mention)
    const isAccountExpired = /account.*expired|账号.*过期|账户.*过期/.test(queryLower) ||
                            /账号.*过期|账户.*过期/.test(originalQuery);
    const hasPassword = /password|密码/.test(queryLower) || /密码/.test(originalQuery);
    
    if (isAccountExpired && !hasPassword) {
      return true;
    }
    
    // Exclude expiry date queries (future tense)
    const isExpiryDateQuery = /when.*expire|expiry.*date|expiration.*date|有效期|到期日|过期时间/.test(queryLower) ||
                              /有效期|到期日|过期时间|什么时候过期/.test(originalQuery);
    
    if (isExpiryDateQuery) {
      return true;
    }
    
    // Exclude password reset queries (forgot password)
    const isPasswordReset = /forgot.*password|忘记.*密码|重置.*密码|reset.*password/.test(queryLower) ||
                            /忘记.*密码|重置.*密码/.test(originalQuery);
    
    if (isPasswordReset && !/expired|过期/.test(queryLower) && !/过期/.test(originalQuery)) {
      return true;
    }
    
    return false;
  }

  // Main matching function
  async findMatch(query, faqs) {
    try {
      if (!query || query.length === 0) {
        return { success: false };
      }

      // Load target FAQ if not loaded
      if (!this.targetFAQ) {
        this.loadTargetFAQ(faqs);
      }

      if (!this.targetFAQ) {
        return { success: false };
      }

      const queryLower = query.toLowerCase().trim();
      const originalQuery = query.trim();

      // Exclude queries that should go to other matchers
      if (this.shouldExclude(query)) {
        return { success: false };
      }

      // HIGH PRIORITY: Exact match check
      if (originalQuery === this.targetFAQ.questionEn || 
          originalQuery === this.targetFAQ.questionZh ||
          queryLower === this.targetFAQ.questionEn.toLowerCase()) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 1.0,
          matchType: 'exact_password_expired'
        };
      }

      // Check for password expired keywords
      const hasPasswordExpired = this.hasPasswordExpiredKeywords(query);
      const hasFamilyMember = this.hasFamilyMemberKeywords(query);
      const isPasswordQuery = this.isPasswordQuery(query);

      // STRATEGY 1: Password expired with family member (highest confidence)
      if (hasPasswordExpired && hasFamilyMember) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.99,
          matchType: 'password_expired_with_family_member'
        };
      }

      // STRATEGY 2: Password expired (even without explicit family member or ezhishi)
      // This catches queries like "My daughter's password is expired" (without ezhishi)
      if (hasPasswordExpired && isPasswordQuery) {
        let confidence = 0.95;
        // Increase confidence if it has family member
        if (hasFamilyMember) confidence = 0.98;
        // Increase confidence if it has help keywords
        const hasHelp = /(what|how|help|please|怎么办|怎么|如何|请|需要帮助|能帮我)/i.test(queryLower) ||
                        /怎么办|怎么|如何|请|需要帮助|能帮我/.test(originalQuery);
        if (hasHelp) confidence = Math.max(confidence, 0.97);
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: confidence,
          matchType: 'password_expired_detected'
        };
      }
      
      // STRATEGY 2a: Password + expired (broader match for queries without explicit "password expired" phrase)
      // Handles cases like "My daughter's password expired" (without "is" or "has")
      const hasPasswordWord2 = /password|密码/.test(queryLower) || /密码/.test(originalQuery);
      const hasExpiredWord2 = /expired|过期|已过期|过期了/.test(queryLower) || 
                              /过期|已过期|过期了/.test(originalQuery);
      const hasFamilyOrHelp = hasFamilyMember || 
                              /(what|how|help|please|怎么办|怎么|如何|请|需要帮助|能帮我)/i.test(queryLower) ||
                              /怎么办|怎么|如何|请|需要帮助|能帮我/.test(originalQuery);
      
      if (hasPasswordWord2 && hasExpiredWord2 && hasFamilyOrHelp && isPasswordQuery) {
        let confidence = 0.92;
        if (hasFamilyMember) confidence = 0.96;
        const hasHelp = /(what|how|help|please|怎么办|怎么|如何|请|需要帮助|能帮我)/i.test(queryLower) ||
                        /怎么办|怎么|如何|请|需要帮助|能帮我/.test(originalQuery);
        if (hasHelp) confidence = Math.max(confidence, 0.95);
        if (hasFamilyMember && hasHelp) confidence = 0.98;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: confidence,
          matchType: 'password_expired_broad_detected'
        };
      }

      // STRATEGY 3: Password + expired keywords (broader match - handles queries without "ezhishi")
      const hasPasswordWord = /password|密码/.test(queryLower) || /密码/.test(originalQuery);
      const hasExpiredWord = /expired|过期|已过期|过期了/.test(queryLower) || 
                             /过期|已过期|过期了/.test(originalQuery);
      
      // Check if it's likely about password (not account) - even without explicit "ezhishi"
      const isLikelyPasswordQuery = (
        hasPasswordWord && hasExpiredWord &&
        // Has family member OR help keywords (suggests password issue, not account)
        (hasFamilyMember || /(what|how|help|please|怎么办|怎么|如何|请|需要帮助|能帮我)/i.test(queryLower) ||
         /怎么办|怎么|如何|请|需要帮助|能帮我/.test(originalQuery))
      );
      
      if (isLikelyPasswordQuery) {
        // Check for help keywords to increase confidence
        const hasHelp = /(what|how|help|please|怎么办|怎么|如何|请|需要帮助|能帮我)/i.test(queryLower) ||
                        /怎么办|怎么|如何|请|需要帮助|能帮我/.test(originalQuery);
        
        let confidence = 0.90;
        if (hasHelp) confidence = 0.95;
        if (hasFamilyMember) confidence = 0.98;
        // If it has both family member and help, it's very likely password expired
        if (hasFamilyMember && hasHelp) confidence = 0.99;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: confidence,
          matchType: 'password_expired_broad_match'
        };
      }

      // STRATEGY 4: Chinese-specific patterns (more comprehensive)
      const isChinesePasswordExpired = (
        /密码.*过期|过期.*密码/.test(originalQuery) &&
        !/账号.*过期|账户.*过期/.test(originalQuery) &&
        !/什么时候过期|过期时间|到期日|有效期/.test(originalQuery)
      );
      
      // Also check for Chinese queries with family member + password + expired
      const isChineseFamilyPasswordExpired = (
        /(女儿|儿子|孩子|小孩).*密码/.test(originalQuery) &&
        /过期/.test(originalQuery) &&
        !/账号.*过期|账户.*过期/.test(originalQuery)
      );
      
      if (isChinesePasswordExpired || isChineseFamilyPasswordExpired) {
        const hasHelp = /怎么办|怎么|如何|请|需要帮助|能帮我|该怎么做|如何解决/.test(originalQuery);
        const hasFamilyMember = /(女儿|儿子|孩子|小孩)/.test(originalQuery);
        const hasEzhishi = /ezhishi|eZhishi/.test(originalQuery);
        
        let confidence = 0.90;
        if (hasHelp) confidence = 0.95;
        if (hasFamilyMember) confidence = 0.98;
        if (hasEzhishi) confidence = 0.99;
        // If it has all three, it's definitely password expired
        if (hasFamilyMember && hasHelp && hasEzhishi) confidence = 1.0;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: confidence,
          matchType: 'chinese_password_expired'
        };
      }

      return { success: false };
    } catch (error) {
      console.error('Error in enhanced password expired matcher:', error);
      return { success: false };
    }
  }
}
