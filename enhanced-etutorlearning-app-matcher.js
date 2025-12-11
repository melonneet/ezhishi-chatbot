/**
 * Enhanced Etutorlearning App Matcher
 * 
 * Specialized matcher for "which one is Etutorlearning App?" FAQ
 * Handles queries about identifying, finding, or locating the Etutorlearning App
 * This MUST run BEFORE the online learning subscription matcher to prevent false matches
 */

export default class EnhancedEtutorlearningAppMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "which one is Etutorlearning App?";
    this.targetFAQZh = "哪个软件是Etutorlearning？";

    // Keywords and patterns for identifying/finding the app
    this.appIdentificationKeywords = {
      english: {
        identificationTerms: [
          'which one',
          'which app',
          'which application',
          'what app',
          'what application',
          'identify',
          'show me',
          'tell me which'
        ],
        locationTerms: [
          'where',
          'where is',
          'where can i find',
          'where to find',
          'how to find',
          'how do i find',
          'locate',
          'find'
        ],
        appTerms: [
          'app',
          'application',
          'software'
        ]
      },
      chinese: {
        identificationTerms: [
          '哪个',
          '哪一个',
          '哪个是',
          '哪个软件',
          '哪个应用',
          '哪个App',
          '是什么',
          '告诉我哪个',
          '哪个应用程序'
        ],
        locationTerms: [
          '在哪里',
          '在哪里找到',
          '如何找到',
          '怎么找到',
          '怎样找到',
          '找到',
          '查找'
        ],
        appTerms: [
          'App',
          '应用',
          '软件',
          '应用程序'
        ]
      }
    };
  }

  /**
   * Check if query is about identifying/finding the Etutorlearning App
   */
  isEtutorlearningAppQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Must mention Etutorlearning
    const mentionsEtutorlearning = /etutorlearning|etutor learning/i.test(query);

    if (!mentionsEtutorlearning) {
      return false;
    }

    // Check for identification patterns (English)
    const hasIdentificationTermEn = this.appIdentificationKeywords.english.identificationTerms.some(term =>
      queryLower.includes(term)
    );

    // Check for location patterns (English)
    const hasLocationTermEn = this.appIdentificationKeywords.english.locationTerms.some(term =>
      queryLower.includes(term)
    );

    // Check for app context (English)
    const hasAppTermEn = this.appIdentificationKeywords.english.appTerms.some(term =>
      queryLower.includes(term)
    );

    // Check for identification patterns (Chinese)
    const hasIdentificationTermZh = this.appIdentificationKeywords.chinese.identificationTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for location patterns (Chinese)
    const hasLocationTermZh = this.appIdentificationKeywords.chinese.locationTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for app context (Chinese)
    const hasAppTermZh = this.appIdentificationKeywords.chinese.appTerms.some(term =>
      originalQuery.includes(term)
    );

    // Pattern 1: Identification query (which one/what app + Etutorlearning)
    const isIdentificationQuery = (
      (hasIdentificationTermEn || hasIdentificationTermZh) &&
      mentionsEtutorlearning
    );

    // Pattern 2: Location query (where/how to find + Etutorlearning + app context)
    const isLocationQuery = (
      (hasLocationTermEn || hasLocationTermZh) &&
      mentionsEtutorlearning &&
      (hasAppTermEn || hasAppTermZh || queryLower.includes('app'))
    );

    // Pattern 3: Direct "Etutorlearning在哪里？" - but only if it has app context or is clearly about the app
    // Note: "Etutorlearning在哪里？" without app context might be ambiguous (could be website)
    // But if it has "App" or app-related terms, it's clearly about the app
    const isLocationQueryWithoutApp = (
      (hasLocationTermEn || hasLocationTermZh) &&
      mentionsEtutorlearning &&
      (queryLower.includes('app') || originalQuery.includes('App') || originalQuery.includes('应用') || originalQuery.includes('软件'))
    );

    // Special case: "Etutorlearning在哪里？" - this is ambiguous but we'll match it
    // if it doesn't have subscription keywords (to avoid conflict with subscription matcher)
    const isAmbiguousLocationQuery = (
      originalQuery === 'Etutorlearning在哪里？' ||
      originalQuery === 'Etutorlearning在哪里' ||
      originalQuery.trim() === 'Etutorlearning在哪里？' ||
      originalQuery.trim() === 'Etutorlearning在哪里' ||
      queryLower === 'etutorlearning在哪里？' ||
      queryLower === 'etutorlearning在哪里' ||
      queryLower.trim() === 'etutorlearning在哪里？' ||
      queryLower.trim() === 'etutorlearning在哪里'
    );

    // Exclude subscription-related queries
    const hasSubscriptionKeywords = (
      queryLower.includes('subscribe') ||
      queryLower.includes('subscription') ||
      queryLower.includes('purchase') ||
      queryLower.includes('buy') ||
      queryLower.includes('cost') ||
      queryLower.includes('price') ||
      queryLower.includes('fee') ||
      originalQuery.includes('订阅') ||
      originalQuery.includes('购买') ||
      originalQuery.includes('收费') ||
      originalQuery.includes('价格') ||
      originalQuery.includes('费用')
    );

    // Match if it's an identification or location query about the app
    // OR if it's the ambiguous location query (but not subscription-related)
    // For ambiguous queries, we prioritize app identification over subscription
    if (isAmbiguousLocationQuery && !hasSubscriptionKeywords) {
      return true;
    }

    return (
      (isIdentificationQuery || isLocationQuery || isLocationQueryWithoutApp) &&
      !hasSubscriptionKeywords
    );
  }

  /**
   * Find matching FAQ for Etutorlearning App identification queries
   */
  findMatch(query, faqs) {
    if (!this.isEtutorlearningAppQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Etutorlearning App Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Etutorlearning App FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorlearning_app_match',
          reason: 'Etutorlearning App identification query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about identifying the Etutorlearning App
      const isEtutorlearningAppFAQ = (
        (faqLower.includes('which one is etutorlearning app') ||
         faqLower.includes('etutorlearning app')) &&
        (faqLower.includes('which') || faqLower.includes('what'))
      ) || (
        faqZh.includes('Etutorlearning') &&
        (faqZh.includes('哪个') || faqZh.includes('哪个软件'))
      );

      if (isEtutorlearningAppFAQ) {
        console.log(`✅ Etutorlearning App FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorlearning_app_match',
          reason: 'Etutorlearning App FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrase
      if (faq.answer && 
          faq.answer.includes('search "Etutorlearning" App') &&
          (faq.answer.includes('App Store') || faq.answer.includes('Google Play'))) {
        console.log(`✅ Etutorlearning App FAQ matched by answer content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.97,
          matchType: 'enhanced_etutorlearning_app_match',
          reason: 'Etutorlearning App FAQ identified by unique answer content'
        };
      }
    }

    console.log('⚠️ Etutorlearning App query detected but no specific FAQ found');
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

    // Identification keyword match
    if (this.appIdentificationKeywords.english.identificationTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Location keyword match
    if (this.appIdentificationKeywords.english.locationTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 15;
    }

    // App term match
    if (this.appIdentificationKeywords.english.appTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 15;
    }

    // Etutorlearning mention bonus
    if (/etutorlearning|etutor learning/i.test(queryLower)) {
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
      
      console.log(`🎯 Etutorlearning App Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isEtutorlearningAppQuery(query);
  }
}
