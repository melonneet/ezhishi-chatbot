/**
 * Enhanced Etutorstar Learning Pen Warranty Matcher
 * 
 * Specialized matcher for "Does the Etutorstar Learning Pen come with a warranty? How long is the warranty period?" FAQ
 * Handles queries about warranty coverage and warranty period for the Etutorstar Learning Pen
 * This MUST run early to prevent false matches with other FAQs
 */

export default class EnhancedEtutorstarPenWarrantyMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "Does the Etutorstar Learning Pen come with a warranty? How long is the warranty period?";
    this.targetFAQZh = "点读笔是否附带保修？保修多久？";

    // Keywords and patterns for warranty queries
    this.warrantyKeywords = {
      english: {
        warrantyTerms: [
          'warranty',
          'warranties',
          'guarantee',
          'guarantees',
          'covered',
          'coverage',
          'protected',
          'protection',
          'insured',
          'insurance'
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
        periodTerms: [
          'period',
          'duration',
          'length',
          'how long',
          'time',
          'term',
          'valid',
          'validity',
          'expire',
          'expires',
          'expiration',
          'last',
          'lasts'
        ],
        questionTerms: [
          'does',
          'do',
          'is',
          'are',
          'has',
          'have',
          'come with',
          'include',
          'includes',
          'what',
          'how',
          'which',
          'when'
        ],
        yesNoTerms: [
          'yes',
          'no',
          'come with',
          'have',
          'has',
          'include',
          'includes',
          'is there',
          'are there'
        ]
      },
      chinese: {
        warrantyTerms: [
          '保修',
          '保固',
          '保修期',
          '保固期',
          '保修时间',
          '保固时间',
          '保修期限',
          '保固期限',
          '保修多久',
          '保固多久',
          '保修多长时间',
          '保固多长时间',
          '保修期多久',
          '保固期多久',
          '保修期多长时间',
          '保固期多长时间',
          '保修期是多久',
          '保固期是多久',
          '保修期多长',
          '保固期多长',
          '保修信息',
          '保固信息',
          '保修详情',
          '保固详情',
          '保修内容',
          '保固内容',
          '附带保修',
          '附带保固',
          '包含保修',
          '包含保固',
          '带保修',
          '带保固',
          '有保修',
          '有保固',
          '有没有保修',
          '有没有保固',
          '是否保修',
          '是否保固',
          '是否附带保修',
          '是否附带保固',
          '是否包含保修',
          '是否包含保固',
          '是否带保修',
          '是否带保固',
          '是否有保修',
          '是否有保固'
        ],
        penTerms: [
          '点读笔',
          '點讀筆',
          '易笔通',
          '易筆通',
          '笔',
          '筆',
          '学习笔',
          '學習筆',
          '阅读笔',
          '閱讀筆'
        ],
        periodTerms: [
          '多久',
          '多长时间',
          '多長時間',
          '多长',
          '多長',
          '期限',
          '时间',
          '時間',
          '期间',
          '期間',
          '时长',
          '時長',
          '长度',
          '長度',
          '是多久',
          '是多少',
          '多长',
          '多長'
        ],
        questionTerms: [
          '是否',
          '有没有',
          '有沒有',
          '有没有',
          '有沒有',
          '什么',
          '什麼',
          '如何',
          '怎么',
          '怎麼',
          '怎样',
          '怎樣',
          '请问',
          '請問',
          '能',
          '可以',
          '想',
          '要',
          '告诉',
          '告訴',
          '知道',
          '了解'
        ]
      }
    };

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /record|录音|錄音/i,
      /recording|录音中|錄音中/i,
      /cannot\s+record|不能录音|不能錄音/i,
      /shutdown|关机|關機|自动关机|自動關機/i,
      /download|下载|下載/i,
      /audio|音频|音頻/i,
      /power\s+on|开机|開機/i,
      /cannot\s+power|不能开机|不能開機/i,
      /purchase|buy|buying|购买|購買/i,
      /subscription|订阅|訂閱/i,
      /price|cost|fee|价格|價格|费用|費用/i,
      /delivery|deliver|delivered|配送|送达|送達/i,
      /magazine|杂志|雜誌/i,
      /book|书|書/i
    ];
  }

  /**
   * Check if query is about warranty
   */
  isWarrantyQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query.trim();

    // Check for negative patterns first - exclude queries about other pen issues
    if (this.negativePatterns.some(pattern => pattern.test(originalQuery) || pattern.test(queryLower))) {
      return false;
    }

    // Check for Chinese characters
    const hasChinese = /[\u4e00-\u9fa5]/.test(originalQuery);
    const isChineseQuery = hasChinese;

    if (isChineseQuery) {
      // Chinese query matching
      const hasWarrantyTerm = this.warrantyKeywords.chinese.warrantyTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasPenTerm = this.warrantyKeywords.chinese.penTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasPeriodTerm = this.warrantyKeywords.chinese.periodTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasQuestionTerm = this.warrantyKeywords.chinese.questionTerms.some(term => 
        originalQuery.includes(term)
      );

      // Core pattern: warranty term + pen term
      const corePattern1 = hasWarrantyTerm && hasPenTerm;
      
      // Core pattern: pen term + warranty term
      const corePattern2 = hasPenTerm && hasWarrantyTerm;

      // Pattern: warranty term + period term (even without explicit pen mention, context implies pen)
      // This is CRITICAL - "保修多久" should match even without pen mention
      const corePattern3 = hasWarrantyTerm && hasPeriodTerm;

      // Pattern: question term + warranty term + pen term
      const corePattern4 = hasQuestionTerm && hasWarrantyTerm && hasPenTerm;

      // Pattern: warranty term only (for very short queries like "保修多久")
      // Make this more aggressive - if warranty term exists, it's likely about warranty
      const shortPattern = hasWarrantyTerm && (hasPeriodTerm || hasQuestionTerm || originalQuery.length <= 10);

      // CRITICAL: Pattern for queries that ONLY have warranty terms (no pen, no period, just warranty)
      // This catches queries like "保修", "保修期", "点读笔保修"
      const warrantyOnlyPattern = hasWarrantyTerm && !hasPenTerm && !hasPeriodTerm && originalQuery.length <= 8;

      // Exact phrase matches in Chinese
      const exactPhrasePattern = (
        originalQuery.includes('点读笔是否附带保修') ||
        originalQuery.includes('點讀筆是否附帶保固') ||
        originalQuery.includes('点读笔保修') ||
        originalQuery.includes('點讀筆保固') ||
        originalQuery.includes('点读笔保修期') ||
        originalQuery.includes('點讀筆保固期') ||
        originalQuery.includes('点读笔保修多久') ||
        originalQuery.includes('點讀筆保固多久') ||
        originalQuery.includes('点读笔保修期多久') ||
        originalQuery.includes('點讀筆保固期多久') ||
        originalQuery.includes('保修多久') ||
        originalQuery.includes('保固多久') ||
        originalQuery.includes('保修期多久') ||
        originalQuery.includes('保固期多久') ||
        originalQuery.includes('保修期是多久') ||
        originalQuery.includes('保固期是多久') ||
        originalQuery.includes('保修多长时间') ||
        originalQuery.includes('保固多長時間') ||
        originalQuery.includes('保修期多长时间') ||
        originalQuery.includes('保固期多長時間') ||
        originalQuery.includes('点读笔有保修吗') ||
        originalQuery.includes('點讀筆有保固嗎') ||
        originalQuery.includes('点读笔有没有保修') ||
        originalQuery.includes('點讀筆有沒有保固') ||
        originalQuery.includes('点读笔保修信息') ||
        originalQuery.includes('點讀筆保固信息') ||
        originalQuery.includes('点读笔保修详情') ||
        originalQuery.includes('點讀筆保固詳情')
      );

      // Very short queries with key terms: "保修", "保修期", "保修多久"
      const veryShortPattern = (
        originalQuery === '保修' ||
        originalQuery === '保固' ||
        originalQuery === '保修期' ||
        originalQuery === '保固期' ||
        originalQuery === '保修多久' ||
        originalQuery === '保固多久' ||
        originalQuery === '保修期多久' ||
        originalQuery === '保固期多久' ||
        originalQuery === '保修期是多久' ||
        originalQuery === '保固期是多久'
      );

      // CRITICAL: Pattern for queries that contain warranty terms even without explicit period terms
      // This catches queries like "点读笔保修期", "点读笔的保修", "点读笔保修信息"
      const warrantyWithPenPattern = hasWarrantyTerm && hasPenTerm;
      
      // CRITICAL: Pattern for queries that are clearly about warranty based on context
      // Even if they don't have explicit period terms, if they have warranty + pen, it's warranty
      const contextWarrantyPattern = hasWarrantyTerm && (hasPenTerm || originalQuery.length <= 12);

      // CRITICAL: Also check if query starts with warranty terms - catches "保修多久" even if period term check fails
      const startsWithWarranty = this.warrantyKeywords.chinese.warrantyTerms.some(term => 
        originalQuery.startsWith(term) || originalQuery.includes(term)
      );

      // CRITICAL: If query has warranty term, it's almost certainly about warranty
      // Be very aggressive - if warranty term exists, match it (unless negative patterns exclude it)
      const hasAnyWarrantyTerm = hasWarrantyTerm;
      const isLikelyWarrantyQuery = hasAnyWarrantyTerm && !hasPenTerm && originalQuery.length <= 15;
      
      if (corePattern1 || corePattern2 || corePattern3 || corePattern4 || 
          shortPattern || exactPhrasePattern || veryShortPattern || warrantyOnlyPattern ||
          warrantyWithPenPattern || contextWarrantyPattern ||
          (startsWithWarranty && (hasPeriodTerm || originalQuery.length <= 6)) ||
          isLikelyWarrantyQuery) {
        console.log('Warranty Matcher: Chinese query detected');
        return true;
      }
    } else {
      // English query matching
      const hasWarrantyTerm = this.warrantyKeywords.english.warrantyTerms.some(term => 
        queryLower.includes(term)
      );
      const hasPenTerm = this.warrantyKeywords.english.penTerms.some(term => 
        queryLower.includes(term)
      );
      const hasPeriodTerm = this.warrantyKeywords.english.periodTerms.some(term => 
        queryLower.includes(term)
      );
      const hasQuestionTerm = this.warrantyKeywords.english.questionTerms.some(term => 
        queryLower.includes(term)
      );

      // Core pattern: warranty + pen
      const corePattern1 = hasWarrantyTerm && hasPenTerm;
      
      // Core pattern: pen + warranty
      const corePattern2 = hasPenTerm && hasWarrantyTerm;

      // Pattern: warranty + period (even without explicit pen mention, context implies pen)
      const corePattern3 = hasWarrantyTerm && hasPeriodTerm;

      // Pattern: question + warranty + pen
      const corePattern4 = hasQuestionTerm && hasWarrantyTerm && hasPenTerm;

      // Pattern: "does pen come with warranty" / "does pen have warranty"
      const yesNoPattern = (
        (queryLower.includes('does') || queryLower.includes('do') || 
         queryLower.includes('is') || queryLower.includes('are')) &&
        hasWarrantyTerm &&
        (hasPenTerm || queryLower.includes('pen'))
      );

      // Pattern: "what is warranty" / "how long is warranty"
      const whatHowPattern = (
        (queryLower.includes('what') || queryLower.includes('how')) &&
        hasWarrantyTerm &&
        (hasPenTerm || queryLower.includes('pen') || hasPeriodTerm)
      );

      // Very short queries with key terms
      const shortPattern = (
        hasWarrantyTerm && 
        (hasPeriodTerm || hasQuestionTerm || queryLower.includes('pen'))
      );

      // Exact phrase matches
      const exactPhrasePattern = (
        queryLower.includes('warranty') && 
        (queryLower.includes('pen') || queryLower.includes('etutorstar') || 
         queryLower.includes('learning pen') || hasPeriodTerm)
      );

      if (corePattern1 || corePattern2 || corePattern3 || corePattern4 || 
          yesNoPattern || whatHowPattern || shortPattern || exactPhrasePattern) {
        console.log('Warranty Matcher: English query detected');
        return true;
      }
    }

    return false;
  }

  /**
   * Find matching FAQ for warranty queries
   */
  findMatch(query, faqs) {
    if (!this.isWarrantyQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Etutorstar Pen Warranty Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Etutorstar Pen Warranty FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorstar_pen_warranty_match',
          reason: 'Warranty query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about warranty
      const isWarrantyFAQ = (
        (faqLower.includes('warranty') && faqLower.includes('etutorstar learning pen')) ||
        (faqLower.includes('warranty') && faqLower.includes('pen')) ||
        (faqLower.includes('warranty period')) ||
        (faqZh.includes('保修') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('保固') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('保修期') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('保固期') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆')))
      );

      if (isWarrantyFAQ) {
        console.log(`✅ Etutorstar Pen Warranty FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorstar_pen_warranty_match',
          reason: 'Warranty FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrase
      // The correct FAQ answer says: "Yes, the Etutorstar Learning Pen comes with a 1-year warranty from the date of purchase."
      if (faq.answer && 
          ((faq.answer.includes('1-year warranty') || faq.answer.includes('1 year warranty')) ||
           (faq.answer.includes('warranty from the date of purchase') || 
            faq.answer.includes('warranty from date of purchase')) ||
           (faq.answer.includes('一年保修') || faq.answer.includes('一年保固') ||
            faq.answer.includes('1年保修') || faq.answer.includes('1年保固')) ||
           (faq.answer.includes('购买日期') || faq.answer.includes('購買日期') ||
            faq.answer.includes('购买日起') || faq.answer.includes('購買日起')))) {
        // Make sure it's not another FAQ (exclude other pen issues)
        if (!faq.answer.includes('reset button') && 
            !faq.answer.includes('recording') &&
            !faq.answer.includes('录音') &&
            !faq.answer.includes('automatic shutdown') &&
            !faq.answer.includes('自动关机') &&
            !faq.answer.includes('power on') &&
            !faq.answer.includes('开机')) {
          console.log(`✅ Etutorstar Pen Warranty FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_etutorstar_pen_warranty_match',
            reason: 'Warranty FAQ identified by answer content'
          };
        }
      }
    }

    console.log('⚠️ Warranty query detected but no specific FAQ found');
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
    if (queryLower.includes('warranty') && faqLower.includes('warranty')) {
      score += 40;
    }

    if (queryLower.includes('warranty period') && faqLower.includes('warranty period')) {
      score += 35;
    }

    if (queryLower.includes('warranty') && queryLower.includes('pen') && 
        faqLower.includes('warranty') && faqLower.includes('pen')) {
      score += 35;
    }

    // Warranty keyword match
    if (this.warrantyKeywords.english.warrantyTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 25;
    }

    // Pen keyword match
    if (this.warrantyKeywords.english.penTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Period keyword match
    if (this.warrantyKeywords.english.periodTerms.some(term => 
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
      
      console.log(`🎯 Warranty Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isWarrantyQuery(query);
  }
}
