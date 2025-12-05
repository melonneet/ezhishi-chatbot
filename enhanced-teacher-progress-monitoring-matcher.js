/**
 * Enhanced Teacher Progress Monitoring Matcher
 * 
 * Specialized matcher for "How can teachers monitor student progress on eZhishi?" FAQ
 * Handles queries about teachers monitoring, tracking, viewing student progress, reports, analytics, etc.
 */

export default class EnhancedTeacherProgressMonitoringMatcher {
  constructor() {
    // Teacher progress monitoring related keywords and patterns
    this.progressKeywords = {
      english: {
        teacherTerms: [
          'teacher',
          'teachers',
          'instructor',
          'instructors',
          'educator',
          'educators'
        ],
        monitoringTerms: [
          'monitor',
          'monitoring',
          'track',
          'tracking',
          'view',
          'viewing',
          'see',
          'seeing',
          'check',
          'checking',
          'access',
          'accessing',
          'observe',
          'observing',
          'watch',
          'watching'
        ],
        progressTerms: [
          'progress',
          'performance',
          'results',
          'outcomes',
          'achievement',
          'achievements',
          'development',
          'growth',
          'improvement',
          'improvements'
        ],
        studentTerms: [
          'student',
          'students',
          'learner',
          'learners',
          'pupil',
          'pupils',
          'class',
          'classes'
        ],
        reportTerms: [
          'report',
          'reports',
          'analytics',
          'data',
          'statistics',
          'stats',
          'dashboard',
          'chart',
          'charts',
          'graph',
          'graphs',
          'trend',
          'trends',
          'summary',
          'summaries'
        ],
        featureTerms: [
          'assignment report',
          'learning analytics',
          'progress chart',
          'performance trend',
          'real-time',
          'real time',
          'export',
          'exportable',
          'hbl',
          'home-based learning',
          'inactivity alert',
          'login tracking'
        ],
        questionTerms: [
          'how',
          'what',
          'way',
          'ways',
          'method',
          'methods',
          'can',
          'do',
          'does'
        ]
      },
      chinese: {
        teacherTerms: [
          '老师',
          '教师',
          '教员'
        ],
        monitoringTerms: [
          '监控',
          '跟踪',
          '查看',
          '看',
          '检查',
          '访问',
          '观察'
        ],
        progressTerms: [
          '进度',
          '表现',
          '成绩',
          '成果',
          '成就',
          '发展',
          '成长',
          '改进'
        ],
        studentTerms: [
          '学生',
          '学习者',
          '学员',
          '班级',
          '课堂'
        ],
        reportTerms: [
          '报告',
          '分析',
          '数据',
          '统计',
          '仪表板',
          '图表',
          '趋势',
          '总结'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '什么',
          '方法',
          '方式',
          '可以',
          '能'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "How can teachers monitor student progress on eZhishi?";
    this.targetFAQZh = "老师如何通过 eZhishi 跟踪学生的学习进度？";

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /student.*track.*own/i,
      /student.*monitor.*own/i,
      /how.*student.*track.*own/i,
      /how.*student.*monitor.*own/i,
      /学生.*自己.*跟踪/i,
      /学生.*自己.*监控/i,
      /我.*自己的.*进度/i,
      /my.*own.*progress/i,
      /my.*own.*learning/i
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
   * Check if query is about teacher progress monitoring
   */
  isTeacherProgressMonitoringQuery(query) {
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

    // Check for teacher terms (explicit or implied through context)
    const hasTeacherTerm = this.progressKeywords.english.teacherTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.teacherTerms.some(term =>
      query.includes(term)
    );

    // Check for monitoring/tracking terms
    const hasMonitoringTerm = this.progressKeywords.english.monitoringTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.monitoringTerms.some(term =>
      query.includes(term)
    );

    // Check for progress/performance terms
    const hasProgressTerm = this.progressKeywords.english.progressTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.progressTerms.some(term =>
      query.includes(term)
    );

    // Check for student terms
    const hasStudentTerm = this.progressKeywords.english.studentTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.studentTerms.some(term =>
      query.includes(term)
    );

    // Check for report/analytics terms
    const hasReportTerm = this.progressKeywords.english.reportTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.reportTerms.some(term =>
      query.includes(term)
    );

    // Check for specific feature terms
    const hasFeatureTerm = this.progressKeywords.english.featureTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    );

    const hasFirstPersonPronoun = /\b(i|my|me|mine|i'm|i am)\b/.test(queryLower);

    // First person queries (I, my) in teacher context
    const isFirstPersonTeacher = (
      hasFirstPersonPronoun &&
      (hasMonitoringTerm || hasProgressTerm || hasReportTerm) &&
      (hasStudentTerm || queryLower.includes('class'))
    );

    // Core pattern: (teacher OR first person) AND (monitor/track/view) AND (progress/student/report)
    const corePattern = (
      (hasTeacherTerm || isFirstPersonTeacher) &&
      (hasMonitoringTerm || hasReportTerm || hasFeatureTerm) &&
      (hasProgressTerm || hasStudentTerm || hasReportTerm || hasFeatureTerm)
    );

    // Alternative patterns for specific features
    const reportPattern = (
      (hasTeacherTerm || isFirstPersonTeacher) &&
      (hasReportTerm || hasFeatureTerm) &&
      (hasStudentTerm || hasProgressTerm)
    );

    // Chinese queries about teacher progress monitoring
    const isChineseProgressQuery = (
      (this.progressKeywords.chinese.teacherTerms.some(term => query.includes(term)) ||
       query.includes('我') || query.includes('我的')) &&
      (this.progressKeywords.chinese.monitoringTerms.some(term => query.includes(term)) ||
       this.progressKeywords.chinese.reportTerms.some(term => query.includes(term))) &&
      (this.progressKeywords.chinese.progressTerms.some(term => query.includes(term)) ||
       this.progressKeywords.chinese.studentTerms.some(term => query.includes(term)))
    );

    // Queries about specific monitoring features
    const featurePattern = (
      (hasTeacherTerm || isFirstPersonTeacher) &&
      hasFeatureTerm
    );

    // Queries about "ways" or "methods" to monitor progress
    const methodPattern = (
      (queryLower.includes('way') || queryLower.includes('method') || 
       queryLower.includes('how') || queryLower.includes('can')) &&
      (hasTeacherTerm || isFirstPersonTeacher) &&
      (hasMonitoringTerm || hasProgressTerm || hasReportTerm)
    );

    // Queries with "how to" + progress/monitoring terms (even without explicit teacher term if context suggests teacher)
    const howToPattern = (
      (queryLower.includes('how to') || queryLower.includes('how do')) &&
      (hasMonitoringTerm || hasProgressTerm || hasReportTerm) &&
      (hasStudentTerm || hasProgressTerm) &&
      !queryLower.includes('student.*own') && // Exclude student self-monitoring
      !queryLower.includes('my own')
    );

    // Chinese queries without explicit teacher term but with progress/monitoring context
    const chineseProgressOnly = (
      !hasTeacherTerm && // No explicit teacher term
      (this.progressKeywords.chinese.monitoringTerms.some(term => query.includes(term)) ||
       this.progressKeywords.chinese.reportTerms.some(term => query.includes(term))) &&
      (this.progressKeywords.chinese.progressTerms.some(term => query.includes(term)) ||
       this.progressKeywords.chinese.studentTerms.some(term => query.includes(term))) &&
      (query.includes('如何') || query.includes('怎么') || query.includes('怎样') || query.includes('可以'))
    );

    if (corePattern || reportPattern || isChineseProgressQuery || featurePattern || methodPattern || howToPattern || chineseProgressOnly) {
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for teacher progress monitoring queries
   */
  findMatch(query, faqs) {
    if (!this.isTeacherProgressMonitoringQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Teacher Progress Monitoring Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Teacher Progress Monitoring FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_teacher_progress_monitoring_match',
          reason: 'Teacher progress monitoring query detected'
        };
      }

      // Check if this is the teacher progress monitoring FAQ by checking answer content
      if (faq.answer && 
          (faq.answer.includes('Assignment Reports') || faq.answer.includes('assignment reports')) &&
          (faq.answer.includes('Learning Analytics') || faq.answer.includes('learning analytics')) &&
          (faq.answer.includes('Real-Time Updates') || faq.answer.includes('real-time updates') || faq.answer.includes('Real-Time'))) {
        console.log(`✅ Teacher Progress Monitoring FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_teacher_progress_monitoring_match',
          reason: 'Teacher progress monitoring FAQ identified by answer content'
        };
      }

      // Check question content patterns
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isTeacherProgressFAQ = (
        (faqLower.includes('teacher') || faqZh.includes('教师') || faqZh.includes('老师')) &&
        (faqLower.includes('monitor') || faqLower.includes('track') || 
         faqZh.includes('监控') || faqZh.includes('跟踪')) &&
        (faqLower.includes('progress') || faqLower.includes('student') ||
         faqZh.includes('进度') || faqZh.includes('学生'))
      );

      if (isTeacherProgressFAQ) {
        console.log(`✅ Teacher Progress Monitoring FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_teacher_progress_monitoring_match',
          reason: 'Teacher progress monitoring FAQ pattern matched'
        };
      }
    }

    console.log('⚠️ Teacher progress monitoring query detected but no specific FAQ found');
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

    // Teacher keyword match
    if (this.progressKeywords.english.teacherTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 20;
    }

    // Monitoring keyword match
    if (this.progressKeywords.english.monitoringTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 20;
    }

    // Progress keyword match
    if (this.progressKeywords.english.progressTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 15;
    }

    // Student keyword match
    if (this.progressKeywords.english.studentTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 15;
    }

    // Report/Analytics keyword match
    if (this.progressKeywords.english.reportTerms.some(term => 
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
      
      console.log(`Teacher Progress Monitoring Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isTeacherProgressMonitoringQuery(query);
  }
}
