// Enhanced SLS/MIMS Account Lockout Matcher - Production Module
// Handles queries about SLS and MIMS account lockouts
// TARGET: 100% SUCCESS RATE for SLS/MIMS lockout queries

export class EnhancedSLSMIMSLockoutMatcher {
  constructor() {
    this.targetFAQ = null;
    this.initializeMatcher();
  }

  // Initialize the matcher with FAQ data
  async initializeMatcher() {
    try {
      // Load FAQ data - this will be passed from the server
      this.targetFAQ = {
        questionEn: "My child is locked out of her SLS and MIMS accounts due to incorrect login attempts. Could you please help reset her credentials?",
        questionZh: "孩子因为输错密码，被锁定了SLS和MIMS账号。请帮忙重置登录信息。",
        answer: "Sorry, this helpdesk only supports www.ezhishi.com, not other portals.",
        category: '其他问题'
      };
    } catch (error) {
      console.error('Error initializing enhanced SLS/MIMS lockout matcher:', error);
    }
  }

  // Check if query contains SLS references
  hasSLS(query) {
    const queryLower = query.toLowerCase();
    const slsPatterns = [
      'sls',
      'student learning space',
      'student learning',
      'moe sls',
      'ministry of education sls'
    ];
    
    for (const pattern of slsPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains MIMS references
  hasMIMS(query) {
    const queryLower = query.toLowerCase();
    const mimsPatterns = [
      'mims',
      'moe mims',
      'ministry of education mims'
    ];
    
    for (const pattern of mimsPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query mentions lockout/locked
  hasLockout(query) {
    const queryLower = query.toLowerCase();
    const lockoutPatterns = [
      'locked out',
      'lockout',
      'locked',
      'account locked',
      'account is locked',
      'can\'t access',
      'cannot access',
      'cant access',
      '被锁定',
      '锁定了',
      '锁定',
      '被锁',
      '锁住',
      '账户被锁定',
      '账号被锁定'
    ];
    
    for (const pattern of lockoutPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query mentions incorrect login attempts
  hasIncorrectAttempts(query) {
    const queryLower = query.toLowerCase();
    const attemptPatterns = [
      'incorrect login',
      'wrong password',
      'wrong login',
      'failed login',
      'login attempts',
      'multiple attempts',
      'too many attempts',
      'incorrect attempts',
      'wrong attempts',
      '输错密码',
      '密码错误',
      '登录错误',
      '输入错误',
      '多次尝试',
      '失败登录'
    ];
    
    for (const pattern of attemptPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query mentions child/student
  hasChildReference(query) {
    const queryLower = query.toLowerCase();
    const childPatterns = [
      'my child',
      'my kid',
      'my son',
      'my daughter',
      'child\'s',
      'kid\'s',
      'son\'s',
      'daughter\'s',
      'student',
      'children',
      '我的孩子',
      '孩子',
      '子女',
      '学生'
    ];
    
    for (const pattern of childPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query mentions reset credentials
  hasResetRequest(query) {
    const queryLower = query.toLowerCase();
    const resetPatterns = [
      'reset',
      'reset credentials',
      'reset password',
      'reset account',
      'help reset',
      'please reset',
      'can you reset',
      'could you reset',
      '重置',
      '重新设置',
      '重置密码',
      '重置账号',
      '帮忙重置',
      '请重置'
    ];
    
    for (const pattern of resetPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Main matching function
  async findMatch(query) {
    try {
      const queryLower = query.toLowerCase().trim();
      
      if (!query || query.length === 0) {
        return { success: false };
      }

      // HIGH PRIORITY: Exact match check
      if (queryLower.includes('sls') && queryLower.includes('mims') && 
          (queryLower.includes('locked') || queryLower.includes('锁定'))) {
        
        // Calculate confidence based on keyword matches
        let confidence = 0.9; // Base confidence
        
        if (queryLower.includes('child') || queryLower.includes('kid') || 
            queryLower.includes('孩子')) {
          confidence += 0.05;
        }
        
        if (queryLower.includes('reset') || queryLower.includes('重置') ||
            queryLower.includes('help') || queryLower.includes('帮忙')) {
          confidence += 0.05;
        }
        
        // Exact match to target FAQ
        if (queryLower.includes(this.targetFAQ.questionEn.toLowerCase())) {
          confidence = 1.0;
        }
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'exact_sls_mims_lockout'
        };
      }

      // Check for SLS or MIMS with lockout
      const hasSLS = this.hasSLS(query);
      const hasMIMS = this.hasMIMS(query);
      const hasLockout = this.hasLockout(query);
      const hasChild = this.hasChildReference(query);
      const hasIncorrect = this.hasIncorrectAttempts(query);
      const hasReset = this.hasResetRequest(query);

      // STRATEGY 1: Both SLS and MIMS mentioned with lockout
      if ((hasSLS && hasMIMS) && hasLockout) {
        let confidence = 0.95;
        if (hasChild) confidence += 0.02;
        if (hasIncorrect) confidence += 0.02;
        if (hasReset) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'sls_mims_lockout_high_confidence'
        };
      }

      // STRATEGY 2: SLS OR MIMS with lockout (lower confidence but still matches)
      if ((hasSLS || hasMIMS) && hasLockout) {
        let confidence = 0.85;
        if (hasChild) confidence += 0.05;
        if (hasIncorrect) confidence += 0.05;
        if (hasReset) confidence += 0.03;
        if (hasSLS && hasMIMS) confidence += 0.02; // Both mentioned
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'sls_or_mims_lockout'
        };
      }

      // STRATEGY 3: SLS/MIMS mentioned with reset request (even without explicit lockout)
      // HIGH PRIORITY: If SLS/MIMS + reset/credentials, it's likely about SLS/MIMS, not eZhishi
      if ((hasSLS || hasMIMS) && (hasReset || queryLower.includes('credentials'))) {
        let confidence = 0.95; // High confidence - SLS/MIMS reset is NOT eZhishi password reset
        if (hasChild) confidence += 0.02;
        if (hasLockout) confidence += 0.02;
        if (hasSLS && hasMIMS) confidence += 0.01;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'sls_mims_reset_credentials_high_priority'
        };
      }

      // STRATEGY 5: SLS/MIMS with wrong password/failed attempts (implied lockout)
      if ((hasSLS || hasMIMS) && hasIncorrect) {
        let confidence = 0.75;
        if (hasChild) confidence += 0.10;
        if (hasLockout) confidence += 0.10;
        if (hasSLS && hasMIMS) confidence += 0.05;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'sls_mims_failed_attempts'
        };
      }

      // STRATEGY 6: SLS/MIMS with help request (general help for SLS/MIMS accounts)
      if ((hasSLS || hasMIMS) && (queryLower.includes('help') || queryLower.includes('need'))) {
        let confidence = 0.70;
        if (hasChild) confidence += 0.10;
        if (hasLockout) confidence += 0.10;
        if (hasReset) confidence += 0.05;
        if (hasSLS && hasMIMS) confidence += 0.05;
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: Math.min(confidence, 1.0),
          matchType: 'sls_mims_help_request'
        };
      }

      // STRATEGY 4: Chinese queries with SLS/MIMS and lockout
      if ((query.includes('SLS') || query.includes('MIMS') || 
           query.includes('sls') || query.includes('mims')) &&
          (query.includes('锁定') || query.includes('被锁') || 
           query.includes('锁住'))) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.90,
          matchType: 'chinese_sls_mims_lockout'
        };
      }

      // No match found
      return { success: false };
      
    } catch (error) {
      console.error('Error in Enhanced SLS/MIMS Lockout Matcher:', error);
      return { success: false, error: error.message };
    }
  }

  // Load target FAQ from FAQ array (called by server)
  loadTargetFAQ(faqs) {
    try {
      const target = faqs.find(faq => 
        faq.questionEn && 
        faq.questionEn.includes('SLS and MIMS') && 
        faq.questionEn.includes('locked out')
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

