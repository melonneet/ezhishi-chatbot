/**
 * Enhanced Teacher Integration Matcher
 * 
 * Specialized matcher for "How can teachers integrate eZhishi into their lessons?" FAQ
 * Handles queries about teachers using, integrating, incorporating eZhishi in teaching
 */

export default class EnhancedTeacherIntegrationMatcher {
  constructor() {
    // Teacher integration related keywords and patterns
    this.integrationKeywords = {
      english: {
        teacherTerms: [
          'teacher',
          'teachers',
          'instructor',
          'instructors',
          'educator',
          'educators'
        ],
        integrationTerms: [
          'integrate',
          'integration',
          'incorporate',
          'incorporation',
          'implement',
          'implementation',
          'use',
          'using',
          'utilize',
          'utilization',
          'add',
          'adding',
          'include',
          'including'
        ],
        contextTerms: [
          'lesson',
          'lessons',
          'class',
          'classes',
          'classroom',
          'teaching',
          'teach',
          'instruction',
          'curriculum',
          'syllabus'
        ],
        questionTerms: [
          'how',
          'what',
          'way',
          'ways',
          'method',
          'methods',
          'practice',
          'practices',
          'best practice',
          'should',
          'can',
          'do'
        ]
      },
      chinese: {
        teacherTerms: [
          '老师',
          '教师',
          '教员'
        ],
        integrationTerms: [
          '融入',
          '整合',
          '使用',
          '利用',
          '应用',
          '加入',
          '纳入',
          '采用'
        ],
        contextTerms: [
          '课堂',
          '教学',
          '课程',
          '课',
          '教学',
          '授课'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '什么',
          '方法',
          '方式'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "How can teachers integrate eZhishi into their lessons?";

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /student.*use/i,
      /how.*student/i,
      /学生.*使用/,
      /assign.*homework/i,
      /assign.*assignment/i,
      /布置.*作业/,
      /review.*feedback/i,
      /查看.*反馈/
    ];
  }

  /**
   * Helper to safely detect standalone English terms
   */
  includesEnglishWord(text, term) {
    if (!text || !term) return false;
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`\\b${escaped}\\b`, 'i');
    return pattern.test(text);
  }

  /**
   * Check if query is about teacher integration
   */
  isTeacherIntegrationQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    
    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for eZhishi mention (required for this query type)
    const mentionsEzhishi = /ezhishi|ezhi\s*shi/i.test(queryLower) || /知识网|ezhishi/i.test(query);
    
    // Check for teacher terms (explicit or implied through context)
    const hasTeacherTerm = this.integrationKeywords.english.teacherTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.integrationKeywords.chinese.teacherTerms.some(term =>
      query.includes(term)
    );

    // Check for integration/use terms
    const hasIntegrationTerm = this.integrationKeywords.english.integrationTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.integrationKeywords.chinese.integrationTerms.some(term =>
      query.includes(term)
    );

    // Check for context terms (lesson, teaching, etc.)
    const hasContextTerm = this.integrationKeywords.english.contextTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.integrationKeywords.chinese.contextTerms.some(term =>
      query.includes(term)
    );

    const hasFirstPersonPronoun = /\b(i|my|me|mine|i'm|i am)\b/.test(queryLower);

    // First person queries (I, my) in teaching context with eZhishi are likely teacher queries
    const isFirstPersonTeaching = (
      hasFirstPersonPronoun &&
      (hasContextTerm || hasIntegrationTerm) &&
      mentionsEzhishi
    );

    // Must have: eZhishi mention AND (teacher term OR first person in teaching context) AND (integration term OR context term)
    const isTeacherIntegrationQuery = 
      mentionsEzhishi && 
      (hasTeacherTerm || isFirstPersonTeaching) && 
      (hasIntegrationTerm || hasContextTerm);

    // Special case: queries about "ways", "methods", "best practices" for using eZhishi in teaching
    const isMethodQuery = (
      (queryLower.includes('way') || queryLower.includes('method') || 
       queryLower.includes('best practice') || queryLower.includes('practice')) &&
      mentionsEzhishi &&
      (hasContextTerm || hasIntegrationTerm)
    );

    // Chinese queries about using eZhishi in teaching (even without explicit teacher term)
    const isChineseTeachingQuery = (
      !hasTeacherTerm && // No explicit teacher term
      (query.includes('如何') || query.includes('怎么') || query.includes('怎样')) && // Question word
      (query.includes('教学') || query.includes('课堂') || query.includes('课')) && // Teaching context
      mentionsEzhishi
    );

    if (isTeacherIntegrationQuery || isMethodQuery || isChineseTeachingQuery) {
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for teacher integration queries
   */
  findMatch(query, faqs) {
    if (!this.isTeacherIntegrationQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Teacher Integration Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === '教师如何将 eZhishi 融入课堂教学中？') {
        console.log(`✅ Teacher Integration FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_teacher_integration_match',
          reason: 'Teacher integration query detected'
        };
      }

      // Check if this is the teacher integration FAQ by checking answer content
      if (faq.answer && 
          faq.answer.includes('Assign specific exercises') &&
          faq.answer.includes('management tools') &&
          faq.answer.includes('track student progress')) {
        console.log(`✅ Teacher Integration FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_teacher_integration_match',
          reason: 'Teacher integration FAQ identified by answer content'
        };
      }

      // Check question content patterns
      const faqLower = faq.questionEn.toLowerCase();
      const faqZh = faq.questionZh || '';
      
      const isTeacherIntegrationFAQ = (
        (faqLower.includes('teacher') || faqZh.includes('教师') || faqZh.includes('老师')) &&
        (faqLower.includes('integrate') || faqLower.includes('use') || faqLower.includes('incorporate') ||
         faqZh.includes('融入') || faqZh.includes('使用') || faqZh.includes('整合')) &&
        (faqLower.includes('lesson') || faqLower.includes('classroom') || faqLower.includes('teaching') ||
         faqZh.includes('课堂') || faqZh.includes('教学'))
      );

      if (isTeacherIntegrationFAQ) {
        console.log(`Teacher Integration FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.9,
          matchType: 'enhanced_teacher_integration_match',
          reason: 'Teacher integration FAQ pattern matched'
        };
      }
    }

    console.log('⚠️ Teacher integration query detected but no specific FAQ found');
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

    // Teacher keyword match
    if (this.integrationKeywords.english.teacherTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 20;
    }

    // Integration keyword match
    if (this.integrationKeywords.english.integrationTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 20;
    }

    // Context keyword match
    if (this.integrationKeywords.english.contextTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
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
      
      console.log(`Teacher Integration Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isTeacherIntegrationQuery(query);
  }
}
