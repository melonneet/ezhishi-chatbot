/**
 * Enhanced Name and School Submission Matcher
 * Handles queries about whether to include name and school when submitting essays/contributions
 * This is specifically for the FAQ: "Do I need to include my name and school?"
 */

export default class EnhancedNameSchoolSubmissionMatcher {
  constructor() {
    // Core patterns for name and school inclusion queries
    this.patterns = {
      // "do I need to include my name and school"
      needIncludeNameSchool: /(?:do|should|must|need|is it|are|can).*(?:i|we|you).*(?:need|should|must|have to|required|necessary).*(?:to|to include|include|provide|put|write|add|mention|indicate|specify).*(?:my|the|a|your|child'?s?|student'?s?).*(?:name|姓名|名字).*(?:and|&|和).*(?:school|学校)/i,
      
      // "should I include name and school"
      shouldIncludeNameSchool: /(?:should|must|need|do|can|is it|are).*(?:i|we|you).*(?:include|provide|put|write|add|mention|indicate|specify|附上|提供|写上|包含).*(?:name|姓名|名字).*(?:and|&|和).*(?:school|学校)/i,
      
      // "is name and school required"
      isRequired: /(?:is|are).*(?:name|姓名|名字).*(?:and|&|和).*(?:school|学校).*(?:required|needed|necessary|needed|需要|必须|必要)/i,
      
      // "do I need to provide my name and school"
      needProvideNameSchool: /(?:do|should|must|need|can).*(?:i|we|you).*(?:need|should|must|have to).*(?:to|to provide|provide|give|supply).*(?:my|the|a|your|child'?s?|student'?s?).*(?:name|姓名|名字).*(?:and|&|和).*(?:school|学校)/i,
      
      // "when submitting, do I need to include"
      whenSubmitting: /(?:when|while|during|in|for).*(?:submitting|submission|submit|send|send in|hand in|turn in|contribute|投稿|提交|递交|发送).*(?:do|should|must|need|can|is it).*(?:i|we|you).*(?:need|should|must|have to|required|necessary).*(?:to|to include|include|provide|put|write|add|mention|indicate|specify).*(?:name|姓名|名字).*(?:and|&|和).*(?:school|学校)/i,
      
      // Chinese patterns: "需要附上姓名和学校吗"
      chineseNeedInclude: /(?:需要|要|必须|应该).*(?:附上|提供|写上|包含|包括|添加|注明|说明).*(?:姓名|名字|名称).*(?:和|与|及).*(?:学校|学校名称|学校信息)/,
      
      // Chinese patterns: "投稿需要附上姓名和学校吗"
      chineseSubmitInclude: /(?:投稿|提交|递交|发送).*(?:需要|要|必须|应该).*(?:附上|提供|写上|包含|包括|添加|注明|说明).*(?:姓名|名字|名称).*(?:和|与|及).*(?:学校|学校名称|学校信息)/,
      
      // Chinese patterns: "提交时需要姓名和学校吗"
      chineseWhenSubmit: /(?:提交|递交|发送|投稿).*(?:时|的时候|期间).*(?:需要|要|必须|应该).*(?:姓名|名字|名称).*(?:和|与|及).*(?:学校|学校名称|学校信息)/
    };
    
    // Keywords that indicate name and school inclusion queries
    this.keywords = {
      strong: [
        'do i need to include my name and school',
        'should i include my name and school',
        'is name and school required',
        '需要附上姓名和学校吗',
        '需要提供姓名和学校吗',
        '投稿需要附上姓名和学校吗',
        '提交时需要姓名和学校吗',
        '投稿需要附上姓名和学校',
        '提交时需要姓名和学校'
      ],
      medium: [
        'include name and school',
        'provide name and school',
        'name and school required',
        'name and school needed',
        '附上姓名和学校',
        '提供姓名和学校',
        '姓名和学校需要',
        '姓名和学校必须'
      ],
      context: [
        'name', 'school', '姓名', '名字', '学校'
      ],
      includeTerms: [
        'include', 'provide', 'put', 'write', 'add', 'mention', 'indicate', 'specify',
        '附上', '提供', '写上', '包含', '包括', '添加', '注明', '说明'
      ],
      needTerms: [
        'need', 'should', 'must', 'required', 'necessary', 'needed',
        '需要', '要', '必须', '应该', '必要'
      ],
      submissionTerms: [
        'submitting', 'submission', 'submit', 'send', 'send in', 'hand in', 'turn in', 'contribute',
        '投稿', '提交', '递交', '发送'
      ]
    };
    
    // Exact match phrases
    this.exactPhrases = [
      'do i need to include my name and school',
      'should i include my name and school',
      'do i need to provide my name and school',
      'is it necessary to include name and school',
      'is name and school required',
      '需要附上姓名和学校吗',
      '需要提供姓名和学校吗',
      '需要写上姓名和学校吗',
      '需要包含姓名和学校吗',
      '投稿需要附上姓名和学校吗',
      '提交时需要姓名和学校吗',
      '投稿需要附上姓名和学校',
      '提交时需要姓名和学校',
      '投稿时需要附上姓名和学校',
      '提交时需要附上姓名和学校'
    ];
    
    // Exclusion patterns - queries that should NOT match this FAQ
    this.exclusionPatterns = [
      // Study/learning recommendation queries (should go to contact support)
      /(?:study|learning).*(?:recommend|recommendation|advice|suggestion|plan|guidance)/i,
      /(?:recommend|recommendation|advice|suggestion|plan|guidance).*(?:study|learning)/i,
      /(?:provide|can.*provide|可以.*提供).*(?:learning|study).*(?:recommend|recommendation|advice|suggestion)/i,
      /学习.*(?:推荐|建议|规划|方案|指导)/,
      /(?:提供|可以.*提供|有没有.*提供).*学习.*(?:建议|推荐)/,
      // Changing/modifying name queries
      /(?:change|modify|edit|update|alter|修改|更改|改变).*(?:name|姓名|名字)/i,
      // Account name queries
      /(?:account|账号|账户).*(?:name|姓名|名字)/i,
      // Login/username queries
      /(?:login|username|user id|登录|用户名|账号).*(?:name|姓名|名字)/i,
      // Profile name queries
      /(?:profile|个人资料|资料).*(?:name|姓名|名字)/i,
      // Audio download queries (should use Etutorstar audio download matcher)
      /(?:add|download|transfer).*(?:audio|sound).*(?:file|files).*(?:to|for).*(?:etutorstar|learning pen|pen|点读笔|點讀筆)/i,
      /(?:add|download|transfer).*(?:audio|sound).*(?:to|for).*(?:etutorstar|learning pen|pen|点读笔|點讀筆)/i,
      /(?:下载|下載|添加|传输|傳輸).*(?:音频|音頻|音档|音檔|声音|聲音).*(?:到|进|進).*(?:点读笔|點讀筆|笔|筆|etutorstar|learning pen)/i,
      /(?:点读笔|點讀筆|笔|筆|etutorstar|learning pen).*(?:下载|下載|添加|传输|傳輸).*(?:音频|音頻|音档|音檔|声音|聲音)/i
    ];
  }
  
  /**
   * Match a query against name and school inclusion patterns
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
    
    // EXCLUDE word/length limit queries - these should use word/length limit matcher
    const hasWordLimitTerm = /(?:word|length|character|char|字数|篇幅|字符|长度)/i.test(lowerQuery) ||
                             /(?:word|length|character|char|字数|篇幅|字符|长度)/.test(originalQuery);
    const hasLimitRestrictionTerm = /(?:limit|restriction|maximum|max|minimum|min|requirement|限制|要求|上限|最大)/i.test(lowerQuery) ||
                                    /(?:limit|restriction|maximum|max|minimum|min|requirement|限制|要求|上限|最大)/.test(originalQuery);
    
    if (hasWordLimitTerm && hasLimitRestrictionTerm) {
      return { matched: false, score: 0, confidence: 0, details: ['Excluded: Query about word/length limit (not name/school)'] };
    }
    
    // Check exclusion patterns first - ALWAYS exclude study recommendation queries
    // Then check for name change queries (only if no inclusion intent)
    const hasInclusionIntent = /(?:include|provide|put|write|add|mention|indicate|specify|附上|提供|写上|包含|包括|添加|注明|说明)/i.test(lowerQuery) ||
                               /(?:include|provide|put|write|add|mention|indicate|specify|附上|提供|写上|包含|包括|添加|注明|说明)/.test(originalQuery);
    const hasNeedShouldIntent = /(?:need|should|must|required|necessary|需要|要|必须|应该)/i.test(lowerQuery) ||
                                /(?:need|should|must|required|necessary|需要|要|必须|应该)/.test(originalQuery);
    
    // Study recommendation exclusion patterns (ALWAYS exclude, regardless of inclusion intent)
    const studyRecExclusions = [
      /(?:study|learning).*(?:recommend|recommendation|advice|suggestion|plan|guidance)/i,
      /(?:recommend|recommendation|advice|suggestion|plan|guidance).*(?:study|learning)/i,
      /(?:provide|can.*provide|可以.*提供).*(?:learning|study).*(?:recommend|recommendation|advice|suggestion)/i,
      /学习.*(?:推荐|建议|规划|方案|指导)/,
      /(?:提供|可以.*提供|有没有.*提供).*学习.*(?:建议|推荐)/
    ];
    
    for (const exclusionPattern of studyRecExclusions) {
      if (exclusionPattern.test(lowerQuery) || exclusionPattern.test(originalQuery)) {
        return { matched: false, score: 0, confidence: 0, details: ['Excluded: Study recommendation query (should route to contact support)'] };
      }
    }
    
    // Other exclusion patterns (name change, account name, etc.) - only exclude if no inclusion intent
    for (const exclusionPattern of this.exclusionPatterns) {
      if (exclusionPattern.test(lowerQuery) || exclusionPattern.test(originalQuery)) {
        // Only exclude if it doesn't have inclusion intent (include/provide/need/should)
        // Queries with inclusion intent are about including name, not changing it
        if (!hasInclusionIntent && !hasNeedShouldIntent) {
          return { matched: false, score: 0, confidence: 0, details: ['Excluded: Name change/modification query (no inclusion intent)'] };
        }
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
    
    // Check strong keywords
    for (const keyword of this.keywords.strong) {
      if (lowerQuery.includes(keyword.toLowerCase()) || originalQuery.includes(keyword)) {
        score += 30;
        details.push(`Strong keyword: "${keyword}"`);
      }
    }
    
    // Check medium keywords
    for (const keyword of this.keywords.medium) {
      if (lowerQuery.includes(keyword.toLowerCase()) || originalQuery.includes(keyword)) {
        score += 20;
        details.push(`Medium keyword: "${keyword}"`);
      }
    }
    
    // Check for context (name and school terms)
    const hasName = /(?:name|姓名|名字)/.test(lowerQuery) || /(?:name|姓名|名字)/.test(originalQuery);
    const hasSchool = /(?:school|学校)/.test(lowerQuery) || /(?:school|学校)/.test(originalQuery);
    
    if (hasName && hasSchool) {
      score += 30; // Increased from 25
      details.push('Context: both name and school detected');
    }
    
    // Check for include/provide terms
    const hasIncludeTerm = this.keywords.includeTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    if (hasIncludeTerm) {
      score += 25; // Increased from 20
      details.push('Include/provide term detected');
    }
    
    // Check for need/required terms
    const hasNeedTerm = this.keywords.needTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    if (hasNeedTerm) {
      score += 20; // Increased from 15
      details.push('Need/required term detected');
    }
    
    // Boost if contains both name AND school AND include/provide terms (CRITICAL COMBINATION)
    if (hasName && hasSchool && hasIncludeTerm) {
      score += 50; // Increased from 30 - this is the key combination
      details.push('Combined: name + school + include/provide terms (CRITICAL)');
    }
    
    // Additional boost if has need/required term with the combination above
    if (hasName && hasSchool && hasIncludeTerm && hasNeedTerm) {
      score += 30; // Extra boost for complete pattern
      details.push('Complete pattern: name + school + include + need/required');
    }
    
    // Boost if contains submission context (submitting, submission, etc.)
    const hasSubmissionTerm = this.keywords.submissionTerms.some(term => 
      lowerQuery.includes(term.toLowerCase()) || originalQuery.includes(term)
    );
    
    if (hasSubmissionTerm) {
      score += 25;
      details.push('Submission context detected');
    }
    
    // EXTRA boost if has submission context WITH name and school - this is the key pattern for queries like
    // "投稿需要附上姓名和学校吗？" (Do I need to include name and school when submitting?)
    if (hasSubmissionTerm && hasName && hasSchool && (hasIncludeTerm || hasNeedTerm)) {
      score += 50; // Large boost for this specific combination
      details.push('CRITICAL: Submission context + name + school + include/need (high priority pattern)');
    }
    
    // Special boost for Chinese "需要附上" pattern
    if (/需要.*附上/.test(originalQuery) || /要.*附上/.test(originalQuery)) {
      score += 30;
      details.push('Boost: Chinese "需要附上" pattern');
    }
    
    // Special boost for "do I need" or "should I" patterns with name and school
    if (/(?:do|should|must|can).*(?:i|we|you).*(?:need|should|must|have to)/i.test(lowerQuery) && 
        hasName && hasSchool) {
      score += 20;
      details.push('Boost: "do I need/should I" pattern with name and school');
    }
    
    // Penalize if it's clearly about changing/modifying name (not including it)
    // But only if it doesn't have inclusion intent
    const hasChangeTerm = /(?:change|modify|edit|update|alter|修改|更改|改变)/i.test(lowerQuery) || 
                         /(?:change|modify|edit|update|alter|修改|更改|改变)/.test(originalQuery);
    
    if (hasChangeTerm && !hasSubmissionTerm && !hasInclusionIntent && !hasNeedShouldIntent) {
      score -= 80; // Increased penalty
      details.push('Penalty: name change/modification query (not inclusion/submission)');
    }
    
    // Calculate confidence
    const confidence = Math.min(score / 150, 1.0); // Adjusted divisor for higher scores
    const matched = score >= 25; // Lower threshold to catch more cases, but scoring is more generous
    
    // Find target FAQ if faqs provided
    let faq = null;
    if (matched && faqs && faqs.length > 0) {
      faq = faqs.find(f => 
        f.questionEn === 'Do I need to include my name and school?' ||
        f.questionZh === '需要附上姓名和学校吗？'
      );
    }
    
    return {
      matched,
      score,
      confidence,
      details,
      threshold: 30,
      faq: faq || undefined,
      matchType: matched ? 'name_school_submission' : 'no_match'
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
        'Return name and school inclusion FAQ' : 
        'Use other matching methods',
      timestamp: new Date().toISOString()
    };
  }
}
