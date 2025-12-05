/**
 * Enhanced Student Effective Use Matcher
 * 
 * Specialized matcher for "How can students use eZhishi effectively?" FAQ
 * Handles queries about students using, learning, studying effectively on eZhishi
 */

export default class EnhancedStudentEffectiveUseMatcher {
  constructor() {
    // Student effective use related keywords and patterns
    this.effectiveUseKeywords = {
      english: {
        studentTerms: [
          'student',
          'students',
          'learner',
          'learners',
          'child',
          'children',
          'kid',
          'kids',
          'my child',
          'my kid'
        ],
        effectiveTerms: [
          'effectively',
          'effective',
          'efficiently',
          'efficient',
          'better',
          'best',
          'optimize',
          'optimization',
          'improve',
          'improvement',
          'maximize',
          'maximum',
          'tips',
          'tip',
          'strategies',
          'strategy',
          'ways',
          'way',
          'methods',
          'method',
          'practices',
          'practice',
          'best practice',
          'recommended',
          'recommendation',
          'suggestions',
          'suggestion',
          'advice',
          'guide',
          'guidance'
        ],
        useTerms: [
          'use',
          'using',
          'utilize',
          'utilization',
          'learn',
          'learning',
          'study',
          'studying',
          'practice',
          'practicing'
        ],
        outcomeTerms: [
          'results',
          'outcomes',
          'performance',
          'progress',
          'improvement',
          'success',
          'achieve',
          'get better',
          'make the most',
          'get the most out'
        ],
        questionTerms: [
          'how',
          'what',
          'which',
          'should',
          'can',
          'do',
          'to'
        ]
      },
      chinese: {
        studentTerms: [
          '学生',
          '孩子',
          '小孩',
          '儿童'
        ],
        effectiveTerms: [
          '有效',
          '有效地',
          '高效',
          '更好地',
          '最好',
          '最佳',
          '优化',
          '提高',
          '改进',
          '最大化',
          '技巧',
          '方法',
          '方式',
          '策略',
          '建议',
          '推荐',
          '指导'
        ],
        useTerms: [
          '使用',
          '利用',
          '学习',
          '练习',
          '应用'
        ],
        outcomeTerms: [
          '效果',
          '成果',
          '成绩',
          '进步',
          '提高',
          '改善',
          '充分利用'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '什么',
          '哪些'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "How can students use eZhishi effectively?";

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /teacher.*use/i,
      /teacher.*integrate/i,
      /how.*teacher/i,
      /老师.*使用/,
      /老师.*融入/,
      /教师.*使用/,
      /assign.*homework/i,
      /assign.*assignment/i,
      /布置.*作业/,
      /review.*feedback/i,
      /查看.*反馈/,
      /password/i,
      /reset/i,
      /忘记密码/,
      /office.*hour/i,
      /address/i,
      /地址/,
      /工作时间/
    ];
  }

  /**
   * Check if query is about student effective use
   */
  isStudentEffectiveUseQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const queryOriginal = query.trim();
    
    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(queryOriginal)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for eZhishi mention (required for this query type)
    // But allow Chinese queries that are clearly about eZhishi usage even without explicit mention
    const mentionsEzhishi = /ezhishi|ezhi\s*shi/i.test(queryLower) || /知识网|ezhishi/i.test(queryOriginal);
    
    // Special case: Chinese queries about learning effectiveness on eZhishi (implied context)
    const isChineseLearningQuery = (
      queryOriginal.includes('学生') && 
      (queryOriginal.includes('学习效果') || queryOriginal.includes('效果最好')) &&
      !queryOriginal.includes('老师')
    );
    
    // Special case: "eZhishi使用建议" - explicit eZhishi mention
    const isEzhishiUsageSuggestion = (
      queryOriginal.includes('eZhishi') && queryOriginal.includes('使用建议')
    );
    
    if (!mentionsEzhishi && !isChineseLearningQuery && !isEzhishiUsageSuggestion) {
      return false;
    }

    // Check for student terms (explicit or implied)
    const hasStudentTerm = this.effectiveUseKeywords.english.studentTerms.some(term =>
      queryLower.includes(term)
    ) || this.effectiveUseKeywords.chinese.studentTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Check for effective/improvement terms
    const hasEffectiveTerm = this.effectiveUseKeywords.english.effectiveTerms.some(term =>
      queryLower.includes(term)
    ) || this.effectiveUseKeywords.chinese.effectiveTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Check for use/learning terms
    const hasUseTerm = this.effectiveUseKeywords.english.useTerms.some(term =>
      queryLower.includes(term)
    ) || this.effectiveUseKeywords.chinese.useTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Check for outcome terms
    const hasOutcomeTerm = this.effectiveUseKeywords.english.outcomeTerms.some(term =>
      queryLower.includes(term)
    ) || this.effectiveUseKeywords.chinese.outcomeTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Check for question terms
    const hasQuestionTerm = this.effectiveUseKeywords.english.questionTerms.some(term =>
      queryLower.includes(term)
    ) || this.effectiveUseKeywords.chinese.questionTerms.some(term =>
      queryOriginal.includes(term)
    );

    // Pattern 1: "How can students use eZhishi effectively?" - direct match
    const isDirectPattern = (
      hasQuestionTerm &&
      (hasStudentTerm || queryLower.includes('i ') || queryLower.includes('my ')) &&
      hasUseTerm &&
      (hasEffectiveTerm || hasOutcomeTerm)
    );

    // Pattern 1a: "How should students use eZhishi?" - should/can variations (even without "effectively")
    const isShouldUsePattern = (
      (queryLower.includes('should') || queryLower.includes('can') || 
       queryLower.includes('do') || queryLower.includes('to')) &&
      (hasStudentTerm || queryLower.includes('i ') || queryLower.includes('my child') ||
       queryLower.includes('my kid') || queryLower.includes('students')) &&
      (hasUseTerm || queryLower.includes('use') || queryLower.includes('learn') ||
       queryLower.includes('study') || queryOriginal.includes('使用') ||
       queryOriginal.includes('学习')) &&
      !queryLower.includes('teacher') &&
      !queryOriginal.includes('老师')
    );

    // Pattern 2: "How to use eZhishi effectively?" - implied student
    const isImpliedStudentPattern = (
      hasQuestionTerm &&
      hasUseTerm &&
      (hasEffectiveTerm || hasOutcomeTerm) &&
      !queryLower.includes('teacher') &&
      !queryOriginal.includes('老师') &&
      !queryOriginal.includes('教师')
    );

    // Pattern 3: "Tips for using eZhishi" - asking for tips
    const isTipsPattern = (
      (queryLower.includes('tip') || queryLower.includes('best practice') || 
       queryLower.includes('strategy') || queryLower.includes('way') ||
       queryOriginal.includes('技巧') || queryOriginal.includes('方法') ||
       queryOriginal.includes('建议') || queryOriginal.includes('推荐')) &&
      hasUseTerm
    );

    // Pattern 4: "How to make the most of eZhishi?" - maximize usage
    const isMaximizePattern = (
      (queryLower.includes('make the most') || queryLower.includes('get the most') ||
       queryLower.includes('maximize') || queryOriginal.includes('充分利用') ||
       queryOriginal.includes('最大化')) &&
      mentionsEzhishi
    );

    // Pattern 5: "What is the best way to use eZhishi?" - best way
    const isBestWayPattern = (
      (queryLower.includes('best way') || queryLower.includes('best method') ||
       queryLower.includes('recommended way') || queryOriginal.includes('最佳') ||
       queryOriginal.includes('最好')) &&
      hasUseTerm
    );

    // Pattern 6: Chinese queries about effective use
    const isChineseEffectivePattern = (
      (queryOriginal.includes('如何') || queryOriginal.includes('怎么') || 
       queryOriginal.includes('怎样')) &&
      (queryOriginal.includes('有效') || queryOriginal.includes('更好地') ||
       queryOriginal.includes('最好') || queryOriginal.includes('最佳')) &&
      (queryOriginal.includes('使用') || queryOriginal.includes('学习'))
    );

    // Pattern 7: Keywords-only queries (minimal structure)
    const isKeywordsOnly = (
      (queryLower.includes('ezhishi') && 
       (queryLower.includes('effective') || queryLower.includes('better') ||
        queryLower.includes('best') || queryLower.includes('tip') ||
        queryLower.includes('way'))) ||
      (queryOriginal.includes('eZhishi') && 
       (queryOriginal.includes('有效') || queryOriginal.includes('技巧') ||
        queryOriginal.includes('方法') || queryOriginal.includes('建议')))
    );

    // Pattern 8: "How can I/my child use eZhishi better?"
    const isFirstPersonPattern = (
      (queryLower.includes('i ') || queryLower.includes('my child') ||
       queryLower.includes('my kid')) &&
      hasUseTerm &&
      (hasEffectiveTerm || hasOutcomeTerm)
    );

    // Pattern 9: Specific feature queries that are part of effective use
    const isFeatureQuery = (
      ((queryLower.includes('set goal') || queryLower.includes('goal') ||
        queryLower.includes('follow curriculum') || queryLower.includes('curriculum') ||
        queryLower.includes('practice regular') || queryLower.includes('practice') ||
        queryOriginal.includes('目标') || queryOriginal.includes('课程') ||
        queryOriginal.includes('练习')) &&
       mentionsEzhishi &&
       (hasStudentTerm || !queryLower.includes('teacher')) &&
       !queryOriginal.includes('老师')) ||
      // "How to follow curriculum on eZhishi?" - specific pattern
      (queryLower.includes('follow') && queryLower.includes('curriculum') && mentionsEzhishi) ||
      // "How should students set goals on eZhishi?" - specific pattern
      (queryLower.includes('set') && queryLower.includes('goal') && 
       (hasStudentTerm || queryLower.includes('students')) && mentionsEzhishi)
    );

    // Pattern 10: Chinese queries about learning effectiveness
    const isChineseLearningEffectiveness = (
      ((queryOriginal.includes('学习效果') || queryOriginal.includes('效果最好') ||
        (queryOriginal.includes('学习') && queryOriginal.includes('效果'))) &&
       (mentionsEzhishi || queryOriginal.includes('学生')) &&
       !queryOriginal.includes('老师')) ||
      // "学生怎样学习效果最好？" - specific pattern (eZhishi implied in context)
      (queryOriginal.includes('学生') && 
       (queryOriginal.includes('学习效果') || queryOriginal.includes('效果最好') ||
        (queryOriginal.includes('学习') && queryOriginal.includes('效果'))) &&
       !queryOriginal.includes('老师'))
    );

    // Pattern 11: "Can you tell me..." polite requests
    const isPoliteRequest = (
      (queryLower.includes('can you tell') || queryLower.includes('tell me') ||
       queryLower.includes('please tell')) &&
      (hasStudentTerm || queryLower.includes('students')) &&
      (hasUseTerm || hasEffectiveTerm) &&
      mentionsEzhishi
    );

    // Pattern 12: Chinese "使用建议" (usage suggestions)
    const isChineseUsageSuggestion = (
      // "eZhishi使用建议" - specific pattern (highest priority)
      (queryOriginal.includes('eZhishi') && queryOriginal.includes('使用建议')) ||
      // Other usage suggestion patterns
      ((queryOriginal.includes('使用建议') || 
        (queryOriginal.includes('建议') && queryOriginal.includes('使用') && 
         !queryOriginal.includes('反馈'))) &&
       (mentionsEzhishi || queryOriginal.includes('eZhishi')) &&
       !queryOriginal.includes('反馈') && // Not feedback
       !queryOriginal.includes('老师'))
    );

    return isDirectPattern || isShouldUsePattern || isImpliedStudentPattern || 
           isTipsPattern || isMaximizePattern || isBestWayPattern || 
           isChineseEffectivePattern || isKeywordsOnly || isFirstPersonPattern ||
           isFeatureQuery || isChineseLearningEffectiveness || isPoliteRequest ||
           isChineseUsageSuggestion;
  }

  /**
   * Find matching FAQ for student effective use queries
   */
  findMatch(query, faqs) {
    if (!this.isStudentEffectiveUseQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Student Effective Use Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === '学生如何有效地使用eZhishi？') {
        console.log(`✅ Student Effective Use FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_student_effective_use_match',
          reason: 'Student effective use query detected'
        };
      }

      // Check if this is the student effective use FAQ by checking answer content
      if (faq.answer && 
          faq.answer.includes('Set Goals') &&
          faq.answer.includes('Follow Curriculum') &&
          faq.answer.includes('Engage with Multimedia') &&
          faq.answer.includes('Review Feedback') &&
          faq.answer.includes('Practice Regularly')) {
        console.log(`✅ Student Effective Use FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_student_effective_use_match',
          reason: 'Student effective use FAQ identified by answer content'
        };
      }

      // Check question content patterns
      const faqLower = faq.questionEn.toLowerCase();
      const faqZh = faq.questionZh || '';
      
      const isStudentEffectiveUseFAQ = (
        (faqLower.includes('student') || faqZh.includes('学生')) &&
        (faqLower.includes('use') || faqLower.includes('effectively') ||
         faqZh.includes('使用') || faqZh.includes('有效')) &&
        !faqLower.includes('teacher') &&
        !faqZh.includes('教师') &&
        !faqZh.includes('老师')
      );

      if (isStudentEffectiveUseFAQ) {
        console.log(`✅ Student Effective Use FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_student_effective_use_match',
          reason: 'Student effective use FAQ pattern matched'
        };
      }
    }

    console.log('⚠️ Student effective use query detected but no specific FAQ found');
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

    // Student keyword match
    if (this.effectiveUseKeywords.english.studentTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Effective keyword match
    if (this.effectiveUseKeywords.english.effectiveTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Use keyword match
    if (this.effectiveUseKeywords.english.useTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 15;
    }

    // eZhishi mention bonus
    if (/ezhishi|ezhi\s*shi/i.test(queryLower)) {
      score += 10;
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
      
      console.log(`🎯 Student Effective Use Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isStudentEffectiveUseQuery(query);
  }
}

