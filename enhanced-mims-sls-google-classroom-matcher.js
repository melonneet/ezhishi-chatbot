// Enhanced MIMS/SLS/Google Classroom Login Matcher - Production Module
// Handles queries about MIMS, SLS, and Google Classroom login issues
// TARGET: 100% SUCCESS RATE for MIMS/SLS/Google Classroom login queries

export class EnhancedMIMSSLGoogleClassroomMatcher {
  constructor() {
    this.targetFAQ = null;
    this.initializeMatcher();
  }

  // Initialize the matcher with FAQ data
  async initializeMatcher() {
    try {
      // Load FAQ data - this will be passed from the server
      this.targetFAQ = {
        questionEn: "I cannot login my MIMS/SLS/Google classroom, can you help me?",
        questionZh: "我不能登录我的MIMS/SLS/Google classroom账号，可以帮帮我吗？",
        answer: "Sorry, this helpdesk only supports www.ezhishi.com, not other portals.",
        category: '其他问题'
      };
    } catch (error) {
      console.error('Error initializing enhanced MIMS/SLS/Google Classroom matcher:', error);
    }
  }

  // Load target FAQ from FAQ data
  loadTargetFAQ(faqs) {
    if (!faqs || !Array.isArray(faqs)) {
      return;
    }
    
    const target = faqs.find(faq => 
      faq.questionEn && 
      faq.questionEn.includes('MIMS/SLS/Google classroom') &&
      faq.questionEn.includes('cannot login')
    );
    
    if (target) {
      this.targetFAQ = target;
    }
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

  // Check if query contains Google Classroom references
  hasGoogleClassroom(query) {
    const queryLower = query.toLowerCase();
    const googleClassroomPatterns = [
      'google classroom',
      'googleclassroom',
      'gclassroom',
      'g classroom',
      'classroom'
    ];
    
    for (const pattern of googleClassroomPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query mentions login issues
  hasLoginIssue(query) {
    const queryLower = query.toLowerCase();
    const queryOriginal = query; // Keep original for Chinese character matching
    
    const loginPatterns = [
      'cannot login',
      'can\'t login',
      'cant login',
      'unable to login',
      'unable to log in',
      'cannot log in',
      'can\'t log in',
      'login not working',
      'login problem',
      'login issue',
      'login issues',
      'trouble logging',
      'having trouble',
      'having difficulty',
      'won\'t let me login',
      'won\'t let me log in',
      'can\'t access',
      'cannot access',
      'cant access',
      'unable to access',
      'access problem',
      'access issue',
      'login',
      'log in',
      'sign in'
    ];
    
    // Check English patterns
    for (const pattern of loginPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    // Check Chinese patterns (need original query, not lowercased)
    const chineseLoginPatterns = [
      '无法登录',
      '不能登录',
      '登录不了',
      '登录不上',
      '登录问题',
      '无法登入',
      '不能登入',
      '无法访问',
      '不能访问',
      '我无法',
      '无法',
      '不能',
      '登不了',
      '登不上'
    ];
    
    for (const pattern of chineseLoginPatterns) {
      if (queryOriginal.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query is asking for help
  hasHelpRequest(query) {
    const queryLower = query.toLowerCase();
    const helpPatterns = [
      'help',
      'can you help',
      'could you help',
      'please help',
      'need help',
      'assistance',
      'support',
      '帮忙',
      '帮帮我',
      '帮助',
      '协助'
    ];
    
    for (const pattern of helpPatterns) {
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

      if (!this.targetFAQ) {
        return { success: false };
      }

      // Check for MIMS, SLS, or Google Classroom
      const hasMIMS = this.hasMIMS(query);
      const hasSLS = this.hasSLS(query);
      const hasGoogleClassroom = this.hasGoogleClassroom(query);
      const hasLoginIssue = this.hasLoginIssue(query);
      const hasHelp = this.hasHelpRequest(query);

      // Must have at least one of MIMS, SLS, or Google Classroom
      if (!hasMIMS && !hasSLS && !hasGoogleClassroom) {
        return { success: false };
      }

      // Must have login issue or help request
      if (!hasLoginIssue && !hasHelp) {
        return { success: false };
      }

      // HIGH PRIORITY: Exact match check
      if (queryLower.includes('mims') && 
          (queryLower.includes('sls') || queryLower.includes('google classroom') || queryLower.includes('googleclassroom')) &&
          (hasLoginIssue || hasHelp)) {
        
        let confidence = 0.95; // Base confidence for exact match
        
        // Boost confidence if all three are mentioned
        if (hasMIMS && hasSLS && hasGoogleClassroom) {
          confidence = 1.0;
        }
        // Boost confidence if two are mentioned
        else if ((hasMIMS && hasSLS) || (hasMIMS && hasGoogleClassroom) || (hasSLS && hasGoogleClassroom)) {
          confidence = 0.98;
        }
        
        if (hasHelp) {
          confidence = Math.min(confidence + 0.02, 1.0);
        }
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: confidence,
          matchType: 'exact_mims_sls_google_classroom'
        };
      }

      // STRATEGY 1: All three mentioned (MIMS, SLS, Google Classroom)
      if (hasMIMS && hasSLS && hasGoogleClassroom && hasLoginIssue) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'all_three_mentioned'
        };
      }

      // STRATEGY 2: Two of three mentioned (including SLS + Google Classroom)
      if ((hasMIMS && hasSLS) || (hasMIMS && hasGoogleClassroom) || (hasSLS && hasGoogleClassroom)) {
        if (hasLoginIssue || hasHelp) {
          let confidence = 0.90;
          // Boost confidence if both SLS and Google Classroom are mentioned (even without MIMS)
          if (hasSLS && hasGoogleClassroom) {
            confidence = 0.95;
          }
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: confidence,
            matchType: 'two_of_three_mentioned'
          };
        }
      }

      // STRATEGY 3: Single account mention with login issue
      if ((hasMIMS || hasSLS || hasGoogleClassroom) && hasLoginIssue) {
        let confidence = 0.85;
        
        if (hasHelp) {
          confidence = 0.88;
        }
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: confidence,
          matchType: 'single_account_login_issue'
        };
      }

      // STRATEGY 4: Single account mention with help request
      if ((hasMIMS || hasSLS || hasGoogleClassroom) && hasHelp) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.80,
          matchType: 'single_account_help_request'
        };
      }

      // STRATEGY 5: Chinese queries and mixed language queries
      // Check if query has Chinese login patterns OR English login patterns with SLS/MIMS/Google Classroom
      const hasChineseLoginPattern = query.includes('无法登录') || query.includes('不能登录') || 
                                     query.includes('登录不了') || query.includes('无法登入') ||
                                     query.includes('我无法') || query.includes('无法') ||
                                     query.includes('不能') || query.includes('登不了');
      
      const hasChineseHelpPattern = query.includes('帮帮我') || query.includes('帮忙') || 
                                    query.includes('帮助') || query.includes('协助');
      
      // Mixed language: Chinese login pattern + English account name OR English login + Chinese account name
      if ((hasMIMS || hasSLS || hasGoogleClassroom) && 
          (hasChineseLoginPattern || hasLoginIssue || hasChineseHelpPattern || hasHelp)) {
        // This covers both pure Chinese and mixed language queries
        let confidence = 0.85;
        
        // Boost confidence if we have both Chinese and English patterns (mixed language)
        if (hasChineseLoginPattern && hasLoginIssue) {
          confidence = 0.90;
        }
        
        // Boost confidence if multiple accounts mentioned
        if ((hasMIMS && hasSLS) || (hasMIMS && hasGoogleClassroom) || (hasSLS && hasGoogleClassroom)) {
          confidence = 0.95;
        }
        
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: confidence,
          matchType: 'chinese_or_mixed_language_query'
        };
      }

      // No match found
      return { success: false };
    } catch (error) {
      console.error('Error in enhanced MIMS/SLS/Google Classroom matcher:', error);
      return { success: false };
    }
  }
}

