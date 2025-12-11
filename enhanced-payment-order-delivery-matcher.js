/**
 * Enhanced Payment Order Delivery Matcher
 * 
 * Handles queries where users say they have made payment and
 * want to know when they will receive their order/books/magazine.
 */

export default class EnhancedPaymentOrderDeliveryMatcher {
  constructor() {
    // Exact phrases (English + Chinese) for maximum reliability
    this.exactPhrases = new Set([
      "I have made payment, please advise when can I receive the books/magazine/order?",
      "I have made payment, when can I receive my order?",
      "I have made payment, when will I receive my books?",
      "I have made payment, when will I receive my magazine?",
      "I have made payment, please tell me when can I receive my order?",
      "I have made payment, please tell me when will I receive my books?",
      "I have made payment, please tell me when will I receive my magazine?",
      "I made payment, please advise when can I receive the books?",
      "I made payment, please advise when can I receive the magazine?",
      "I made payment, please advise when can I receive the order?",
      "我刚付了款，什么时候能收到我的书本/杂志/订单？",
      "我刚付了款，什么时候能收到我的订单？",
      "我刚付了款，什么时候能收到我的书本？",
      "我刚付了款，什么时候能收到我的杂志？"
    ]);

    // Core English patterns - more comprehensive
    this.englishPatterns = {
      payment: /(payment|paid|pay|completed payment|payment is done|payment is completed|made payment|have paid|already paid|i paid|i've paid|payment made|payment completed)/i,
      receive: /(receive|get|delivery|delivered|arrive|arrival|when.*receive|when.*get|when.*delivery|when.*arrive|when.*delivered)/i,
      order: /(order|orders|books?|magazine|magazines|item|items|product|products|package|packages|book|booklet)/i,
      when: /(when|how long|how soon|what.*time|delivery time|delivery.*time|when.*will|when.*can|when.*do|when.*does|take.*to|until|before)/i
    };

    // Core Chinese patterns - more comprehensive
    this.chinesePatterns = {
      payment: /(付费|付款|付了|缴费|已付|已经付|已经付款|付了款|付了钱|付款完成|完成付款|已付款|刚付了款|刚刚付款|付款了|付了|付款后|付款之后)/,
      receive: /(收到|配送|送达|到货|什么时候.*收到|多久.*收到|什么时候.*能收到|多久.*能收到|什么时候.*会收到|多久.*会收到|什么时候.*收到|什么时候.*能|多久.*能|什么时候.*会|多久.*会|什么时候.*可以|多久.*可以)/,
      order: /(订单|书本|书籍|杂志|物品|产品|包裹|货品|书|本)/,
      when: /(什么时候|多久|何时|几时|多长时间|多久.*能|什么时候.*能|什么时候.*会|多久.*会|多久.*可以|什么时候.*可以|多久.*会|什么时候.*会|多久.*能|什么时候.*能|多久.*需要|什么时候.*需要)/
    };

    // Negative patterns - should NOT match if these are present
    // BUT: if payment is mentioned, prioritize payment order delivery over these
    this.negativePatterns = [
      /activate.*account|激活.*账号|开通.*账号/i,
      /account.*activation|账号.*激活/i,
      /reward|redemption|兑换|奖励/i,
      // Only exclude frequency if NO payment mentioned
      /(subscription.*frequency|配送频率|多久配送一次|how often.*deliver)/i
    ];
  }

  /**
   * Match a query against payment-order-delivery intent
   * @param {string} query
   * @returns {{matched: boolean, confidence: number, score: number, details: string[]}}
   */
  match(query) {
    if (!query || typeof query !== 'string') {
      return { matched: false, confidence: 0, score: 0, details: [] };
    }

    const trimmed = query.trim();
    const lower = trimmed.toLowerCase();
    const details = [];
    let score = 0;

    // Check for payment first - if payment is mentioned, this takes priority
    const hasPaymentEn = this.englishPatterns.payment.test(lower);
    const hasPaymentZh = this.chinesePatterns.payment.test(trimmed);
    const hasPayment = hasPaymentEn || hasPaymentZh;

    // If payment is mentioned, only exclude account activation and reward redemption
    // Do NOT exclude magazine delivery frequency if payment is mentioned
    if (hasPayment) {
      const criticalNegativePatterns = [
        /activate.*account|激活.*账号|开通.*账号/i,
        /account.*activation|账号.*激活/i,
        /reward|redemption|兑换|奖励/i
      ];
      const hasCriticalNegative = criticalNegativePatterns.some(pattern => 
        pattern.test(lower) || pattern.test(trimmed)
      );
      if (hasCriticalNegative) {
        return { matched: false, confidence: 0, score: 0, details: ['Critical negative pattern detected'] };
      }
    } else {
      // If no payment mentioned, check all negative patterns
      const hasNegativePattern = this.negativePatterns.some(pattern => 
        pattern.test(lower) || pattern.test(trimmed)
      );
      if (hasNegativePattern) {
        return { matched: false, confidence: 0, score: 0, details: ['Negative pattern detected'] };
      }
    }

    // 1. Exact phrase match (highest confidence)
    if (this.exactPhrases.has(trimmed)) {
      score += 100;
      details.push('Exact phrase match for payment-order-delivery query');
      return { matched: true, confidence: 0.99, score, details };
    }

    // 2. English semantic pattern: payment + receive + order/books/magazine + when
    const hasReceiveEn = this.englishPatterns.receive.test(lower);
    const hasOrderEn = this.englishPatterns.order.test(lower);
    const hasWhenEn = this.englishPatterns.when.test(lower);

    if (hasPaymentEn) {
      score += 35;
      details.push('English payment term detected');
    }
    if (hasReceiveEn) {
      score += 35;
      details.push('English receive/delivery term detected');
    }
    if (hasOrderEn) {
      score += 30;
      details.push('English order/books/magazine term detected');
    }
    if (hasWhenEn) {
      score += 25;
      details.push('English when/time term detected');
    }

    // 3. Chinese semantic pattern: payment + receive + order/books/magazine + when
    const hasReceiveZh = this.chinesePatterns.receive.test(trimmed);
    const hasOrderZh = this.chinesePatterns.order.test(trimmed);
    const hasWhenZh = this.chinesePatterns.when.test(trimmed);

    if (hasPaymentZh) {
      score += 35;
      details.push('Chinese payment term detected');
    }
    if (hasReceiveZh) {
      score += 35;
      details.push('Chinese receive/delivery term detected');
    }
    if (hasOrderZh) {
      score += 30;
      details.push('Chinese order/books/magazine term detected');
    }
    if (hasWhenZh) {
      score += 25;
      details.push('Chinese when/time term detected');
    }

    // 4. Heuristic: if user explicitly says they "have paid" and asks "when will I receive"
    if (/(have made payment|have paid|payment has been made|payment is done|payment is completed|made payment|i paid|i've paid|payment made|payment completed)/i.test(lower) &&
        /(when.*receive|when.*get|when.*delivery|when.*arrive|how long|how soon|when.*will|when.*can)/i.test(lower)) {
      score += 30;
      details.push('Explicit "have paid + when receive" pattern detected');
    }

    // 5. Chinese heuristic: payment + when receive pattern
    if (/(付了款|付款|已付款|完成付款|刚付了款|刚刚付款|付款了|付了)/.test(trimmed) &&
        /(什么时候.*收到|多久.*收到|什么时候.*能收到|多久.*能收到|什么时候.*会收到|多久.*会收到|什么时候.*能|多久.*能|什么时候.*会|多久.*会)/.test(trimmed)) {
      score += 30;
      details.push('Chinese "payment + when receive" pattern detected');
    }

    // 6. Pattern: "after payment" queries - VERY STRONG INDICATOR
    // This is a very strong signal - if query mentions "after payment" + any delivery/receive/when term, match it
    const hasAfterPayment = /(after payment|after.*paid|付款后|付款之后|付款.*后)/i.test(lower) ||
                           /(付款后|付款之后)/.test(trimmed);
    
    if (hasAfterPayment) {
      // If "after payment" is mentioned, this is almost certainly about order delivery
      const hasAnyDeliveryTerm = hasReceiveEn || hasReceiveZh || hasWhenEn || hasWhenZh || 
                                 hasOrderEn || hasOrderZh ||
                                 /(receive|get|delivery|delivered|arrive|arrival|收到|配送|送达|到货|什么时候|多久)/i.test(lower) ||
                                 /(收到|配送|送达|到货|什么时候|多久)/.test(trimmed);
      
      if (hasAnyDeliveryTerm) {
        score += 60;
        details.push('"After payment" pattern detected - very strong indicator');
        // If after payment + any delivery term, match with high confidence
        return { matched: true, confidence: 0.98, score, details };
      }
    }

    // 7. Pattern: "when will/can I receive X after payment" - VERY STRONG
    if (/(when.*will|when.*can|when.*do|when.*does).*(receive|get|delivery|arrive).*(after|payment|paid)/i.test(lower) ||
        /(什么时候.*能|多久.*能|什么时候.*会|多久.*会).*(收到|收到|配送|送达).*(付款|付了|付费)/.test(trimmed)) {
      score += 45;
      details.push('"When receive after payment" pattern - very strong');
    }

    // 8. Pattern: "delivery time after payment" or "delivery after payment"
    if (/(delivery.*time|delivery.*after|delivery.*take|delivery.*when).*(payment|paid)/i.test(lower) ||
        /(配送.*时间|配送.*多久|配送.*什么时候|配送.*需要).*(付款|付了|付费)/.test(trimmed)) {
      score += 40;
      details.push('"Delivery time after payment" pattern');
    }

    // 9. Lower threshold for queries with payment + receive/when + order context
    const hasReceiveOrWhen = hasReceiveEn || hasReceiveZh || hasWhenEn || hasWhenZh;
    const hasOrderContext = hasOrderEn || hasOrderZh || 
                           /(order|orders|books?|magazine|magazines|item|items|product|products|package|packages|book|booklet)/i.test(lower) ||
                           /(订单|书本|书籍|杂志|物品|产品|包裹|货品|书|本)/.test(trimmed);

    // 10. Special handling for "delivery time", "delivery take", "delivery after" queries
    // These are strong indicators even without explicit "order/books/magazine"
    const hasDeliveryTimeQuery = /(delivery.*time|delivery.*take|delivery.*when|delivery.*after|delivery.*how long|delivery.*how soon)/i.test(lower) ||
                                  /(配送.*时间|配送.*多久|配送.*什么时候|配送.*需要|配送.*多久)/.test(trimmed);
    
    if (hasPayment && hasDeliveryTimeQuery) {
      score += 50;
      details.push('"Delivery time/take" query after payment - very strong indicator');
      return { matched: true, confidence: 0.95, score, details };
    }

    // If payment is mentioned, be more lenient - only need payment + (receive/when/delivery)
    if (hasPayment) {
      // With payment, we can match even if order context is implicit (e.g., "when will I receive after payment")
      const hasAnyDeliveryIndicator = hasReceiveOrWhen || hasOrderContext || hasDeliveryTimeQuery ||
                                     /(receive|get|delivery|delivered|arrive|arrival|收到|配送|送达|到货)/i.test(lower) ||
                                     /(收到|配送|送达|到货)/.test(trimmed);
      
      if (hasAnyDeliveryIndicator) {
        // Lower threshold when payment is clearly mentioned - match if payment + any delivery indicator
        const matched = score >= 40 || (hasPayment && (hasReceiveOrWhen || hasOrderContext || hasDeliveryTimeQuery));
        const confidence = Math.min(score / 200, 1.0);
        if (matched) {
          return { matched, confidence, score, details };
        }
      }
    }

    // Standard matching: require payment + (receive OR when) + (order OR implicit order context)
    const matched = score >= 50 && hasPayment && hasReceiveOrWhen && hasOrderContext;
    const confidence = Math.min(score / 200, 1.0);

    return { matched, confidence, score, details };
  }
}
