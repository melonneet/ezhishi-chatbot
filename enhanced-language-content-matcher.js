/**
 * Enhanced Language Content Matcher
 * 
 * Specialized matcher for "Does eZhishi offer content in languages other than Chinese?" FAQ
 * Handles queries about languages, multilingual support, English content, etc.
 */

export default class EnhancedLanguageContentMatcher {
  constructor() {
    // Language content related keywords and patterns
    this.languageKeywords = {
      english: {
        languageTerms: [
          'language',
          'languages',
          'linguistic',
          'multilingual',
          'bilingual',
          'translation'
        ],
        otherLanguageTerms: [
          'other language',
          'other languages',
          'other than chinese',
          'besides chinese',
          'non-chinese',
          'non chinese',
          'different language',
          'different languages',
          'additional language',
          'additional languages'
        ],
        englishTerms: [
          'english',
          'english content',
          'english language',
          'in english',
          'use english',
          'support english'
        ],
        contentTerms: [
          'content',
          'contents',
          'material',
          'materials',
          'resource',
          'resources'
        ],
        supportTerms: [
          'support',
          'supports',
          'available',
          'offer',
          'offers',
          'provide',
          'provides',
          'have',
          'has',
          'include',
          'includes'
        ],
        questionTerms: [
          'does',
          'do',
          'is',
          'are',
          'can',
          'what',
          'which',
          'how many'
        ]
      },
      chinese: {
        languageTerms: [
          '语言',
          '語言',
          '其他语言',
          '其他語言'
        ],
        contentTerms: [
          '内容',
          '內容',
          '资源',
          '資源',
          '材料'
        ],
        supportTerms: [
          '支持',
          '提供',
          '有',
          '可用',
          '包括'
        ],
        questionTerms: [
          '是否',
          '有没有',
          '有沒有',
          '什么',
          '什麼',
          '哪些'
        ],
        specificPhrases: [
          '其他语言',
          '其他語言',
          '中文以外',
          '英文内容',
          '英文內容',
          '其他语言内容',
          '其他語言內容',
          '支持其他语言',
          '支持其他語言'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "Does eZhishi offer content in languages other than Chinese?";
    this.targetFAQZh = "eZhishi是否提供中文以外的其他语言内容？";

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /does\s+ezhishi\s+offer\s+content\s+in\s+languages\s+other\s+than\s+chinese/i,
      /does\s+ezhishi\s+have\s+content\s+in\s+other\s+languages/i,
      /does\s+ezhishi\s+support\s+multiple\s+languages/i,
      /is\s+ezhishi\s+available\s+in\s+languages\s+besides\s+chinese/i,
      /is\s+ezhishi\s+only\s+in\s+chinese/i,
      /does\s+ezhishi\s+only\s+support\s+chinese/i,
      /can\s+i\s+use\s+ezhishi\s+in\s+english/i,
      /does\s+ezhishi\s+have\s+english\s+content/i,
      /what\s+languages\s+does\s+ezhishi\s+support/i,
      /is\s+ezhishi\s+multilingual/i
    ];

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /how\s+to\s+change\s+language/i,
      /language\s+settings/i,
      /change\s+language/i,
      /language\s+preference/i,
      /switch\s+language/i,
      /chinese\s+language\s+learning/i,
      /learn\s+chinese/i,
      /chinese\s+curriculum/i
    ];
  }

  /**
   * Check if query is about language content availability
   */
  isLanguageContentQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ');

    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check exact patterns (most reliable)
    const matchesExactPattern = this.exactPatterns.some(pattern => 
      pattern.test(normalizedQuery)
    );

    if (matchesExactPattern) {
      return true;
    }

    // Check for eZhishi mention (required)
    const mentionsEzhishi = /ezhishi|ezhi\s*shi|知识网/i.test(query);

    // Check for Chinese exact match
    const chinesePatterns = [
      /ezhishi.*其他语言/i,
      /其他语言.*ezhishi/i,
      /中文以外/i,
      /其他语言内容/i,
      /支持其他语言/i,
      /有英文内容/i,
      /英文内容/i,
      /是否提供.*其他语言/i
    ];

    const matchesChinesePattern = chinesePatterns.some(pattern => pattern.test(query));

    if (matchesChinesePattern && mentionsEzhishi) {
      return true;
    }

    // Check for language + content/support combination
    const hasLanguageTerm = this.languageKeywords.english.languageTerms.some(term =>
      queryLower.includes(term)
    ) || this.languageKeywords.chinese.languageTerms.some(term =>
      query.includes(term)
    );

    const hasOtherLanguageTerm = this.languageKeywords.english.otherLanguageTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );

    const hasEnglishTerm = this.languageKeywords.english.englishTerms.some(term =>
      queryLower.includes(term)
    );

    const hasContentTerm = this.languageKeywords.english.contentTerms.some(term =>
      queryLower.includes(term)
    ) || this.languageKeywords.chinese.contentTerms.some(term =>
      query.includes(term)
    );

    const hasSupportTerm = this.languageKeywords.english.supportTerms.some(term =>
      queryLower.includes(term)
    ) || this.languageKeywords.chinese.supportTerms.some(term =>
      query.includes(term)
    );

    // Check for specific patterns that indicate language content query
    // Pattern 1: "other languages" or "other than chinese" + eZhishi
    const hasOtherLanguagesPattern = (
      queryLower.includes('other language') ||
      queryLower.includes('other than chinese') ||
      queryLower.includes('besides chinese') ||
      queryLower.includes('different language')
    ) && mentionsEzhishi;

    // Pattern 2: "multiple languages" or "multilingual" + eZhishi
    const hasMultipleLanguagesPattern = (
      queryLower.includes('multiple language') ||
      queryLower.includes('multilingual') ||
      queryLower.includes('different language')
    ) && mentionsEzhishi;

    // Pattern 3: "English" + eZhishi + (content/support/use/available)
    const hasEnglishPattern = (
      hasEnglishTerm && mentionsEzhishi && (
        hasContentTerm || hasSupportTerm ||
        queryLower.includes('use') ||
        queryLower.includes('available') ||
        queryLower.includes('access')
      )
    );

    // Pattern 4: "only Chinese" questions
    const hasOnlyChinesePattern = (
      queryLower.includes('only') && 
      queryLower.includes('chinese') && 
      mentionsEzhishi
    );

    // Pattern 5: "what languages" questions
    const hasWhatLanguagesPattern = (
      queryLower.includes('what language') ||
      queryLower.includes('which language') ||
      queryLower.includes('what languages') ||
      queryLower.includes('which languages')
    ) && mentionsEzhishi;

    // Pattern 6: "can I learn other languages" (but NOT "use effectively")
    const hasLearnOtherLanguagesPattern = (
      queryLower.includes('learn') &&
      (queryLower.includes('other language') || queryLower.includes('different language')) &&
      mentionsEzhishi &&
      !queryLower.includes('effectively') &&
      !queryLower.includes('use ezhishi')
    );

    // Key combinations that indicate language content query
    const isLanguageContentQuery = (
      hasOtherLanguagesPattern ||
      hasMultipleLanguagesPattern ||
      hasEnglishPattern ||
      hasOnlyChinesePattern ||
      hasWhatLanguagesPattern ||
      hasLearnOtherLanguagesPattern
    );

    // Check for short keyword queries
    const shortKeywordPatterns = [
      /ezhishi\s+other\s+languages/i,
      /ezhishi\s+languages/i,
      /ezhishi\s+content\s+languages/i,
      /ezhishi\s+only\s+chinese/i,
      /ezhishi\s+multilingual/i,
      /ezhishi\s+languages\s+supported/i,
      /languages\s+supported/i
    ];

    const matchesShortPattern = shortKeywordPatterns.some(pattern => 
      pattern.test(normalizedQuery)
    );

    return isLanguageContentQuery || matchesShortPattern;
  }

  /**
   * Find matching FAQ for language content queries
   */
  findMatch(query, faqs) {
    if (!this.isLanguageContentQuery(query)) {
      return null;
    }

    console.log('Enhanced Language Content Matcher activated');

    // Find the target FAQ - MUST match exact FAQ only
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`Language Content FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_language_content_match',
          reason: 'Language content query detected'
        };
      }

      // Check question content patterns - must be specific to "other languages" question
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Only match if question is specifically about "other languages" or "languages other than Chinese"
      const isLanguageContentFAQ = (
        faqLower.includes('languages other than chinese') ||
        faqLower.includes('content in languages other than chinese') ||
        (faqLower.includes('offer') && faqLower.includes('languages other')) ||
        (faqLower.includes('other than chinese') && faqLower.includes('language')) ||
        (faqZh.includes('其他语言') && faqZh.includes('中文以外'))
      );

      if (isLanguageContentFAQ) {
        console.log(`Language Content FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_language_content_match',
          reason: 'Language content FAQ pattern matched'
        };
      }

      // Last resort: check answer for the unique key phrase (only this FAQ has this exact phrase)
      if (faq.answer && 
          faq.answer.includes('primarily focuses on Chinese language education') &&
          faq.answer.includes('core content remains centred on Chinese language learning') &&
          faq.answer.includes('available in English for accessibility')) {
        // Double-check it's the right FAQ by checking the question too
        if (faqLower.includes('language') && (faqLower.includes('other') || faqZh.includes('其他'))) {
          console.log(`Language Content FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_language_content_match',
            reason: 'Language content FAQ identified by unique answer content'
          };
        }
      }
    }

    console.log('Language content query detected but no specific FAQ found');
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

    // Language keyword match
    if (this.languageKeywords.english.languageTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Other language term match
    if (this.languageKeywords.english.otherLanguageTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 25;
    }

    // English term match
    if (this.languageKeywords.english.englishTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 20;
    }

    // eZhishi mention bonus
    if (/ezhishi|ezhi\s*shi/i.test(queryLower)) {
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
      
      console.log(`🎯 Language Content Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isLanguageContentQuery(query);
  }
}

