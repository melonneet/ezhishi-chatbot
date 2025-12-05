/**
 * Enhanced Parent Progress Tracking Matcher
 * 
 * Specialized matcher for "Can parents track their child's progress?" FAQ
 * Handles queries about parents tracking, monitoring, viewing their child's learning progress
 */

export default class EnhancedParentProgressTrackingMatcher {
  constructor() {
    // Parent progress tracking related keywords and patterns
    this.progressKeywords = {
      english: {
        parentTerms: [
          'parent',
          'parents',
          'father',
          'mother',
          'dad',
          'mom',
          'guardian',
          'guardians',
          'i', // First person when combined with "my child"
          'my', // "my child's progress"
          'we' // "we want to track"
        ],
        childTerms: [
          'child',
          'children',
          'kid',
          'kids',
          'son',
          'daughter',
          'student',
          'students',
          'my child',
          'my kid',
          'my son',
          'my daughter',
          'their child',
          'their children'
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
          'looking',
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
          'improvements',
          'learning progress',
          'study progress',
          'child\'s progress',
          'child progress',
          'learning',
          'academic progress'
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
          'is there',
          'are there',
          'to'
        ]
      },
      chinese: {
        parentTerms: [
          '家长',
          '父母',
          '父亲',
          '母亲',
          '爸爸',
          '妈妈',
          '监护人',
          '我', // First person when combined with "我的孩子"
          '我的' // "我的孩子的进度"
        ],
        childTerms: [
          '孩子',
          '小孩',
          '子女',
          '学生',
          '我的孩子',
          '我的小孩',
          '他们的孩子'
        ],
        trackingTerms: [
          '追踪',
          '跟踪',
          '监控',
          '查看',
          '看',
          '检查',
          '找到',
          '访问',
          '回顾',
          '观察'
        ],
        progressTerms: [
          '进度',
          '学习进程',
          '学习进度',
          '进展',
          '表现',
          '成绩',
          '成果',
          '成就',
          '发展',
          '成长',
          '进步'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '什么',
          '哪里',
          '可以',
          '能',
          '能否',
          '有没有',
          '是否'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "Can parents track their child's progress?";
    this.targetFAQZh = "家长可以追踪孩子的学习进程吗？";

    // Negative patterns that should NOT match this matcher
    // These patterns indicate student self-tracking or teacher monitoring
    this.negativePatterns = [
      /student.*own.*progress/i,
      /students.*own.*progress/i,
      /my own progress/i,
      /track.*my own/i,
      /monitor.*my own/i,
      /view.*my own/i,
      /how.*i.*track.*my own/i,
      /how.*students.*track.*own/i,
      /teacher.*monitor/i,
      /teachers.*monitor/i,
      /how.*teacher.*monitor/i,
      /老师.*如何.*跟踪/i,
      /老师.*如何.*监控/i,
      /学生.*如何.*跟踪.*自己/i,
      /如何.*跟踪.*自己的/i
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
   * Check if query is about parent progress tracking
   */
  isParentProgressTrackingQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    
    // Check for negative patterns first (student/teacher queries)
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for parent terms
    const hasParentTerm = this.progressKeywords.english.parentTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.parentTerms.some(term =>
      query.includes(term)
    );

    // Check for child terms
    const hasChildTerm = this.progressKeywords.english.childTerms.some(term =>
      this.includesEnglishWord(queryLower, term)
    ) || this.progressKeywords.chinese.childTerms.some(term =>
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

    const hasFirstPersonPronoun = /\b(i|my|me|mine|i'm|i am)\b/.test(queryLower);

    // Core pattern: (parent term OR first person with child) AND (child term) AND (tracking term) AND (progress term)
    const corePattern = (
      (hasParentTerm || (queryLower.includes('my ') && hasChildTerm) || hasFirstPersonPronoun) &&
      hasChildTerm &&
      hasTrackingTerm &&
      hasProgressTerm
    );

    // "My child's progress" pattern (very strong indicator)
    const myChildProgressPattern = (
      (queryLower.includes('my child') || queryLower.includes('my kid') || 
       queryLower.includes('my son') || queryLower.includes('my daughter')) &&
      (hasTrackingTerm || hasProgressTerm)
    );

    // "Parents track child" pattern
    const parentsTrackPattern = (
      hasParentTerm &&
      hasChildTerm &&
      (hasTrackingTerm || hasProgressTerm)
    );

    // Chinese patterns
    const chineseParentPattern = (
      (this.progressKeywords.chinese.parentTerms.some(term => query.includes(term)) ||
       (query.includes('我') && this.progressKeywords.chinese.childTerms.some(term => query.includes(term)))) &&
      this.progressKeywords.chinese.childTerms.some(term => query.includes(term)) &&
      (this.progressKeywords.chinese.trackingTerms.some(term => query.includes(term)) ||
       this.progressKeywords.chinese.progressTerms.some(term => query.includes(term)))
    );

    // "Can I" or "How can I" with child progress (parent asking)
    const firstPersonChildPattern = (
      (queryLower.includes('can i') || queryLower.includes('how can i') || 
       queryLower.includes('how do i') || queryLower.includes('i want to') ||
       queryLower.includes('i need to')) &&
      hasChildTerm &&
      (hasTrackingTerm || hasProgressTerm)
    );

    // "Is there a way for parents" pattern
    const wayForParentsPattern = (
      (queryLower.includes('is there') || queryLower.includes('are there') ||
       queryLower.includes('way for') || queryLower.includes('ways for')) &&
      hasParentTerm &&
      (hasTrackingTerm || hasProgressTerm)
    );

    if (corePattern || myChildProgressPattern || parentsTrackPattern || 
        chineseParentPattern || firstPersonChildPattern || wayForParentsPattern) {
      console.log('🎯 Parent Progress Tracking Matcher: Parent progress tracking query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for parent progress tracking queries
   */
  findMatch(query, faqs) {
    if (!this.isParentProgressTrackingQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Parent Progress Tracking Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ || faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Parent Progress Tracking FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_parent_progress_tracking_match',
          reason: 'Parent progress tracking query detected'
        };
      }

      // Check by question content
      const faqLower = faq.questionEn.toLowerCase();
      const faqZh = faq.questionZh || '';
      
      const isParentProgressFAQ = (
        (faqLower.includes('parent') && faqLower.includes('track') && faqLower.includes('child')) ||
        (faqLower.includes('parent') && faqLower.includes('progress') && faqLower.includes('child')) ||
        (faqZh.includes('家长') && (faqZh.includes('追踪') || faqZh.includes('跟踪')) && faqZh.includes('孩子'))
      );

      if (isParentProgressFAQ) {
        console.log(`✅ Parent Progress Tracking FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_parent_progress_tracking_match',
          reason: 'Parent progress tracking FAQ pattern matched'
        };
      }

      // Check answer content for parent/child progress context
      if (faq.answer && 
          faq.answer.toLowerCase().includes('parent') && 
          faq.answer.toLowerCase().includes('child') &&
          (faq.answer.toLowerCase().includes('progress') || 
           faq.answer.toLowerCase().includes('track') ||
           faq.answer.toLowerCase().includes('account'))) {
        console.log(`✅ Parent Progress Tracking FAQ matched by answer content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.92,
          matchType: 'enhanced_parent_progress_tracking_match',
          reason: 'Parent progress tracking FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Parent progress tracking query detected but no specific FAQ found');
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

    // Parent keyword match
    if (this.progressKeywords.english.parentTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 20;
    }

    // Child keyword match
    if (this.progressKeywords.english.childTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 20;
    }

    // Tracking keyword match
    if (this.progressKeywords.english.trackingTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
    )) {
      score += 15;
    }

    // Progress keyword match
    if (this.progressKeywords.english.progressTerms.some(term => 
      this.includesEnglishWord(queryLower, term) && this.includesEnglishWord(faqLower, term)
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
      
      console.log(`🎯 Parent Progress Tracking Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isParentProgressTrackingQuery(query);
  }
}
