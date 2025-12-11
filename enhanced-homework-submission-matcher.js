/**
 * Enhanced Homework Submission Matcher
 * 
 * Specialized matcher for the simple FAQ: "How to submit my homework?"
 * This handles direct, simple queries about submitting homework/assignments
 * and routes them to the concise answer FAQ.
 */

export default class EnhancedHomeworkSubmissionMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ_EN = "How to submit my homework?";
    this.targetFAQ_ZH = "怎样提交作业呢？";
    
    // Core patterns for simple homework submission queries
    this.patterns = {
      // English patterns
      howToSubmit: /how\s+(?:to|do|can|does)\s+(?:i|you|we|students?)?\s*(?:submit|hand\s+in|turn\s+in)\s+(?:my|the|a)?\s*(?:homework|assignment|eassignment|work)/i,
      submitHomework: /(?:submit|hand\s+in|turn\s+in)\s+(?:my|the|a)?\s*(?:homework|assignment|eassignment|work)/i,
      howSubmit: /how\s+(?:to|do|can|does)\s+.*\s*(?:submit|hand\s+in|turn\s+in).*(?:homework|assignment|eassignment|work)/i,
      whereSubmit: /where\s+(?:do|can|should|to)\s+(?:i|you|we|students?)?\s*(?:submit|hand\s+in|turn\s+in).*(?:homework|assignment|eassignment|work)/i,
      whatProcessSubmit: /(?:what'?s?|what\s+is)\s+(?:the\s+)?(?:process|steps?|way|method)\s+(?:to|for)\s+(?:submit|hand\s+in|turn\s+in).*(?:homework|assignment|eassignment|work)/i,
      needToKnowSubmit: /(?:i|i'?m|we|we'?re)\s+(?:need|want)\s+to\s+know\s+how\s+to\s+(?:submit|hand\s+in|turn\s+in).*(?:homework|assignment|eassignment|work)/i,
      needToKnow: /(?:i|i'?m|we|we'?re)\s+(?:need|want)\s+to\s+know.*(?:submit|hand\s+in|turn\s+in).*(?:homework|assignment|eassignment|work)/i,
      
      // Chinese patterns
      chineseHowSubmit: /(?:如何|怎么|怎样)\s*(?:提交|交|递交)\s*(?:我的|我的)?\s*(?:作业|功课|电子作业|网上作业)/,
      chineseSubmit: /(?:提交|交|递交)\s*(?:我的|我的)?\s*(?:作业|功课|电子作业|网上作业)/,
      chineseWhereSubmit: /(?:哪里|在哪|何处)\s*(?:提交|交|递交)\s*(?:我的|我的)?\s*(?:作业|功课|电子作业|网上作业)/,
      chineseWhatProcess: /(?:什么|怎样|如何)\s*(?:是|的)\s*(?:提交|交|递交)\s*(?:作业|功课|电子作业|网上作业)\s*(?:的)?\s*(?:过程|步骤|方法)/,
      chineseSimpleSubmit: /(?:作业|功课|电子作业|网上作业)\s*(?:怎么|如何|怎样)\s*(?:提交|交|递交)/,
      chineseSimpleHow: /(?:怎么|如何|怎样)\s*(?:交|提交|递交)\s*(?:作业|功课|电子作业|网上作业)/,
      chineseOnlineHomework: /(?:如何|怎么|怎样)\s*(?:提交|交|递交)\s*(?:网上作业|在线作业)/
    };
    
    // Keywords that strongly indicate simple homework submission intent
    this.keywords = {
      strong: [
        'how to submit my homework',
        'how do i submit homework',
        'how can i submit homework',
        'how to submit homework',
        'submit my homework',
        'hand in my homework',
        'turn in my homework',
        '怎样提交作业',
        '怎么提交作业',
        '如何提交作业',
        '怎样提交我的作业',
        '怎么提交我的作业',
        '如何提交我的作业',
        '作业怎么提交',
        '作业如何提交',
        '怎样交作业',
        '怎么交作业',
        '如何交作业'
      ],
      medium: [
        'submit homework',
        'hand in homework',
        'turn in homework',
        'homework submission',
        'submit assignment',
        'hand in assignment',
        'turn in assignment',
        'need to know how to submit',
        'want to know how to submit',
        '提交作业',
        '交作业',
        '递交作业',
        '提交功课',
        '交功课',
        '提交电子作业',
        '提交网上作业',
        '网上作业'
      ],
      context: [
        'homework', 'assignment', 'eassignment', 'work',
        '作业', '功课', '电子作业', '网上作业'
      ],
      submitTerms: [
        'submit', 'hand in', 'turn in', '交', '提交', '递交'
      ],
      processTerms: [
        'how to', 'how do', 'how can', 'how does', 'process', 'steps', 'way', 'method',
        '如何', '怎么', '怎样', '过程', '步骤', '方法'
      ]
    };
    
    // Exclusion patterns - queries that should NOT match this FAQ
    this.exclusionPatterns = [
      // Essay submission (different FAQ)
      /(?:essay|composition|writing|article|作文|文章).*(?:submit|submission|投稿)/i,
      /(?:submit|submission|投稿).*(?:essay|composition|writing|article|作文|文章)/i,
      // Name/school inclusion (different FAQ)
      /(?:name|姓名|名字).*(?:and|&|和).*(?:school|学校)/i,
      /(?:school|学校).*(?:and|&|和).*(?:name|姓名|名字)/i,
      // Deletion requests (different FAQ)
      /(?:delete|remove|删除|移除).*(?:homework|assignment|作业|功课)/i,
      /(?:homework|assignment|作业|功课).*(?:delete|remove|删除|移除)/i,
      // Teacher assignment (different FAQ)
      /(?:teacher|老师).*(?:assign|publish|发布|分配)/i,
      // Reattempt queries (different FAQ)
      /(?:reattempt|retry|again|再次|重新).*(?:homework|assignment|作业|功课)/i,
      // Auto-grading queries (different FAQ)
      /(?:auto|automatic|自动).*(?:grade|grading|评分|打分)/i
    ];
  }
  
  /**
   * Match a query against homework submission patterns
   * @param {string} query - User query
   * @param {Array} faqs - FAQ array (optional, for finding target FAQ)
   * @returns {Object} Match result with score and confidence
   */
  match(query, faqs = []) {
    if (!query || typeof query !== 'string') {
      return { matched: false, score: 0, confidence: 0 };
    }
    
    const lowerQuery = query.toLowerCase().trim();
    const originalQuery = query.trim();
    
    // Check exclusion patterns first
    for (const exclusionPattern of this.exclusionPatterns) {
      if (exclusionPattern.test(lowerQuery) || exclusionPattern.test(originalQuery)) {
        return { matched: false, score: 0, confidence: 0, details: ['Excluded: Different FAQ intent'] };
      }
    }
    
    let score = 0;
    const details = [];
    
    // 1. Check for exact strong keyword matches (highest priority)
    const hasStrongKeyword = this.keywords.strong.some(keyword => {
      const keywordLower = keyword.toLowerCase();
      return lowerQuery.includes(keywordLower) || originalQuery.includes(keyword);
    });
    
    if (hasStrongKeyword) {
      score += 50;
      details.push('Strong keyword match');
    }
    
    // 1b. Special handling for "I need to know how to submit my homework" pattern
    // This pattern must score very high to override publishing selection matcher
    if (/i\s+(?:need|want)\s+to\s+know.*how.*submit.*homework/i.test(lowerQuery) ||
        /i\s+(?:need|want)\s+to\s+know.*submit.*homework/i.test(lowerQuery)) {
      score += 80; // Very high boost for this specific pattern to override other matchers
      details.push('Boost: "I need to know how to submit my homework" pattern');
    }
    
    // 1c. Special handling for "need to know" + "submit" + "homework" in any order
    if (/need\s+to\s+know/i.test(lowerQuery) && 
        /submit/i.test(lowerQuery) && 
        /homework/i.test(lowerQuery)) {
      score += 70; // High boost for this combination
      details.push('Boost: "need to know" + "submit" + "homework" combination');
    }
    
    // 2. Check pattern matches
    let patternMatched = false;
    for (const [patternName, pattern] of Object.entries(this.patterns)) {
      if (pattern.test(lowerQuery) || pattern.test(originalQuery)) {
        score += 30;
        patternMatched = true;
        details.push(`Pattern match: ${patternName}`);
        break; // Only count first matching pattern
      }
    }
    
    // 3. Check for medium keywords
    const hasMediumKeyword = this.keywords.medium.some(keyword => {
      const keywordLower = keyword.toLowerCase();
      return lowerQuery.includes(keywordLower) || originalQuery.includes(keyword);
    });
    
    if (hasMediumKeyword) {
      score += 20;
      details.push('Medium keyword match');
    }
    
    // 4. Check for context keywords (homework/assignment terms)
    const hasContextKeyword = this.keywords.context.some(keyword => {
      const keywordLower = keyword.toLowerCase();
      return lowerQuery.includes(keywordLower) || originalQuery.includes(keyword);
    });
    
    if (hasContextKeyword) {
      score += 10;
      details.push('Context keyword match');
    }
    
    // 4b. Special boost for "网上作业" (online homework) - this is definitely homework, not essay
    if (originalQuery.includes('网上作业')) {
      score += 15;
      details.push('Boost: "网上作业" (online homework) term');
    }
    
    // 5. Check for submit terms
    const hasSubmitTerm = this.keywords.submitTerms.some(term => {
      const termLower = term.toLowerCase();
      return lowerQuery.includes(termLower) || originalQuery.includes(term);
    });
    
    if (hasSubmitTerm) {
      score += 15;
      details.push('Submit term match');
    }
    
    // 6. Check for process terms (how to, how do, etc.)
    const hasProcessTerm = this.keywords.processTerms.some(term => {
      const termLower = term.toLowerCase();
      return lowerQuery.includes(termLower) || originalQuery.includes(term);
    });
    
    if (hasProcessTerm) {
      score += 10;
      details.push('Process term match');
    }
    
    // 7. Special boost for simple, direct queries
    // "How to submit my homework?" - exact match
    if (lowerQuery === 'how to submit my homework?' || 
        originalQuery === '怎样提交作业呢？' ||
        originalQuery === '怎样提交作业？' ||
        originalQuery === '怎么提交作业？' ||
        originalQuery === '如何提交作业？') {
      score += 40;
      details.push('Exact question match');
    }
    
    // 7b. Special boost for "need to know" or "want to know" patterns with homework submission
    const hasNeedToKnow = /need\s+to\s+know|want\s+to\s+know|想知道|需要知道/i.test(lowerQuery) || 
                          /需要知道|想知道/.test(originalQuery);
    const hasHomeworkInQuery = /homework|assignment|eassignment|作业|功课|网上作业/.test(lowerQuery) || 
                                /作业|功课|网上作业/.test(originalQuery);
    const hasSubmitInQuery = /submit|hand\s+in|turn\s+in|提交|交|递交/.test(lowerQuery) || 
                             /提交|交|递交/.test(originalQuery);
    
    if (hasNeedToKnow && hasHomeworkInQuery && hasSubmitInQuery) {
      score += 40; // Higher boost for clear intent
      details.push('Boost: "need/want to know" pattern with homework submission');
    } else if (hasNeedToKnow && hasHomeworkInQuery) {
      score += 25;
      details.push('Boost: "need/want to know" pattern with homework context');
    }
    
    // 7c. Special boost for "where" queries about homework submission
    if ((/where\s+(?:do|can|should|to)/i.test(lowerQuery) || 
         /(?:哪里|在哪|何处)/.test(originalQuery)) &&
        (hasContextKeyword && hasSubmitTerm)) {
      score += 20;
      details.push('Boost: "where" query with homework submission');
    }
    
    // 7d. Special boost for "网上作业" (online homework) queries
    if (originalQuery.includes('网上作业') && hasSubmitTerm) {
      score += 25;
      details.push('Boost: "网上作业" (online homework) query');
    }
    
    // 8. Penalize if query is too complex or about other topics
    // If it mentions essay, name/school, deletion, teacher assignment, etc., it's already excluded above
    
    // 9. Penalize if it's about accessing/viewing homework (not submitting)
    // BUT only if it doesn't also mention submitting
    if ((/access|view|see|find|locate|check|查看|查看|找|找到/i.test(lowerQuery) || 
         /访问|查看|查看|找|找到/.test(originalQuery)) &&
        !(/submit|hand in|turn in|提交|交|递交/i.test(lowerQuery) || 
          /提交|交|递交/.test(originalQuery))) {
      score -= 20;
      details.push('Penalty: Access/view query (not submission)');
    }
    
    // 9b. Special handling for "在哪里提交" (where to submit) - should match, not penalize
    if (/(?:哪里|在哪|何处).*(?:提交|交|递交)/.test(originalQuery) && hasContextKeyword) {
      score += 15; // Boost instead of penalize
      details.push('Boost: "where to submit" query');
    }
    
    // 10. Additional boost if query clearly mentions homework/assignment AND submit
    // This helps catch queries that might be borderline
    if (hasContextKeyword && hasSubmitTerm && (hasProcessTerm || patternMatched)) {
      score += 10;
      details.push('Boost: Clear homework submission intent');
    }
    
    // Calculate confidence
    const confidence = Math.min(score / 100, 1.0);
    const matched = score >= 35; // Lowered threshold slightly to catch more edge cases
    
    // Find target FAQ if faqs provided
    let faq = null;
    if (matched && faqs && faqs.length > 0) {
      faq = faqs.find(f => 
        f.questionEn === this.targetFAQ_EN ||
        f.questionZh === this.targetFAQ_ZH
      );
    }
    
    return {
      matched,
      score,
      confidence,
      details,
      faq: faq || null,
      matchType: 'enhanced_homework_submission',
      reason: details.join('; ')
    };
  }
}
