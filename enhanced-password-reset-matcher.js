// Enhanced Password Reset Matcher - Production Module
// Extracted from password reset test analysis for production use
// TARGET: 100% SUCCESS RATE for password reset queries

export class EnhancedPasswordResetMatcher {
  constructor() {
    this.targetFAQ = null;
    this.initializeMatcher();
  }

  // Initialize the matcher with FAQ data
  async initializeMatcher() {
    try {
      // Load FAQ data - this will be passed from the server
      this.targetFAQ = {
        questionEn: "I forgot my password. How can I reset it?",
        questionZh: "我忘记了密码，如何重置？",
        answer: "To reset your eZhishi password, you can use the 'Forgot Password' feature on the login page. Click on 'Forgot Password' and enter your registered email address. You will receive a password reset link via email. Click the link and follow the instructions to create a new password. If you don't receive the email, check your spam folder or contact customer support.",
        category: 'Account Management'
      };
    } catch (error) {
      console.error('Error initializing enhanced password reset matcher:', error);
    }
  }

  // Calculate Levenshtein distance for fuzzy matching
  levenshteinDistance(str1, str2) {
    const matrix = [];
    const len1 = str1.length;
    const len2 = str2.length;

    if (len1 === 0) return len2;
    if (len2 === 0) return len1;

    for (let i = 0; i <= len2; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= len1; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= len2; i++) {
      for (let j = 1; j <= len1; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }

    return matrix[len2][len1];
  }

  // Enhanced fuzzy match for password-related concepts
  fuzzyMatchPassword(query) {
    const passwordVariants = [
      'password', 'passwrd', 'passord', 'passwd', 'pwd', '密码', '密碼',
      'credentials', 'credential', 'login', 'logon', 'signin', 'sign-in'
    ];

    const queryLower = query.toLowerCase();
    
    // First check for exact matches
    for (const variant of passwordVariants) {
      if (queryLower.includes(variant)) {
        return true;
      }
    }

    // Check for fuzzy matches with individual words
    const words = queryLower.split(/\s+/);
    for (const word of words) {
      if (word.length >= 3) { // Only check words with 3+ characters
        for (const variant of passwordVariants) {
          const distance = this.levenshteinDistance(word, variant);
          const maxDistance = Math.max(word.length, variant.length) * 0.4; // 40% tolerance
          
          if (distance <= maxDistance) {
            return true;
          }
        }
      }
    }

    return false;
  }

  // Enhanced fuzzy match for reset/recovery concepts
  fuzzyMatchReset(query) {
    const resetVariants = [
      'reset', 'recover', 'recovery', 'retrieve', 'get back', 'getback',
      'change', 'modify', 'update', 'forgot', 'forgotten', 'lost', 'cant remember',
      'can\'t remember', 'dont remember', 'don\'t remember', 'forget',
      '重置', '恢复', '找回', '取回', '忘记', '丢失', '记不住', '忘记'
    ];

    const queryLower = query.toLowerCase();
    
    // First check for exact matches
    for (const variant of resetVariants) {
      if (queryLower.includes(variant)) {
        return true;
      }
    }

    // Check for compound words like "get back", "cant remember"
    const words = queryLower.split(/\s+/);
    for (let i = 0; i < words.length - 1; i++) {
      const compoundWord = words[i] + words[i + 1];
      const compoundWordWithSpace = words[i] + ' ' + words[i + 1];
      
      for (const variant of resetVariants) {
        if (compoundWord === variant || compoundWordWithSpace === variant) {
          return true;
        }
        
        // Fuzzy match for compound words
        if (compoundWord.length >= 6) {
          const distance = this.levenshteinDistance(compoundWord, variant);
          const maxDistance = Math.max(compoundWord.length, variant.length) * 0.4;
          
          if (distance <= maxDistance) {
            return true;
          }
        }
      }
    }

    // Check for fuzzy matches with individual words
    for (const word of words) {
      if (word.length >= 3) {
        for (const variant of resetVariants) {
          const distance = this.levenshteinDistance(word, variant);
          const maxDistance = Math.max(word.length, variant.length) * 0.4;
          
          if (distance <= maxDistance) {
            return true;
          }
        }
      }
    }

    return false;
  }

  // Check if query is about password reset (not account reset or other issues)
  isPasswordResetIntent(query) {
    const queryLower = query.toLowerCase();
    
    // Keywords that indicate password reset intent
    const passwordResetKeywords = [
      'password', 'passwrd', 'passord', 'passwd', 'pwd', '密码',
      'forgot', 'forgotten', 'lost', 'cant remember', 'can\'t remember',
      'dont remember', 'don\'t remember', 'forget', 'reset', 'recover',
      'recovery', 'retrieve', 'get back', 'getback', 'change', 'modify'
    ];
    
    // Keywords that indicate OTHER intents (should NOT match password reset)
    const otherIntentKeywords = [
      'account reset', 'account deletion', 'account removal',
      'child', 'children', 'kid', 'kids', 'son', 'daughter',
      'login id and password', 'what is my',
      'subscription', 'payment', 'billing', 'fee', 'expired', 'active'
    ];
    
    // Check for password reset keywords
    const hasPasswordResetIntent = passwordResetKeywords.some(keyword => 
      queryLower.includes(keyword)
    );
    
    // Check for other intent keywords that should NOT match password reset
    const hasOtherIntent = otherIntentKeywords.some(keyword => 
      queryLower.includes(keyword)
    );
    
    // Return true only if it has password reset intent AND doesn't have conflicting other intents
    return hasPasswordResetIntent && !hasOtherIntent;
  }

  // Main matching function for production use
  async findMatch(query) {
    try {
      const queryLower = query.toLowerCase();
      
      // CRITICAL: Exclude SLS/MIMS queries - these should NOT match password reset
      // SLS/MIMS has its own dedicated matcher that runs after this one
      const hasSLS = queryLower.includes('sls') || 
                     queryLower.includes('student learning space');
      const hasMIMS = queryLower.includes('mims');
      
      if (hasSLS || hasMIMS) {
        return {
          success: false,
          query,
          matchedFAQ: null,
          answer: null,
          confidence: 0,
          matchType: 'excluded_sls_mims'
        };
      }
      
      // Exact English match (canonical FAQ wording)
      if (queryLower.includes('i forgot my password') && queryLower.includes('how can i reset it')) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 1.0,
          matchType: 'exact'
        };
      }

      // Common English paraphrases that should HARD-match this FAQ
      const hardPatternsEn = [
        /i forgot my password[, ]+how can i reset it\??/i,
        /i forgot my password[, ]+how do i reset it\??/i,
        /i forgot my password[, ]+how to reset\??/i,
        /i forgot my ezh?ishi password[, ]+how can i reset it\??/i,
        /i forgot my ezh?ishi password[, ]+how do i reset it\??/i,
        /i forgot my ezh?ishi password[, ]+how to reset\??/i,
        /how can i reset my (ezh?ishi )?password\??/i,
        /how do i reset my (ezh?ishi )?password\??/i,
        /i (cannot|can\'t) remember my password[, ]+how can i reset it\??/i,
        /i lost my password[, ]+how can i reset it\??/i,
        /i (have )?forgotten my password[, ]+how can i reset it\??/i,
        /how to reset my forgotten password\??/i,
        /please help me reset my password[, ]+i forgot it\??/i,
        /i want to reset my password because i forgot it\??/i
      ];

      if (hardPatternsEn.some((re) => re.test(query))) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.99,
          matchType: 'hard_pattern_en'
        };
      }

      // Check if this is a password reset intent
      if (!this.isPasswordResetIntent(query)) {
        return {
          success: false,
          query,
          matchedFAQ: null,
          answer: null,
          confidence: 0,
          matchType: 'wrong_intent'
        };
      }

      // Check for key concept matches
      const hasPassword = this.fuzzyMatchPassword(queryLower);
      const hasReset = this.fuzzyMatchReset(queryLower);
      
      // Check for account-related terms (but not account reset)
      const hasAccount = queryLower.includes('account') || 
                        queryLower.includes('帐户') ||
                        queryLower.includes('账号') ||
                        queryLower.includes('profile') ||
                        queryLower.includes('login') ||
                        queryLower.includes('session');
      
      // Check for eZhishi-specific terms
      const hasEzhishi = queryLower.includes('ezhishi') || 
                         queryLower.includes('ezhishi') ||
                         queryLower.includes('eZhishi');

      // Primary matching logic: password + reset concepts
      if (hasPassword && hasReset) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'password_reset_concept'
        };
      }

      // Secondary matching: password + account (but not account reset)
      if (hasPassword && hasAccount && !queryLower.includes('reset my account')) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'password_account_concept'
        };
      }

      // Chinese language specific patterns
      if (queryLower.includes('密码') && (queryLower.includes('忘记') || queryLower.includes('丢失') || queryLower.includes('记不住') || queryLower.includes('重置'))) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'chinese_password_reset'
        };
      }

      // Explicit Chinese hard patterns mapping to this FAQ
      const hardPatternsZh = [
        /我忘记了密码[，,]?如何重置[？?]?/i,
        /我忘记了密码[，,]?怎么重置[？?]?/i,
        /我忘记了密码[，,]?要如何重(置|设)[？?]?/i,
        /我忘记了密码[，,]?要怎样重(置|设)[？?]?/i,
        /我忘记了密码[，,]?要怎么重(置|设)[？?]?/i,
        /我忘记了密码[，,]?如何重新设置[？?]?/i,
        /我忘记了密码[，,]?要怎样重新设置[？?]?/i,
        /我忘记了密码[，,]?要怎么重新设置[？?]?/i,
        /我忘记了 ?ezh?ishi ?的密码[，,]?如何重置[？?]?/i,
        /我忘记了 ?ezh?ishi ?密码[，,]?要怎么重置[？?]?/i,
        /密码忘记了[，,]?要如何重(置|设)[？?]?/i,
        /密码忘记了[，,]?怎么重(置|设)[？?]?/i,
        /忘记密码了[，,]?如何重(置|设)[？?]?/i,
        /忘记密码了[，,]?要怎样重(置|设)[？?]?/i,
        /我孩子忘记了密码[，,]?要怎么重置[？?]?/i,
        /我孩子忘记了 ?ezh?ishi ?密码[，,]?要如何重(置|设)[？?]?/i
      ];

      if (hardPatternsZh.some((re) => re.test(query))) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.99,
          matchType: 'hard_pattern_zh'
        };
      }

      // Mixed language patterns
      if ((queryLower.includes('密码') && (queryLower.includes('forgot') || queryLower.includes('lost') || queryLower.includes('reset'))) ||
          (queryLower.includes('password') && (queryLower.includes('忘记') || queryLower.includes('丢失') || queryLower.includes('重置')))) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'mixed_language_password_reset'
        };
      }

      // Help-seeking patterns with password context
      if (queryLower.includes('help') && hasPassword) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.85,
          matchType: 'help_seeking_password'
        };
      }

      // Question format patterns
      if ((queryLower.includes('how') || queryLower.includes('what') || queryLower.includes('what should i do')) && hasPassword) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'question_format_password'
        };
      }

      // "Get password back" patterns
      if (queryLower.includes('get my password back') || queryLower.includes('get password back')) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'get_password_back'
        };
      }

      // No match found
      return {
        success: false,
        query,
        matchedFAQ: null,
        answer: null,
        confidence: 0,
        matchType: 'no_match'
      };

    } catch (error) {
      return {
        success: false,
        query,
        error: error.message,
        confidence: 0,
        matchType: 'error'
      };
    }
  }

  // Get matcher information for monitoring
  getMatcherInfo() {
    return {
      name: 'Enhanced Password Reset Matcher',
      version: '1.0.0',
      features: [
        'Enhanced Fuzzy Matching',
        'Password Intent Recognition',
        'Chinese Language Support',
        'Advanced Typo Tolerance',
        'Concept-Based Matching',
        'Intent Conflict Detection'
      ],
      targetFAQ: this.targetFAQ?.questionEn || 'Not initialized'
    };
  }
}

export default EnhancedPasswordResetMatcher;
