/**
 * Enhanced Account Payment Activation Matcher
 * 
 * Handles queries where users say they have already paid and
 * want their account to be activated/opened.
 */

export default class EnhancedAccountPaymentActivationMatcher {
  constructor() {
    // Exact phrases (English + Chinese) for maximum reliability
    this.exactPhrases = new Set([
      "I have made payment, please activate my account.",
      "I have already made payment, please help to activate my account.",
      "Payment has been made, please activate my account.",
      "I just paid, can you activate my account?",
      "I have paid the subscription fee, please activate my account.",
      "I have completed payment, please activate my account.",
      "I have made the payment, kindly activate my account.",
      "I have just made payment, please help activate my account.",
      "My payment is done, please activate my account.",
      "I have already paid, please activate my account.",
      "Payment is completed, please help to activate my account.",
      "我刚付了款，请尽快激活我的账号。",
      "我已经付款了，请帮我激活账号。",
      "付款完成了，请尽快帮我开通账号。",
      "我刚刚付款，请帮忙激活账户。",
      "我已经付费，请尽快开通我的账号。",
      "我已经完成付款，请帮我激活账号。",
      "我的付款已经完成，请尽快帮我开通账号。",
      "我刚刚完成付款，请帮忙尽快激活账户。",
      "我已经付款，请尽快帮我开通账户。",
      "已付款，请帮忙激活账号。",
      "付款已完成，请协助尽快激活我的账号。"
    ]);

    // Core English patterns
    this.englishPatterns = {
      payment: /(payment|paid|pay|subscription fee|completed payment|payment is done|payment is completed)/i,
      activate: /(activate|activation|open|enable|turn on|start)/i,
      account: /(account|subscription|access|login)/i
    };

    // Core Chinese patterns
    this.chinesePatterns = {
      payment: /(付费|付款|付了|缴费|已付|已经付|已经付款|付了款|付了钱|付款完成|完成付款|已付款)/,
      activate: /(激活|开通|启用|开账号|开帐?号)/,
      account: /(账号|账户|帐户|帐号|账户访问|账号访问)/
    };
  }

  /**
   * Match a query against payment-activation intent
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

    // 1. Exact phrase match (highest confidence)
    if (this.exactPhrases.has(trimmed)) {
      score += 100;
      details.push('Exact phrase match for payment-activation query');
    }

    // 2. English semantic pattern: payment + activate + account
    const hasPaymentEn = this.englishPatterns.payment.test(lower);
    const hasActivateEn = this.englishPatterns.activate.test(lower);
    const hasAccountEn = this.englishPatterns.account.test(lower);

    if (hasPaymentEn) {
      score += 30;
      details.push('English payment term detected');
    }
    if (hasActivateEn) {
      score += 30;
      details.push('English activate term detected');
    }
    if (hasAccountEn) {
      score += 20;
      details.push('English account term detected');
    }

    // 3. Chinese semantic pattern: payment + activate + account
    const hasPaymentZh = this.chinesePatterns.payment.test(query);
    const hasActivateZh = this.chinesePatterns.activate.test(query);
    const hasAccountZh = this.chinesePatterns.account.test(query);

    if (hasPaymentZh) {
      score += 30;
      details.push('Chinese payment term detected');
    }
    if (hasActivateZh) {
      score += 30;
      details.push('Chinese activate term detected');
    }
    if (hasAccountZh) {
      score += 20;
      details.push('Chinese account term detected');
    }

    // 4. Heuristic: if user explicitly says they "have paid" or "payment done"
    if (/(have made payment|have paid|payment has been made|payment is done|payment is completed)/i.test(lower)) {
      score += 20;
      details.push('Explicit "have paid / payment done" phrase detected');
    }

    // 5. Confidence calculation
    const matched = score >= 60;
    const confidence = Math.min(score / 120, 1.0);

    return { matched, confidence, score, details };
  }
}



