/**
 * Enhanced Non-Native Speakers Matcher
 * 
 * Specialized matcher for "Is eZhishi suitable for non-native Chinese speakers?" FAQ
 * Handles queries about beginners, non-native speakers, second language learners, etc.
 */

export default class EnhancedNonNativeSpeakersMatcher {
  constructor() {
    // Non-native speakers related keywords and patterns
    this.nonNativeKeywords = {
      english: {
        nonNativeTerms: [
          'non-native',
          'non native',
          'nonnative',
          'non-native speakers',
          'non native speakers',
          'non-native chinese speakers',
          'non native chinese speakers',
          'non-native speaker',
          'non native speaker'
        ],
        beginnerTerms: [
          'beginner',
          'beginners',
          'beginner learner',
          'beginner learners',
          'start learning',
          'just starting',
          'new learner',
          'new learners',
          'new to chinese',
          'new to learning chinese'
        ],
        secondLanguageTerms: [
          'second language',
          'second language learner',
          'second language learners',
          'learning chinese as a second language',
          'chinese as a second language',
          'chinese as second language',
          'chinese as a foreign language',
          'foreign language',
          'foreign language learner',
          'foreign language learners'
        ],
        suitabilityTerms: [
          'suitable',
          'appropriate',
          'good for',
          'good',
          'right for',
          'right',
          'helpful',
          'useful',
          'designed for',
          'work for',
          'work',
          'support',
          'supports',
          'for beginners',
          'for non-native',
          'for learners'
        ],
        questionTerms: [
          'is',
          'are',
          'can',
          'does',
          'do',
          'will',
          'would'
        ],
        usageTerms: [
          'use',
          'using',
          'used',
          'uses',
          'learn',
          'learning',
          'learner',
          'learners'
        ],
        languageTerms: [
          'not my native language',
          'not my first language',
          'don\'t speak chinese natively',
          'don\'t speak chinese as first language',
          'chinese is not my native language',
          'chinese is not my first language',
          'doesn\'t speak chinese natively',
          'doesn\'t speak chinese as first language'
        ]
      },
      chinese: {
        nonNativeTerms: [
          '非中文母语',
          '非中文母語',
          '非中文母语者',
          '非中文母語者',
          '非母语',
          '非母語',
          '非母语者',
          '非母語者'
        ],
        beginnerTerms: [
          '初学者',
          '初學者',
          '初学者',
          '初學者',
          '刚开始',
          '剛開始',
          '新手',
          '入门',
          '入門',
          '初学者',
          '初學者'
        ],
        suitabilityTerms: [
          '适合',
          '適合',
          '合适',
          '合適',
          '适合用',
          '適合用',
          '可以用',
          '能用',
          '好用',
          '适合初学者',
          '適合初學者'
        ],
        questionTerms: [
          '是否',
          '有没有',
          '有沒有',
          '可以',
          '能',
          '适合',
          '適合'
        ],
        specificPhrases: [
          '适合非中文母语者',
          '適合非中文母語者',
          '非中文母语者可以用吗',
          '非中文母語者可以用嗎',
          '初学者适合用',
          '初學者適合用',
          '适合初学者使用',
          '適合初學者使用'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "Is eZhishi suitable for non-native Chinese speakers?";
    this.targetFAQZh = "eZhishi适合非中文母语者使用吗？";

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /is\s+ezhishi\s+suitable\s+for\s+non[- ]?native\s+chinese\s+speakers/i,
      /is\s+ezhishi\s+suitable\s+for\s+non[- ]?native\s+speakers/i,
      /is\s+ezhishi\s+good\s+for\s+non[- ]?native\s+chinese\s+speakers/i,
      /is\s+ezhishi\s+good\s+for\s+non[- ]?native\s+speakers/i,
      /can\s+non[- ]?native\s+chinese\s+speakers\s+use\s+ezhishi/i,
      /can\s+non[- ]?native\s+speakers\s+use\s+ezhishi/i,
      /does\s+ezhishi\s+support\s+non[- ]?native\s+chinese\s+learners/i,
      /does\s+ezhishi\s+support\s+non[- ]?native\s+learners/i,
      /is\s+ezhishi\s+for\s+non[- ]?native\s+speakers/i,
      /is\s+ezhishi\s+appropriate\s+for\s+non[- ]?native\s+speakers/i,
      /is\s+ezhishi\s+helpful\s+for\s+non[- ]?native\s+speakers/i,
      /can\s+beginners\s+use\s+ezhishi/i,
      /is\s+ezhishi\s+suitable\s+for\s+beginners/i,
      /is\s+ezhishi\s+good\s+for\s+beginners/i,
      /is\s+ezhishi\s+for\s+beginners/i,
      /does\s+ezhishi\s+work\s+for\s+non[- ]?native\s+speakers/i,
      /is\s+ezhishi\s+designed\s+for\s+non[- ]?native\s+speakers/i,
      /can\s+i\s+use\s+ezhishi\s+if\s+chinese\s+is\s+not\s+my\s+native\s+language/i,
      /can\s+i\s+use\s+ezhishi\s+if\s+i\s+don['\u2019]t\s+speak\s+chinese\s+natively/i,
      /is\s+ezhishi\s+good\s+for\s+people\s+learning\s+chinese\s+as\s+a\s+second\s+language/i,
      /does\s+ezhishi\s+help\s+non[- ]?native\s+speakers\s+learn\s+chinese/i,
      /can\s+non[- ]?native\s+speakers\s+learn\s+chinese\s+with\s+ezhishi/i
    ];

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /how\s+to\s+use\s+ezhishi\s+effectively/i,
      /how\s+can\s+students\s+use\s+ezhishi\s+effectively/i,
      /effective\s+use/i,
      /use\s+effectively/i
    ];
  }

  /**
   * Check if query is about non-native speakers suitability
   */
  isNonNativeSpeakersQuery(query) {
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

    // Check for eZhishi mention (required for most patterns)
    const mentionsEzhishi = /ezhishi|ezhi\s*shi|知识网/i.test(query) || query.includes('ezhishi');

    // Check for Chinese exact match
    const chinesePatterns = [
      /ezhishi.*非中文母语/i,
      /非中文母语.*ezhishi/i,
      /适合非中文母语者/i,
      /適合非中文母語者/i,
      /非中文母语者可以用/i,
      /非中文母語者可以用/i,
      /适合初学者/i,
      /適合初學者/i,
      /初学者适合用ezhishi/i,
      /初學者適合用ezhishi/i
    ];

    const matchesChinesePattern = chinesePatterns.some(pattern => pattern.test(query));

    if (matchesChinesePattern) {
      return true;
    }

    // Keyword combinations that indicate non-native speakers query
    const hasNonNativeTerm = this.nonNativeKeywords.english.nonNativeTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.nonNativeKeywords.chinese.nonNativeTerms.some(term =>
      query.includes(term)
    );

    const hasBeginnerTerm = this.nonNativeKeywords.english.beginnerTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.nonNativeKeywords.chinese.beginnerTerms.some(term =>
      query.includes(term)
    );

    const hasSecondLanguageTerm = this.nonNativeKeywords.english.secondLanguageTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );

    const hasSuitabilityTerm = this.nonNativeKeywords.english.suitabilityTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.nonNativeKeywords.chinese.suitabilityTerms.some(term =>
      query.includes(term)
    );

    const hasLanguageTerm = this.nonNativeKeywords.english.languageTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );

    // Pattern 1: "non-native speakers" + eZhishi + suitability
    const hasNonNativePattern = (
      hasNonNativeTerm && mentionsEzhishi && (
        hasSuitabilityTerm ||
        queryLower.includes('use') ||
        queryLower.includes('can') ||
        queryLower.includes('is') ||
        queryLower.includes('does')
      )
    );

    // Pattern 2: "beginners" + eZhishi + suitability
    const hasBeginnerPattern = (
      hasBeginnerTerm && mentionsEzhishi && (
        hasSuitabilityTerm ||
        queryLower.includes('use') ||
        queryLower.includes('can') ||
        queryLower.includes('is')
      )
    );

    // Pattern 3: "second language" + eZhishi
    const hasSecondLanguagePattern = (
      hasSecondLanguageTerm && mentionsEzhishi
    );

    // Pattern 4: "chinese is not my native language" + eZhishi
    const hasNotNativeLanguagePattern = (
      hasLanguageTerm && mentionsEzhishi
    );

    // Pattern 5: Short keyword queries
    const shortKeywordPatterns = [
      /non[- ]?native\s+speakers?\s+ezhishi/i,
      /ezhishi\s+non[- ]?native/i,
      /ezhishi\s+beginners/i,
      /beginners\s+ezhishi/i,
      /non[- ]?native\s+ezhishi/i,
      /ezhishi\s+for\s+beginners/i,
      /ezhishi\s+for\s+non[- ]?native/i,
      /ezhishi\s+second\s+language/i,
      /适合非中文母语者/i,
      /適合非中文母語者/i,
      /初学者适合用/i,
      /初學者適合用/i,
      /非中文母语者可以用/i,
      /非中文母語者可以用/i
    ];

    const matchesShortPattern = shortKeywordPatterns.some(pattern => 
      pattern.test(normalizedQuery)
    );

    // Key combinations that indicate non-native speakers query
    const isNonNativeSpeakersQuery = (
      hasNonNativePattern ||
      hasBeginnerPattern ||
      hasSecondLanguagePattern ||
      hasNotNativeLanguagePattern ||
      matchesShortPattern
    );

    return isNonNativeSpeakersQuery;
  }

  /**
   * Find matching FAQ for non-native speakers queries
   */
  findMatch(query, faqs) {
    if (!this.isNonNativeSpeakersQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Non-Native Speakers Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Non-Native Speakers FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_non_native_speakers_match',
          reason: 'Non-native speakers query detected'
        };
      }

      // Check question content patterns - must be specific to non-native speakers question
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Only match if question is specifically about non-native speakers
      const isNonNativeSpeakersFAQ = (
        faqLower.includes('non-native') &&
        (faqLower.includes('suitable') || faqLower.includes('chinese speakers') || 
         faqLower.includes('speakers'))
      ) || (
        faqZh.includes('非中文母语者') && (faqZh.includes('适合') || faqZh.includes('適合'))
      );

      if (isNonNativeSpeakersFAQ) {
        console.log(`✅ Non-Native Speakers FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_non_native_speakers_match',
          reason: 'Non-native speakers FAQ pattern matched'
        };
      }

      // Last resort: check answer for the unique key phrase (only this FAQ has this exact phrase)
      if (faq.answer && 
          faq.answer.includes('non-native Chinese speakers') &&
          faq.answer.includes('beginners') &&
          faq.answer.includes('Pinyin support')) {
        // Double-check it's the right FAQ by checking the question too
        if (faqLower.includes('non-native') || faqZh.includes('非中文母语者')) {
          console.log(`✅ Non-Native Speakers FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_non_native_speakers_match',
            reason: 'Non-native speakers FAQ identified by unique answer content'
          };
        }
      }
    }

    console.log('⚠️ Non-native speakers query detected but no specific FAQ found');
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

    // Non-native keyword match
    if (this.nonNativeKeywords.english.nonNativeTerms.some(term => 
      queryLower.includes(term.toLowerCase()) && faqLower.includes('non-native')
    )) {
      score += 30;
    }

    // Beginner term match
    if (this.nonNativeKeywords.english.beginnerTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    ) && faqLower.includes('beginners')) {
      score += 25;
    }

    // Suitability term match
    if (this.nonNativeKeywords.english.suitabilityTerms.some(term => 
      queryLower.includes(term.toLowerCase()) && faqLower.includes('suitable')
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
      
      console.log(`🎯 Non-Native Speakers Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isNonNativeSpeakersQuery(query);
  }
}
