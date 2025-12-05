// Enhanced Account Logged In Elsewhere Matcher - Production Module
// Extracted from test-account-logged-in-elsewhere-enhanced.js for production use

export class EnhancedAccountLoggedInElsewhereMatcher {
  constructor() {
    this.targetFAQ = null;
    this.initializeMatcher();
  }

  // Initialize the matcher with FAQ data
  async initializeMatcher() {
    try {
      // Load FAQ data - use the full answer from FAQ JSON
      this.targetFAQ = {
        questionEn: "Why did I get logged out with a message that my account is logged in elsewhere?",
        questionZh: "为什么我会被登出，并提示我的帐户已在别处登录？",
        answer: "eZhishi allows only one active session per account at a time for security and data integrity. If you see a message like \"your account is being logged-in elsewhere and has been logged out\", it means the system detected a login for your account from another browser or device, causing your current session to end. \nWhat to do: Ensure that you are only logged in on one device at a time. If you want to switch devices, properly log out from the first device before logging in on the second. If you encounter this message, close any other sessions (you might just wait a minute and then log in again, which will override any other session). If you did not initiate another login and suspect someone else is using your account, immediately reset your password to secure your account. It's also a good practice not to share your password and to keep it confidential. Once you log back in (with a new password if you changed it), the other person will be logged out. This one-login-at-a-time policy is to prevent concurrent use that could confuse the tracking of progress and to protect your account. So always log out after finishing your session, especially on shared or public computers, to avoid unintended concurrent logins."
      };
    } catch (error) {
      console.error('Error initializing enhanced matcher:', error);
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

  // Enhanced fuzzy match for "elsewhere" concept with compound word handling
  fuzzyMatchElsewhere(query) {
    const elsewhereVariants = [
      'elsewhere', '别处', '其他地方', 'other place', 'another device', 
      'other device', 'different device', 'another browser', 'other browser', 
      'different browser', '其他设备', '另一个设备', '另一个浏览器', '其他浏览器',
      'else where', 'other location', 'another location'
    ];

    // First check for exact matches
    for (const variant of elsewhereVariants) {
      if (query.toLowerCase().includes(variant)) {
        return true;
      }
    }

    // Enhanced compound word detection for "else where" -> "elsewhere"
    const words = query.toLowerCase().split(/\s+/);
    
    // Check for compound words like "else where", "other place", etc.
    for (let i = 0; i < words.length - 1; i++) {
      const compoundWord = words[i] + words[i + 1];
      const compoundWordWithSpace = words[i] + ' ' + words[i + 1];
      
      // Check if the compound word matches any variant
      for (const variant of elsewhereVariants) {
        if (compoundWord === variant || compoundWordWithSpace === variant) {
          return true;
        }
        
        // Fuzzy match for compound words
        if (compoundWord.length >= 6) { // Only check longer compound words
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
      if (word.length >= 4) { // Only check words with 4+ characters
        for (const variant of elsewhereVariants) {
          const distance = this.levenshteinDistance(word, variant);
          const maxDistance = Math.max(word.length, variant.length) * 0.4; // 40% tolerance
          
          if (distance <= maxDistance) {
            return true;
          }
        }
      }
    }

    // Special handling for "else where" pattern
    if (query.toLowerCase().includes('else') && query.toLowerCase().includes('where')) {
      return true;
    }

    // Special handling for "other place" pattern
    if (query.toLowerCase().includes('other') && query.toLowerCase().includes('place')) {
      return true;
    }

    return false;
  }

  // Main matching function for production use
  async findMatch(query) {
    try {
      const queryLower = query.toLowerCase().trim();
      
      // Exact match check
      const isExactMatch = queryLower.includes('logged out') && 
                          queryLower.includes('logged in elsewhere');
      
      if (isExactMatch) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 1.0,
          matchType: 'exact'
        };
      }

      // Check for key concept matches with more flexible logic
      // More comprehensive logout detection
      const hasLoggedOut = /logged\s+out|登出|logout|log\s+out|signed\s+out|kicked\s+out|forced\s+out|being\s+logged\s+out|got\s+logged\s+out|was\s+logged\s+out|被登出|强制登出|被.*登出/i.test(queryLower);
                          
      // Enhanced elsewhere matching with fuzzy capabilities
      const hasElsewhere = this.fuzzyMatchElsewhere(queryLower);
      
      // Early return if we have both key concepts (most reliable pattern)
      if (hasLoggedOut && hasElsewhere) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'concept'
        };
      }

      // Check for account-related terms (more comprehensive)
      const hasAccount = /account|帐户|账号|账户|profile|login|session/i.test(queryLower);

      // Check for message/notification patterns (broader matching)
      const hasMessage = /message|提示|说|says|told|notification|通知|received/i.test(queryLower);

      // Pattern 2: account + elsewhere (even without explicit logout)
      if (hasAccount && hasElsewhere) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'concept'
        };
      }

      // Pattern 3: message + elsewhere (broader catch)
      if (hasMessage && hasElsewhere) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'message'
        };
      }
      
      // Pattern 3.5: logout + message (even without explicit elsewhere, but implies it)
      if (hasLoggedOut && hasMessage) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.85,
          matchType: 'logout_message'
        };
      }

      // Pattern 4: Chinese-specific patterns (more comprehensive)
      const chineseLoggedOut = /登出|被登出|强制登出|被.*登出/i.test(queryLower);
      const chineseElsewhere = /别处|其他地方|其他设备|另一个设备|另一个浏览器|其他浏览器|在别处|在其他地方|在.*登录/i.test(queryLower);
      const chineseLogin = /登录|登入/i.test(queryLower);
      
      // Pattern 4a: Chinese logout + elsewhere
      if (chineseLoggedOut && chineseElsewhere) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'chinese'
        };
      }

      // Pattern 4b: Chinese logout + login (implies elsewhere login)
      if (chineseLoggedOut && chineseLogin) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'chinese_logout_login'
        };
      }

      // Pattern 5: Chinese account + elsewhere
      if (/账户|账号|帐户/i.test(queryLower) && chineseElsewhere) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'chinese_account'
        };
      }

      // Pattern 6: Chinese message pattern (收到消息/提示 + 别处登录)
      if (/收到|提示|消息|说/i.test(queryLower) && (chineseElsewhere || chineseLogin)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.9,
          matchType: 'chinese_message'
        };
      }
      
      // Pattern 7: Chinese system says pattern (系统说 + 登录/别处)
      if (/系统说|系统.*说/i.test(queryLower) && (chineseElsewhere || chineseLogin)) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.85,
          matchType: 'chinese_system'
        };
      }

      // No match found
      return {
        success: false,
        query,
        matchedFAQ: null,
        answer: null,
        confidence: 0,
        matchType: 'none'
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
      name: 'Enhanced Account Logged In Elsewhere Matcher',
      version: '1.0.0',
      features: [
        'Enhanced Fuzzy Matching',
        'Compound Word Detection', 
        'Chinese Language Support',
        'Advanced Typo Tolerance',
        'Concept-Based Matching'
      ],
      targetFAQ: this.targetFAQ?.questionEn || 'Not initialized'
    };
  }
}

export default EnhancedAccountLoggedInElsewhereMatcher;
