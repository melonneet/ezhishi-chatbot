/**
 * Enhanced Account Expiry Date Matcher
 * 
 * Specialized matcher for "Is there an expiry date for my eZhishi account?" FAQ
 * Handles queries about account expiry dates, validity periods, and when accounts expire.
 * 
 * This is DIFFERENT from the account expired matcher which handles queries about
 * accounts that have already expired.
 */

export default class EnhancedAccountExpiryDateMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "Is there an expiry date for my eZhishi account?";
    this.targetFAQZh = "账号有有效期吗？";
  }

  /**
   * Check if query is about account expiry date/validity period
   */
  isExpiryDateQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // FIRST: Check explicit patterns that should definitely match
    // These patterns are checked BEFORE negative patterns to ensure they're caught
    const explicitMatchPatterns = [
      /does.*my.*ezhishi.*account.*expir/i,
      /does.*my.*account.*expir/i,
      /does.*ezhishi.*account.*expir/i,
      /when.*does.*my.*ezhishi.*account.*expir/i,
      /when.*does.*my.*account.*expir/i,
      /when.*does.*ezhishi.*account.*expir/i,
      /does.*my.*ezhishi.*account.*have.*validity/i,
      /does.*my.*account.*have.*validity/i,
      /会过期.*吗/i,
      /会到期.*吗/i,
      /什么时候.*过期/i,
      /什么时候.*到期/i,
      /过期时间/i,
      /到期时间/i
    ];
    
    if (explicitMatchPatterns.some(pattern => pattern.test(queryLower) || pattern.test(originalQuery))) {
      return true;
    }

    // Negative patterns - exclude queries about accounts that have ALREADY expired
    // These should go to the account expired matcher instead
    // Note: We DO want to match future-tense queries like "will expire", "does expire", "会过期"
    const negativePatterns = [
      /account.*has expired/i,
      /account.*is expired/i,
      /my account expired/i,
      /account says expired/i,
      /shows.*expired/i,
      /账号.*已过期/i,
      /账户.*已过期/i,
      /过期了/i,
      /not active/i,
      /未激活/i,
      /what should i do/i,
      /what to do/i,
      /怎么办/i,
      /该怎么办/i,
      /help.*expired/i,
      /expired.*help/i,
      // Exclude password expired queries - these should go to password expired matcher
      /password.*expired/i,
      /expired.*password/i,
      /密码.*过期/i,
      /过期.*密码/i,
      /(daughter|son|child|kid|children).*password.*expired/i,
      /(女儿|儿子|孩子|小孩).*密码.*过期/i
    ];
    
    // Exclude password expired queries - these should go to password expired matcher
    const hasPasswordExpired = /password.*expired|expired.*password|密码.*过期|过期.*密码/i.test(queryLower) ||
                                /密码.*过期|过期.*密码/.test(originalQuery) ||
                                /(daughter|son|child|kid|children).*password.*expired/i.test(queryLower) ||
                                /(女儿|儿子|孩子|小孩).*密码.*过期/.test(originalQuery);
    
    if (hasPasswordExpired) {
      return false;
    }
    
    // Exclude redemption/reward queries - these should go to reward delivery matcher
    // Check if query is about redemption/rewards (not account expiry)
    const redemptionRewardKeywords = [
      /redemption/i,
      /redeem/i,
      /reward/i,
      /rewards/i,
      /prize/i,
      /prizes/i,
      /gift/i,
      /gifts/i,
      /兑换/i,
      /奖励/i,
      /奖品/i,
      /礼物/i
    ];
    
    const hasRedemptionRewardKeyword = redemptionRewardKeywords.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    
    // If query has redemption/reward keywords but NO account expiry keywords, exclude it
    const hasAccountExpiryKeyword = /expir|validity|有效期|到期|过期/i.test(queryLower) || 
                                    /有效期|到期|过期/i.test(originalQuery);
    
    if (hasRedemptionRewardKeyword && !hasAccountExpiryKeyword) {
      return false;
    }
    
    // Don't exclude "account expired" if it's part of a question about expiry dates
    // Only exclude if it's clearly about an account that HAS expired (past tense)
    const isPastTenseExpired = /(has|is|was|were).*expired/i.test(queryLower) ||
                                /已过期/i.test(originalQuery) ||
                                /过期了/i.test(originalQuery);
    
    if (isPastTenseExpired && negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    )) {
      return false;
    }

    const hasNegativePattern = negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );

    if (hasNegativePattern) {
      return false;
    }

    // Expiry date keywords - English
    const expiryDateTermsEn = [
      'expiry date',
      'expiration date',
      'expiry',
      'expiration',
      'expires',
      'expire',
      'expiring',
      'validity period',
      'validity',
      'valid',
      'valid until',
      'valid for',
      'valid through',
      'expiry date for',
      'expiration date for',
      'when does',
      'when will',
      'how long is',
      'how long',
      'what is the expiry',
      'what is the expiration',
      'what is the validity',
      'is there an expiry',
      'is there an expiration',
      'is there a validity',
      'does.*have.*expiry',
      'does.*have.*expiration',
      'does.*have.*validity',
      'account expiry',
      'account expiration',
      'account validity',
      'expiry date',
      'expiration date',
      'validity period',
      'going to expire',
      'will expire',
      'does expire',
      'does.*expire',
      'is.*expire',
      'is.*valid',
      'valid forever',
      'valid.*forever',
      'ezhishi account expire',
      'ezhishi account expires',
      'ezhishi account.*expir',
      'ezhishi account.*validity'
    ];

    // Expiry date keywords - Chinese
    const expiryDateTermsZh = [
      '有效期',
      '到期日',
      '过期时间',
      '过期日期',
      '有效期到',
      '有效期是',
      '有效期多久',
      '有效期是什么',
      '有效期到什么时候',
      '有效期到几时',
      '有效期到几号',
      '什么时候过期',
      '什么时候到期',
      '什么时候失效',
      '会过期吗',
      '会到期吗',
      '会失效吗',
      '有有效期吗',
      '有到期日吗',
      '有期限吗',
      '期限是什么',
      '使用期限',
      '有效期限',
      '账号有效期',
      '账户有效期',
      '账号到期日',
      '账户到期日',
      '账号过期时间',
      '账户过期时间',
      '账号期限',
      '账户期限'
    ];

    // Account keywords
    const accountTerms = [
      'account',
      'my account',
      'ezhishi account',
      '账号',
      '账户',
      '帐户',
      '帐号',
      '我的账号',
      '我的账户'
    ];

    // Question patterns
    const questionPatterns = [
      /is there/i,
      /does.*have/i,
      /does.*expire/i,
      /does.*valid/i,
      /what is/i,
      /when does/i,
      /when will/i,
      /how long/i,
      /is.*going to/i,
      /will.*expire/i,
      /有.*吗/i,
      /是什么/i,
      /什么时候/i,
      /多久/i,
      /会.*吗/i,
      /会过期/i,
      /会到期/i,
      /会失效/i
    ];

    // Strong positive patterns - check these FIRST
    const strongPatterns = [
      /is there.*expir/i,
      /is there.*validity/i,
      /does.*account.*expir/i,
      /does.*account.*validity/i,
      /does.*have.*expir/i,
      /does.*have.*validity/i,
      /does.*ezhishi.*account.*expir/i,
      /does.*my.*ezhishi.*account.*expir/i,
      /does.*my.*account.*expir/i,
      /when.*account.*expir/i,
      /when.*account.*validity/i,
      /when.*will.*account/i,
      /when.*does.*account/i,
      /when.*does.*ezhishi/i,
      /when.*does.*my.*ezhishi/i,
      /when.*does.*my.*account/i,
      /how long.*account.*valid/i,
      /how long.*is.*account/i,
      /what.*expiry.*date/i,
      /what.*expiration.*date/i,
      /what.*validity.*period/i,
      /account.*expiry.*date/i,
      /account.*expiration.*date/i,
      /account.*validity.*period/i,
      /account.*expiry/i,
      /account.*expiration/i,
      /account.*validity/i,
      /expiry.*date.*account/i,
      /expiration.*date.*account/i,
      /validity.*period.*account/i,
      /expiry.*date/i,
      /expiration.*date/i,
      /validity.*period/i,
      /账号.*有效期/i,
      /账户.*有效期/i,
      /账号.*到期日/i,
      /账户.*到期日/i,
      /有效期.*吗/i,
      /到期日.*吗/i,
      /什么时候.*过期/i,
      /什么时候.*到期/i,
      /有效期.*多久/i,
      /有效期.*是什么/i,
      /有效期.*到什么时候/i,
      /有效期.*到几时/i,
      /有效期.*到几号/i,
      /会过期吗/i,
      /会到期吗/i,
      /有有效期吗/i,
      /有到期日吗/i,
      /有期限吗/i,
      /期限是什么/i,
      /使用期限/i,
      /有效期限/i,
      /过期时间/i,
      /到期时间/i,
      /账号过期时间/i,
      /账户过期时间/i,
      /账号.*期限/i,
      /账户.*期限/i,
      /账号到期/i,
      /账户到期/i,
      /账号过期/i,
      /账户过期/i
    ];

    const hasStrongPattern = strongPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );

    // If we have a strong pattern, it's definitely an expiry date query
    if (hasStrongPattern) {
      return true;
    }

    // Check for expiry date terms
    const hasExpiryTermEn = expiryDateTermsEn.some(term => {
      if (term.includes('.*')) {
        // Regex pattern
        return new RegExp(term, 'i').test(queryLower);
      }
      return queryLower.includes(term);
    });

    const hasExpiryTermZh = expiryDateTermsZh.some(term => 
      originalQuery.includes(term)
    );

    // Check for account terms
    const hasAccountTerm = accountTerms.some(term => 
      queryLower.includes(term.toLowerCase()) || originalQuery.includes(term)
    );

    // Check for question patterns
    const hasQuestionPattern = questionPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );

    // If we have expiry terms + (account terms OR question pattern), it's likely an expiry date query
    if (hasExpiryTermEn || hasExpiryTermZh) {
      if (hasAccountTerm || hasQuestionPattern) {
        return true;
      }
    }
    
    // Explicit handling for "Does my eZhishi account expire?" type queries
    if (/does.*my.*ezhishi.*account.*expir/i.test(queryLower) ||
        /does.*my.*account.*expir/i.test(queryLower) ||
        /does.*ezhishi.*account.*expir/i.test(queryLower)) {
      return true;
    }
    
    // Explicit handling for "When does my eZhishi account expire?" type queries
    if (/when.*does.*my.*ezhishi.*account.*expir/i.test(queryLower) ||
        /when.*does.*my.*account.*expir/i.test(queryLower) ||
        /when.*does.*ezhishi.*account.*expir/i.test(queryLower)) {
      return true;
    }
    
    // Explicit handling for Chinese "会过期吗" queries
    if (/会过期.*吗|会到期.*吗/i.test(originalQuery) ||
        /什么时候.*过期/i.test(originalQuery)) {
      return true;
    }

    // Standalone expiry date terms (for short queries like "account expiry date", "account validity")
    if ((hasExpiryTermEn || hasExpiryTermZh) && queryLower.split(/\s+/).length <= 5) {
      return true;
    }

    // Chinese standalone terms (even without explicit question words)
    if (hasExpiryTermZh && (hasAccountTerm || queryLower.split(/\s+/).length <= 4)) {
      return true;
    }

    // Special handling for ambiguous Chinese queries
    // "账号过期时间" = account expiry time (should match expiry date)
    if (/账号.*过期.*时间|账户.*过期.*时间|过期时间/i.test(originalQuery)) {
      return true;
    }
    
    // "账号过期" alone (without "已" or "了") could be asking about expiry
    // Only match if it's a short query (likely a question)
    if (/账号过期$|账户过期$/i.test(originalQuery) && originalQuery.length <= 6) {
      return true;
    }
    
    // "账号到期" alone (without "已" or "了") could be asking about expiry date
    if (/账号到期$|账户到期$/i.test(originalQuery) && originalQuery.length <= 6) {
      return true;
    }
    
    // "账号的期限" = account's validity period
    if (/账号.*期限$|账户.*期限$/i.test(originalQuery) && originalQuery.length <= 8) {
      return true;
    }

    return false;
  }

  /**
   * Main matching function
   */
  async findMatch(query, faqs) {
    try {
      if (!query || typeof query !== 'string') {
        return { success: false };
      }

      const queryLower = query.toLowerCase().trim();
      const originalQuery = query.trim();

      // Check if this is an expiry date query
      if (!this.isExpiryDateQuery(query)) {
        return { success: false };
      }

      // Find the target FAQ
      const targetFAQ = faqs.find(faq => 
        faq.questionEn === this.targetFAQ || 
        faq.questionZh === this.targetFAQZh
      );

      if (!targetFAQ) {
        return { success: false };
      }

      // Calculate confidence based on query match quality
      let confidence = 0.85;

      // Exact match boost
      if (originalQuery === this.targetFAQ || 
          originalQuery === this.targetFAQZh ||
          queryLower === this.targetFAQ.toLowerCase()) {
        confidence = 1.0;
      }
      // Strong pattern match
      else if (/is there.*expir/i.test(queryLower) || 
               /账号.*有效期.*吗/i.test(originalQuery) ||
               /账户.*有效期.*吗/i.test(originalQuery)) {
        confidence = 0.98;
      }
      // Has expiry date terms + account terms
      else if ((/expiry|expiration|validity/i.test(queryLower) || 
                /有效期|到期日|过期时间/i.test(originalQuery)) &&
               (/account|账号|账户/i.test(queryLower) || /账号|账户/i.test(originalQuery))) {
        confidence = 0.95;
      }
      // Has expiry date terms + question pattern
      else if ((/expiry|expiration|validity/i.test(queryLower) || 
                /有效期|到期日|过期时间/i.test(originalQuery)) &&
               (/is there|does.*have|what is|when|how long|有.*吗|是什么|什么时候|多久/i.test(queryLower) || 
                /有.*吗|是什么|什么时候|多久/i.test(originalQuery))) {
        confidence = 0.92;
      }
      // Has expiry date terms only
      else if (/expiry|expiration|validity/i.test(queryLower) || 
               /有效期|到期日|过期时间/i.test(originalQuery)) {
        confidence = 0.88;
      }

      return {
        success: true,
        query,
        matchedFAQ: this.targetFAQ,
        answer: targetFAQ.answer,
        confidence: Math.min(confidence, 1.0),
        matchType: 'account_expiry_date'
      };

    } catch (error) {
      console.error('Error in Enhanced Account Expiry Date Matcher:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Load target FAQ from FAQ array (called by server)
   */
  loadTargetFAQ(faqs) {
    try {
      const target = faqs.find(faq => 
        faq.questionEn === this.targetFAQ || 
        faq.questionZh === this.targetFAQZh
      );
      
      if (target) {
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error loading target FAQ:', error);
      return false;
    }
  }
}

