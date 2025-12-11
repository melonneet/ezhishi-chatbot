/**
 * Enhanced Etutorstar Learning Pen Purchase Matcher
 *
 * Targets the FAQ:
 *   EN: "Where can I buy the Etutorstar Learning Pen?"
 *   ZH: "我在哪里可以买到易笔通点读笔？"
 *
 * Captures buy/purchase intent for the Etutorstar Learning Pen in both
 * English and Chinese, including short queries like "点读笔购买链接".
 */

export default class EnhancedEtutorstarPenPurchaseMatcher {
  constructor() {
    this.targetFAQEn = 'Where can I buy the Etutorstar Learning Pen?';
    this.targetFAQZh = '我在哪里可以买到易笔通点读笔？';

    this.penKeywords = [
      'etutorstar',
      'learning pen',
      'pen',
      'point reading pen',
      'point-reading pen',
      'reading pen',
      '点读笔',
      '點讀筆',
      '易笔通',
      '易筆通',
      '学习笔',
      '學習筆'
    ];

    this.buyKeywords = [
      // English
      'buy',
      'purchase',
      'shop',
      'get',
      'where to buy',
      'where can i buy',
      'where can i purchase',
      'where do i buy',
      'where do i purchase',
      'buy link',
      'purchase link',
      // Chinese
      '买',
      '购买',
      '買',
      '購買',
      '买到',
      '買到',
      '购买链接',
      '購買鏈接',
      '购买链接',
      '购买方式',
      '在哪里买',
      '在哪裡買',
      '哪里买',
      '哪裡買',
      '哪可以买',
      '哪裡能買',
      '哪里能买',
      '哪里可以买',
      '哪裡可以買'
    ];

    this.strongChinesePatterns = [
      /哪里.*(买|购买)/i,
      /哪裡.*(買|購買)/i,
      /(怎么买|怎麼買|如何购买|如何購買)/i,
      /(购买链接|購買鏈接|购买鏈接|购买链接)/i,
      /(买到|買到).*点读笔/i,
      /(买到|買到).*易笔通/i,
      /点读笔购买/i,
      /點讀筆購買/i,
      /易笔通.*购买/i,
      /易筆通.*購買/i
    ];

    this.strongEnglishPatterns = [
      /where\s+(can|to|do)\s+(i\s+)?(buy|purchase|get)/i,
      /(how|ways?)\s+(to\s+)?buy/i,
      /(buy|purchase)\s+link/i,
      /purchase\s+etutorstar/i,
      /buy\s+etutorstar/i
    ];
  }

  match(userInput, faqs) {
    if (!userInput || typeof userInput !== 'string' || !Array.isArray(faqs)) {
      return null;
    }

    const original = userInput.trim();
    if (!original) return null;

    const lower = original.toLowerCase();

    const hasPen = this.penKeywords.some(k => original.includes(k) || lower.includes(k));
    if (!hasPen) {
      return null;
    }

    const hasBuyKeyword = this.buyKeywords.some(k => original.includes(k) || lower.includes(k));
    const matchesStrongZh = this.strongChinesePatterns.some(p => p.test(original));
    const matchesStrongEn = this.strongEnglishPatterns.some(p => p.test(original));

    if (!hasBuyKeyword && !matchesStrongZh && !matchesStrongEn) {
      return null;
    }

    const faq =
      faqs.find(
        f =>
          f.questionEn === this.targetFAQEn ||
          f.questionZh === this.targetFAQZh
      ) || null;

    if (!faq) return null;

    // Confidence logic: strong pattern or explicit link/contact is high
    const hasEtutorMall = lower.includes('etutormall.com');
    const hasContact = lower.includes('whatsapp') || lower.includes('9012') || lower.includes('service@ecombay.com');

    let confidence = 0.72;
    if (matchesStrongZh || matchesStrongEn) confidence = 0.9;
    if (hasEtutorMall || hasContact) confidence = Math.max(confidence, 0.95);

    return {
      faq,
      confidence,
      matchType: 'enhanced_etutorstar_pen_purchase',
      reason: 'Detected buy/purchase intent for Etutorstar Learning Pen in EN/ZH'
    };
  }
}
