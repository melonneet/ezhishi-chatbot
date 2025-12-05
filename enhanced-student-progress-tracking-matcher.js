/**
 * Enhanced Student Progress Tracking Matcher
 * 
 * Specialized matcher for "How can students track their own learning progress on eZhishi?" FAQ
 * Handles queries about students tracking, monitoring, viewing their own learning progress
 */

export default class EnhancedStudentProgressTrackingMatcher {
  constructor() {
    // Student progress tracking related keywords and patterns
    this.progressKeywords = {
      english: {
        studentTerms: [
          'student',
          'students',
          'learner',
          'learners',
          'i',
          'my',
          'me',
          'myself',
          'own'
        ],
        trackingTerms: [
          'track',
          'tracking',
          'monitor',
          'monitoring',
          'view',
          'viewing',
          'see',
          'seeing',
          'check',
          'checking',
          'find',
          'finding',
          'access',
          'accessing',
          'review',
          'reviewing',
          'look',
          'looking'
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
          'improvements',
          'learning progress',
          'study progress',
          'my progress',
          'own progress',
          'my learning',
          'own learning'
        ],
        selfTerms: [
          'own',
          'myself',
          'my own',
          'personal',
          'individual',
          'self',
          'themselves',
          'their own'
        ],
        historyTerms: [
          'history',
          'record',
          'records',
          'report',
          'reports',
          'progress report',
          'dashboard',
          'analytics',
          'stats',
          'statistics',
          'summary',
          'summaries',
          'overview',
          'past assignments',
          'previous homework',
          'practice results',
          'results history',
          'activity log',
          'activity history'
        ],
        questionTerms: [
          'how',
          'what',
          'where',
          'way',
          'ways',
          'method',
          'methods',
          'can',
          'do',
          'does',
          'to'
        ]
      },
      chinese: {
        studentTerms: [
          '学生',
          '我',
          '我的',
          '自己',
          '自己的'
        ],
        trackingTerms: [
          '跟踪',
          '监控',
          '查看',
          '看',
          '检查',
          '找到',
          '访问',
          '回顾',
          '查看'
        ],
        progressTerms: [
          '进度',
          '学习进度',
          '学习成果',
          '表现',
          '成绩',
          '成果',
          '成就',
          '发展',
          '成长',
          '改进',
          '我的进度',
          '自己的进度'
        ],
        selfTerms: [
          '自己',
          '自己的',
          '个人',
          '我的'
        ],
        historyTerms: [
          '记录',
          '历史',
          '报告',
          '进度报告',
          '统计',
          '数据',
          '概览',
          '历史作业',
          '作业记录',
          '练习结果',
          '练习记录'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '什么',
          '哪里',
          '方法',
          '方式',
          '可以',
          '能'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "How can students track their own learning progress on eZhishi?";
    this.targetFAQZh = "学生如何在 eZhishi 上跟踪自己的学习进度？";

    // Context guards to avoid misrouting teacher/parent queries
    this.nonStudentContexts = {
      teacher: [
        /\bteacher(s)?\b/i,
        /\beducator(s)?\b/i,
        /\bmy students?\b/i,
        /\bstudents?'? progress\b/i,
        /\bclass progress\b/i,
        /老师|教师/
      ],
      parent: [
        /\bparent(s)?\b/i,
        /\bguardian(s)?\b/i,
        /\bmy (child|kid|son|daughter)\b/i,
        /\bchildren'?s? progress\b/i,
        /家长|父母|孩子|子女/
      ]
    };

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /teacher.*monitor.*student/i,
      /teacher.*track.*student/i,
      /teacher.*view.*student/i,
      /老师.*监控.*学生/,
      /老师.*跟踪.*学生/,
      /教师.*查看.*学生/,
      /how.*teacher.*monitor/i,
      /how.*teacher.*track/i,
      /how.*teacher.*progress/i,
      /老师.*如何.*监控/,
      /老师.*如何.*跟踪/
    ];
  }

  /**
   * Helper to safely detect standalone English terms (avoids single-letter false positives)
   */
  includesEnglishWord(text, term) {
    if (!text || !term) return false;
    
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`\\b${escapedTerm}\\b`, 'i');
    return pattern.test(text);
  }

  /**
   * Check if query is about student progress tracking
   */
  isStudentProgressTrackingQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    
    // Check for negative patterns first (teacher queries)
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Avoid teacher/parent contexts that should go to other matchers
    const hasTeacherContext = this.nonStudentContexts.teacher.some(pattern =>
      pattern.test(query)
    );
    const hasParentContext = this.nonStudentContexts.parent.some(pattern =>
      pattern.test(query)
    );

    if (hasTeacherContext || hasParentContext) {
      return false;
    }

    // Check for student/self terms (first person or explicit student)
    const hasStudentTerm = this.progressKeywords.english.studentTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.studentTerms.some(term =>
      query.includes(term)
    );

    // Check for self/own terms (strong indicator of student self-tracking)
    const hasSelfTerm = this.progressKeywords.english.selfTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.selfTerms.some(term =>
      query.includes(term)
    );

    // Check for tracking/monitoring terms
    const hasTrackingTerm = this.progressKeywords.english.trackingTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.trackingTerms.some(term =>
      query.includes(term)
    );

    // Check for progress terms
    const hasProgressTerm = this.progressKeywords.english.progressTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.progressTerms.some(term =>
      query.includes(term)
    );

    // Check for history/report/dashboard terms
    const hasHistoryTerm = this.progressKeywords.english.historyTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.historyTerms.some(term =>
      query.includes(term)
    );

    const hasFirstPersonPronoun = /\b(i|my|me|mine|myself)\b/.test(queryLower);

    // Core pattern: (student/self term) AND (tracking term) AND (progress term)
    const corePattern = (
      (hasStudentTerm || hasSelfTerm) &&
      hasTrackingTerm &&
      hasProgressTerm
    );

    // First person queries with progress tracking (strong indicator)
    const isFirstPersonProgress = (
      hasFirstPersonPronoun &&
      hasTrackingTerm &&
      hasProgressTerm
    );

    // "Own progress" pattern (very strong indicator)
    const ownProgressPattern = (
      (queryLower.includes('own progress') || queryLower.includes('my own progress') ||
       queryLower.includes('own learning') || queryLower.includes('my own learning') ||
       query.includes('自己的进度') || query.includes('自己的学习'))
    );

    // Chinese queries about student self-tracking (must have student/self + tracking verb + progress noun)
    const hasChineseStudent = (
      query.includes('我') || query.includes('学生') || query.includes('自己') || query.includes('我的')
    );
    const hasChineseTracking = (
      this.progressKeywords.chinese.trackingTerms.some(term => query.includes(term)) ||
      query.includes('跟踪') || query.includes('查看') || query.includes('监控') || query.includes('查阅')
    );
    const hasChineseProgress = (
      this.progressKeywords.chinese.progressTerms.some(term => query.includes(term)) ||
      query.includes('进度') || query.includes('学习进展') || query.includes('学习情况')
    );
    const isChineseStudentProgress = hasChineseStudent && hasChineseTracking && hasChineseProgress;

    // Queries with "how to" + progress tracking (student-focused)
    const howToProgressPattern = (
      (queryLower.includes('how to') || queryLower.includes('how do') || queryLower.includes('how can')) &&
      hasTrackingTerm &&
      hasProgressTerm &&
      (hasStudentTerm || hasSelfTerm || queryLower.includes('i ') || queryLower.includes('my ') || 
       queryLower.includes('track') || queryLower.includes('progress') || queryLower.includes('learning progress'))
    );

    // "Where can I" + progress queries
    const whereCanIPattern = (
      queryLower.includes('where can i') &&
      (hasTrackingTerm || hasProgressTerm) &&
      hasProgressTerm
    );

    // "Can I track" pattern
    const canITrackPattern = (
      (queryLower.includes('can i track') || queryLower.includes('can i see') || 
       queryLower.includes('can i view') || queryLower.includes('can i check')) &&
      hasProgressTerm
    );

    // Performance/results queries (student-focused)
    const performancePattern = (
      (queryLower.includes('my performance') || queryLower.includes('my results') ||
       queryLower.includes('my learning results') || queryLower.includes('my progress report') ||
       query.includes('我的表现') || query.includes('我的成绩')) &&
      (hasTrackingTerm || queryLower.includes('view') || queryLower.includes('see') || queryLower.includes('find'))
    );

    // History/report queries that imply progress checking
    const historyProgressPattern = (
      (hasHistoryTerm || queryLower.includes('report') || queryLower.includes('history')) &&
      (hasStudentTerm || hasSelfTerm || hasFirstPersonPronoun || hasChineseStudent) &&
      (hasTrackingTerm || hasProgressTerm || hasHistoryTerm)
    );

    // Aggregate check requiring multiple positive signals
    const positiveSignalCount = [
      hasTrackingTerm,
      hasProgressTerm,
      hasHistoryTerm,
      hasStudentTerm || hasSelfTerm || hasChineseStudent,
      hasFirstPersonPronoun
    ].filter(Boolean).length;

    const hasStrongCombination = positiveSignalCount >= 3;

    if (corePattern || isFirstPersonProgress || ownProgressPattern || isChineseStudentProgress || 
        howToProgressPattern || whereCanIPattern || canITrackPattern || performancePattern ||
        historyProgressPattern || hasStrongCombination) {
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for student progress tracking queries
   */
  findMatch(query, faqs) {
    if (!this.isStudentProgressTrackingQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Student Progress Tracking Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`Student Progress Tracking FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_student_progress_tracking_match',
          reason: 'Student progress tracking query detected'
        };
      }

      // Check if this is the student progress tracking FAQ by checking answer content
      if (faq.answer && 
          (faq.answer.includes('View Past Assignments') || faq.answer.includes('view past assignments')) &&
          (faq.answer.includes('Track Practice Results') || faq.answer.includes('track practice results')) &&
          (faq.answer.includes('Learning Progress') || faq.answer.includes('learning progress')) &&
          (faq.answer.includes('My Homework') || faq.answer.includes('my homework'))) {
        console.log(`Student Progress Tracking FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_student_progress_tracking_match',
          reason: 'Student progress tracking FAQ identified by answer content'
        };
      }

      // Check question content patterns
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isStudentProgressFAQ = (
        (faqLower.includes('student') || faqZh.includes('学生')) &&
        (faqLower.includes('track') || faqLower.includes('monitor') || 
         faqZh.includes('跟踪') || faqZh.includes('监控') || faqZh.includes('查看')) &&
        (faqLower.includes('progress') || faqLower.includes('learning') ||
         faqZh.includes('进度') || faqZh.includes('学习')) &&
        (faqLower.includes('own') || faqZh.includes('自己'))
      );

      if (isStudentProgressFAQ) {
        console.log(`Student Progress Tracking FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_student_progress_tracking_match',
          reason: 'Student progress tracking FAQ pattern matched'
        };
      }
    }

    console.log('Student progress tracking query detected but no specific FAQ found');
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

    // Student/self keyword match
    if (this.progressKeywords.english.studentTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 20;
    }

    // Tracking keyword match
    if (this.progressKeywords.english.trackingTerms.some(term => 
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

    // Own/self keyword bonus
    if (this.progressKeywords.english.selfTerms.some(term => 
      this.includesEnglishWord(queryLower, term)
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
      
      console.log(`Student Progress Tracking Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isStudentProgressTrackingQuery(query);
  }
}
