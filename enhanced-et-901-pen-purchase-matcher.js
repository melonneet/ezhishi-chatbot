/**
 * Enhanced ET-901 AI Language Pen Purchase Matcher
 *
 * Targets the FAQ:
 *   EN: "Is there a place where I can buy the ET-901 AI Language Pen online?"
 *   ZH: "有哪里可以在线购买 ET-901 AI 语言点读笔吗？"
 *
 * Also targets:
 *   EN: "Where can I buy the ET-901 AI Language Pen?"
 *   ZH: "请问哪里可以买到 ET-901 AI 语言点读笔？"
 *
 * Captures buy/purchase intent specifically for the ET-901 AI Language Pen in both
 * English and Chinese, with special handling for online purchase queries.
 * This matcher MUST run BEFORE the general Etutorstar Learning Pen purchase matcher
 * to ensure ET-901 specific queries route to the correct FAQ.
 */

export default class EnhancedET901PenPurchaseMatcher {
  constructor() {
    // Target both ET-901 purchase FAQs
    this.targetFAQEn1 = 'Is there a place where I can buy the ET-901 AI Language Pen online?';
    this.targetFAQZh1 = '有哪里可以在线购买 ET-901 AI 语言点读笔吗？';
    this.targetFAQEn2 = 'Where can I buy the ET-901 AI Language Pen?';
    this.targetFAQZh2 = '请问哪里可以买到 ET-901 AI 语言点读笔？';

    // ET-901 specific identifiers - MUST have these to match
    this.et901Keywords = [
      'et-901',
      'et901',
      'ET-901',
      'ET901',
      'ai language pen',
      'ai language pen',
      'AI Language Pen',
      'AI语言笔',
      'AI 语言点读笔',
      'AI 语言筆',
      'AI 語言點讀筆'
    ];

    // Pen-related keywords (general, but we combine with ET-901)
    this.penKeywords = [
      'pen',
      '点读笔',
      '點讀筆',
      '语言笔',
      '語言筆'
    ];

    // Buy/purchase keywords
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
      'online',
      'online store',
      'website',
      'internet',
      'web',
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
      '哪裡可以買',
      '在线',
      '在线购买',
      '在线購買',
      '网上',
      '网上购买',
      '網上購買',
      '在线商店',
      '在線商店',
      '商店',
      '網站',
      '网站',
      '网络',
      '網路'
    ];

    // Strong patterns that indicate ET-901 purchase intent
    this.strongChinesePatterns = [
      /ET-901.*(买|购买|购买链接|在线|网上|商店)/i,
      /et-901.*(买|购买|购买链接|在线|网上|商店)/i,
      /(买|购买|买到|购买).*ET-901/i,
      /(买|购买|买到|购买).*et-901/i,
      /ET-901.*AI.*语言.*(点读笔|笔)/i,
      /et-901.*AI.*语言.*(点读笔|笔)/i,
      /(在线|网上|在线商店).*ET-901/i,
      /(在线|网上|在线商店).*et-901/i,
      /ET-901.*(购买链接|购买方式|在线商店)/i,
      /et-901.*(购买链接|购买方式|在线商店)/i,
      /AI.*语言.*点读笔.*(买|购买|在线|网上)/i,
      /AI.*语言.*点读笔.*购买链接/i,
      /ET-901.*(AI|语言).*笔/i,  // "ET-901 AI 笔"
      /et-901.*(AI|语言).*笔/i,
      /ET-901/i,  // If ET-901 is mentioned with purchase context, it's likely ET-901
      /et-901/i
    ];

    this.strongEnglishPatterns = [
      /ET-901.*(buy|purchase|online|shop|website|link|store)/i,
      /et-901.*(buy|purchase|online|shop|website|link|store)/i,
      /(buy|purchase|order|get).*ET-901/i,
      /(buy|purchase|order|get).*et-901/i,
      /ET-901.*AI.*Language.*Pen/i,
      /et-901.*AI.*Language.*Pen/i,
      /where.*(buy|purchase|get).*ET-901/i,
      /where.*(buy|purchase|get).*et-901/i,
      /online.*(buy|purchase).*ET-901/i,
      /online.*(buy|purchase).*et-901/i,
      /AI.*Language.*Pen.*(buy|purchase|online)/i,
      /ET-901/i,  // If ET-901 is mentioned with purchase context, it's likely ET-901
      /et-901/i
    ];
  }

  match(userInput, faqs) {
    if (!userInput || typeof userInput !== 'string' || !Array.isArray(faqs)) {
      return null;
    }

    const original = userInput.trim();
    if (!original) return null;

    const lower = original.toLowerCase();

    // MUST have ET-901 or AI Language Pen identifier
    const hasET901 = this.et901Keywords.some(k => original.includes(k) || lower.includes(k.toLowerCase()));
    
    if (!hasET901) {
      return null;
    }

    // Check for buy/purchase keywords or strong patterns
    const hasBuyKeyword = this.buyKeywords.some(k => original.includes(k) || lower.includes(k.toLowerCase()));
    const matchesStrongZh = this.strongChinesePatterns.some(p => p.test(original));
    const matchesStrongEn = this.strongEnglishPatterns.some(p => p.test(original));

    // For ET-901, be very lenient - if ET-901 is mentioned with ANY purchase/online/store context, match it
    // This handles cases like "ET-901 在线购买", "ET-901 online", "ET-901 在线商店", "购买 ET-901 在线", etc.
    // Also handles cases like "ET-901 AI 笔在线购买" where "购买" is in the query
    // Check for explicit Chinese purchase/online patterns
    const hasChinesePurchasePattern = /(在线|网上|购买|买|商店)/.test(original);
    const hasEnglishPurchasePattern = /(online|purchase|buy|shop|store|website|web|where)/i.test(original);
    const hasOnlineContext = hasChinesePurchasePattern || hasEnglishPurchasePattern;
    
    // If ET-901 is mentioned, and there's any purchase/online context, match it
    // This is very lenient because ET-901 is specific enough
    if (!hasBuyKeyword && !matchesStrongZh && !matchesStrongEn && !hasOnlineContext) {
      return null;
    }

    // Find the target FAQ - prefer the "online" FAQ if query mentions online/web
    const hasOnlineMention = /(online|网上|在线|website|web|internet)/i.test(original);
    
    let faq = null;
    if (hasOnlineMention) {
      // Prefer the online purchase FAQ
      faq = faqs.find(
        f =>
          f.questionEn === this.targetFAQEn1 ||
          f.questionZh === this.targetFAQZh1
      ) || null;
    }
    
    // If not found or no online mention, try the general purchase FAQ
    if (!faq) {
      faq = faqs.find(
        f =>
          f.questionEn === this.targetFAQEn2 ||
          f.questionZh === this.targetFAQZh2
      ) || null;
    }
    
    // Fallback: if still not found, try the online FAQ
    if (!faq) {
      faq = faqs.find(
        f =>
          f.questionEn === this.targetFAQEn1 ||
          f.questionZh === this.targetFAQZh1
      ) || null;
    }

    if (!faq) return null;

    // Confidence logic: strong pattern or explicit link/contact is high
    const hasEtutorMall = lower.includes('etutormall.com');
    const hasContact = lower.includes('whatsapp') || lower.includes('9012') || lower.includes('service@ecombay.com');

    let confidence = 0.85;  // Higher base confidence for ET-901 specific matches
    if (matchesStrongZh || matchesStrongEn) confidence = 0.95;
    if (hasEtutorMall || hasContact) confidence = Math.max(confidence, 0.98);
    
    // Boost confidence if ET-901 is explicitly mentioned
    if (/(ET-901|et-901)/.test(original)) {
      confidence = Math.max(confidence, 0.9);
    }

    return {
      faq,
      confidence,
      matchType: 'enhanced_et_901_pen_purchase',
      reason: 'Detected buy/purchase intent for ET-901 AI Language Pen in EN/ZH'
    };
  }
}
