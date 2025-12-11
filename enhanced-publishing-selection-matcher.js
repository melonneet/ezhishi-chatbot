/**
 * Enhanced Publishing Selection Matcher
 * Handles queries about when/how to know if work is selected for publishing
 */

export default class EnhancedPublishingSelectionMatcher {
  constructor() {
    // Core patterns for publishing selection notification queries
    this.patterns = {
      // "when will I know", "when will I find out", "when will I be notified"
      whenWillIKnow: /(?:when|how long|what time).*(?:will|do|can|should).*(?:i|you|we|my|my child|my kid).*(?:know|find out|be notified|receive notification|get notification|hear|be informed|be told)/i,
      
      // "how will I know", "how do I know", "how can I know"
      howWillIKnow: /(?:how|what way).*(?:will|do|can|should).*(?:i|you|we|my|my child|my kid).*(?:know|find out|be notified|receive notification|get notification|hear|be informed|be told)/i,
      
      // "when will I know if selected", "when will I know if published"
      whenWillIKnowIf: /(?:when|how long|what time).*(?:will|do|can|should).*(?:i|you|we|my|my child|my kid).*(?:know|find out|be notified|receive notification|get notification|hear|be informed|be told).*(?:if|when|whether|that).*(?:selected|chosen|published|accepted|approved)/i,
      
      // "how will I know if selected", "how do I know if published"
      howWillIKnowIf: /(?:how|what way).*(?:will|do|can|should).*(?:i|you|we|my|my child|my kid).*(?:know|find out|be notified|receive notification|get notification|hear|be informed|be told).*(?:if|when|whether|that).*(?:selected|chosen|published|accepted|approved)/i,
      
      // "when will I find out if", "how do I find out if" (more flexible)
      whenWillIFindOutIf: /(?:when|how long|what time).*(?:will|do|can|should).*(?:i|you|we|my).*(?:find out|know).*(?:if|when|whether|that).*(?:selected|chosen|published|accepted|approved|work|submission|essay)/i,
      
      // "how do I know if", "how will I know if" (more flexible)
      howDoIKnowIf: /(?:how|what way).*(?:will|do|can|should).*(?:i|you|we|my).*(?:know|find out).*(?:if|when|whether|that).*(?:selected|chosen|published|accepted|approved|work|submission|essay)/i,
      
      // "selected for publishing", "chosen for publishing", "work is selected"
      selectedForPublishing: /(?:selected|chosen|accepted|approved|picked).*(?:for|to).*(?:publishing|publish|publication|publish|being published)/i,
      
      // "work is published", "submission is published", "essay is published"
      workIsPublished: /(?:work|submission|submissions|essay|essays|article|articles|piece|pieces|writing|writings).*(?:is|are|was|were|will be|gets|got).*(?:published|publish|publishing|selected|chosen|accepted|approved)/i,
      
      // "when will my work be published", "when will my submission be selected"
      whenWillWorkBe: /(?:when|how long|what time).*(?:will|do|can|should).*(?:my|my child|my kid|my|the).*(?:work|submission|submissions|essay|essays|article|articles|piece|pieces|writing|writings).*(?:be|get|become).*(?:published|publish|publishing|selected|chosen|accepted|approved)/i,
      
      // "when will I know if my work gets published" - more flexible
      whenWillIKnowWorkGets: /(?:when|how long|what time).*(?:will|do|can|should).*(?:i|you|we|my).*(?:know|find out|be notified).*(?:if|when|whether|that).*(?:my|the).*(?:work|submission|essay|article).*(?:gets|get|is|are|will be).*(?:published|publish|publishing|selected|chosen)/i,
      
      // "how will I know if my submission gets published" - more flexible
      howWillIKnowGets: /(?:how|what way).*(?:will|do|can|should).*(?:i|you|we|my).*(?:know|find out|be notified).*(?:if|when|whether|that).*(?:my|the).*(?:work|submission|essay|article).*(?:gets|get|is|are|will be).*(?:published|publish|publishing|selected|chosen)/i,
      
      // Chinese patterns: "什么时候会知道", "如何知道", "什么时候会知道有没有被刊登"
      chineseWhenWillIKnow: /(?:什么时候|何时|几时|多久).*(?:会|能|可以|要).*(?:知道|得知|获悉|收到通知|得到通知|被通知|被告知)/,
      
      // Chinese: "如何知道", "怎么知道", "怎样知道"
      chineseHowWillIKnow: /(?:如何|怎么|怎样|用什么方式).*(?:知道|得知|获悉|收到通知|得到通知|被通知|被告知)/,
      
      // Chinese: "有没有被刊登", "有没有被选中", "有没有被选上"
      chineseIfSelected: /(?:有没有|是否|会不会).*(?:被|会|要).*(?:刊登|发表|出版|发布|选中|选上|选中|被选上|被选中)/,
      
      // Chinese: "什么时候会知道有没有被刊登"
      chineseWhenWillIKnowIfSelected: /(?:什么时候|何时|几时|多久).*(?:会|能|可以|要).*(?:知道|得知|获悉|收到通知|得到通知|被通知|被告知).*(?:有没有|是否|会不会).*(?:被|会|要).*(?:刊登|发表|出版|发布|选中|选上|被选上|被选中)/,
      
      // Chinese: "如何知道有没有被刊登"
      chineseHowWillIKnowIfSelected: /(?:如何|怎么|怎样|用什么方式).*(?:知道|得知|获悉|收到通知|得到通知|被通知|被告知).*(?:有没有|是否|会不会).*(?:被|会|要).*(?:刊登|发表|出版|发布|选中|选上|被选上|被选中)/,
      
      // Chinese: "作品有没有被选中", "投稿有没有被刊登"
      chineseWorkIfSelected: /(?:作品|投稿|文章|作文|稿件).*(?:有没有|是否|会不会).*(?:被|会|要).*(?:刊登|发表|出版|发布|选中|选上|被选上|被选中)/,
      
      // Chinese: "什么时候会知道作品有没有被选中"
      chineseWhenWillIKnowWorkIfSelected: /(?:什么时候|何时|几时|多久).*(?:会|能|可以|要).*(?:知道|得知|获悉|收到通知|得到通知|被通知|被告知).*(?:作品|投稿|文章|作文|稿件).*(?:有没有|是否|会不会).*(?:被|会|要).*(?:刊登|发表|出版|发布|选中|选上|被选上|被选中)/
    };
    
    // Keywords that indicate publishing selection notification queries
    this.keywords = {
      strong: [
        'when will i know if my work is selected for publishing',
        'when will i know if selected',
        'how will i know if selected',
        'when will i find out if published',
        'how do i know if published',
        '什么时候会知道有没有被刊登',
        '什么时候会知道有没有被选中',
        '如何知道有没有被刊登',
        '如何知道有没有被选中',
        '什么时候会知道作品有没有被选中',
        '什么时候会知道投稿有没有被刊登'
      ],
      medium: [
        'when will i know', 'how will i know', 'when will i find out',
        'how do i know', 'when will i be notified', 'how will i be notified',
        'when can i know', 'how can i know', 'when will i find out',
        'how do i find out', 'when will i receive notification',
        'how will i be informed', 'when will i be told',
        'selected for publishing', 'chosen for publishing',
        'work is selected', 'submission is selected',
        'work gets published', 'submission gets published',
        'work is published', 'submission is published',
        'essay is selected', 'essay is published',
        '什么时候会知道', '如何知道', '怎么知道', '怎样知道',
        '有没有被刊登', '有没有被选中', '有没有被选上',
        '有没有被发表', '有没有被出版', '有没有被发布',
        '作品有没有被选中', '投稿有没有被刊登',
        '作品有没有被刊登', '投稿有没有被选中',
        '什么时候会知道作品', '什么时候会知道投稿',
        '如何知道作品', '如何知道投稿', '怎么知道作品', '怎么知道投稿'
      ],
      context: [
        'selected', 'chosen', 'published', 'publish', 'publishing', 'publication',
        'submission', 'submissions', 'work', 'works', 'essay', 'essays',
        '被选中', '被选上', '被刊登', '被发表', '被出版', '被发布',
        '选中', '选上', '刊登', '发表', '出版', '发布', '投稿', '作品'
      ],
      notificationTerms: [
        'know', 'find out', 'notified', 'notification', 'informed', 'told', 'hear',
        '知道', '得知', '获悉', '通知', '被告知', '收到通知', '得到通知'
      ]
    };
    
    // Exact match phrases
    this.exactPhrases = [
      'when will i know if my work is selected for publishing',
      'how will i know if my submission is selected for publishing',
      'when will i find out if my work is published',
      'how do i know if my submission is selected',
      'when will i be notified if my work is selected',
      'how will i be informed if my submission is selected',
      '什么时候会知道有没有被刊登？',
      '什么时候会知道有没有被选中？',
      '如何知道作品有没有被选中？',
      '如何知道投稿有没有被刊登？',
      '什么时候会知道作品有没有被选中？',
      '什么时候会知道投稿有没有被刊登？'
    ];
  }
  
  /**
   * Match a query against publishing selection notification patterns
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
    
    // Check for context (selected/published terms)
    const hasContext = this.keywords.context.some(ctx => 
      lowerQuery.includes(ctx.toLowerCase()) || originalQuery.includes(ctx)
    );
    
    if (hasContext) {
      score += 20;
      details.push('Context: selected/published term detected');
    }
    
    // Check for notification terms
    const hasNotificationTerm = this.keywords.notificationTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    if (hasNotificationTerm) {
      score += 20;
      details.push('Notification term detected');
    }
    
    // Check for selected/published terms (separate from context check for threshold calculation)
    const hasSelectedPublished = /(?:selected|chosen|published|publish|publishing|被选中|被选上|被刊登|被发表)/.test(originalQuery);
    
    // Boost if contains both selected/published AND notification terms
    if (hasContext && hasNotificationTerm) {
      score += 30;
      details.push('Combined: selected/published + notification terms');
    }
    
    // Special boost for "when will I know" + "selected/published" combinations
    if (/(?:when|how|what).*(?:will|do|can|should).*(?:i|you|we|my).*(?:know|find out|be notified|receive notification|get notification|hear|be informed|be told)/i.test(originalQuery) && 
        hasSelectedPublished) {
      score += 40;
      details.push('Boost: "when/how will I know" + selected/published combination');
    }
    
    // Extra boost if query contains both "know/find out" AND "selected/published" even if not in perfect order
    if (hasNotificationTerm && hasSelectedPublished) {
      score += 25;
      details.push('Boost: notification term + selected/published term (flexible order)');
    }
    
    // Special boost for Chinese "什么时候会知道有没有被刊登" queries
    if (/(?:什么时候|何时|几时).*(?:会|能|可以).*(?:知道|得知|获悉).*(?:有没有|是否).*(?:被|会).*(?:刊登|发表|选中|选上)/.test(originalQuery)) {
      score += 40;
      details.push('Boost: Chinese "什么时候会知道有没有被刊登" pattern');
    }
    
    // Special boost for Chinese "如何知道有没有被刊登" queries
    if (/(?:如何|怎么|怎样).*(?:知道|得知|获悉).*(?:有没有|是否).*(?:被|会).*(?:刊登|发表|选中|选上)/.test(originalQuery)) {
      score += 40;
      details.push('Boost: Chinese "如何知道有没有被刊登" pattern');
    }
    
    // Penalize if it's clearly about other topics
    const penaltyTerms = [
      'homework', 'assignment', 'eassignment', 'exercise', 'practice',
      '作业', '功课', '电子作业', '练习',
      'reward', 'gift', 'compensation', 'payment', 'prize', '奖励', '礼物', '稿费', // Reward queries (different FAQ)
      'submit', 'submission process', 'how to submit', '投稿方式', '如何投稿' // Submission process (different FAQ)
    ];
    
    // Only penalize if it's about homework/assignment AND not about publishing selection
    const hasPenaltyTerm = penaltyTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    // Don't penalize if it also has publishing selection context
    if (hasPenaltyTerm && !hasContext) {
      // Check if it's about submitting homework (not publishing selection)
      if (/submit.*(?:homework|assignment|eassignment|exercise|作业|功课)/i.test(lowerQuery) &&
          !/(?:selected|chosen|published|publish|publishing|被选中|被选上|被刊登|被发表)/i.test(lowerQuery)) {
        score -= 40;
        details.push(`Penalty: homework/assignment submission (not publishing selection)`);
      }
    }
    
    // Penalize if it's about reward for published submissions (different FAQ)
    if (/(?:reward|gift|compensation|payment|prize|奖励|礼物|稿费|报酬).*(?:for|when|if).*(?:published|publish|publishing|刊登|发表)/i.test(lowerQuery) &&
        !/(?:when|how).*(?:will|do|can).*(?:i|you|we|my).*(?:know|find out|be notified)/i.test(lowerQuery)) {
      score -= 30;
      details.push(`Penalty: reward for published submissions (different FAQ)`);
    }
    
    // Special handling for Chinese "什么时候会知道有没有被刊登" queries - lower threshold
    const isChinesePublishingQuery = /(?:什么时候|何时|几时|如何|怎么|怎样).*(?:会|能|可以).*(?:知道|得知|获悉).*(?:有没有|是否).*(?:被|会).*(?:刊登|发表|选中|选上)/.test(originalQuery);
    
    // Lower threshold for queries that clearly ask about knowing/notification + selected/published
    const hasKnowNotification = /(?:when|how|what).*(?:will|do|can|should).*(?:i|you|we|my).*(?:know|find out|be notified|receive notification|get notification|hear|be informed|be told)/i.test(originalQuery) ||
                                 /(?:什么时候|何时|几时|如何|怎么|怎样).*(?:会|能|可以).*(?:知道|得知|获悉|收到通知|得到通知|被通知|被告知)/.test(originalQuery);
    // hasSelectedPublished is already defined above
    
    // Very low threshold if both conditions are met
    let threshold = 30;
    if (isChinesePublishingQuery) {
      threshold = 20; // Lower threshold for Chinese queries
    } else if (hasKnowNotification && hasSelectedPublished) {
      threshold = 25; // Lower threshold for queries with both know/notification + selected/published
    } else if (hasKnowNotification || hasSelectedPublished) {
      threshold = 28; // Slightly lower threshold if one condition is met
    }
    
    // Calculate confidence
    const confidence = Math.min(score / 100, 1.0);
    const matched = score >= threshold;
    
    // Find target FAQ if faqs provided
    let faq = null;
    if (matched && faqs && faqs.length > 0) {
      faq = faqs.find(f => 
        f.questionEn === 'When will I know if my work is selected for publishing?' ||
        f.questionZh === '什么时候会知道有没有被刊登？'
      );
    }
    
    return {
      matched,
      score,
      confidence,
      details,
      threshold: 30,
      faq: faq || undefined,
      matchType: matched ? 'publishing_selection_notification' : 'no_match',
      reason: matched ? 'Publishing selection notification query' : undefined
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
        'Return publishing selection notification FAQ' : 
        'Use other matching methods',
      timestamp: new Date().toISOString()
    };
  }
}

// Example usage:
// const matcher = new EnhancedPublishingSelectionMatcher();
// const result = matcher.match("When will I know if my work is selected for publishing?");
// console.log(result); // { matched: true, score: 85, confidence: 0.85 }
