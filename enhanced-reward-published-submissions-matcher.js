/**
 * Enhanced Reward Published Submissions Matcher
 * Handles queries about rewards or gifts for published submissions
 */

export default class EnhancedRewardPublishedSubmissionsMatcher {
  constructor() {
    // Core patterns for reward/gift for published submissions queries
    this.patterns = {
      // "reward for published", "gift for published", "reward for published submissions"
      rewardForPublished: /(?:reward|gift|compensation|payment|prize|prizes).*(?:for|when|if).*(?:published|publish|publishing|submission|submissions|work|works|article|articles|essay|essays|piece|pieces)/i,
      
      // "published submissions get", "published work get", "published submissions receive"
      publishedGetReward: /(?:published|publish|publishing).*(?:submission|submissions|work|works|article|articles|essay|essays|piece|pieces).*(?:get|receive|earn|obtain|have|will|would).*(?:reward|gift|compensation|payment|prize|prizes)?/i,
      
      // "is there a reward", "are there rewards", "will I get a reward"
      isThereReward: /(?:is|are|will|would|do|does).*(?:there|i|you|students|children).*(?:a|any|some).*(?:reward|gift|compensation|payment|prize|prizes).*(?:for|when|if).*(?:published|publish|publishing|submission|submissions|work|works|article|articles|essay|essays|piece|pieces)?/i,
      
      // "what reward", "what gift", "what do I get"
      whatReward: /(?:what|which).*(?:reward|gift|compensation|payment|prize|prizes|do|will).*(?:for|when|if|do i get|will i get).*(?:published|publish|publishing|submission|submissions|work|works|article|articles|essay|essays|piece|pieces)?/i,
      
      // Chinese patterns: "投稿被刊登有奖励吗", "被刊登的作品有礼物吗"
      chineseRewardForPublished: /(?:投稿|作品|文章|作文|稿件).*(?:被|会|要).*(?:刊登|发表|出版|发布).*(?:有|会|要).*(?:奖励|礼物|稿费|报酬|补偿)/,
      chinesePublishedGetReward: /(?:被|会|要).*(?:刊登|发表|出版|发布).*(?:的|了).*(?:作品|文章|作文|稿件|投稿).*(?:有|会|要|得到|获得).*(?:奖励|礼物|稿费|报酬|补偿)?/,
      chineseIsThereReward: /(?:有没有|是否|会|要).*(?:奖励|礼物|稿费|报酬|补偿).*(?:对于|关于|如果|当).*(?:被|会|要).*(?:刊登|发表|出版|发布).*(?:的|了).*(?:作品|文章|作文|稿件|投稿)?/,
      chineseWhatReward: /(?:什么|哪些|哪种).*(?:奖励|礼物|稿费|报酬|补偿).*(?:对于|关于|如果|当).*(?:被|会|要).*(?:刊登|发表|出版|发布).*(?:的|了).*(?:作品|文章|作文|稿件|投稿)?/,
      // More specific Chinese patterns for "投稿被刊登" queries
      chineseTougaoPublishedReward: /投稿.*(?:被|会|要).*(?:刊登|发表|出版|发布).*(?:有|会|要|得到|获得).*(?:奖励|礼物|稿费|报酬|补偿|什么)/,
      chineseIfPublishedReward: /(?:如果|当|要是).*(?:投稿|作品|文章|作文|稿件).*(?:被|会|要).*(?:刊登|发表|出版|发布).*(?:，|,|有|会|要|会得到|会获得).*(?:奖励|礼物|稿费|报酬|补偿|什么)/
    };
    
    // Keywords that indicate reward/gift for published submissions queries
    this.keywords = {
      strong: [
        'reward for published', 'gift for published',
        'published submissions reward', 'published work reward',
        'reward published', 'gift published',
        '投稿被刊登有奖励', '被刊登的作品有礼物',
        '投稿被刊登有稿费', '被刊登有奖励',
        '投稿被刊登会送', '投稿被刊登会得到',
        '投稿被刊登有报酬', '投稿被刊登有补偿'
      ],
      medium: [
        'published submissions get', 'published work get',
        'published submissions receive', 'published work receive',
        'reward if published', 'gift if published',
        'compensation for published', 'payment for published',
        '投稿被刊登会送', '被刊登的作品会得到',
        '投稿被刊登有报酬', '被刊登有礼物'
      ],
      context: [
        'published', 'publish', 'publishing', 'submission', 'submissions',
        '刊登', '发表', '出版', '发布', '投稿', '作品'
      ],
      rewardTerms: [
        'reward', 'gift', 'compensation', 'payment', 'prize', 'prizes',
        '奖励', '礼物', '稿费', '报酬', '补偿'
      ]
    };
    
    // Exact match phrases
    this.exactPhrases = [
      'is there a reward or gift for published submissions',
      'is there a reward for published submissions',
      'is there a gift for published submissions',
      'do i get a reward for published submissions',
      'will i receive a gift if my submission is published',
      'are there rewards for published submissions',
      'what reward do i get for published submissions',
      '有没有稿费？会送礼物吗？',
      '投稿被刊登有奖励吗？',
      '被刊登的作品有礼物吗？',
      '投稿被刊登会送礼物吗？',
      '投稿被刊登有稿费吗？'
    ];
  }
  
  /**
   * Match a query against reward/gift for published submissions patterns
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
        score += 35;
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
    
    // Check for context (published/submission terms)
    const hasContext = this.keywords.context.some(ctx => 
      lowerQuery.includes(ctx.toLowerCase()) || originalQuery.includes(ctx)
    );
    
    if (hasContext) {
      score += 20;
      details.push('Context: published/submission term detected');
    }
    
    // Check for reward terms
    const hasRewardTerm = this.keywords.rewardTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    if (hasRewardTerm) {
      score += 20;
      details.push('Reward term detected');
    }
    
    // Boost if contains both published/submission AND reward terms
    if (hasContext && hasRewardTerm) {
      score += 30;
      details.push('Combined: published/submission + reward terms');
    }
    
    // Special boost for "published" + "reward/gift" combinations
    if (/(?:published|publish|publishing|刊登|发表|出版)/.test(originalQuery) && 
        /(?:reward|gift|compensation|payment|prize|奖励|礼物|稿费|报酬)/.test(originalQuery)) {
      score += 25;
      details.push('Boost: published + reward/gift combination');
    }
    
    // Special boost for Chinese "投稿被刊登" queries
    if (/投稿.*(?:被|会|要).*(?:刊登|发表|出版)/.test(originalQuery)) {
      score += 40;
      details.push('Boost: Chinese "投稿被刊登" pattern');
    }
    
    // Extra boost if "投稿被刊登" + reward term
    if (/投稿.*(?:被|会|要).*(?:刊登|发表|出版)/.test(originalQuery) && hasRewardTerm) {
      score += 35;
      details.push('Boost: Chinese "投稿被刊登" + reward term');
    }
    
    // Special boost for "if published" or "when published" patterns
    if (/(?:if|when|after).*(?:published|publish|publishing|刊登|发表|出版)/i.test(lowerQuery) && 
        hasRewardTerm) {
      score += 20;
      details.push('Boost: conditional published reward pattern');
    }
    
    // Penalize if it's clearly about other topics
    const penaltyTerms = [
      'homework', 'assignment', 'eassignment', 'exercise', 'practice',
      '作业', '功课', '电子作业', '练习',
      'redemption', 'redeem', '兑换', // General reward program redemption
      'buddy points', 'growth points', '学伴', '成长点' // Buddy program
    ];
    
    // Only penalize if it's about homework/assignment AND not about published submissions
    const hasPenaltyTerm = penaltyTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    // Don't penalize if it also has published/submission context
    if (hasPenaltyTerm && !hasContext) {
      // Check if it's about submitting homework (not published submissions)
      if (/submit.*(?:homework|assignment|eassignment|exercise|作业|功课)/i.test(lowerQuery) &&
          !/(?:published|publish|publishing|刊登|发表|出版)/i.test(lowerQuery)) {
        score -= 40;
        details.push(`Penalty: homework/assignment submission (not published)`);
      }
    }
    
    // Penalize if it's about general reward program (not published submissions)
    if (/(?:reward program|zhishi star|知识之星|积分|points)/i.test(lowerQuery) &&
        !/(?:published|publish|publishing|刊登|发表|出版|投稿)/i.test(lowerQuery)) {
      score -= 30;
      details.push(`Penalty: general reward program (not published submissions)`);
    }
    
    // Special handling for Chinese "投稿被刊登" queries - lower threshold
    const isChineseTougaoQuery = /投稿.*(?:被|会|要).*(?:刊登|发表|出版)/.test(originalQuery);
    const threshold = isChineseTougaoQuery ? 25 : 30; // Lower threshold for Chinese queries
    
    // Calculate confidence
    const confidence = Math.min(score / 100, 1.0);
    const matched = score >= threshold;
    
    // Find target FAQ if faqs provided
    let faq = null;
    if (matched && faqs && faqs.length > 0) {
      faq = faqs.find(f => 
        f.questionEn === 'Is there a reward or gift for published submissions?' ||
        f.questionZh === '有没有稿费？会送礼物吗？'
      );
    }
    
    return {
      matched,
      score,
      confidence,
      details,
      threshold: 30,
      faq: faq || undefined,
      matchType: matched ? 'reward_published_submissions' : 'no_match',
      reason: matched ? 'Reward/gift for published submissions query' : undefined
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
        'Return reward/gift for published submissions FAQ' : 
        'Use other matching methods',
      timestamp: new Date().toISOString()
    };
  }
}

// Example usage:
// const matcher = new EnhancedRewardPublishedSubmissionsMatcher();
// const result = matcher.match("Is there a reward or gift for published submissions?");
// console.log(result); // { matched: true, score: 85, confidence: 0.85 }
