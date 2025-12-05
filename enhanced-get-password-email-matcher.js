/**
 * Enhanced Get Password Email Matcher
 * 
 * Specialized matcher for "I used 'Get Password' but didn't receive the password email. What should I do?" FAQ
 * Handles queries about not receiving password reset emails after using Get Password feature
 */

export default class EnhancedGetPasswordEmailMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ_EN = "I used \"Get Password\" but didn't receive the password email. What should I do?";
    this.targetFAQ_ZH = "我使用了\"忘记密码\"功能，但没有收到邮件，该怎么办？";

    // Keywords and patterns
    this.keywords = {
      english: {
        getPasswordTerms: [
          'get password',
          'getpassword',
          'get-password',
          'get password',
          'used get password',
          'used getpassword',
          'clicked get password',
          'clicked getpassword',
          'requested password',
          'requested my password',
          'requested password via',
          'forgot password',
          'forgotpassword',
          'forgot-password',
          'password reset',
          'passwordreset',
          'password-reset',
          'reset password',
          'resetpassword',
          'reset-password',
          'retrieve password',
          'retrievepassword',
          'retrieve-password'
        ],
        emailTerms: [
          'email',
          'e-mail',
          'mail',
          'message',
          'messages'
        ],
        notReceivedTerms: [
          'didn\'t receive',
          'did not receive',
          'not receive',
          'haven\'t received',
          'have not received',
          'hasn\'t received',
          'has not received',
          'was not received',
          'wasn\'t received',
          'not received',
          'no.*received',
          'didn\'t get',
          'did not get',
          'not get',
          'haven\'t got',
          'have not got',
          'hasn\'t got',
          'has not got',
          'didn\'t arrive',
          'did not arrive',
          'not arrive',
          'hasn\'t arrived',
          'has not arrived',
          'never arrived',
          'not receiving',
          'not receiving',
          'missing',
          'no email',
          'no mail',
          'email didn\'t come',
          'email did not come',
          'email never came',
          'email is missing',
          'email hasn\'t come',
          'email has not come',
          'email with.*password.*didn\'t come',
          'email with.*password.*did not come',
          'email with.*password.*not.*come'
        ],
        questionTerms: [
          'what should i do',
          'what should i do?',
          'what do i do',
          'what do i do?',
          'what can i do',
          'what can i do?',
          'how to',
          'how do i',
          'what to do',
          'help',
          'please help',
          'need help'
        ]
      },
      chinese: {
        forgotPasswordTerms: [
          '忘记密码',
          '忘记密码功能',
          '忘记密码功能',
          '找回密码',
          '重置密码',
          '取回密码',
          '恢复密码'
        ],
        emailTerms: [
          '邮件',
          '电子邮件',
          'email',
          'e-mail',
          '邮件',
          '信息',
          '消息'
        ],
        notReceivedTerms: [
          '没有收到',
          '未收到',
          '没收到',
          '收不到',
          '没有收到',
          '未收到',
          '没收到',
          '收不到',
          '没有收到邮件',
          '未收到邮件',
          '没收到邮件',
          '收不到邮件',
          '邮件没有收到',
          '邮件未收到',
          '邮件没收到',
          '邮件收不到',
          '邮件没有来',
          '邮件没来',
          '邮件未到',
          '邮件没到',
          '邮件丢失',
          '邮件缺失'
        ],
        questionTerms: [
          '该怎么办',
          '怎么办',
          '应该怎么办',
          '需要怎么办',
          '要怎么办',
          '该怎么办呢',
          '怎么办',
          '我该怎么办',
          '应该怎么办',
          '需要怎么办',
          '要怎么办',
          '该怎么办呢',
          '怎么办',
          '如何',
          '怎样',
          '怎么',
          '请帮',
          '请帮忙',
          '帮帮我',
          '需要帮助',
          '需要帮忙'
        ]
      }
    };
  }

  /**
   * Check if query is about not receiving password email after using Get Password
   */
  isGetPasswordEmailQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Check for Get Password / Forgot Password terms
    // Also check for patterns like "used get password", "clicked get password", etc.
    const hasGetPasswordTerm = this.keywords.english.getPasswordTerms.some(term => 
      queryLower.includes(term)
    ) || this.keywords.chinese.forgotPasswordTerms.some(term => 
      originalQuery.includes(term)
    ) || queryLower.includes('get password') || 
       queryLower.includes('getpassword') ||
       queryLower.includes('forgot password') ||
       queryLower.includes('password reset') ||
       queryLower.includes('reset password');

    if (!hasGetPasswordTerm) {
      return false;
    }

    // Check for email terms
    const hasEmailTerm = this.keywords.english.emailTerms.some(term => 
      queryLower.includes(term)
    ) || this.keywords.chinese.emailTerms.some(term => 
      originalQuery.includes(term)
    );

    if (!hasEmailTerm) {
      return false;
    }

    // Check for "not received" terms - also check for patterns like "was received", "no ... received"
    const hasNotReceivedTerm = this.keywords.english.notReceivedTerms.some(term => 
      queryLower.includes(term)
    ) || this.keywords.chinese.notReceivedTerms.some(term => 
      originalQuery.includes(term)
    ) || /no.*password.*email.*was.*received/i.test(queryLower) ||
       /no.*email.*was.*received/i.test(queryLower) ||
       /email.*with.*password.*didn.*come/i.test(queryLower) ||
       /email.*with.*password.*did not come/i.test(queryLower) ||
       /email.*with.*password.*not.*come/i.test(queryLower) ||
       /was not received/i.test(queryLower) ||
       /wasn.*received/i.test(queryLower);

    if (!hasNotReceivedTerm) {
      return false;
    }

    // Additional patterns - more flexible matching
    const patterns = [
      /used.*get.*password.*didn.*receive.*email/i,
      /used.*get.*password.*not.*receive.*email/i,
      /used.*get.*password.*no.*email/i,
      /used.*get.*password.*haven.*receive.*email/i,
      /used.*get.*password.*hasn.*receive.*email/i,
      /used.*get.*password.*didn.*get.*email/i,
      /used.*get.*password.*not.*get.*email/i,
      /used.*get.*password.*email.*didn.*come/i,
      /used.*get.*password.*email.*not.*arrive/i,
      /used.*get.*password.*email.*hasn.*arrive/i,
      /used.*get.*password.*email.*missing/i,
      /used.*get.*password.*email.*never.*arrive/i,
      /get.*password.*email.*didn.*come/i,
      /get.*password.*email.*not.*arrive/i,
      /get.*password.*email.*missing/i,
      /get.*password.*didn.*receive.*email/i,
      /get.*password.*not.*receive.*email/i,
      /get.*password.*no.*email/i,
      /clicked.*get.*password.*didn.*get.*email/i,
      /clicked.*get.*password.*not.*receive.*email/i,
      /requested.*password.*didn.*receive.*email/i,
      /requested.*password.*not.*receive.*email/i,
      /requested.*password.*reset.*didn.*receive.*email/i,
      /requested.*password.*reset.*not.*receive.*email/i,
      /forgot.*password.*didn.*receive.*email/i,
      /forgot.*password.*not.*receive.*email/i,
      /password.*reset.*didn.*receive.*email/i,
      /password.*reset.*not.*receive.*email/i,
      /didn.*receive.*password.*email.*after.*using.*get.*password/i,
      /didn.*receive.*password.*email.*after.*get.*password/i,
      /didn.*get.*password.*email.*after.*using.*get.*password/i,
      /didn.*get.*password.*email.*after.*get.*password/i,
      /no.*password.*email.*was.*received/i,
      /no.*email.*was.*received/i,
      /email.*with.*password.*didn.*come/i,
      /email.*with.*password.*did not come/i,
      /email.*with.*password.*not.*come/i,
      /忘记密码.*没有收到.*邮件/i,
      /忘记密码.*未收到.*邮件/i,
      /忘记密码.*没收到.*邮件/i,
      /忘记密码.*收不到.*邮件/i,
      /使用了.*忘记密码.*没有收到.*邮件/i,
      /使用了.*忘记密码.*未收到.*邮件/i,
      /使用了.*忘记密码.*没收到.*邮件/i,
      /使用了.*忘记密码.*收不到.*邮件/i,
      /使用了.*忘记密码功能.*没有收到.*邮件/i,
      /使用了.*忘记密码功能.*未收到.*邮件/i,
      /使用了.*忘记密码功能.*没收到.*邮件/i,
      /使用了.*忘记密码功能.*收不到.*邮件/i
    ];

    const matchesPattern = patterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );

    return matchesPattern || (hasGetPasswordTerm && hasEmailTerm && hasNotReceivedTerm);
  }

  /**
   * Find matching FAQ for Get Password email queries
   */
  findMatch(query, faqs) {
    if (!this.isGetPasswordEmailQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Get Password Email Matcher activated');

    // Find the target FAQ
    if (!Array.isArray(faqs)) {
      return null;
    }

    for (const faq of faqs) {
      if (!faq) continue;
      
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ_EN ||
          faq.questionZh === this.targetFAQ_ZH) {
        console.log(`✅ Get Password Email FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_get_password_email_match',
          reason: 'Get Password email query detected'
        };
      }

      // Check if this is the Get Password email FAQ by checking answer content
      if (faq.answer && 
          (faq.answer.includes('spam/junk folder') ||
           faq.answer.includes('spam or junk') ||
           faq.answer.includes('email delivery is delayed') ||
           faq.answer.includes('wait a few minutes') ||
           faq.answer.includes('refresh your inbox')) &&
          (faq.answer.includes('password reset request') ||
           faq.answer.includes('did not receive the email'))) {
        console.log(`✅ Get Password Email FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          score: 0.98,
          similarity: 0.98,
          matchType: 'enhanced_get_password_email_match',
          reason: 'Get Password email FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Get Password email query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = faq.questionEn.toLowerCase();
    let score = 0;

    // Exact match bonus
    if (queryLower === faqLower) {
      score += 50;
    }

    // Get Password keyword match
    if (this.keywords.english.getPasswordTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Email keyword match
    if (this.keywords.english.emailTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Not received keyword match
    if (this.keywords.english.notReceivedTerms.some(term => 
      queryLower.includes(term)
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
      result.score = Math.max(result.score, confidenceScore);
      
      console.log(`Get Password Email Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isGetPasswordEmailQuery(query);
  }
}

