/**
 * Enhanced Essay Submission Matcher
 * Handles queries about submitting essays for publication/contribution
 */

export default class EnhancedEssaySubmissionMatcher {
  constructor() {
    // Core patterns for essay submission queries
    this.patterns = {
      // "submit essay", "submit an essay", "submit a essay"
      submitEssay: /(?:submit|send|send in|hand in|turn in|contribute).*(?:essay|essays|composition|writing|article|piece)/i,
      
      // "how can my child submit", "how does my child submit"
      howChildSubmit: /how (?:can|does|do|will|should).*(?:child|kid|son|daughter|student|children|kids|students).*(?:submit|send|send in|hand in|turn in|contribute).*(?:essay|essays|composition|writing|article|piece)?/i,
      
      // "how to submit essay", "how do I submit essay"
      howToSubmit: /how (?:to|can|do|does|will|should).*(?:submit|send|send in|hand in|turn in|contribute).*(?:essay|essays|composition|writing|article|piece)/i,
      
      // "where can my child send", "where to submit"
      whereSubmit: /where (?:can|to|do|does|should|will).*(?:submit|send|send in|hand in|turn in|contribute|email).*(?:essay|essays|composition|writing|article|piece)?/i,
      
      // "what's the email to submit", "email to submit essay"
      emailToSubmit: /(?:what'?s?|which|the).*(?:email|e-mail|address).*(?:to|for).*(?:submit|send|send in|hand in|turn in|contribute).*(?:essay|essays|composition|writing|article|piece)?/i,
      
      // "essay submission", "submitting essay"
      essaySubmission: /(?:essay|essays|composition|writing|article|piece).*(?:submission|submitting|submit|send|send in|hand in|turn in|contribute)/i,
      
      // Chinese patterns: "投稿", "如何投稿", "怎么投稿"
      chineseSubmit: /(?:投稿|提交|递交|发送).*(?:作文|文章|作品|稿件)?/,
      chineseHowSubmit: /(?:如何|怎么|怎样|如何).*(?:投稿|提交|递交|发送).*(?:作文|文章|作品|稿件)?/,
      chineseWhereSubmit: /(?:哪里|何处|在哪).*(?:投稿|提交|递交|发送).*(?:作文|文章|作品|稿件)?/,
      chineseContactSubmit: /(?:投稿|提交|递交|发送).*(?:怎么|如何|怎样).*(?:联系|联系你们|联系你们啊)/,
      chineseEmailSubmit: /(?:投稿|提交|递交|发送).*(?:的|要).*(?:邮箱|电邮|邮件|email|e-mail|地址)/,
      chineseChildSubmit: /(?:小朋友|孩子|学生|儿童).*(?:要|想|可以|能).*(?:投稿|提交|递交|发送).*(?:作文|文章|作品|稿件)?/
    };
    
    // Keywords that indicate essay submission queries
    this.keywords = {
      strong: [
        'submit essay', 'submit an essay', 'submit a essay',
        'essay submission', 'submitting essay',
        '投稿', '如何投稿', '怎么投稿', '怎样投稿',
        '投稿的联系方式', '投稿要发到哪里', '投稿的邮箱'
      ],
      medium: [
        'how to submit essay', 'how can submit essay',
        'where to submit essay', 'where can submit essay',
        'email to submit', 'email for essay',
        'contribute essay', 'send essay',
        '小朋友要投稿', '孩子要投稿', '如何提交作文'
      ],
      context: [
        'essay', 'essays', 'composition', 'writing', 'article',
        '作文', '文章', '作品', '稿件'
      ],
      submitTerms: [
        'submit', 'send', 'send in', 'hand in', 'turn in',
        'contribute', '投稿', '提交', '递交', '发送'
      ],
      childTerms: [
        'child', 'kid', 'son', 'daughter', 'children', 'kids',
        '小朋友', '孩子', '学生', '儿童'
      ]
    };
    
    // Exact match phrases
    this.exactPhrases = [
      'may i know how my child can submit a essay',
      'may i know how my child can submit an essay',
      'how can my child submit an essay',
      'how does my child submit an essay',
      'how do students submit essays',
      'how to submit an essay',
      'where can my child send their essay',
      'what\'s the email to submit an essay',
      '请问小朋友要投稿，要怎么联系你们啊',
      '小朋友要投稿，要怎么联系',
      '如何投稿',
      '怎么投稿',
      '投稿要怎么联系',
      '投稿的联系方式是什么',
      '投稿要发到哪里',
      '投稿的邮箱是什么'
    ];
  }
  
  /**
   * Match a query against essay submission patterns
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
    
    // EXCLUDE reward/gift queries for published submissions - these should use reward published submissions matcher
    const hasRewardTerm = /(?:reward|gift|compensation|payment|prize|奖励|礼物|稿费|报酬|补偿)/.test(originalQuery) || 
                          /(?:reward|gift|compensation|payment|prize)/i.test(lowerQuery);
    const hasPublishedTerm = /(?:published|publish|publishing|刊登|发表|出版|发布)/.test(originalQuery) || 
                             /(?:published|publish|publishing)/i.test(lowerQuery);
    
    if (hasRewardTerm && hasPublishedTerm) {
      return { matched: false, score: 0, confidence: 0, details: ['Excluded: Reward/gift for published submissions query'] };
    }
    
    // EXCLUDE queries about including name and school - these should use name-school submission matcher
    // These queries are asking "do I need to include name and school?" not "how do I submit an essay?"
    const hasName = /(?:name|姓名|名字)/.test(lowerQuery) || /(?:name|姓名|名字)/.test(originalQuery);
    const hasSchool = /(?:school|学校)/.test(lowerQuery) || /(?:school|学校)/.test(originalQuery);
    const hasIncludeTerm = /(?:include|provide|put|write|add|mention|indicate|specify|附上|提供|写上|包含|包括|添加|注明|说明)/i.test(lowerQuery) ||
                          /(?:include|provide|put|write|add|mention|indicate|specify|附上|提供|写上|包含|包括|添加|注明|说明)/.test(originalQuery);
    const hasNeedShouldTerm = /(?:need|should|must|required|necessary|需要|要|必须|应该)/i.test(lowerQuery) ||
                              /(?:need|should|must|required|necessary|需要|要|必须|应该)/.test(originalQuery);
    
    // If query has name + school + include/need terms, it's about including name/school, not essay submission
    if (hasName && hasSchool && (hasIncludeTerm || hasNeedShouldTerm)) {
      return { matched: false, score: 0, confidence: 0, details: ['Excluded: Query about including name and school (not essay submission)'] };
    }
    
    // EXCLUDE word/length limit queries - these should use word/length limit matcher
    const hasWordLimitTerm = /(?:word|length|character|char|字数|篇幅|字符|长度)/i.test(lowerQuery) ||
                             /(?:word|length|character|char|字数|篇幅|字符|长度)/.test(originalQuery);
    const hasLimitRestrictionTerm = /(?:limit|restriction|maximum|max|minimum|min|requirement|限制|要求|上限|最大)/i.test(lowerQuery) ||
                                    /(?:limit|restriction|maximum|max|minimum|min|requirement|限制|要求|上限|最大)/.test(originalQuery);
    
    if (hasWordLimitTerm && hasLimitRestrictionTerm) {
      return { matched: false, score: 0, confidence: 0, details: ['Excluded: Query about word/length limit (not essay submission)'] };
    }
    
    let score = 0;
    const details = [];
    
    // Check for exact phrase matches (highest priority)
    for (const phrase of this.exactPhrases) {
      if (lowerQuery.includes(phrase.toLowerCase()) || originalQuery.includes(phrase)) {
        score += 50;
        details.push(`Exact phrase match: "${phrase}"`);
        break;
      }
    }
    
    // Check patterns
    for (const [name, pattern] of Object.entries(this.patterns)) {
      if (pattern.test(lowerQuery) || pattern.test(originalQuery)) {
        score += 30;
        details.push(`Pattern match: ${name}`);
      }
    }
    
    // Check strong keywords
    for (const keyword of this.keywords.strong) {
      if (lowerQuery.includes(keyword.toLowerCase()) || originalQuery.includes(keyword)) {
        score += 25;
        details.push(`Strong keyword: "${keyword}"`);
      }
    }
    
    // Check medium keywords
    for (const keyword of this.keywords.medium) {
      if (lowerQuery.includes(keyword.toLowerCase()) || originalQuery.includes(keyword)) {
        score += 15;
        details.push(`Medium keyword: "${keyword}"`);
      }
    }
    
    // Check for context (essay/writing terms)
    const hasContext = this.keywords.context.some(ctx => 
      lowerQuery.includes(ctx.toLowerCase()) || originalQuery.includes(ctx)
    );
    
    if (hasContext) {
      score += 20;
      details.push('Context: essay/writing term detected');
    }
    
    // Check for submit terms
    const hasSubmitTerm = this.keywords.submitTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    if (hasSubmitTerm) {
      score += 15;
      details.push('Submit term detected');
    }
    
    // Boost if contains both essay/writing AND submit terms
    if (hasContext && hasSubmitTerm) {
      score += 25;
      details.push('Combined: essay/writing + submit terms');
    }
    
    // Check for child/student terms (parent perspective)
    const hasChildTerm = this.keywords.childTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    if (hasChildTerm) {
      score += 15;
      details.push('Child/student term detected');
    }
    
    // Special boost for "how can/does my child" patterns
    if (/how (?:can|does|do|will|should).*(?:my )?(?:child|kid|son|daughter)/i.test(lowerQuery) && 
        hasSubmitTerm) {
      score += 20;
      details.push('Boost: "how can my child submit" pattern');
    }
    
    // Special boost for Chinese "投稿" queries
    if (/投稿/.test(originalQuery)) {
      score += 30;
      details.push('Boost: Chinese "投稿" keyword');
    }
    
    // Special boost for "email" or "contact" queries about submission
    if (/(?:email|e-mail|contact|联系|邮箱|电邮)/i.test(lowerQuery) && 
        (hasSubmitTerm || hasContext)) {
      score += 15;
      details.push('Boost: email/contact query about submission');
    }
    
    // Penalize if it's clearly about other topics (homework submission, not essay submission)
    const penaltyTerms = [
      'homework', 'assignment', 'eassignment', 'exercise',
      '作业', '功课', '电子作业'
    ];
    
    // Only penalize if it's clearly about homework/assignment AND not about essay submission
    const hasHomeworkTerm = penaltyTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    // Don't penalize if it also has essay/writing context
    if (hasHomeworkTerm && !hasContext) {
      // Check if it's about submitting homework (not essay)
      if (/submit.*(?:homework|assignment|eassignment|exercise|作业|功课)/i.test(lowerQuery) &&
          !/(?:essay|composition|writing|article|作文|文章)/i.test(lowerQuery)) {
        score -= 40;
        details.push(`Penalty: homework/assignment submission (not essay)`);
      }
    }
    
    // Calculate confidence
    const confidence = Math.min(score / 100, 1.0);
    const matched = score >= 35; // Lower threshold to catch more cases
    
    // Find target FAQ if faqs provided
    let faq = null;
    if (matched && faqs && faqs.length > 0) {
      faq = faqs.find(f => 
        f.questionEn === 'May I know how my child can submit a Essay?' ||
        f.questionZh === '请问小朋友要投稿，要怎么联系你们啊？'
      );
    }
    
    return {
      matched,
      score,
      confidence,
      details,
      threshold: 35,
      faq: faq || undefined,
      matchType: matched ? 'essay_submission' : 'no_match'
    };
  }
  
  /**
   * Get detailed match information for debugging
   * @param {string} query - User query
   * @param {Array} faqs - FAQ array (optional)
   * @returns {Object} Detailed match information
   */
  analyze(query, faqs = []) {
    const result = this.match(query, faqs);
    
    return {
      query,
      ...result,
      recommendation: result.matched ? 
        'Return essay submission FAQ' : 
        'Use other matching methods',
      timestamp: new Date().toISOString()
    };
  }
}

// Example usage:
// const matcher = new EnhancedEssaySubmissionMatcher();
// const result = matcher.match("How can my child submit an essay?");
// console.log(result); // { matched: true, score: 85, confidence: 0.85 }
