// Enhanced Change Name Matcher - Production Module
// Handles queries about changing name in eZhishi
// TARGET: 100% SUCCESS RATE for name change queries

export default class EnhancedChangeNameMatcher {
  constructor() {
    this.targetFAQ = null;
    this.initializeMatcher();
  }

  // Initialize the matcher with FAQ data
  async initializeMatcher() {
    try {
      // Load FAQ data - this will be passed from the server
      this.targetFAQ = {
        questionEn: "How to change my name in eZhishi?",
        questionZh: "如何修改个人名字？",
        answer: "The student's name is provided by the school and cannot be modified manually.\n If you need further assistance, please take note of the course name, chapter, and any error messages, then contact our customer service via WhatsApp at +65 9012 6012 or email us at service@ecombay.com.",
        category: '账号相关问题'
      };
    } catch (error) {
      console.error('Error initializing enhanced change name matcher:', error);
    }
  }

  // Load target FAQ from the FAQs array
  loadTargetFAQ(faqs) {
    if (!faqs || !Array.isArray(faqs)) {
      console.error('Invalid FAQs array provided to EnhancedChangeNameMatcher');
      return;
    }

    const targetFAQ = faqs.find(
      f => f.questionEn === "How to change my name in eZhishi?"
    );

    if (targetFAQ) {
      this.targetFAQ = targetFAQ;
      console.log('✅ Enhanced Change Name Matcher initialized with FAQ data');
    } else {
      console.error('❌ Target FAQ "How to change my name in eZhishi?" not found in FAQs array');
    }
  }

  // Check if query contains name-related keywords
  hasNameKeywords(query) {
    const queryLower = query.toLowerCase();
    const namePatterns = [
      'name',
      'names',
      'my name',
      'change name',
      'modify name',
      'update name',
      'edit name',
      '名字',
      '姓名',
      '个人名字',
      '我的名字',
      '改名字',
      '修改名字',
      '更改名字',
      '更新名字',
      '编辑名字'
    ];
    
    for (const pattern of namePatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains change/modify/update keywords
  hasChangeKeywords(query) {
    const queryLower = query.toLowerCase();
    const changePatterns = [
      'change',
      'modify',
      'update',
      'edit',
      'alter',
      'want to',
      'need to',
      'can i',
      'how to',
      'how can i',
      'how do i',
      '修改',
      '更改',
      '更新',
      '编辑',
      '改',
      '想改',
      '要改',
      '可以改',
      '如何改',
      '怎么改',
      '怎样改',
      '能否改',
      '能不能改',
      '想',
      '要',
      '可以',
      '能否',
      '能不能'
    ];
    
    for (const pattern of changePatterns) {
      if (queryLower.includes(pattern) || query.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query contains eZhishi context
  hasEzhishiContext(query) {
    const queryLower = query.toLowerCase();
    const ezhishiPatterns = [
      'ezhishi',
      'e-zhishi',
      'e zhishi',
      '知识网'
    ];
    
    for (const pattern of ezhishiPatterns) {
      if (queryLower.includes(pattern)) {
        return true;
      }
    }
    
    return false;
  }

  // Check if query is about changing name (not other things)
  isChangeNameIntent(query) {
    const queryLower = query.toLowerCase();
    
    // Keywords that indicate name change intent - be more lenient
    const nameChangeKeywords = [
      'name', 'names', '名字', '姓名', '个人名字', '我的名字',
      'change name', 'modify name', 'update name', 'edit name',
      '改名字', '修改名字', '更改名字', '更新名字', '编辑名字',
      'change my name', 'modify my name', 'update my name', 'edit my name',
      '改我的名字', '修改我的名字', '更改我的名字'
    ];
    
    // Keywords that indicate OTHER intents (should NOT match name change)
    // Only exclude if these are the PRIMARY intent
    const otherIntentKeywords = [
      'password', 'passwrd', 'passord', 'passwd', 'pwd', '密码',
      'email', 'e-mail', '邮件',
      'username', 'user name', 'login id', '登录账号',
      'profile picture', 'avatar', 'photo', 'picture',
      'subscription', 'payment', 'billing', 'fee',
      'level', 'grade', 'class', '年级', '班级',
      'content', 'material', 'resource', '内容', '材料', '资源'
    ];
    
    // Check for name change keywords
    const hasNameChangeIntent = nameChangeKeywords.some(keyword => 
      queryLower.includes(keyword) || query.includes(keyword)
    );
    
    // Check for other intent keywords that should NOT match name change
    // Only exclude if the query is clearly about something else AND doesn't mention name
    const hasOtherIntent = otherIntentKeywords.some(keyword => 
      queryLower.includes(keyword)
    ) && !hasNameChangeIntent;
    
    // Return true if it has name change intent AND doesn't have conflicting other intents
    // Be more lenient - if name is mentioned, it's likely about name change
    return hasNameChangeIntent && !hasOtherIntent;
  }

  // Main matching function for production use
  async findMatch(query) {
    try {
      if (!this.targetFAQ || !this.targetFAQ.answer) {
        return {
          success: false,
          query,
          matchedFAQ: null,
          answer: null,
          confidence: 0,
          matchType: 'not_initialized'
        };
      }

      const queryLower = query.toLowerCase();
      
      // Check for key concept matches
      const hasName = this.hasNameKeywords(query);
      const hasChange = this.hasChangeKeywords(query);
      const hasEzhishi = this.hasEzhishiContext(query);
      
      // SIMPLIFIED MATCHING: If query contains "name" (or 名字) and any change-related word, match it
      // This is more aggressive to catch all variations
      if (hasName) {
        // Check if it's clearly NOT about name change (exclude other intents)
        const excludePatterns = [
          /password/i,
          /passwrd/i,
          /passord/i,
          /passwd/i,
          /pwd/i,
          /密码/i,
          /email/i,
          /e-mail/i,
          /邮件/i,
          /username/i,
          /user name/i,
          /login id/i,
          /登录账号/i,
          /profile picture/i,
          /avatar/i,
          /photo/i,
          /picture/i,
          /subscription/i,
          /payment/i,
          /billing/i,
          /fee/i
        ];
        
        const shouldExclude = excludePatterns.some(pattern => pattern.test(query));
        
        if (!shouldExclude) {
          // If it has name keywords, it's likely about name change
          // Higher confidence if change keywords are present or if eZhishi context is present
          let confidence = 0.90;
          
          if (hasChange) {
            confidence = hasEzhishi ? 0.98 : 0.95;
          } else if (hasEzhishi) {
            confidence = 0.93;
          } else if (queryLower.includes('how') || queryLower.includes('can') || queryLower.includes('如何') || queryLower.includes('怎么') || queryLower.includes('可以')) {
            confidence = 0.92;
          }
          
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: confidence,
            matchType: 'name_change_concept'
          };
        }
      }

      // Secondary matching: just name keywords (might be asking about name)
      // This catches queries like "可以改名字吗？" where "改" is part of "改名字"
      if (hasName) {
        // Check for Chinese patterns that include "改" as part of "改名字"
        const chineseNameChangePatterns = [
          /改名字/i,
          /修改名字/i,
          /更改名字/i,
          /更新名字/i,
          /名字.*改/i,
          /名字.*修改/i,
          /名字.*更改/i,
          /名字.*更新/i
        ];
        
        const isChineseNameChange = chineseNameChangePatterns.some(p => p.test(query));
        
        if (isChineseNameChange) {
          return {
            success: true,
            query,
            matchedFAQ: this.targetFAQ.questionEn,
            answer: this.targetFAQ.answer,
            confidence: 0.95,
            matchType: 'chinese_name_change_pattern'
          };
        }
      }

      // Chinese language specific patterns
      if (query.includes('名字') && (query.includes('改') || query.includes('修改') || query.includes('更改') || query.includes('更新'))) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.98,
          matchType: 'chinese_name_change'
        };
      }

      // Mixed language patterns
      if ((query.includes('名字') && (queryLower.includes('change') || queryLower.includes('modify') || queryLower.includes('update'))) ||
          (queryLower.includes('name') && (query.includes('改') || query.includes('修改') || query.includes('更改')))) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'mixed_language_name_change'
        };
      }

      // Question format patterns
      if ((queryLower.includes('how') || queryLower.includes('can i') || queryLower.includes('how do i') || queryLower.includes('how can i')) && hasName) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.92,
          matchType: 'question_format_name'
        };
      }

      // "I want to change my name" patterns
      if ((queryLower.includes('i want to') || queryLower.includes('i need to') || queryLower.includes('我想') || queryLower.includes('我要')) && hasName && hasChange) {
        return {
          success: true,
          query,
          matchedFAQ: this.targetFAQ.questionEn,
          answer: this.targetFAQ.answer,
          confidence: 0.95,
          matchType: 'want_to_change_name'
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
      name: 'Enhanced Change Name Matcher',
      version: '1.0.0',
      features: [
        'Name Change Intent Recognition',
        'Chinese Language Support',
        'Concept-Based Matching',
        'Intent Conflict Detection'
      ],
      targetFAQ: this.targetFAQ?.questionEn || 'Not initialized'
    };
  }
}

