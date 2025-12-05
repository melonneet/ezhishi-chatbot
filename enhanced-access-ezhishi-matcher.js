/**
 * Enhanced Access eZhishi Matcher
 * 
 * Specialized matcher for "How do I access eZhishi?" FAQ
 * Handles queries about accessing, using, visiting, signing up for, and registering on eZhishi
 */

export default class EnhancedAccessEzhishiMatcher {
  constructor() {
    // Access-related keywords and patterns
    this.keywords = {
      english: {
        accessTerms: [
          'access',
          'acess', // common typo
          'acces', // common typo
          'get to',
          'get',
          'reach',
          'visit',
          'go to',
          'enter'
        ],
        useTerms: [
          'use',
          'using',
          'utilize'
        ],
        signupTerms: [
          'sign up',
          'signup',
          'register',
          'registration',
          'create account',
          'new account',
          'account'
        ],
        loginTerms: [
          'login',
          'log in',
          'log on',
          'sign in',
          'signin'
        ],
        platformTerms: [
          'ezhishi',
          'ezhish', // typo
          'ezishi', // typo
          'platform',
          'website',
          'site',
          'portal',
          'system'
        ],
        questionTerms: [
          'how',
          'how to',
          'how do',
          'how can',
          // IMPORTANT: we intentionally do NOT treat generic "what" as an access-intent keyword
          // because queries like "What is eZhishi?" should map to the definition FAQ,
          // not to the access/usage FAQ.
          'where',
          'where can',
          'way',
          'ways'
        ],
        actionTerms: [
          'download',
          'start',
          'begin',
          'first time',
          'new user',
          'getting started'
        ]
      },
      chinese: {
        accessTerms: [
          '访问',
          '进入',
          '打开',
          '找到',
          '到达'
        ],
        useTerms: [
          '使用',
          '怎样使用',
          '如何使用',
          '怎么使用'
        ],
        signupTerms: [
          '注册',
          '登记',
          '开户',
          '创建账号'
        ],
        loginTerms: [
          '登录',
          '登入',
          '登陆'
        ],
        platformTerms: [
          'ezhishi',
          '平台',
          '网站',
          '网址',
          '系统'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          // 同样地，我们避免把泛泛的“什么”视为访问意图，
          // 以免像“什么是eZhishi？”这类定义问题误导到访问FAQ。
          '哪里',
          '在哪',
          '怎样可以'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How do I access eZhishi?";
    this.targetFAQZh = "我要怎样使用ezhishi?";

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents
    this.negativePatterns = [
      // Login issues (different intent)
      /cannot.*login|can't.*login|unable.*login|login.*problem|login.*issue|登录.*问题|无法.*登录/i,
      // Password reset (different intent)
      /password.*reset|forgot.*password|reset.*password|忘记.*密码|重置.*密码/i,
      // Contact support (different intent)
      /contact.*support|help.*desk|phone.*number|email.*address|联系方式|联系电话/i,
      // Teacher/student specific features (different intent)
      /teacher.*use|student.*use|how.*teacher|how.*student|教师.*使用|学生.*使用/i,
      // Specific features (different intent)
      /assignment|homework|eassignment|作业|练习/i,
      // Progress tracking (different intent)
      /progress|tracking|monitor|进度|追踪/i
      ,
      // Device / equipment / requirement questions should be handled by equipment/software FAQ, not access FAQ
      /equipment|software|device|devices|hardware|requirements?|requirement|电脑|平板|手机|设备/i
    ];
  }

  /**
   * Normalize common typos in the query
   */
  normalizeTypos(query) {
    if (!query || typeof query !== 'string') {
      return query;
    }
    
    // Common typo corrections
    const typoMap = {
      'acess': 'access',
      'acces': 'access',
      'ezhish': 'ezhishi',
      'ezishi': 'ezhishi',
      'signin': 'sign in',
      'signup': 'sign up'
    };
    
    let normalized = query.toLowerCase();
    for (const [typo, correct] of Object.entries(typoMap)) {
      normalized = normalized.replace(new RegExp(`\\b${typo}\\b`, 'gi'), correct);
    }
    
    return normalized;
  }

  /**
   * Check if query is about accessing eZhishi
   */
  isAccessEzhishiQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    // Normalize typos first
    const normalizedQuery = this.normalizeTypos(query);
    const queryLower = normalizedQuery.toLowerCase().trim();
    const originalQuery = query;
    
    // Check for negative patterns first - exclude queries about other intents
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Must have platform term (ezhishi)
    const hasPlatformTerm = this.keywords.english.platformTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.platformTerms.some(term =>
      originalQuery.includes(term)
    );

    if (!hasPlatformTerm) {
      // Exception: queries like "access ezhishi" or "how to access" are still valid
      // But if it's just "eZhishi" alone, it might be ambiguous
      if (queryLower.trim() === 'ezhishi' || queryLower.trim() === 'ezhishi.com') {
        return true; // Just the platform name should match
      }
      // If no platform term and no clear access intent, skip
      const hasAccessIntent = this.keywords.english.accessTerms.some(term =>
        queryLower.includes(term.toLowerCase())
      ) || this.keywords.chinese.accessTerms.some(term =>
        originalQuery.includes(term)
      );
      if (!hasAccessIntent) {
        return false;
      }
    }

    // Check for access/use/signup/login/question terms
    const hasAccessTerm = this.keywords.english.accessTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.accessTerms.some(term =>
      originalQuery.includes(term)
    );

    const hasUseTerm = this.keywords.english.useTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.useTerms.some(term =>
      originalQuery.includes(term)
    );

    const hasSignupTerm = this.keywords.english.signupTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.signupTerms.some(term =>
      originalQuery.includes(term)
    );

    const hasLoginTerm = this.keywords.english.loginTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.loginTerms.some(term =>
      originalQuery.includes(term)
    );

    const hasQuestionTerm = this.keywords.english.questionTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.questionTerms.some(term =>
      originalQuery.includes(term)
    );

    const hasActionTerm = this.keywords.english.actionTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );

    // Additional guard: definition-style "what is eZhishi" questions should NOT
    // be treated as access-intent queries. Those should go to the dedicated
    // "What is eZhishi?" FAQ handled by the main matcher pipeline.
    const isDefinitionWhatIsEzhishi =
      /\bwhat\s+is\s+ezhishi\b/i.test(queryLower) ||
      /eZhishi是什么|什么是eZhishi/i.test(originalQuery);

    if (isDefinitionWhatIsEzhishi) {
      return false;
    }

    // Core patterns:
    // 1. (how/how to/how do) + (access/get to/visit) + (ezhishi)
    const corePattern1 = hasQuestionTerm && (hasAccessTerm || hasUseTerm) && hasPlatformTerm;
    
    // 2. (access/get to/visit) + (ezhishi)
    const corePattern2 = (hasAccessTerm || hasUseTerm) && hasPlatformTerm;
    
    // 3. (sign up/register) + (for/on) + (ezhishi)
    const signupPattern = hasSignupTerm && hasPlatformTerm;
    
    // 4. (login/log in) + (to) + (ezhishi) - but ONLY if it's about first time access
    const loginPattern = hasLoginTerm && hasPlatformTerm && 
                        (queryLower.includes('first time') || 
                         queryLower.includes('first') || 
                         queryLower.includes('new user') ||
                         queryLower.includes('how') ||
                         queryLower.includes('第一次') ||
                         queryLower.includes('新用户'));
    
    // 5. (how) + (use) + (ezhishi)
    const usePattern = hasQuestionTerm && hasUseTerm && hasPlatformTerm;
    
    // 6. (what/where) + (is) + (ezhishi website/url)
    const whatWherePattern = (queryLower.includes('what') || queryLower.includes('where')) && 
                            hasPlatformTerm && 
                            (queryLower.includes('website') || 
                             queryLower.includes('url') || 
                             queryLower.includes('address') ||
                             queryLower.includes('site') ||
                             queryLower.includes('网站') ||
                             queryLower.includes('网址'));
    
    // 7. (download/get) + (ezhishi) + (app)
    const downloadPattern = (queryLower.includes('download') || queryLower.includes('get')) && 
                           hasPlatformTerm && 
                           (queryLower.includes('app') || queryLower.includes('application') || queryLower.includes('应用'));
    
    // 8. (start/begin) + (using) + (ezhishi)
    const startPattern = hasActionTerm && hasPlatformTerm;
    
    // 9. Just "ezhishi" or "ezhishi.com" (ambiguous but likely access intent)
    const simplePattern = (queryLower.trim() === 'ezhishi' || 
                          queryLower.trim() === 'ezhishi.com' ||
                          queryLower.trim() === 'www.ezhishi.com');
    
    // Chinese patterns
    const chineseAccessPattern = this.keywords.chinese.accessTerms.some(term => originalQuery.includes(term));
    const chineseUsePattern = this.keywords.chinese.useTerms.some(term => originalQuery.includes(term));
    const chineseSignupPattern = this.keywords.chinese.signupTerms.some(term => originalQuery.includes(term));
    const chineseLoginPattern = this.keywords.chinese.loginTerms.some(term => originalQuery.includes(term));
    const chineseQuestionPattern = this.keywords.chinese.questionTerms.some(term => originalQuery.includes(term));
    const chinesePlatformPattern = this.keywords.chinese.platformTerms.some(term => originalQuery.includes(term));
    
    const chinesePattern = chinesePlatformPattern && 
                          (chineseAccessPattern || chineseUsePattern || chineseSignupPattern || 
                           chineseLoginPattern || chineseQuestionPattern);

    // Exact phrase matches
    const exactPhrasePattern = (
      queryLower.includes('how do i access') ||
      queryLower.includes('how to access') ||
      queryLower.includes('how can i access') ||
      queryLower.includes('access ezhishi') ||
      queryLower.includes('visit ezhishi') ||
      queryLower.includes('get to ezhishi') ||
      queryLower.includes('go to ezhishi') ||
      queryLower.includes('sign up for ezhishi') ||
      queryLower.includes('register for ezhishi') ||
      queryLower.includes('use ezhishi') ||
      queryLower.includes('using ezhishi')
    );

    // Mixed patterns
    const mixedPattern = (
      (hasPlatformTerm && (hasAccessTerm || hasUseTerm || hasSignupTerm || hasActionTerm)) ||
      (hasQuestionTerm && hasPlatformTerm) ||
      (simplePattern)
    );

    if (corePattern1 || corePattern2 || signupPattern || loginPattern || usePattern || 
        whatWherePattern || downloadPattern || startPattern || simplePattern || 
        chinesePattern || exactPhrasePattern || mixedPattern) {
      console.log('🎯 Access eZhishi Matcher: Query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for access eZhishi queries
   */
  findMatch(query, faqs) {
    // Normalize typos before checking
    const normalizedQuery = this.normalizeTypos(query);
    if (!this.isAccessEzhishiQuery(normalizedQuery)) {
      return null;
    }

    console.log('🎯 Enhanced Access eZhishi Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ || faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Access eZhishi FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_access_ezhishi_match',
          reason: 'Access eZhishi query detected'
        };
      }

      // Check by question content
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isAccessEzhishiFAQ = (
        (faqLower.includes('how do i access') && faqLower.includes('ezhishi')) ||
        (faqLower.includes('access') && faqLower.includes('ezhishi') && 
         (faqLower.includes('visiting') || faqLower.includes('signing up'))) ||
        (faqZh.includes('使用') && faqZh.includes('ezhishi')) ||
        (faqZh.includes('访问') && faqZh.includes('ezhishi'))
      );

      if (isAccessEzhishiFAQ) {
        console.log(`✅ Access eZhishi FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_access_ezhishi_match',
          reason: 'Access eZhishi FAQ pattern matched'
        };
      }

      // Check answer content for access/website/account context
      if (faq.answer && 
          ((faq.answer.includes('www.eZhishi.com') || faq.answer.includes('www.ezhishi.com')) &&
           (faq.answer.includes('signing up') || faq.answer.includes('sign up') || 
            faq.answer.includes('visiting') || faq.answer.includes('visit')) &&
           (faq.answer.includes('account') || faq.answer.includes('browsers') || 
            faq.answer.includes('desktop') || faq.answer.includes('mobile')))) {
        console.log(`✅ Access eZhishi FAQ matched by answer content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.97,
          matchType: 'enhanced_access_ezhishi_match',
          reason: 'Access eZhishi FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Access eZhishi query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
    let score = 0;

    // Exact match bonus
    if (queryLower === faqLower) {
      score += 50;
    }

    // Key phrase matches
    if (queryLower.includes('access') && faqLower.includes('access')) {
      score += 40;
    }

    if (queryLower.includes('ezhishi') && faqLower.includes('ezhishi')) {
      score += 35;
    }

    // Access keyword match
    if (this.keywords.english.accessTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 25;
    }

    // Platform keyword match
    if (this.keywords.english.platformTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Question keyword match
    if (this.keywords.english.questionTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 15;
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
      
      console.log(`🎯 Access eZhishi Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isAccessEzhishiQuery(query);
  }
}

