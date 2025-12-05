// Enhanced Multiple Users/Children Same Account Matcher - Production Module
// Handles queries about multiple users or children using the same account
// TARGET: 100% SUCCESS RATE for multiple users/children same account queries

export default class EnhancedMultipleUsersAccountMatcher {
  constructor() {
    this.targetFAQ = null;
    this.initializeMatcher();
  }

  // Initialize the matcher with FAQ data
  async initializeMatcher() {
    try {
      // Load FAQ data - this will be passed from the server
      this.targetFAQ = {
        questionEn: "Can multiple children or users use the same account?",
        questionZh: "多个孩子或用户可以使用同一个 eZhishi 帐户吗？",
        answer: "Each eZhishi user account is dedicated and intended for use by a single user only, ensuring that each student's learning progress and records can be accurately saved. Additionally, each account only allows one device to be logged in at a time, if another login occurs, the current user will be logged out.",
        category: '账号相关问题'
      };
    } catch (error) {
      console.error('Error initializing enhanced multiple users account matcher:', error);
    }
  }

  // Check if query contains multiple users/children keywords
  hasMultipleUsersKeywords(query) {
    const queryLower = query.toLowerCase();
    const multipleUsersPatterns = [
      'multiple children',
      'multiple users',
      'multiple kids',
      'multiple people',
      'multiple students',
      'more than one child',
      'more than one user',
      'two children',
      'two users',
      'several children',
      'several users',
      'different children',
      'different users',
      'siblings',
      'sibling',
      'family members',
      'other children',
      'other kids',
      'others',
      '多个人',
      '多个孩子',
      '多个用户',
      '多个孩子',
      '多个用户',
      '多个学生',
      '两个孩子',
      '两个用户',
      '几个孩子',
      '几个用户',
      '不同的孩子',
      '不同的用户',
      '兄弟姐妹',
      '家人',
      '家庭成员',
      '其他孩子',
      '其他人'
    ];
    
    for (const pattern of multipleUsersPatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains sharing keywords
  hasSharingKeywords(query) {
    const queryLower = query.toLowerCase();
    const sharingPatterns = [
      'share',
      'sharing',
      'shared',
      'share my account',
      'share account',
      'share an account',
      'share one account',
      'share the same account',
      'shared account',
      'sharing account',
      'can i share',
      'is it okay to share',
      'is sharing allowed',
      'sharing allowed',
      'can share',
      '共享',
      '共享账户',
      '共享账号',
      '共享帐户',
      '可以共享',
      '允许共享',
      '共享允许',
      '能共享',
      '能否共享',
      '可以分享',
      '分享账户',
      '分享账号'
    ];
    
    for (const pattern of sharingPatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains same account keywords
  hasSameAccountKeywords(query) {
    const queryLower = query.toLowerCase();
    const sameAccountPatterns = [
      'same account',
      'one account',
      'single account',
      'the same account',
      'use the same account',
      'use same account',
      'same ezhishi account',
      '同一个账户',
      '同一个账号',
      '同一个帐户',
      '一个账户',
      '一个账号',
      '一个帐户',
      '同一账户',
      '同一账号',
      '同一帐户',
      '共用账户',
      '共用账号',
      '共用帐户',
      '共用一个账户',
      '共用一个账号'
    ];
    
    for (const pattern of sameAccountPatterns) {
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
      'ezhishi account',
      '账号',
      '账户',
      '帐户',
      '帐号',
      'eZhishi账户',
      'eZhishi账号',
      'eZhishi帐户'
    ];
    
    for (const pattern of accountPatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains use/access keywords
  hasUseKeywords(query) {
    const queryLower = query.toLowerCase();
    const usePatterns = [
      'use',
      'using',
      'can use',
      'can i use',
      'access',
      'accessing',
      'can access',
      'log in',
      'login',
      'log into',
      '使用',
      '可以使用',
      '能用',
      '能否使用',
      '访问',
      '可以访问',
      '登录',
      '可以登录',
      '能登录'
    ];
    
    for (const pattern of usePatterns) {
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
          matchType: 'exact_multiple_users_account'
        };
      }

      // EARLY DETECTION: Check for very specific patterns that should match immediately
      // These patterns catch queries before other matchers can intercept them
      
      // Pattern: "Can siblings use the same eZhishi account?"
      if ((/siblings?/i.test(query) || /兄弟姐妹/i.test(query)) && 
          /(ezhishi\s+)?account|账号|账户|帐户|帐号/i.test(query) &&
          /(same|同一|同一个|same\s+ezhishi)/i.test(query)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.98,
          matchType: 'early_siblings_ezhishi_account'
        };
      }
      
      // Pattern: "Is it okay to share my eZhishi account with others?"
      if (/is\s+it\s+okay\s+to\s+share/i.test(query) && 
          /(my\s+)?ezhishi\s+account/i.test(queryLower)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.97,
          matchType: 'early_okay_to_share_ezhishi'
        };
      }
      
      // Pattern: "Can multiple people use the same eZhishi account?"
      if (/multiple\s+people/i.test(query) && 
          /same\s+ezhishi\s+account/i.test(queryLower)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.98,
          matchType: 'early_multiple_people_ezhishi'
        };
      }
      
      // Pattern: "Can I share my eZhishi account with my family?"
      if (/can\s+i\s+share\s+my\s+ezhishi\s+account/i.test(queryLower)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.97,
          matchType: 'early_share_ezhishi_family'
        };
      }
      
      // Pattern: "多个人可以使用同一个eZhishi账户吗？"
      if (/多个人.*可以使用.*同一个.*eZhishi.*账户/i.test(query)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.98,
          matchType: 'early_multiple_people_ezhishi_chinese'
        };
      }
      
      // Pattern: "兄弟姐妹可以使用同一个eZhishi账户吗？"
      if (/兄弟姐妹.*可以使用.*同一个.*eZhishi.*账户/i.test(query)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.98,
          matchType: 'early_siblings_ezhishi_chinese'
        };
      }
      
      // Pattern: "Can multiple children access the same account?"
      if (/multiple\s+children/i.test(query) && 
          /access\s+the\s+same\s+account/i.test(queryLower)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.96,
          matchType: 'early_multiple_children_access'
        };
      }
      
      // Pattern: "Is it possible for multiple children to use one account?"
      if (/is\s+it\s+possible\s+for\s+multiple\s+children/i.test(query) && 
          /use\s+(one|a|the\s+same)\s+account/i.test(queryLower)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.96,
          matchType: 'early_possible_multiple_children'
        };
      }

      // Check for key indicators
      const hasMultipleUsers = this.hasMultipleUsersKeywords(query);
      const hasSharing = this.hasSharingKeywords(query);
      const hasSameAccount = this.hasSameAccountKeywords(query);
      const hasAccount = this.hasAccountKeywords(query);
      const hasUse = this.hasUseKeywords(query);

      // STRATEGY 1: Multiple users/children + same account (highest confidence)
      if (hasMultipleUsers && hasSameAccount) {
        let confidence = 0.98;
        if (hasAccount) confidence += 0.01;
        if (hasUse) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'multiple_users_same_account_high_confidence'
        };
      }

      // STRATEGY 2: Sharing + account (including "share my ezhishi account")
      if (hasSharing && (hasAccount || /(ezhishi\s+)?account|账号|账户|帐户|帐号/i.test(query))) {
        // Check if it's about sharing account (not sharing other things)
        const isAccountSharing = /share.*(my\s+)?(ezhishi\s+)?account|share.*(账号|账户|帐户|帐号)|共享.*(账号|账户|帐户|帐号)|分享.*(账号|账户|帐户|帐号)/i.test(query);
        if (isAccountSharing || hasAccount) {
          let confidence = 0.96;
          if (hasMultipleUsers) confidence += 0.02;
          if (hasSameAccount) confidence += 0.01;
          if (hasUse) confidence += 0.01;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'sharing_account_high_confidence'
          };
        }
      }

      // STRATEGY 3: Multiple users/children + account
      if (hasMultipleUsers && hasAccount) {
        let confidence = 0.95;
        if (hasSameAccount) confidence += 0.03;
        if (hasUse) confidence += 0.01;
        if (hasSharing) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'multiple_users_account_high_confidence'
        };
      }

      // STRATEGY 3.5: "siblings" or "兄弟姐妹" + account (even without explicit "multiple")
      if ((/siblings?/i.test(query) || /兄弟姐妹/i.test(query)) && 
          (hasAccount || /(ezhishi\s+)?account|账号|账户|帐户|帐号/i.test(query))) {
        let confidence = 0.94;
        if (hasSameAccount) confidence += 0.03;
        if (hasUse) confidence += 0.02;
        if (hasSharing) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'siblings_account_high_confidence'
        };
      }

      // STRATEGY 3.6: "multiple people" + ezhishi account
      if (/multiple\s+people/i.test(query) && /ezhishi\s+account/i.test(queryLower)) {
        let confidence = 0.96;
        if (hasSameAccount) confidence += 0.02;
        if (hasUse) confidence += 0.01;
        if (hasSharing) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'multiple_people_ezhishi_account'
        };
      }

      // STRATEGY 3.7: "多个人" + ezhishi account (Chinese)
      if (/多个人/i.test(query) && /ezhishi.*账户/i.test(query)) {
        let confidence = 0.95;
        if (hasSameAccount) confidence += 0.03;
        if (hasUse) confidence += 0.01;
        if (hasSharing) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'multiple_people_ezhishi_account_chinese'
        };
      }

      // STRATEGY 4: Same account + use/access
      if (hasSameAccount && hasUse) {
        // Check if context suggests multiple users
        const multipleContext = /(multiple|more than|two|several|different|siblings|family|多个|两个|几个|不同|兄弟姐妹|家人)/i.test(query);
        if (multipleContext) {
          let confidence = 0.93;
          if (hasAccount) confidence += 0.04;
          if (hasMultipleUsers) confidence += 0.02;
          if (hasSharing) confidence += 0.01;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'same_account_use_with_context'
          };
        }
      }

      // STRATEGY 5: Sharing + use
      if (hasSharing && hasUse) {
        // Check if context suggests account
        const accountContext = /(account|账号|账户|帐户|帐号)/i.test(query);
        if (accountContext) {
          let confidence = 0.92;
          if (hasAccount) confidence += 0.05;
          if (hasMultipleUsers) confidence += 0.02;
          if (hasSameAccount) confidence += 0.01;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'sharing_use_with_context'
          };
        }
      }

      // STRATEGY 6: Chinese-specific patterns
      const chineseMultiplePatterns = /(多个|两个|几个|不同|兄弟姐妹|家人|家庭成员)/;
      const chineseSharingPatterns = /(共享|分享|共用)/;
      const chineseSameAccountPatterns = /(同一个|同一|一个|共用)/;
      const chineseAccountPatterns = /(账户|账号|帐户|帐号)/;
      const chineseUsePatterns = /(使用|访问|登录|能用|可以)/;
      
      if (chineseMultiplePatterns.test(query) || chineseSharingPatterns.test(query)) {
        if (chineseAccountPatterns.test(query) || chineseSameAccountPatterns.test(query)) {
          let confidence = 0.94;
          if (chineseMultiplePatterns.test(query) && chineseSameAccountPatterns.test(query)) {
            confidence = 0.98;
          }
          if (chineseSharingPatterns.test(query)) confidence += 0.02;
          if (chineseUsePatterns.test(query)) confidence += 0.02;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'chinese_multiple_users_account'
          };
        }
      }

      // STRATEGY 7: Pattern matching for common variations
      // "Can I share my account with..."
      if (/can\s+i\s+share/i.test(query) || /我可以.*共享/i.test(query) || /我可以.*分享/i.test(query)) {
        if (hasAccount || /(account|账号|账户|帐户|帐号)/i.test(query)) {
          let confidence = 0.91;
          if (hasMultipleUsers) confidence += 0.05;
          if (hasSameAccount) confidence += 0.02;
          if (hasSharing) confidence += 0.02;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'share_account_pattern'
          };
        }
      }

      // STRATEGY 8: "Can my children/others use my account"
      if (/can\s+(my\s+)?(children|kids|family|others|other\s+children|other\s+kids)/i.test(query) || 
          /我的.*(孩子|家人|其他人|其他孩子).*可以使用/i.test(query) ||
          /我可以让.*(我的)?(其他)?(孩子|家人).*使用/i.test(query)) {
        if (hasAccount || /(account|账号|账户|帐户|帐号)/i.test(query)) {
          let confidence = 0.90;
          if (hasUse) confidence += 0.05;
          if (hasSameAccount) confidence += 0.03;
          if (hasSharing) confidence += 0.02;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'children_use_account_pattern'
          };
        }
      }

      // STRATEGY 8.5: "Is it okay/possible to share/use" patterns
      if (/is\s+it\s+(okay|ok|possible|allowed)\s+to\s+(share|use)/i.test(query) ||
          /可以.*(共享|分享|使用)/i.test(query)) {
        // Check if it mentions account and sharing/multiple users
        const mentionsAccount = /(ezhishi\s+)?account|账号|账户|帐户|帐号/i.test(query);
        const mentionsSharingOrMultiple = hasSharing || hasMultipleUsers || 
          /(others|other|children|kids|family|my\s+ezhishi|其他人|其他|孩子|家人)/i.test(query);
        
        if (mentionsAccount && mentionsSharingOrMultiple) {
          let confidence = 0.92;
          if (hasSharing) confidence += 0.04;
          if (hasMultipleUsers) confidence += 0.02;
          if (hasSameAccount) confidence += 0.02;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'okay_to_share_pattern'
          };
        }
      }

      // STRATEGY 8.6: "Can multiple children access" - catch "access" keyword
      if (hasMultipleUsers && /access/i.test(queryLower) && 
          (hasAccount || /(ezhishi\s+)?account|账号|账户|帐户|帐号/i.test(query))) {
        let confidence = 0.93;
        if (hasSameAccount) confidence += 0.04;
        if (hasUse) confidence += 0.02;
        if (hasSharing) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'multiple_children_access_account'
        };
      }

      // STRATEGY 8.7: "Is it possible for multiple children to use"
      if (/is\s+it\s+possible\s+for\s+multiple/i.test(query) && 
          (hasAccount || /(account|账号|账户|帐户|帐号)/i.test(query))) {
        let confidence = 0.91;
        if (hasMultipleUsers) confidence += 0.04;
        if (hasSameAccount) confidence += 0.03;
        if (hasUse) confidence += 0.02;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'possible_multiple_children_use'
        };
      }

      // STRATEGY 9: "Is sharing allowed" or "Is it okay to share"
      if (/is\s+(it\s+)?(okay|ok|allowed|permitted)\s+to\s+share/i.test(query) ||
          /允许.*共享/i.test(query) || /可以.*共享/i.test(query) || /能否.*共享/i.test(query)) {
        if (hasAccount || /(account|账号|账户|帐户|帐号)/i.test(query)) {
          let confidence = 0.89;
          if (hasSharing) confidence += 0.05;
          if (hasMultipleUsers) confidence += 0.03;
          if (hasSameAccount) confidence += 0.02;
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: Math.min(confidence, 1.0),
            matchType: 'sharing_allowed_pattern'
          };
        }
      }

      // STRATEGY 10: "Can I use one account for multiple..."
      if (/can\s+(i|we)\s+use\s+(one|a|the\s+same)\s+account\s+for\s+multiple/i.test(query) ||
          /可以用.*一个.*账户.*多个/i.test(query) || /可以用.*一个.*账号.*多个/i.test(query)) {
        let confidence = 0.97;
        if (hasAccount) confidence += 0.02;
        if (hasMultipleUsers) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'one_account_multiple_pattern'
        };
      }

      // No match found
      return { success: false };
      
    } catch (error) {
      console.error('Error in Enhanced Multiple Users Account Matcher:', error);
      return { success: false, error: error.message };
    }
  }

  // Load target FAQ from FAQ array (called by server)
  loadTargetFAQ(faqs) {
    try {
      const target = faqs.find(faq => 
        faq.questionEn && 
        (faq.questionEn.includes("multiple children or users") ||
         faq.questionEn.includes("Can multiple children or users use the same account"))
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

