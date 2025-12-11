/**
 * Enhanced Reward Program Matcher
 * 
 * Specialized matcher for eZhishi Reward Program related questions
 * Handles queries about earning, using, and redeeming points/rewards
 */

export default class EnhancedRewardProgramMatcher {
  constructor() {
    // Reward program related keywords and patterns
    this.rewardKeywords = {
      english: {
        rewardTerms: [
          'reward',
          'rewards',
          'prize',
          'prizes',
          'zhishi star',
          'star program',
          'incentive'
        ],
        pointsTerms: [
          'point',
          'points',
          'star',
          'stars'
        ],
        actionTerms: {
          earn: ['earn', 'get', 'obtain', 'accumulate', 'collect', 'gain', 'receive'],
          use: ['use', 'redeem', 'exchange', 'spend', 'claim'],
          info: ['what', 'tell', 'explain', 'about', 'describe', 'how does', 'work']
        },
        problemTerms: {
          noPoints: ['no points', 'not getting', 'not receiving', 'not earning', 'no reward', 
                     'zero points', 'points not', "don't get", "didn't get", "aren't", 
                     'not added', 'not working', 'not increasing', 'not changing', 'still no',
                     "isn't changing", "aren't adding", "not earn", "don't receive"],
          completed: ['do my work', 'complete', 'finish', 'done', 'did', 'after', 'when', 
                     'do exercises', 'study', 'practice', 'work', 'homework', 'assignment']
        }
      },
      chinese: {
        rewardTerms: [
          '奖励',
          '知识之星',
          '积分',
          '礼物',
          '奖品'
        ],
        pointsTerms: [
          '积分',
          '分数',
          '星星'
        ],
        actionTerms: {
          earn: ['获得', '获取', '赚', '赚取', '得到', '拿到'],
          use: ['使用', '兑换', '换', '用'],
          info: ['什么', '是什么', '如何', '怎么', '怎样']
        },
        problemTerms: {
          noPoints: ['没有积分', '没有得到', '没有增加', '没有变化', '没积分', '不增加'],
          completed: ['完成', '做完', '做了', '练习后', '作业后', '之后']
        }
      }
    };

    // Target FAQ patterns to match
    this.targetFAQs = {
      general: "What is the eZhishi Reward Program and how can students earn or use points?",
      noPointsAdded: "Why are no points added when I do my work?"
    };

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /buddy.*point/i,
      /growth.*point/i,
      /学伴.*成长/,
      /成长点/
    ];
  }

  /**
   * Check if query is specifically about "no points added" problem
   */
  isNoPointsAddedQuery(query) {
    const queryLower = query.toLowerCase();
    
    // Check for "no points" indicators in English
    const hasNoPointsEn = this.rewardKeywords.english.problemTerms.noPoints.some(term =>
      queryLower.includes(term.toLowerCase())
    );
    
    // Special check for "don't/didn't" + "get/receive/earn" patterns (with possible words in between)
    const hasDontGetPattern = (
      (queryLower.includes("don't") || queryLower.includes("dont") || 
       queryLower.includes("didn't") || queryLower.includes("didnt")) &&
      (queryLower.includes('get') || queryLower.includes('receive') || 
       queryLower.includes('earn'))
    );
    
    // Check for "no points" indicators in Chinese
    const hasNoPointsZh = this.rewardKeywords.chinese.problemTerms.noPoints.some(term =>
      query.includes(term)
    );
    
    // Check for "completed work" context in English
    const hasCompletedWorkEn = this.rewardKeywords.english.problemTerms.completed.some(term =>
      queryLower.includes(term.toLowerCase())
    );
    
    // Check for "completed work" context in Chinese
    const hasCompletedWorkZh = this.rewardKeywords.chinese.problemTerms.completed.some(term =>
      query.includes(term)
    );
    
    // Check if query has points keyword
    const hasPointsTerm = this.rewardKeywords.english.pointsTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.rewardKeywords.chinese.pointsTerms.some(term =>
      query.includes(term)
    );
    
    // Special check for "balance" context (e.g., "balance isn't changing")
    const hasBalanceContext = queryLower.includes('balance') && 
                             (queryLower.includes('not') || queryLower.includes("isn't") || 
                              queryLower.includes("aren't") || queryLower.includes('no'));
    
    // Must have points term AND (no points indicator OR don't get pattern OR (not getting context + completed work) OR balance context)
    const isNoPointsQuery = hasPointsTerm && 
                           ((hasNoPointsEn || hasNoPointsZh) || 
                            hasDontGetPattern ||
                            ((hasCompletedWorkEn || hasCompletedWorkZh) && 
                             (hasNoPointsEn || hasNoPointsZh)) ||
                            hasBalanceContext);
    
    if (isNoPointsQuery) {
      console.log('🎯 Reward Program Matcher: "No points added" problem query detected');
      return true;
    }
    
    return false;
  }

  /**
   * Check if query is about Reward Program (not Buddy Program)
   */
  isRewardProgramQuery(query) {
    const queryLower = query.toLowerCase();
    
    // Check for negative patterns (Buddy Program queries)
    if (this.negativePatterns.some(pattern => pattern.test(query))) {
      console.log('🚫 Reward Program Matcher: Query is about Buddy Program, skipping');
      return false;
    }

    // CRITICAL: Exclude security breach / account hacking queries
    // These should be handled by the Account Hacked matcher instead
    const securityBreachKeywords = [
      'hack', 'hacked', 'hacker', 'haking', 'haked',
      'compromised', 'compromise', 'breach', 'breached',
      'stolen', 'stole', 'theft', 'steal',
      'unauthorized', 'unauthorised', 'unauthorize',
      'intruded', 'intrusion', 'invaded',
      'accessed by someone', 'someone else logged',
      'someone used', 'someone accessed',
      'taken by', 'used by someone',
      '被盗', '盗用', '被黑', '黑客', '入侵',
      '被别人', '他人', '被人'
    ];
    
    const hasSecurityBreach = securityBreachKeywords.some(keyword => 
      queryLower.includes(keyword.toLowerCase()) || query.includes(keyword)
    );
    
    if (hasSecurityBreach) {
      console.log('🚫 Reward Program Matcher: Security breach/account hacking query detected, skipping (should be handled by Account Hacked matcher)');
      return false;
    }

    // CRITICAL: Prevent login-only queries from matching Reward Program FAQ
    // Login-related keywords (English and Chinese)
    const loginKeywords = [
      'login', 'log in', 'signin', 'sign in', 'sign-in', 'cannot login', 
      "can't login", 'cant login', 'unable to login', 'login problem',
      'login failed', 'login error', 'access denied', 'cannot access',
      '登录', '登入', '无法登录', '不能登录', '登录失败', '登录错误',
      '无法登入', '不能登入', '登入失败', '登入错误', '账户登录', '账号登录'
    ];
    
    const hasLoginContext = loginKeywords.some(keyword => 
      queryLower.includes(keyword.toLowerCase()) || query.includes(keyword)
    );
    
    // Check if query has reward/points keywords
    const hasRewardTerm = this.rewardKeywords.english.rewardTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.rewardKeywords.chinese.rewardTerms.some(term =>
      query.includes(term)
    );
    
    const hasPointsTerm = this.rewardKeywords.english.pointsTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.rewardKeywords.chinese.pointsTerms.some(term =>
      query.includes(term)
    );
    
    // If query has login context but NO reward/points terms, exclude it
    // (Exception: "no points added" queries that mention login are still valid)
    if (hasLoginContext && !hasRewardTerm && !hasPointsTerm) {
      // Check if it's a "no points added" problem query (which is valid even with login context)
      if (!this.isNoPointsAddedQuery(query)) {
        console.log('🚫 Reward Program Matcher: Login-only query detected (no reward/points context), skipping');
        return false;
      }
    }

    // First check if it's a "no points added" problem query
    if (this.isNoPointsAddedQuery(query)) {
      return true;
    }

    // Reward/points keyword presence already calculated above (hasRewardTerm, hasPointsTerm)

    // Check for action terms (earn, use, what is, etc.)
    const hasActionTerm = 
      Object.values(this.rewardKeywords.english.actionTerms).some(terms =>
        terms.some(term => queryLower.includes(term.toLowerCase()))
      ) || 
      Object.values(this.rewardKeywords.chinese.actionTerms).some(terms =>
        terms.some(term => query.includes(term))
      );

    // Special handling for "get points" queries
    if (queryLower.includes('get') && (queryLower.includes('point') || queryLower.includes('积分'))) {
      // Check if it's about obtaining points (not location/direction)
      const isLocationQuery = queryLower.includes('get to') || 
                             queryLower.includes('address') ||
                             queryLower.includes('location');
      
      if (!isLocationQuery) {
        console.log('🎯 Reward Program Matcher: "get points" query detected');
        return true;
      }
    }

    // Require at least points term + (reward term OR action term)
    const isRewardQuery = hasPointsTerm && (hasRewardTerm || hasActionTerm);
    
    if (isRewardQuery) {
      console.log('🎯 Reward Program Matcher: Reward program query detected');
    }

    return isRewardQuery;
  }

  /**
   * Find matching FAQ for Reward Program queries
   */
  findMatch(query, faqs) {
    if (!this.isRewardProgramQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Reward Program Matcher activated');

    // Check if it's a "no points added" problem query
    const isNoPointsProblem = this.isNoPointsAddedQuery(query);
    
    if (isNoPointsProblem) {
      console.log('🔍 Looking for "No points added" FAQ...');
      
      // Find the specific "Why are no points added" FAQ
      for (const faq of faqs) {
        if (faq.questionEn === this.targetFAQs.noPointsAdded ||
            faq.questionZh === '为什么我完成练习后没有积分？') {
          console.log(`✅ "No points added" FAQ matched: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.98,
            matchType: 'enhanced_reward_program_no_points_match',
            reason: 'No points added problem query detected'
          };
        }
      }
      
      // Also check for FAQs with similar content
      for (const faq of faqs) {
        const faqLower = faq.questionEn.toLowerCase();
        const faqZh = faq.questionZh || '';
        
        if ((faqLower.includes('no points') && faqLower.includes('added')) ||
            (faqLower.includes('points not') && faqLower.includes('work')) ||
            (faqZh.includes('没有积分') && faqZh.includes('完成'))) {
          console.log(`✅ "No points added" FAQ matched by pattern: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.95,
            matchType: 'enhanced_reward_program_no_points_match',
            reason: 'No points added FAQ pattern matched'
          };
        }
      }
    }

    // Otherwise, find the general Reward Program FAQ
    for (const faq of faqs) {
      // Direct FAQ match for general reward program
      if (faq.questionEn === this.targetFAQs.general) {
        console.log(`✅ General Reward Program FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_reward_program_match',
          reason: 'Reward program query detected'
        };
      }

      // Check if this is the reward program FAQ by checking answer content
      if (faq.answer && faq.answer.includes('eZhishi Reward Program') && 
          faq.answer.includes('Zhishi Star')) {
        console.log(`✅ Reward Program FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_reward_program_match',
          reason: 'Reward program FAQ identified by answer content'
        };
      }

      // Check question content
      const faqLower = faq.questionEn.toLowerCase();
      const faqZh = faq.questionZh || '';
      
      const isRewardFAQ = (
        (faqLower.includes('reward program') || faqLower.includes('reward') && faqLower.includes('point')) ||
        (faqZh.includes('奖励计划') || faqZh.includes('知识之星'))
      ) && (
        faqLower.includes('earn') || faqLower.includes('use') || 
        faqZh.includes('获取') || faqZh.includes('使用')
      );

      if (isRewardFAQ) {
        console.log(`✅ Reward Program FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.9,
          matchType: 'enhanced_reward_program_match',
          reason: 'Reward program FAQ pattern matched'
        };
      }
    }

    console.log('⚠️ Reward Program query detected but no specific FAQ found');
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

    // Reward keyword match
    if (this.rewardKeywords.english.rewardTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Points keyword match
    if (this.rewardKeywords.english.pointsTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Action term match
    Object.values(this.rewardKeywords.english.actionTerms).forEach(terms => {
      if (terms.some(term => queryLower.includes(term) && faqLower.includes(term))) {
        score += 10;
      }
    });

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
      
      console.log(`🎯 Reward Program Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isRewardProgramQuery(query);
  }
}
