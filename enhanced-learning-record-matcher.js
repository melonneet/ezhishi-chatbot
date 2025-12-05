/**
 * Enhanced Learning Record Matcher
 * 
 * Specialized matcher for "How to check my learning record?" FAQ
 * Handles queries about checking, viewing, accessing learning records or self-learning records
 */

export default class EnhancedLearningRecordMatcher {
  constructor() {
    // Learning record related keywords and patterns
    this.recordKeywords = {
      english: {
        recordTerms: [
          'learning record',
          'learning records',
          'study record',
          'study records',
          'self-learning record',
          'self-learning records',
          'self learning record',
          'self learning records',
          'record',
          'records',
          'history',
          'log',
          'logs'
        ],
        actionTerms: [
          'check',
          'checking',
          'view',
          'viewing',
          'see',
          'seeing',
          'find',
          'finding',
          'access',
          'accessing',
          'show',
          'showing',
          'display',
          'displaying',
          'look',
          'looking',
          'where',
          'how'
        ],
        possessiveTerms: [
          'my',
          'my own',
          'i',
          'me',
          'myself'
        ],
        questionTerms: [
          'how',
          'how to',
          'how do',
          'how can',
          'where',
          'where can',
          'where is',
          'what',
          'what is'
        ]
      },
      chinese: {
        recordTerms: [
          '学习记录',
          '自主学习记录',
          '学习历史',
          '记录',
          '历史记录',
          '学习日志'
        ],
        actionTerms: [
          '查看',
          '看',
          '检查',
          '找到',
          '访问',
          '显示',
          '在哪里',
          '如何',
          '怎么',
          '怎样'
        ],
        possessiveTerms: [
          '我的',
          '我',
          '自己的'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '哪里',
          '什么'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How to check my learning record?";
    this.targetFAQZh = "如何查看我的自主学习记录";

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents
    this.negativePatterns = [
      /track.*progress/i,
      /monitor.*progress/i,
      /progress.*track/i,
      /progress.*monitor/i,
      /how.*students.*track/i,
      /student.*progress/i,
      /learning progress/i,
      /study progress/i,
      /跟踪.*进度/i,
      /监控.*进度/i,
      /学习进度/i,
      /学习进程/i,
      /parent.*track/i,
      /teacher.*monitor/i,
      /老师.*跟踪/i,
      /家长.*追踪/i
    ];
  }

  /**
   * Check if query is about learning record
   */
  isLearningRecordQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    
    // Check for negative patterns first (progress tracking queries)
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for record terms
    const hasRecordTerm = this.recordKeywords.english.recordTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.recordKeywords.chinese.recordTerms.some(term =>
      query.includes(term)
    );

    // Check for action terms
    const hasActionTerm = this.recordKeywords.english.actionTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.recordKeywords.chinese.actionTerms.some(term =>
      query.includes(term)
    );

    // Core pattern: (record term) AND (action term)
    const corePattern = hasRecordTerm && hasActionTerm;

    // "Learning record" pattern (very strong indicator)
    const learningRecordPattern = (
      (queryLower.includes('learning record') || 
       queryLower.includes('study record') ||
       queryLower.includes('self-learning record') ||
       queryLower.includes('self learning record')) &&
      hasActionTerm
    );

    // Chinese patterns
    const chineseRecordPattern = (
      (this.recordKeywords.chinese.recordTerms.some(term => query.includes(term))) &&
      (this.recordKeywords.chinese.actionTerms.some(term => query.includes(term)))
    );

    // "How to check" with record
    const howToCheckPattern = (
      (queryLower.includes('how to') || queryLower.includes('how do') || queryLower.includes('how can')) &&
      (queryLower.includes('check') || queryLower.includes('view') || queryLower.includes('see') || queryLower.includes('find')) &&
      (queryLower.includes('record') || queryLower.includes('learning record'))
    );

    if (corePattern || learningRecordPattern || chineseRecordPattern || howToCheckPattern) {
      console.log('🎯 Learning Record Matcher: Learning record query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for learning record queries
   */
  findMatch(query, faqs) {
    if (!this.isLearningRecordQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Learning Record Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ || faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Learning Record FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_learning_record_match',
          reason: 'Learning record query detected'
        };
      }

      // Check by question content
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isLearningRecordFAQ = (
        (faqLower.includes('learning record') || faqLower.includes('check my learning record')) ||
        (faqZh.includes('学习记录') || faqZh.includes('自主学习记录'))
      );

      if (isLearningRecordFAQ) {
        console.log(`✅ Learning Record FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_learning_record_match',
          reason: 'Learning record FAQ pattern matched'
        };
      }

      // Check answer content for learning record context
      if (faq.answer && 
          (faq.answer.includes('Self-Learning Records') || 
           faq.answer.includes('self-learning records') ||
           faq.answer.includes('自主学习记录'))) {
        console.log(`✅ Learning Record FAQ matched by answer content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.97,
          matchType: 'enhanced_learning_record_match',
          reason: 'Learning record FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Learning record query detected but no specific FAQ found');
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

    // Record keyword match
    if (this.recordKeywords.english.recordTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 30;
    }

    // Action keyword match
    if (this.recordKeywords.english.actionTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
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
      
      console.log(`🎯 Learning Record Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isLearningRecordQuery(query);
  }
}

