/**
 * Enhanced Etutorstar Learning Pen Cannot Power On Matcher
 * 
 * Specialized matcher for "The Etutorstar Learning Pen cannot power on." FAQ
 * Handles queries about the pen not being able to power on/turn on
 * This MUST run early (BEFORE cannot record matcher) to prevent false matches
 */

export default class EnhancedEtutorstarPenCannotPowerOnMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "The Etutorstar Learning Pen cannot power on.";
    this.targetFAQZh = "笔不可以开机。";

    // Keywords and patterns for cannot power on queries
    this.cannotPowerOnKeywords = {
      english: {
        powerOnTerms: [
          'power on',
          'poweron',
          'power-on',
          'turn on',
          'turnon',
          'turn-on',
          'start',
          'starting',
          'boot',
          'booting',
          'switch on',
          'switchon',
          'switch-on',
          'activate',
          'activating',
          'wake',
          'waking',
          'wake up',
          'wakeup',
          'come on',
          'comeon',
          'come-on',
          'come to life',
          'come alive',
          'turn on the pen',
          'power up',
          'powerup',
          'power-up',
          'start up',
          'startup',
          'start-up'
        ],
        penTerms: [
          'etutorstar learning pen',
          'etutorstar pen',
          'learning pen',
          'pen',
          'point reading pen',
          'point-reading pen',
          'reading pen'
        ],
        unableTerms: [
          'cannot',
          "can't",
          'cant',
          'can not',
          'unable',
          'not able',
          "doesn't work",
          'doesnt work',
          'dont work',
          "don't work",
          'not working',
          'not work',
          'trouble',
          'having trouble',
          'have trouble',
          'problem',
          'problems',
          'issue',
          'issues',
          'fail',
          'failed',
          'failing',
          'failure',
          "won't",
          'will not',
          'does not',
          "doesn't",
          'not',
          'no',
          'refuse',
          'refuses',
          'refusing'
        ],
        questionTerms: [
          'why',
          'why does',
          'why is',
          'what causes',
          'how to',
          'how do',
          'how can',
          'help',
          'fix',
          'repair'
        ]
      },
      chinese: {
        powerOnTerms: [
          '开机',
          '開機',
          '开机了',
          '開機了',
          '能开机',
          '能開機',
          '可以开机',
          '可以開機',
          '开',
          '開',
          '启动',
          '啟動',
          '启动了',
          '啟動了',
          '能启动',
          '能啟動',
          '可以启动',
          '可以啟動',
          '开启',
          '開啟',
          '能开启',
          '能開啟',
          '可以开启',
          '可以開啟',
          '打开',
          '打開',
          '能打开',
          '能打開',
          '可以打开',
          '可以打開',
          '启动不了',
          '啟動不了',
          '开不了',
          '開不了',
          '开不了机',
          '開不了機',
          '开机不了',
          '開機不了',
          '不能开',
          '不能開',
          '无法开',
          '無法開',
          '不能开机',
          '不能開機',
          '无法开机',
          '無法開機',
          '不可以开机',
          '不可以開機',
          '开不了',
          '開不了',
          '启动不了',
          '啟動不了'
        ],
        penTerms: [
          '点读笔',
          '點讀筆',
          '笔',
          '筆',
          '学习笔',
          '學習筆',
          '点读',
          '點讀'
        ],
        unableTerms: [
          '无法',
          '無法',
          '不能',
          '不可以',
          '不行',
          '不工作',
          '不能用',
          '无法使用',
          '無法使用',
          '有问题',
          '有問題',
          '出问题',
          '出問題',
          '故障',
          '失败',
          '失敗',
          '不了',
          '失效',
          '坏了',
          '壞了',
          '没反应',
          '沒反應',
          '没有反应',
          '沒有反應',
          '不响应',
          '不響應',
          '不工作'
        ],
        questionTerms: [
          '问题',
          '問題',
          '题目',
          '題目',
          '怎么办',
          '怎麼辦',
          '如何',
          '怎么',
          '怎麼',
          '怎样',
          '怎樣',
          '帮助',
          '幫助',
          '修复',
          '修復',
          '请问',
          '請問'
        ]
      }
    };

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /the\s+etutorstar\s+learning\s+pen\s+cannot\s+power\s+on/i,
      /etutorstar\s+learning\s+pen\s+cannot\s+power\s+on/i,
      /etutorstar\s+learning\s+pen\s+can'?t\s+power\s+on/i,
      /the\s+pen\s+cannot\s+power\s+on/i,
      /the\s+pen\s+can'?t\s+power\s+on/i,
      /learning\s+pen\s+cannot\s+power\s+on/i,
      /learning\s+pen\s+can'?t\s+power\s+on/i,
      /pen\s+cannot\s+power\s+on/i,
      /pen\s+can'?t\s+power\s+on/i,
      /cannot\s+power\s+on\s+the\s+pen/i,
      /can'?t\s+power\s+on\s+the\s+pen/i,
      /the\s+pen\s+will\s+not\s+turn\s+on/i,
      /the\s+pen\s+won'?t\s+turn\s+on/i,
      /pen\s+won'?t\s+turn\s+on/i,
      /pen\s+will\s+not\s+turn\s+on/i,
      /the\s+pen\s+doesn'?t\s+turn\s+on/i,
      /pen\s+doesn'?t\s+turn\s+on/i,
      /the\s+pen\s+does\s+not\s+turn\s+on/i,
      /pen\s+does\s+not\s+turn\s+on/i,
      /cannot\s+start\s+the\s+pen/i,
      /can'?t\s+start\s+the\s+pen/i,
      /the\s+pen\s+cannot\s+start/i,
      /the\s+pen\s+can'?t\s+start/i,
      /pen\s+cannot\s+start/i,
      /pen\s+can'?t\s+start/i,
      /why\s+can'?t\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+power\s+on/i,
      /why\s+doesn'?t\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+turn\s+on/i,
      /what\s+causes\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+not\s+to\s+power\s+on/i
    ];

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents (like recording, shutdown, etc.)
    this.negativePatterns = [
      /record|录音|錄音/i,
      /recording|录音中|錄音中/i,
      /cannot\s+record|不能录音|不能錄音/i,
      /shutdown|关机|關機|自动关机|自動關機/i,
      /download|下载|下載/i,
      /audio|音频|音頻/i,
      /purchase|buy|buying|购买|購買/i,
      /subscription|订阅|訂閱/i,
      /price|cost|fee|价格|價格|费用|費用/i
    ];
  }

  /**
   * Check if query is about cannot power on
   */
  isCannotPowerOnQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query.trim();

    // Check for negative patterns first - exclude queries about recording, shutdown, etc.
    if (this.negativePatterns.some(pattern => pattern.test(originalQuery))) {
      return false;
    }

    // Check exact patterns
    if (this.exactPatterns.some(pattern => pattern.test(originalQuery))) {
      return true;
    }

    // Check for Chinese characters
    const hasChinese = /[\u4e00-\u9fa5]/.test(originalQuery);
    const isChineseQuery = hasChinese;

    if (isChineseQuery) {
      // Chinese query matching
      const hasPowerOnTerm = this.cannotPowerOnKeywords.chinese.powerOnTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasPenTerm = this.cannotPowerOnKeywords.chinese.penTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasUnableTerm = this.cannotPowerOnKeywords.chinese.unableTerms.some(term => 
        originalQuery.includes(term)
      );

      // Core pattern: (power on term) + (pen term) + (unable term)
      const corePattern1 = hasPowerOnTerm && hasPenTerm && hasUnableTerm;
      
      // Core pattern: (power on term) + (pen term) - for queries like "笔不能开机"
      const corePattern2 = hasPowerOnTerm && hasPenTerm;

      // Pattern: (unable term) + (power on term) + (pen term)
      const corePattern3 = hasUnableTerm && hasPowerOnTerm && hasPenTerm;

      // Pattern: (pen term) + (power on term) - for queries like "点读笔不能开机"
      const corePattern4 = hasPenTerm && hasPowerOnTerm;

      // Very short queries with key terms: "不能开机", "开不了机"
      const shortPattern = hasPowerOnTerm && (hasUnableTerm || originalQuery.includes('不能') || 
                                              originalQuery.includes('无法') || originalQuery.includes('無法') ||
                                              originalQuery.includes('不可以') || originalQuery.includes('开不了') ||
                                              originalQuery.includes('開不了') || originalQuery.includes('开机不了') ||
                                              originalQuery.includes('開機不了'));

      // Exact phrase matches in Chinese
      const exactPhrasePattern = (
        originalQuery.includes('不能开机') ||
        originalQuery.includes('不能開機') ||
        originalQuery.includes('无法开机') ||
        originalQuery.includes('無法開機') ||
        originalQuery.includes('不可以开机') ||
        originalQuery.includes('不可以開機') ||
        originalQuery.includes('开不了机') ||
        originalQuery.includes('開不了機') ||
        originalQuery.includes('开机不了') ||
        originalQuery.includes('開機不了') ||
        originalQuery.includes('笔不能开机') ||
        originalQuery.includes('筆不能開機') ||
        originalQuery.includes('点读笔不能开机') ||
        originalQuery.includes('點讀筆不能開機') ||
        originalQuery.includes('笔开不了机') ||
        originalQuery.includes('筆開不了機') ||
        originalQuery.includes('点读笔开不了机') ||
        originalQuery.includes('點讀筆開不了機') ||
        originalQuery.includes('不能启动') ||
        originalQuery.includes('不能啟動') ||
        originalQuery.includes('无法启动') ||
        originalQuery.includes('無法啟動') ||
        originalQuery.includes('启动不了') ||
        originalQuery.includes('啟動不了')
      );

      // Very generic "pen not working" / "pen no response" patterns
      // These are short queries that could indicate power-on issues
      // Only match if it's a very short query (2-6 characters) with pen + unable term
      // and doesn't have recording/shutdown/download terms
      const isVeryShortQuery = originalQuery.length <= 6;
      const hasGenericNotWorking = (
        originalQuery.includes('不工作') ||
        originalQuery.includes('没反应') ||
        originalQuery.includes('沒反應') ||
        originalQuery.includes('没有反应') ||
        originalQuery.includes('沒有反應') ||
        originalQuery.includes('不响应') ||
        originalQuery.includes('不響應')
      );
      const genericPattern = hasPenTerm && hasGenericNotWorking && 
                            !originalQuery.includes('录音') && 
                            !originalQuery.includes('錄音') &&
                            !originalQuery.includes('关机') &&
                            !originalQuery.includes('關機') &&
                            !originalQuery.includes('下载') &&
                            !originalQuery.includes('下載');

      if (corePattern1 || corePattern2 || corePattern3 || corePattern4 || shortPattern || exactPhrasePattern || genericPattern) {
        console.log('Cannot Power On Matcher: Chinese query detected');
        return true;
      }
    } else {
      // English query matching
      const hasPowerOnTerm = this.cannotPowerOnKeywords.english.powerOnTerms.some(term => 
        queryLower.includes(term)
      );
      const hasPenTerm = this.cannotPowerOnKeywords.english.penTerms.some(term => 
        queryLower.includes(term)
      );
      const hasUnableTerm = this.cannotPowerOnKeywords.english.unableTerms.some(term => 
        queryLower.includes(term)
      );

      // Core pattern: (cannot/can't/unable) + (power on/turn on/start) + (pen)
      const corePattern1 = hasUnableTerm && hasPowerOnTerm && hasPenTerm;
      
      // Core pattern: (power on/turn on/start) + (cannot/can't/unable) + (pen)
      const corePattern2 = hasPowerOnTerm && hasUnableTerm && hasPenTerm;

      // Pattern: (pen) + (cannot/can't) + (power on/turn on/start)
      const penPowerOnPattern = hasPenTerm && hasUnableTerm && hasPowerOnTerm;

      // Pattern: (cannot/can't) + (power on/turn on/start) + (pen)
      const cantPowerOnPattern = (queryLower.includes("can't") || queryLower.includes('cannot') || 
                                  queryLower.includes('cant') || queryLower.includes('unable')) &&
                                 hasPowerOnTerm && (hasPenTerm || queryLower.includes('pen'));

      // Pattern: (won't/will not) + (turn on/power on) + (pen)
      const wontTurnOnPattern = (queryLower.includes("won't") || queryLower.includes('will not') ||
                                 queryLower.includes('does not') || queryLower.includes("doesn't")) &&
                                hasPowerOnTerm && hasPenTerm;

      // Pattern: (trouble/problem) + (power on/turn on/start) + (pen)
      const troublePattern = (queryLower.includes('trouble') || queryLower.includes('problem')) &&
                            hasPowerOnTerm && hasPenTerm;

      // Very short queries with key terms
      const shortPattern = (
        hasPowerOnTerm && 
        (hasUnableTerm || queryLower.includes("can't") || queryLower.includes('cannot') || 
         queryLower.includes('unable') || queryLower.includes("won't") || queryLower.includes('will not'))
      );

      // Exact phrase matches
      const exactPhrasePattern = (
        queryLower.includes('cannot power on') ||
        queryLower.includes("can't power on") ||
        queryLower.includes('unable to power on') ||
        queryLower.includes('not able to power on') ||
        queryLower.includes('will not turn on') ||
        queryLower.includes("won't turn on") ||
        queryLower.includes('does not turn on') ||
        queryLower.includes("doesn't turn on") ||
        queryLower.includes('pen cannot power on') ||
        queryLower.includes("pen can't power on") ||
        queryLower.includes('pen will not turn on') ||
        queryLower.includes("pen won't turn on") ||
        queryLower.includes('pen does not turn on') ||
        queryLower.includes("pen doesn't turn on") ||
        queryLower.includes('cannot start') ||
        queryLower.includes("can't start") ||
        queryLower.includes('pen cannot start') ||
        queryLower.includes("pen can't start")
      );

      // Mixed patterns - power on + pen + problem indicator
      const mixedPattern = (
        hasPowerOnTerm && 
        hasPenTerm && 
        (hasUnableTerm || queryLower.includes('help') || queryLower.includes('fix') || 
         queryLower.includes('what') || queryLower.includes('how'))
      );

      if (corePattern1 || corePattern2 || penPowerOnPattern || cantPowerOnPattern || 
          wontTurnOnPattern || troublePattern || shortPattern || exactPhrasePattern || mixedPattern) {
        console.log('Cannot Power On Matcher: English query detected');
        return true;
      }
    }

    return false;
  }

  /**
   * Find matching FAQ for cannot power on queries
   */
  findMatch(query, faqs) {
    if (!this.isCannotPowerOnQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Etutorstar Pen Cannot Power On Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Etutorstar Pen Cannot Power On FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorstar_pen_cannot_power_on_match',
          reason: 'Cannot power on query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about pen cannot power on
      const isCannotPowerOnFAQ = (
        (faqLower.includes('cannot power on') && faqLower.includes('etutorstar learning pen')) ||
        (faqLower.includes('cannot power on') && faqLower.includes('pen')) ||
        (faqZh.includes('不可以开机') && (faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('不能开机') && (faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('无法开机') && (faqZh.includes('笔') || faqZh.includes('筆')))
      );

      if (isCannotPowerOnFAQ) {
        console.log(`✅ Etutorstar Pen Cannot Power On FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorstar_pen_cannot_power_on_match',
          reason: 'Cannot power on FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrase
      // The correct FAQ answer says: "Please press the reset button with a needle. Charge the battery to use."
      if (faq.answer && 
          ((faq.answer.includes('reset button') && faq.answer.includes('needle')) ||
           (faq.answer.includes('Charge the battery') || faq.answer.includes('charge the battery')) ||
           (faq.answer.includes('重置按钮') || faq.answer.includes('重置按鈕')) ||
           (faq.answer.includes('充电') || faq.answer.includes('充電')) ||
           (faq.answer.includes('电池') || faq.answer.includes('電池')))) {
        // Make sure it's not another FAQ (exclude recording, shutdown, etc.)
        if (!faq.answer.includes('recording audio file') && 
            !faq.answer.includes('录音文件') &&
            !faq.answer.includes('automatic shutdown') &&
            !faq.answer.includes('自动关机')) {
          console.log(`✅ Etutorstar Pen Cannot Power On FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_etutorstar_pen_cannot_power_on_match',
            reason: 'Cannot power on FAQ identified by answer content'
          };
        }
      }
    }

    console.log('Cannot power on query detected but no specific FAQ found');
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

    // Key phrase matches
    if (queryLower.includes('cannot power on') && faqLower.includes('cannot power on')) {
      score += 40;
    }

    if (queryLower.includes('power on') && queryLower.includes('pen') && 
        faqLower.includes('power on') && faqLower.includes('pen')) {
      score += 35;
    }

    // Power on keyword match
    if (this.cannotPowerOnKeywords.english.powerOnTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 25;
    }

    // Pen keyword match
    if (this.cannotPowerOnKeywords.english.penTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Unable keyword match
    if (this.cannotPowerOnKeywords.english.unableTerms.some(term => 
      queryLower.includes(term)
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
      
      console.log(`🎯 Cannot Power On Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isCannotPowerOnQuery(query);
  }
}
