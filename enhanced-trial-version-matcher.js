/**
 * Enhanced Trial Version Matcher
 *
 * Ensures all queries about trial version before subscribing
 * map to the correct FAQ: "Is there a trial version available before subscribing?"
 */

export default class EnhancedTrialVersionMatcher {
  constructor() {
    this.targetFAQ_EN = "Is there a trial version available before subscribing?";
    this.targetFAQ_ZH = "有没有试用版可以先看看？";

    // Trial keywords
    this.trialKeywords = {
      english: [
        'trial',
        'trial version',
        'trial period',
        'free trial',
        'try',
        'try before',
        'test',
        'test before',
        'sample',
        'demo',
        'demonstration',
        'preview',
        'trial available',
        'trial option',
        'can i try',
        'can i test',
        'can i use a trial',
        'do you offer a trial',
        'is there a trial',
        'trial before subscribing',
        'trial before subscription',
        'try before subscribing',
        'try before subscription',
        'test before subscribing',
        'test before subscription',
        'try it before',
        'test it before',
        'try before i subscribe',
        'test before i subscribe',
        'try before i pay',
        'test before i pay'
      ],
      chinese: [
        '试用',
        '试用版',
        '试用版本',
        '免费试用',
        '试用期',
        '可以先试用',
        '可以试用',
        '能试用',
        '能先试用',
        '可以先试试',
        '可以试试',
        '能试试',
        '能先试试',
        '可以先看看',
        '可以看看',
        '能看看',
        '能先看看',
        '可以先体验',
        '可以体验',
        '能体验',
        '能先体验',
        '订阅前可以试用',
        '订阅前能试用',
        '订阅前可以先试用',
        '订阅前能先试用',
        '订阅前可以试试',
        '订阅前能试试',
        '订阅前可以先试试',
        '订阅前能先试试',
        '订阅前可以看看',
        '订阅前能看看',
        '订阅前可以先看看',
        '订阅前能先看看',
        '订阅前可以体验',
        '订阅前能体验',
        '订阅前可以先体验',
        '订阅前能先体验',
        '有没有试用',
        '有没有试用版',
        '有没有试用版本',
        '有没有免费试用',
        '有没有试用期',
        '有没有试用可以',
        '有没有试用可以试试',
        '有没有试用可以看看',
        '有没有试用可以体验'
      ]
    };

    // Subscription keywords (to ensure it's about subscribing)
    this.subscriptionKeywords = {
      english: [
        'subscribe',
        'subscribing',
        'subscription',
        'before subscribing',
        'before subscription',
        'pay',
        'purchase',
        'buy'
      ],
      chinese: [
        '订阅',
        '订阅前',
        '订阅前可以',
        '订阅前能',
        '订阅前有没有',
        '付费',
        '购买',
        '买'
      ]
    };
  }

  /**
   * Check if query is about trial version before subscribing
   */
  isTrialVersionQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;

    // Check for trial keywords - be more lenient with Chinese queries
    const hasTrialKeywordEn = this.trialKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    );

    const hasTrialKeywordZh = this.trialKeywords.chinese.some(keyword =>
      originalQuery.includes(keyword)
    );

    // Special handling for very short Chinese queries that are clearly about trial
    const shortChineseTrialPatterns = [
      /^有没有试用[版版本期]?[？?]?\s*$/,
      /^可以试用[吗？?]?\s*$/,
      /^能试用[吗？?]?\s*$/,
      /^可以先试用[一下]?[吗？?]?\s*$/,
      /^可以免费试用[吗？?]?\s*$/,
      /^有没有免费试用[版版本]?[？?]?\s*$/,
      /^可以先试试看[吗？?]?\s*$/,
      /^有没有试用期[？?]?\s*$/,
      /^有没有试用版[？?]?\s*$/,
      /^有没有试用版本[？?]?\s*$/,
      /^有没有免费试用版[？?]?\s*$/,
      /^可以试用吗[？?]?\s*$/,
      /^可以先试用一下吗[？?]?\s*$/,
      /^可以免费试用吗[？?]?\s*$/
    ];

    const trimmedOriginal = originalQuery.trim();
    const matchesShortPattern = shortChineseTrialPatterns.some(pattern =>
      pattern.test(trimmedOriginal)
    );

    if (matchesShortPattern) {
      return true;
    }

    // Additional check: if query is short (<= 15 chars) and contains "试用" (trial), it's likely about trial
    if (trimmedOriginal.length <= 15 && 
        (trimmedOriginal.includes('试用') || trimmedOriginal.includes('试试') || 
         trimmedOriginal.includes('体验') || trimmedOriginal.includes('看看'))) {
      return true;
    }

    // If query explicitly mentions trial/trial version, it's likely about trial
    if (hasTrialKeywordEn || hasTrialKeywordZh) {
      // If it has trial keyword, it's a trial query (subscription keyword is optional)
      // This catches queries like "Is there a trial version?" even without "before subscribing"
      return true;
    }

    // Special patterns for trial queries - more comprehensive
    const trialPatterns = [
      /(can|do|is there|have|does).*(trial|try|test|sample|demo)/i,
      /(trial|try|test|sample|demo).*(available|offer|have|provide|version|period)/i,
      /(可以|能|有没有).*(试用|试试|看看|体验)/,
      /(试用|试试|看看|体验).*(可以|能|有没有)/,
      // Short English patterns
      /^(is there|do you|can i|have you).*(trial|try|test)/i,
      /^(trial|try|test).*(available|version|period|offer)/i
    ];

    const matchesPattern = trialPatterns.some(pattern =>
      pattern.test(queryLower) || pattern.test(originalQuery)
    );

    return matchesPattern;
  }

  /**
   * Find matching FAQ for trial version queries
   */
  findMatch(query, faqs) {
    if (!this.isTrialVersionQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Trial Version Matcher activated');

    // Find the target FAQ
    if (!Array.isArray(faqs)) {
      return null;
    }

    for (const faq of faqs) {
      if (!faq) continue;
      
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ_EN ||
          faq.questionZh === this.targetFAQ_ZH) {
        console.log(`✅ Trial Version FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_trial_version_match',
          reason: 'Trial version query detected'
        };
      }

      // Check if this is the trial version FAQ by checking answer content
      if (faq.answer && 
          (faq.answer.includes('free trial') || faq.answer.includes('freeTrial')) &&
          (faq.answer.includes('etutorlearning.com') || faq.answer.includes('EtutorLearning.com'))) {
        console.log(`✅ Trial Version FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          score: 0.98,
          similarity: 0.98,
          matchType: 'enhanced_trial_version_match',
          reason: 'Trial version FAQ identified by answer content'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      const isTrialVersionFAQ = (
        (faqLower.includes('trial version') || faqLower.includes('trial available')) ||
        (faqZh.includes('试用版') && (faqZh.includes('订阅') || faqZh.includes('先看看')))
      );

      if (isTrialVersionFAQ) {
        console.log(`✅ Trial Version FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.97,
          score: 0.97,
          similarity: 0.97,
          matchType: 'enhanced_trial_version_match',
          reason: 'Trial version FAQ pattern matched'
        };
      }
    }

    console.log('⚠️ Trial version query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    let score = 0.5; // Base score

    // Boost score if trial keyword is present
    const hasTrialKeyword = this.trialKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    ) || this.trialKeywords.chinese.some(keyword =>
      query.includes(keyword)
    );

    if (hasTrialKeyword) {
      score += 0.4;
    }

    // Boost score if subscription keyword is present
    const hasSubscriptionKeyword = this.subscriptionKeywords.english.some(keyword =>
      queryLower.includes(keyword.toLowerCase())
    ) || this.subscriptionKeywords.chinese.some(keyword =>
      query.includes(keyword)
    );

    if (hasSubscriptionKeyword) {
      score += 0.1;
    }

    return Math.min(score, 0.99);
  }
}



