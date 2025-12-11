/**
 * Enhanced Etutorstar Learning Pen Automatic Shutdown Matcher
 * 
 * Specialized matcher for "The Etutorstar Learning Pen automatic shutdown." FAQ
 * Handles queries about the pen automatically shutting down
 * This MUST run early to prevent false matches with other FAQs
 */

export default class EnhancedEtutorstarPenShutdownMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "The Etutorstar Learning Pen automatic shutdown.";
    this.targetFAQZh = "点读笔自动关机。";

    // Keywords and patterns for automatic shutdown queries
    this.shutdownKeywords = {
      english: {
        shutdownTerms: [
          'shutdown',
          'shut down',
          'shuts down',
          'shutting down',
          'turns off',
          'turn off',
          'turning off',
          'turned off',
          'auto shutdown',
          'automatic shutdown',
          'automatically shutdown',
          'automatically shuts down',
          'auto shuts down',
          'powers off',
          'power off',
          'powering off',
          'powered off',
          'switches off',
          'switch off',
          'switching off',
          'switched off',
          'closes',
          'close',
          'closing',
          'closed'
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
        automaticTerms: [
          'automatic',
          'automatically',
          'auto',
          'by itself',
          'on its own',
          'itself',
          'self'
        ],
        questionTerms: [
          'why',
          'why does',
          'why is',
          'what causes',
          'what is causing',
          'how to fix',
          'how to prevent',
          'how to stop',
          'how do i fix',
          'how can i fix',
          'issue',
          'problem',
          'problem with',
          'trouble',
          'trouble with'
        ]
      },
      chinese: {
        shutdownTerms: [
          '关机',
          '關機',
          '自动关机',
          '自動關機',
          '会自动关机',
          '會自動關機',
          '自动关机了',
          '自動關機了',
          '会自动关机了',
          '會自動關機了',
          '自动关闭',
          '自動關閉',
          '会自动关闭',
          '會自動關閉',
          '自动关闭了',
          '自動關閉了',
          '会自动关闭了',
          '會自動關閉了',
          '自己关机',
          '自己關機',
          '自己会关机',
          '自己會關機',
          '自己关机了',
          '自己關機了',
          '自己会关机了',
          '自己會關機了',
          '自己关闭',
          '自己關閉',
          '自己会关闭',
          '自己會關閉',
          '自己关闭了',
          '自己關閉了',
          '自己会关闭了',
          '自己會關閉了',
          '老是关机',
          '老是關機',
          '总是关机',
          '總是關機',
          '一直关机',
          '一直關機',
          '经常关机',
          '經常關機',
          '老是关闭',
          '老是關閉',
          '总是关闭',
          '總是關閉',
          '一直关闭',
          '一直關閉',
          '经常关闭',
          '經常關閉'
        ],
        penTerms: [
          '点读笔',
          '點讀筆',
          '点读',
          '點讀',
          '读笔',
          '讀筆',
          '笔',
          '筆',
          'etutorstar',
          'Etutorstar',
          'learning pen',
          'Learning Pen'
        ],
        automaticTerms: [
          '自动',
          '自動',
          '自动地',
          '自動地',
          '自己',
          '自动的',
          '自動的'
        ],
        questionTerms: [
          '为什么',
          '為什麼',
          '为何',
          '為何',
          '怎么',
          '怎麼',
          '怎样',
          '怎樣',
          '如何',
          '怎么办',
          '怎麼辦',
          '怎么解决',
          '怎麼解決',
          '如何解决',
          '如何解決',
          '怎么处理',
          '怎麼處理',
          '如何处理',
          '如何處理',
          '怎么修复',
          '怎麼修復',
          '如何修复',
          '如何修復',
          '问题',
          '問題',
          '故障',
          '原因',
          '是什么原因',
          '是什麼原因',
          '是什么问题',
          '是什麼問題',
          '需要重启吗',
          '需要重啟嗎',
          '需要重启',
          '需要重啟',
          '需要重新启动吗',
          '需要重新啟動嗎',
          '需要重新启动',
          '需要重新啟動'
        ]
      }
    };

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /the\s+etutorstar\s+learning\s+pen\s+automatic\s+shutdown/i,
      /etutorstar\s+learning\s+pen\s+automatic\s+shutdown/i,
      /etutorstar\s+learning\s+pen\s+automatically\s+shuts?\s+down/i,
      /the\s+pen\s+automatic\s+shutdown/i,
      /the\s+pen\s+automatically\s+shuts?\s+down/i,
      /learning\s+pen\s+automatic\s+shutdown/i,
      /learning\s+pen\s+automatically\s+shuts?\s+down/i,
      /why\s+does\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+(automatic\s+)?shutdown/i,
      /why\s+does\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+automatically\s+shut\s+down/i,
      /what\s+causes\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+to\s+(automatic\s+)?shutdown/i,
      /what\s+causes\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+to\s+automatically\s+shut\s+down/i
    ];

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /download|下载|下載/i,
      /audio|音频|音頻/i,
      /record|录音|錄音/i,
      /cannot\s+record|不能录音|不能錄音/i,
      /power\s+on|开机|開機|cannot\s+power\s+on|不能开机|不能開機/i,
      /purchase|buy|buying|购买|購買/i,
      /subscription|订阅|訂閱/i,
      /price|cost|fee|价格|價格|费用|費用/i
    ];
  }

  /**
   * Check if query is about automatic shutdown
   */
  isShutdownQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query.trim();

    // Check for negative patterns first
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
      const hasShutdownTerm = this.shutdownKeywords.chinese.shutdownTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasPenTerm = this.shutdownKeywords.chinese.penTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasAutomaticTerm = this.shutdownKeywords.chinese.automaticTerms.some(term => 
        originalQuery.includes(term)
      );

      // If it has shutdown term (most important indicator), it's likely a match
      // Chinese queries often just say "点读笔自动关机" without question words
      if (hasShutdownTerm) {
        return true;
      }

      // If it has shutdown term and pen term, it's definitely a match
      if (hasShutdownTerm && hasPenTerm) {
        return true;
      }

      // If it has shutdown term and automatic term, it's likely a match
      if (hasShutdownTerm && hasAutomaticTerm) {
        return true;
      }

      // Question words + shutdown term
      const hasQuestionTerm = this.shutdownKeywords.chinese.questionTerms.some(term => 
        originalQuery.includes(term)
      );
      if (hasQuestionTerm && hasShutdownTerm) {
        return true;
      }

      // Pen term + question about shutdown (even without explicit shutdown term)
      if (hasPenTerm && hasQuestionTerm) {
        // Check if question is about problems/issues/shutdown
        if (originalQuery.includes('问题') || originalQuery.includes('問題') || 
            originalQuery.includes('故障') || originalQuery.includes('原因') ||
            originalQuery.includes('怎么办') || originalQuery.includes('怎麼辦') ||
            originalQuery.includes('怎么解决') || originalQuery.includes('怎麼解決') ||
            originalQuery.includes('如何解决') || originalQuery.includes('如何解決')) {
          return true;
        }
      }
    }

    // For English queries
    const hasShutdownTerm = this.shutdownKeywords.english.shutdownTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasPenTerm = this.shutdownKeywords.english.penTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasAutomaticTerm = this.shutdownKeywords.english.automaticTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );

    // Must have shutdown term
    if (!hasShutdownTerm) {
      return false;
    }

    // If it has shutdown term and pen term, it's likely a match
    if (hasShutdownTerm && hasPenTerm) {
      return true;
    }

    // If it has shutdown term and automatic term, it's likely a match
    if (hasShutdownTerm && hasAutomaticTerm) {
      return true;
    }

    // Question words + shutdown term
    const hasQuestionTerm = this.shutdownKeywords.english.questionTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    if (hasQuestionTerm && hasShutdownTerm) {
      return true;
    }

    // If shutdown term appears alone (might be about the pen)
    if (hasShutdownTerm) {
      // Check if context suggests it's about the pen (e.g., "the pen", "my pen", etc.)
      if (queryLower.includes('pen') || queryLower.includes('笔') || queryLower.includes('筆')) {
        return true;
      }
    }

    return false;
  }

  /**
   * Find matching FAQ for automatic shutdown queries
   */
  findMatch(query, faqs) {
    if (!this.isShutdownQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Etutorstar Pen Shutdown Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Etutorstar Pen Shutdown FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorstar_pen_shutdown_match',
          reason: 'Automatic shutdown query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about automatic shutdown
      const isShutdownFAQ = (
        (faqLower.includes('automatic shutdown') && faqLower.includes('etutorstar learning pen')) ||
        (faqLower.includes('automatic shutdown') && faqLower.includes('pen')) ||
        (faqZh.includes('自动关机') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆')))
      );

      if (isShutdownFAQ) {
        console.log(`✅ Etutorstar Pen Shutdown FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorstar_pen_shutdown_match',
          reason: 'Automatic shutdown FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrase
      if (faq.answer && 
          (faq.answer.includes('Standby time exceeded 3 minutes') ||
           faq.answer.includes('standby time exceeded') ||
           (faq.answer.includes('3 minutes') && faq.answer.includes('Restart')) ||
           (faq.answer.includes('3分钟') && faq.answer.includes('重启')) ||
           (faq.answer.includes('待机') && faq.answer.includes('3分钟')))) {
        // Double-check it's the right FAQ by checking the question too
        const faqLowerCheck = (faq.questionEn || '').toLowerCase();
        const faqZhCheck = faq.questionZh || '';
        if ((faqLowerCheck.includes('shutdown') && faqLowerCheck.includes('pen')) ||
            (faqZhCheck.includes('关机') && (faqZhCheck.includes('点读笔') || faqZhCheck.includes('點讀筆') || faqZhCheck.includes('笔') || faqZhCheck.includes('筆')))) {
          console.log(`✅ Etutorstar Pen Shutdown FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_etutorstar_pen_shutdown_match',
            reason: 'Automatic shutdown FAQ identified by unique answer content'
          };
        }
      }
    }

    console.log('⚠️ Automatic shutdown query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = (faq.questionEn || '').toLowerCase();
    let score = 0;

    // Exact match bonus
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').trim();
    const normalizedFAQ = faqLower.replace(/[.,!?;:]/g, '').trim();
    
    if (normalizedQuery === normalizedFAQ) {
      score += 50;
    }

    // Shutdown keyword match
    if (this.shutdownKeywords.english.shutdownTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 20;
    }

    // Pen keyword match
    if (this.shutdownKeywords.english.penTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 20;
    }

    // Automatic keyword match
    if (this.shutdownKeywords.english.automaticTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 15;
    }

    // Etutorstar mention bonus
    if (/etutorstar/i.test(queryLower)) {
      score += 10;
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
      
      console.log(`🎯 Etutorstar Pen Shutdown Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isShutdownQuery(query);
  }
}
