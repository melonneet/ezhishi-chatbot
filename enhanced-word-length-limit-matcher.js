/**
 * Enhanced Word/Length Limit Matcher
 * Handles queries about word, length, or character limits for submissions
 * This is specifically for the FAQ: "Is there a word or length limit?"
 */

export default class EnhancedWordLengthLimitMatcher {
  constructor() {
    // Core patterns for word/length limit queries
    this.patterns = {
      // "is there a word or length limit" - use word boundaries to avoid matching "word" in "password"
      isThereLimit: /(?:is|are|does|do).*(?:there|it).*(?:a|any).*\b(?:word|length|character|char)\b.*(?:or|and).*\b(?:length|word|character|char)\b.*\b(?:limit|restriction|maximum|max|requirement)\b/i,
      
      // "is there a word limit" - use word boundaries
      isThereWordLimit: /(?:is|are|does|do).*(?:there|it).*(?:a|any).*\b(?:word|length|character|char)\b.*\b(?:limit|restriction|maximum|max|requirement)\b/i,
      
      // "what is the word limit" - use word boundaries
      whatIsLimit: /(?:what|how).*(?:is|are).*(?:the|a|any).*\b(?:word|length|character|char)\b.*\b(?:limit|restriction|maximum|max|requirement)\b/i,
      
      // "how many words can I write" - use word boundaries
      howManyWords: /(?:how|what).*(?:many|much|long).*\b(?:word|words|character|characters|length)\b.*(?:can|may|should|do).*(?:i|you|we|one|someone).*(?:write|use|submit|send)/i,
      
      // "how many words" - simpler pattern - use word boundaries
      howManyWordsSimple: /(?:how|what).*(?:many|much).*\b(?:word|words|character|characters)\b/i,
      
      // "how long can my submission be"
      howLongSubmission: /(?:how|what).*(?:long|many|much).*(?:can|may|should|do).*(?:my|the|a|your|child'?s?|student'?s?).*(?:submission|submissions|essay|essays|contribution|contributions).*(?:be|is|are)/i,
      
      // "what's the word limit for submissions" - use word boundaries
      wordLimitForSubmissions: /(?:what'?s?|which|the).*\b(?:word|length|character|char)\b.*\b(?:limit|restriction|maximum|max)\b.*(?:for|on|of).*(?:submission|submissions|essay|essays|contribution|contributions)/i,
      
      // "what's the maximum word count" - use word boundaries
      maximumWordCount: /(?:what'?s?|which|the).*\b(?:maximum|max|minimum|min)\b.*\b(?:word|length|character|char)\b.*\b(?:count|limit|number|amount)\b/i,
      
      // "do submissions have a word limit" - use word boundaries
      submissionsHaveLimit: /(?:do|does|are).*(?:submission|submissions|essay|essays|contribution|contributions|投稿|提交).*(?:have|has|need|require).*(?:a|any).*\b(?:word|length|character|char)\b.*\b(?:limit|restriction|maximum|max|requirement)\b/i,
      
      // "is there a limit on how many words" - use word boundaries
      limitOnWords: /(?:is|are|does|do).*(?:there|it).*(?:a|any).*\b(?:limit|restriction|maximum|max)\b.*(?:on|for|to).*(?:how|what).*(?:many|much|long).*\b(?:word|words|character|characters|length)\b/i,
      
      // "are there any word restrictions" - use word boundaries
      wordRestrictions: /(?:are|is|do|does).*(?:there|it).*(?:any|a).*\b(?:word|length|character|char)\b.*\b(?:restriction|restrictions|limit|limits|requirement|requirements)\b/i,
      
      // Chinese patterns: "有没有字数或篇幅限制"
      chineseIsThereLimit: /(?:有没有|是否|有|存在).*(?:字数|篇幅|字符|长度).*(?:或|和).*(?:篇幅|字数|字符|长度).*(?:限制|要求|上限|最大)/,
      
      // Chinese patterns: "有没有字数限制"
      chineseIsThereWordLimit: /(?:有没有|是否|有|存在).*(?:字数|篇幅|字符|长度).*(?:限制|要求|上限|最大)/,
      
      // Chinese patterns: "字数限制是多少"
      chineseWhatIsLimit: /(?:字数|篇幅|字符|长度).*(?:限制|要求|上限|最大).*(?:是|为|多少|几)/,
      
      // Chinese patterns: "最多可以写多少字"
      chineseHowManyWords: /(?:最多|最少|可以|能|要).*(?:写|用|提交|发送).*(?:多少|几).*(?:字|字符|字数|篇幅)/,
      
      // Chinese patterns: "投稿有字数限制吗"
      chineseSubmissionLimit: /(?:投稿|提交|递交|发送).*(?:有|需要|要求).*(?:字数|篇幅|字符|长度).*(?:限制|要求|上限|最大)/,
      
      // Chinese patterns: "有没有最大字数限制"
      chineseMaximumLimit: /(?:有没有|是否|有|存在).*(?:最大|最小|最多|最少).*(?:字数|篇幅|字符|长度).*(?:限制|要求|上限)/,
      
      // Chinese patterns: "字数上限是多少" (standalone)
      chineseWhatIsUpperLimit: /(?:字数|篇幅|字符|长度).*(?:上限|最大).*(?:是|为|多少|几)/,
      
      // Chinese patterns: "有字数上限吗" (standalone)
      chineseHasUpperLimit: /(?:有|存在).*(?:字数|篇幅|字符|长度).*(?:上限|最大)/,
      
      // Chinese patterns: "最多能写多少字" (variation)
      chineseCanWriteHowMany: /(?:最多|最少|可以|能).*(?:写|用).*(?:多少|几).*(?:字|字符|字数|篇幅)/,
      
      // Chinese patterns: "最大字数是多少" (standalone)
      chineseWhatIsMaximum: /(?:最大|最小|最多|最少).*(?:字数|篇幅|字符|长度).*(?:是|为|多少|几)/,
      
      // Chinese patterns: "投稿的字数上限是多少"
      chineseSubmissionUpperLimit: /(?:投稿|提交|递交|发送).*(?:的|有).*(?:字数|篇幅|字符|长度).*(?:上限|最大).*(?:是|为|多少|几)/,
      
      // Chinese patterns: "字数最多可以写多少" - catch this specific pattern
      chineseWordLengthMostCanWrite: /(?:字数|篇幅|字符|长度).*(?:最多|最少).*(?:可以|能|要).*(?:写|用).*(?:多少|几)/
    };
    
    // Keywords that indicate word/length limit queries
    this.keywords = {
      strong: [
        'word limit',
        'length limit',
        'character limit',
        'word or length limit',
        '字数限制',
        '篇幅限制',
        '字数或篇幅限制',
        '字符限制',
        '有没有字数限制',
        '有没有篇幅限制',
        '字数限制是多少',
        '篇幅限制是多少'
      ],
      medium: [
        'word count',
        'character count',
        'length requirement',
        'maximum words',
        'maximum characters',
        '字数要求',
        '篇幅要求',
        '字数上限',
        '篇幅上限',
        '最大字数',
        '最大篇幅',
        '最多可以写',
        '最多能写',
        '字数最多',
        '篇幅最多'
      ],
      context: [
        'word', 'words', 'length', 'character', 'characters', 'limit', 'restriction', 'maximum', 'max',
        '字数', '篇幅', '字符', '长度', '限制', '要求', '上限', '最大'
      ],
      limitTerms: [
        'limit', 'restriction', 'maximum', 'max', 'minimum', 'min', 'requirement', 'requirement',
        '限制', '要求', '上限', '最大', '最小'
      ],
      submissionTerms: [
        'submission', 'submissions', 'essay', 'essays', 'contribution', 'contributions',
        '投稿', '提交', '递交', '发送'
      ]
    };
    
    // Exact match phrases
    this.exactPhrases = [
      'is there a word or length limit',
      'is there a word limit',
      'is there a length limit',
      'what is the word limit',
      'what is the length limit',
      'what is the character limit',
      '有没有字数或篇幅限制',
      '有没有字数限制',
      '有没有篇幅限制',
      '字数限制是多少',
      '篇幅限制是多少',
      '投稿有字数限制吗',
      '投稿有篇幅限制吗',
      '字数上限是多少',
      '篇幅上限是多少',
      '最大字数是多少',
      '最大篇幅是多少',
      '最多可以写多少字',
      '最多能写多少字',
      '有字数上限吗',
      '有篇幅上限吗',
      '有没有字数要求',
      '有没有篇幅要求',
      '字数要求是多少',
      '篇幅要求是多少',
      '投稿的字数限制是多少',
      '投稿的篇幅限制是多少',
      '投稿的字数上限是多少',
      '投稿的篇幅上限是多少',
      '字数最多可以写多少',
      '最多可以写多少字',
      '最多可以写多少字符',
      '最多能写多少字',
      '最多能写多少字符',
      '字数最多可以写多少',
      '篇幅最多可以写多少'
    ];
    
    // Exclusion patterns - queries that should NOT match this FAQ
    this.exclusionPatterns = [
      // Magazine delivery frequency queries (they might mention "字数" in Chinese)
      /(?:magazine|杂志).*(?:delivery|deliver|frequency|频率|配送|投递)/i,
      // Homework submission queries (different context)
      /(?:homework|作业).*(?:submit|submission|提交)/i,
      // Password reset queries - CRITICAL: prevent password queries from matching word limit FAQ
      /(?:password|密码).*(?:forgot|forgotten|forget|lost|reset|recover|retrieve|remember|change|修改|忘记|忘記|丢失|重置|重设|重設|找回|取回)/i,
      /(?:forgot|forgotten|forget|lost|reset|recover|retrieve|remember|忘记|忘記|丢失|重置|重设|重設|找回|取回).*(?:password|密码)/i,
      /(?:i forgot my password|我忘记了密码|我忘記了密碼|忘记密码|忘記密碼|密码忘记|密碼忘記)/i,
      // Account/login issues (they might mention "limit" in different contexts)
      /(?:account|账号|登录|login|sign).*(?:limit|限制)/i,
      /(?:limit|限制).*(?:account|账号|登录|login|sign)/i,
      // Subscription/payment queries (might mention limits in different contexts)
      /(?:subscription|订阅|支付|payment|费用|fee).*(?:limit|限制)/i,
      /(?:limit|限制).*(?:subscription|订阅|支付|payment|费用|fee)/i,
      // Device/technical issues
      /(?:device|设备|device|technical|技术).*(?:limit|限制)/i,
      // Common phrases that contain "word" but aren't about word limits
      /(?:word.*problem|word.*document|word.*file|word.*processing|microsoft.*word|ms.*word)/i,
      /(?:character.*development|character.*education|character.*building)/i,
      // Essay submission queries (handled by essay submission matcher)
      /(?:essay|文章).*(?:submit|submission|提交)/i,
      // Publishing/reward queries (different context)
      /(?:publish|publishing|刊登|发表).*(?:word|字数)/i,
      /(?:reward|奖励|礼物).*(?:word|字数)/i
    ];
  }
  
  /**
   * Match a query against word/length limit patterns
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
    
    // CRITICAL: Exclude ALL password-related queries FIRST (before any other checks)
    // This is important because "password" contains "word" as a substring
    const passwordPattern = /(pass\s*-?\s*word|password|passcode|pwd|pw|密码|密碼|forgot.*pass\s*-?\s*word|pass\s*-?\s*word.*reset|pass\s*-?\s*word.*forgot|忘记.*密码|密码.*忘记|忘记密码|重置密码|密码重置)/i;
    if (passwordPattern.test(lowerQuery) || passwordPattern.test(originalQuery)) {
      return { matched: false, score: 0, confidence: 0, details: ['Excluded: Password-related query (contains password/密码)'] };
    }
    
    // Check exclusion patterns
    for (const exclusionPattern of this.exclusionPatterns) {
      if (exclusionPattern.test(lowerQuery) || exclusionPattern.test(originalQuery)) {
        return { matched: false, score: 0, confidence: 0, details: ['Excluded: Not a word/length limit query'] };
      }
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
        score += 35;
        details.push(`Pattern match: ${name}`);
      }
    }
    
    // Check strong keywords - use word boundaries for phrases containing "word" to avoid matching "password"
    for (const keyword of this.keywords.strong) {
      // For keywords containing "word", use word boundary regex; for others, use includes
      if (keyword.toLowerCase().includes('word')) {
        const wordBoundaryRegex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        if (wordBoundaryRegex.test(lowerQuery) || wordBoundaryRegex.test(originalQuery)) {
          score += 25;
          details.push(`Strong keyword: "${keyword}"`);
        }
      } else {
        if (lowerQuery.includes(keyword.toLowerCase()) || originalQuery.includes(keyword)) {
          score += 25;
          details.push(`Strong keyword: "${keyword}"`);
        }
      }
    }
    
    // Check medium keywords - use word boundaries for phrases containing "word"
    for (const keyword of this.keywords.medium) {
      if (keyword.toLowerCase().includes('word')) {
        const wordBoundaryRegex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        if (wordBoundaryRegex.test(lowerQuery) || wordBoundaryRegex.test(originalQuery)) {
          score += 15;
          details.push(`Medium keyword: "${keyword}"`);
        }
      } else {
        if (lowerQuery.includes(keyword.toLowerCase()) || originalQuery.includes(keyword)) {
          score += 15;
          details.push(`Medium keyword: "${keyword}"`);
        }
      }
    }
    
    // Check for word/length/character terms (use word boundaries to avoid matching "word" inside "password")
    // CRITICAL: Use \b word boundaries for English words to prevent matching "word" inside "password"
    const hasWordLengthTerm = /\b(?:word|words|length|character|characters)\b/i.test(lowerQuery) ||
                              /(?:字数|篇幅|字符|长度)/.test(originalQuery);
    const hasLimitRestrictionTerm = /\b(?:limit|restriction|maximum|max|minimum|min|requirement)\b/i.test(lowerQuery) ||
                                    /(?:限制|要求|上限|最大)/.test(originalQuery);
    
    // CRITICAL: Only add points if BOTH word/length term AND limit term are present
    // This prevents queries like "word problems" or "character development" from matching
    if (hasWordLengthTerm && hasLimitRestrictionTerm) {
      score += 25; // Combined bonus for both terms (instead of separate bonuses)
      details.push('Both word/length term AND limit term detected (required for context match)');
    }
    
    // Don't give points for context alone - requires both word/length AND limit terms
    
    // Special handling for Chinese queries - require BOTH word/length AND limit terms
    const isChineseQuery = /[\u4e00-\u9fa5]/.test(originalQuery);
    
    // For Chinese queries, require BOTH word/length term AND limit term (more strict)
    if (isChineseQuery) {
      const hasChineseWordLengthTerm = /(?:字数|篇幅|字符|长度)/.test(originalQuery);
      const hasChineseLimitTerm = /(?:限制|要求|上限|最大|最小)/.test(originalQuery);
      // Removed "多少|几" from limit terms as they're too common and cause false positives
      
      // Only boost if BOTH terms are present
      if (hasChineseWordLengthTerm && hasChineseLimitTerm) {
        score += 30; // Large boost for both terms (only when both present)
        details.push('Chinese query boost: word/length + limit term (both required)');
      }
    }
    
    // For English queries with "submission" + word/length/limit terms, be very aggressive
    const hasSubmissionTerm = /(?:submission|submissions)/i.test(lowerQuery);
    const hasWordLimitInSubmission = hasSubmissionTerm && (hasWordLengthTerm || hasLimitRestrictionTerm);
    
    if (hasWordLimitInSubmission) {
      score += 40; // Large boost for submission + word/length/limit queries
      details.push('Boost: Submission + word/length/limit term (high priority)');
    }
    
    // CRITICAL: Much higher thresholds to prevent false positives
    // Require at least a pattern match, exact phrase, or strong keyword match
    const threshold = isChineseQuery ? 30 : (hasWordLimitInSubmission ? 40 : 50); // Much higher thresholds
    
    // Determine if matched
    const matched = score >= threshold;
    
    if (!matched) {
      return { matched: false, score, confidence: 0, details };
    }
    
    // Calculate confidence based on score - more generous for matched queries
    let confidence = Math.min(0.95, 0.3 + (score / 150)); // Scale confidence from 0.3 to 0.95 (more generous)
    
    // Boost confidence for exact phrase matches
    if (details.some(d => d.includes('Exact phrase match'))) {
      confidence = Math.min(0.98, confidence + 0.15);
    }
    
    // Boost confidence for pattern matches
    if (details.some(d => d.includes('Pattern match'))) {
      confidence = Math.min(0.95, confidence + 0.1);
    }
    
    // Extra boost for Chinese queries that matched
    if (isChineseQuery && matched) {
      confidence = Math.max(confidence, 0.25); // Minimum confidence for matched Chinese queries
    }
    
    // Find target FAQ
    let targetFAQ = null;
    if (faqs && faqs.length > 0) {
      targetFAQ = faqs.find(f => 
        f.questionEn === 'Is there a word or length limit?' ||
        f.questionZh === '有没有字数或篇幅限制？'
      );
    }
    
    return {
      matched: true,
      score,
      confidence,
      faq: targetFAQ,
      matchType: 'word_length_limit',
      details
    };
  }
}
