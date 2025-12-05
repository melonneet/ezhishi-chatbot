/**
 * Enhanced Home Subscription Matcher
 *
 * Ensures all "home subscriber / home subscription" style queries
 * map to the FAQ:
 *   "How do I subscribe an account on eZhishi as a home subscriber?"
 */

export default class EnhancedHomeSubscriptionMatcher {
  constructor() {
    this.targetFAQ_EN =
      'How do I subscribe an account on eZhishi as a home subscriber?';
    this.targetFAQ_ZH = '我要怎样订阅eZhishi账号？';

    this.keywords = {
      english: {
        homeTerms: ['home', 'house', 'parent', 'family'],
        subscriptionTerms: [
          'subscribe',
          'subscription',
          'subscribing',
          'sign up',
          'signup',
          'register',
          'registration'
        ],
        platformTerms: ['ezhishi', 'ezhishi.com', 'www.ezhishi.com']
      },
      chinese: {
        homeTerms: ['家庭', '家用', '家长'],
        subscriptionTerms: ['订阅', '订购', '报名'],
        platformTerms: ['ezhishi', 'eZhishi', '平台']
      }
    };
  }

  /**
   * Detect if the query is about HOME subscription (not school access)
   */
  isHomeSubscriptionQuery(query) {
    if (!query || typeof query !== 'string') return false;

    const q = query.toLowerCase();

    const hasPlatform =
      this.keywords.english.platformTerms.some(t => q.includes(t)) ||
      this.keywords.chinese.platformTerms.some(t => query.includes(t));

    const hasHome =
      this.keywords.english.homeTerms.some(t => q.includes(t)) ||
      this.keywords.chinese.homeTerms.some(t => query.includes(t)) ||
      q.includes('home user') ||
      q.includes('home subscriber') ||
      q.includes('home subscription') ||
      q.includes('home account') ||
      q.includes('at home');

    const hasSub =
      this.keywords.english.subscriptionTerms.some(t => q.includes(t)) ||
      this.keywords.chinese.subscriptionTerms.some(t => query.includes(t)) ||
      // cover simple "sign up" / "signing up" for eZhishi at home
      q.includes('sign up') ||
      q.includes('signing up');

    // Core pattern: clearly about subscribing + ezhishi, with any home/parent signal
    if (hasPlatform && hasSub && hasHome) {
      console.log(
        '🎯 EnhancedHomeSubscriptionMatcher: core match',
        JSON.stringify({ query, hasPlatform, hasHome, hasSub })
      );
      return true;
    }

    // Extra: phrases that clearly imply home subscription even without explicit "home" word
    if (
      hasPlatform &&
      hasSub &&
      (q.includes('as a parent') ||
        q.includes('for my child at home') ||
        q.includes('home account'))
    ) {
      console.log(
        '🎯 EnhancedHomeSubscriptionMatcher: extra pattern match',
        JSON.stringify({ query, hasPlatform, hasHome, hasSub })
      );
      return true;
    }

    console.log(
      'ℹ️ EnhancedHomeSubscriptionMatcher: no match',
      JSON.stringify({ query, hasPlatform, hasHome, hasSub })
    );
    return false;
  }

  /**
   * Find the exact target FAQ inside faqs array
   */
  findTargetFAQ(faqs) {
    if (!Array.isArray(faqs)) return null;

    for (const faq of faqs) {
      if (!faq) continue;
      if (faq.questionEn === this.targetFAQ_EN) return faq;
      if (faq.questionZh === this.targetFAQ_ZH) return faq;
    }

    // Fallback: pattern search by question text
    return faqs.find(
      f =>
        f &&
        f.questionEn &&
        f.questionEn.toLowerCase().includes('subscribe an account on ezhishi') &&
        f.questionEn.toLowerCase().includes('home subscriber')
    );
  }

  async findMatch(query, faqs) {
    if (!this.isHomeSubscriptionQuery(query)) return null;

    const faq = this.findTargetFAQ(faqs);
    if (!faq) return null;

    console.log(
      `🎯 EnhancedHomeSubscriptionMatcher matched FAQ: "${faq.questionEn}"`
    );

    return {
      faq,
      score: 0.99,
      similarity: 0.99,
      matchType: 'enhanced_home_subscription_match'
    };
  }
}


