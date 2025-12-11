/**
 * Enhanced Etutorstar Learning Pen Cannot Record Matcher
 * 
 * Specialized matcher for "The Etutorstar Learning Pen cannot record." FAQ
 * Handles queries about the pen not being able to record
 * This MUST run early to prevent false matches with other FAQs
 */

export default class EnhancedEtutorstarPenCannotRecordMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "The Etutorstar Learning Pen cannot record.";
    this.targetFAQZh = "点读笔不可以录音。";

    // Keywords and patterns for cannot record queries
    this.cannotRecordKeywords = {
      english: {
        recordTerms: [
          'record',
          'recording',
          'recored',
          'recorde',
          'recorded',
          'records',
          'can record',
          'cannot record',
          "can't record",
          'cant record',
          'unable to record',
          'not recording',
          'does not record',
          "doesn't record",
          "won't record",
          'will not record',
          'recording function',
          'recording feature',
          'recording not working',
          'recording doesn\'t work',
          'recording is not working'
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
          'failure'
        ],
        questionTerms: [
          'why',
          'why does',
          'why is',
          'why can',
          'what',
          'what can',
          'what should',
          'what to do',
          'how',
          'how to',
          'how do',
          'how can',
          'help',
          'fix',
          'fixing'
        ]
      },
      chinese: {
        recordTerms: [
          '录音',
          '錄音',
          '录制',
          '錄製',
          '录',
          '錄',
          '录音功能',
          '錄音功能',
          '录音不了',
          '錄音不了',
          '录不了音',
          '錄不了音',
          '不能录音',
          '不能錄音',
          '无法录音',
          '無法錄音',
          '不能录',
          '不能錄',
          '无法录',
          '無法錄',
          '录不到',
          '錄不到',
          '录不成',
          '錄不成',
          '完成录音',
          '完成錄音',
          '录音功能',
          '錄音功能',
          '录音不能用',
          '錄音不能用',
          '录音不工作',
          '錄音不工作',
          '录音功能不能用',
          '錄音功能不能用',
          '录音功能不工作',
          '錄音功能不工作',
          '录音有问题',
          '錄音有問題',
          '录音出问题',
          '錄音出問題',
          '录音失败',
          '錄音失敗',
          '录音不了',
          '錄音不了',
          '录音功能失效',
          '錄音功能失效',
          '录音功能坏了',
          '錄音功能壞了'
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
          '壞了'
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
      /the\s+etutorstar\s+learning\s+pen\s+cannot\s+record/i,
      /etutorstar\s+learning\s+pen\s+cannot\s+record/i,
      /etutorstar\s+learning\s+pen\s+can'?t\s+record/i,
      /the\s+pen\s+cannot\s+record/i,
      /the\s+pen\s+can'?t\s+record/i,
      /learning\s+pen\s+cannot\s+record/i,
      /learning\s+pen\s+can'?t\s+record/i,
      /why\s+can'?t\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+record/i,
      /why\s+doesn'?t\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+record/i,
      /what\s+causes\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+not\s+to\s+record/i
    ];

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents (like oral questions recording, power on, copy file, etc.)
    this.negativePatterns = [
      /oral\s+question/i,
      /oral\s+questions/i,
      /口试/i,
      /口試/i,
      /口语/i,
      /口語/i,
      /voice\s+for\s+oral/i,
      /upload\s+voice/i,
      /上传声音/i,
      /上傳聲音/i,
      /上传语音/i,
      /上傳語音/i,
      /browser\s+settings/i,
      /microphone\s+enabled/i,
      /麦克风/i,
      /麥克風/i,
      /enable.*microphone/i,
      /激活.*麦克风/i,
      /启用.*麦克风/i,
      /power\s+on|开机|開機|cannot\s+power\s+on|不能开机|不能開機|无法开机|無法開機|不可以开机|不可以開機|开不了机|開不了機|开机不了|開機不了|不能开|不能開|无法开|無法開|不可以开|不可以開|启动|啟動|不能启动|不能啟動|无法启动|無法啟動|启动不了|啟動不了/i,
      /turn\s+on|start|starting|boot|booting|switch\s+on|activate|wake/i,
      // Exclude copy file queries - these should match the copy file FAQ
      /unable\s+to\s+copy\s+file|cannot\s+copy\s+file|can'?t\s+copy\s+file|不能复制文件|不能複製文件|无法复制文件|無法複製文件|不可以复制文件|不可以複製文件/i,
      /cannot\s+copy\s+files|unable\s+to\s+copy\s+files|can'?t\s+copy\s+files/i,
      /copying\s+files?\s+(to|into)\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+(fails|failed|failure|not\s+working|doesn'?t\s+work)/i,
      /pen\s+storage\s+full|memory\s+card\s+full|存储满|存儲滿|空间满|空間滿|记忆卡满|記憶卡滿/i,
      /usb\s+cable\s+connected\s+but\s+cannot\s+copy|usb\s+connected\s+but\s+cannot\s+copy|USB连接但无法复制|USB連接但無法複製/i,
      /pen\s+not\s+detected|pen\s+not\s+recognized|点读笔不被识别|點讀筆不被識別|点读笔无法识别|點讀筆無法識別/i,
      /cannot\s+download\s+(audio\s+)?files?\s+to\s+(the\s+)?pen|unable\s+to\s+download\s+(audio\s+)?files?\s+to\s+(the\s+)?pen|不能下载.*点读笔|不能下載.*點讀筆|无法下载.*点读笔|無法下載.*點讀筆|不可以下载.*点读笔|不可以下載.*點讀筆/i,
      /不可以下载音档进点读笔|不可以下載音檔進點讀筆|不能下载音档进点读笔|不能下載音檔進點讀筆|无法下载音档进点读笔|無法下載音檔進點讀筆/i
    ];
  }

  /**
   * Check if query is about cannot record
   */
  isCannotRecordQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query.trim();

    // Check for negative patterns first - exclude queries about oral questions or browser settings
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

    // For Chinese queries - be very lenient
    if (isChineseQuery) {
      const hasRecordTerm = this.cannotRecordKeywords.chinese.recordTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasPenTerm = this.cannotRecordKeywords.chinese.penTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasUnableTerm = this.cannotRecordKeywords.chinese.unableTerms.some(term => 
        originalQuery.includes(term)
      );

      // If it has record term (most important), it's likely a match
      // Chinese queries often just say "点读笔不可以录音" without explicit pen term
      if (hasRecordTerm) {
        return true;
      }

      // If it has record term and unable term, it's likely a match
      if (hasRecordTerm && hasUnableTerm) {
        return true;
      }

      // If it has record term and pen term, it's likely a match
      if (hasRecordTerm && hasPenTerm) {
        return true;
      }

      // If it has pen term and unable term and record term, it's definitely a match
      if (hasPenTerm && hasUnableTerm && hasRecordTerm) {
        return true;
      }

      // If it has pen term and record term, it's likely a match (even without unable term)
      if (hasPenTerm && hasRecordTerm) {
        return true;
      }

      // Question words + record term + unable term
      const hasQuestionTerm = this.cannotRecordKeywords.chinese.questionTerms.some(term => 
        originalQuery.includes(term)
      );
      if (hasQuestionTerm && hasRecordTerm && hasUnableTerm) {
        return true;
      }

      // Very short queries with key terms - just need record term OR pen + unable
      const shortPattern = (
        (hasRecordTerm || originalQuery.includes('录音') || originalQuery.includes('錄音')) || 
        (hasPenTerm && (hasUnableTerm || originalQuery.includes('不能') || originalQuery.includes('无法') || originalQuery.includes('無法') || originalQuery.includes('不可以')))
      );
      if (shortPattern) {
        return true;
      }
    }

    // For English queries
    const hasRecordTerm = this.cannotRecordKeywords.english.recordTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasPenTerm = this.cannotRecordKeywords.english.penTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasUnableTerm = this.cannotRecordKeywords.english.unableTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );

    // Core patterns:
    // 1. (cannot/can't/unable) + (record) + (pen)
    const corePattern1 = hasUnableTerm && hasRecordTerm && hasPenTerm;
    
    // 2. (pen) + (cannot/can't) + (record)
    const corePattern2 = hasPenTerm && hasUnableTerm && hasRecordTerm;
    
    // 3. (recording) + (not working/doesn't work) + (pen)
    const recordingProblemPattern = hasRecordTerm && hasUnableTerm && hasPenTerm;
    
    // 4. (pen) + (recording) + (problem/unable)
    const penRecordingPattern = hasPenTerm && hasRecordTerm && hasUnableTerm;
    
    // 5. (can't record) + (pen)
    const cantRecordPattern = (queryLower.includes("can't") || queryLower.includes('cannot') || 
                               queryLower.includes('cant') || queryLower.includes('unable')) &&
                              hasRecordTerm && (hasPenTerm || queryLower.includes('pen'));
    
    // 6. (trouble/having trouble) + (recording/record) + (pen)
    const troublePattern = (queryLower.includes('trouble') || queryLower.includes('problem')) &&
                          hasRecordTerm && hasPenTerm;

    // Very short queries with key terms
    const shortPattern = (
      (hasRecordTerm || queryLower.includes('record')) && 
      (hasUnableTerm || queryLower.includes("can't") || queryLower.includes('cannot') || queryLower.includes('unable'))
    );

    // Exact phrase matches
    const exactPhrasePattern = (
      queryLower.includes('cannot record') ||
      queryLower.includes("can't record") ||
      queryLower.includes('unable to record') ||
      queryLower.includes('not able to record') ||
      queryLower.includes('recording not working') ||
      queryLower.includes("recording doesn't work") ||
      queryLower.includes('pen cannot record') ||
      queryLower.includes("pen can't record") ||
      queryLower.includes('pen recording not working')
    );

    // Mixed patterns - recording + pen + problem indicator
    const mixedPattern = (
      hasRecordTerm && 
      hasPenTerm && 
      (hasUnableTerm || queryLower.includes('help') || queryLower.includes('fix') || 
       queryLower.includes('what') || queryLower.includes('how'))
    );

    if (corePattern1 || corePattern2 || recordingProblemPattern || penRecordingPattern || 
        cantRecordPattern || troublePattern || shortPattern || exactPhrasePattern || mixedPattern) {
      console.log('Cannot Record Matcher: Query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for cannot record queries
   */
  findMatch(query, faqs) {
    if (!this.isCannotRecordQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Etutorstar Pen Cannot Record Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Etutorstar Pen Cannot Record FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorstar_pen_cannot_record_match',
          reason: 'Cannot record query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about pen cannot record
      const isCannotRecordFAQ = (
        (faqLower.includes('cannot record') && faqLower.includes('etutorstar learning pen')) ||
        (faqZh.includes('不可以录音') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆'))) ||
        (faqZh.includes('不能录音') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆'))) ||
        (faqZh.includes('无法录音') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆')))
      );

      if (isCannotRecordFAQ) {
        console.log(`✅ Etutorstar Pen Cannot Record FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorstar_pen_cannot_record_match',
          reason: 'Cannot record FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrase
      // The correct FAQ answer says: "Please check whether the recording audio file is too large to store."
      if (faq.answer && 
          ((faq.answer.includes('recording audio file is too large') || faq.answer.includes('file is too large to store')) ||
           (faq.answer.includes('录音文件太大') || faq.answer.includes('文件太大')))) {
        // Make sure it's not another FAQ
        if (!faq.answer.includes('browser settings') && 
            !faq.answer.includes('microphone is enabled') &&
            !faq.answer.includes('oral questions')) {
          console.log(`✅ Etutorstar Pen Cannot Record FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_etutorstar_pen_cannot_record_match',
            reason: 'Cannot record FAQ identified by answer content'
          };
        }
      }
    }

    console.log('Cannot record query detected but no specific FAQ found');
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
    if (queryLower.includes('cannot record') && faqLower.includes('cannot record')) {
      score += 40;
    }

    if (queryLower.includes('record') && queryLower.includes('pen') && 
        faqLower.includes('record') && faqLower.includes('pen')) {
      score += 35;
    }

    // Recording keyword match
    if (this.cannotRecordKeywords.english.recordTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 25;
    }

    // Pen keyword match
    if (this.cannotRecordKeywords.english.penTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Unable keyword match
    if (this.cannotRecordKeywords.english.unableTerms.some(term => 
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
      
      console.log(`🎯 Cannot Record Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isCannotRecordQuery(query);
  }
}
