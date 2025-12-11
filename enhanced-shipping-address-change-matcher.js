/**
 * Enhanced Shipping Address Change Matcher
 * 
 * Handles queries about changing shipping/mailing/delivery address for subscriptions
 */

export default class EnhancedShippingAddressChangeMatcher {
  constructor() {
    // Exact phrases (English + Chinese) for maximum reliability
    this.exactPhrases = new Set([
      "Can you please change the shipping/mailing address for my subscription?",
      "请问可以帮我更改我订阅的寄送地址吗？",
      "Can you please change the shipping address for my subscription?",
      "Can you please change the mailing address for my subscription?",
      "Can you change the delivery address for my subscription?",
      "请问可以帮我更改我订阅的邮寄地址吗？",
      "请问可以帮我更改我订阅的配送地址吗？"
    ]);

    // Core English patterns
    this.englishPatterns = {
      change: /(change|update|modify|edit|alter|switch|amend)/i,
      address: /(address|shipping address|mailing address|delivery address|delivery|shipping|mailing|postal address|addresses)/i,
      subscription: /(subscription|subscribe|subscribed|subscribing)/i,
      need: /(need|want|would like|please|can you|could you|help me|i need|i want|how do|how can|how to)/
    };

    // Core Chinese patterns
    this.chinesePatterns = {
      change: /(更改|修改|更新|改|换|变更|变换|更改一下|改一下|修改一下|更新一下)/,
      address: /(地址|寄送地址|邮寄地址|配送地址|收件地址|送达地址|送货地址|派送地址|收件|寄送|邮寄|配送|送达|送货|派送)/,
      subscription: /(订阅|订购|订单|订阅的|订购的)/,
      need: /(可以|能|请|帮|需要|想|要|我要|我想|我需要|如何|怎么|怎样)/,
      moved: /(搬家|搬了|搬走|迁居|搬迁|搬家了|搬了家)/
    };

    // Negative patterns - should NOT match if these are present
    this.negativePatterns = [
      /activate.*account|激活.*账号|开通.*账号/i,
      /account.*activation|账号.*激活/i,
      /password|密码|重置/i,
      /login|登录|登入/i,
      /eassignment|电子作业|网上作业/i,
      /reward|redemption|兑换|奖励|积分/i
    ];
  }

  /**
   * Match a query against shipping address change intent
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

    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(lower) || pattern.test(trimmed)
    );
    
    if (hasNegativePattern) {
      return { matched: false, confidence: 0, score: 0, details: ['Negative pattern detected'] };
    }

    // 1. Exact phrase match (highest confidence)
    if (this.exactPhrases.has(trimmed)) {
      score += 100;
      details.push('Exact phrase match for shipping address change query');
      return { matched: true, confidence: 0.99, score, details };
    }

    // 2. English semantic pattern: change/update + address + subscription (optional)
    const hasChangeEn = this.englishPatterns.change.test(lower);
    const hasAddressEn = this.englishPatterns.address.test(lower);
    const hasSubscriptionEn = this.englishPatterns.subscription.test(lower);
    const hasNeedEn = this.englishPatterns.need.test(lower);

    if (hasChangeEn) {
      score += 40;
      details.push('English change/update term detected');
    }
    if (hasAddressEn) {
      score += 50;
      details.push('English address term detected');
    }
    if (hasSubscriptionEn) {
      score += 20;
      details.push('English subscription term detected');
    }
    if (hasNeedEn) {
      score += 15;
      details.push('English request/need term detected');
    }

    // 3. Chinese semantic pattern: change/update + address + subscription (optional)
    const hasChangeZh = this.chinesePatterns.change.test(trimmed);
    const hasAddressZh = this.chinesePatterns.address.test(trimmed);
    const hasSubscriptionZh = this.chinesePatterns.subscription.test(trimmed);
    const hasNeedZh = this.chinesePatterns.need.test(trimmed);
    const hasMovedZh = this.chinesePatterns.moved.test(trimmed);

    if (hasChangeZh) {
      score += 40;
      details.push('Chinese change/update term detected');
    }
    if (hasAddressZh) {
      score += 50;
      details.push('Chinese address term detected');
    }
    if (hasSubscriptionZh) {
      score += 20;
      details.push('Chinese subscription term detected');
    }
    if (hasNeedZh) {
      score += 15;
      details.push('Chinese request/need term detected');
    }
    if (hasMovedZh) {
      score += 25;
      details.push('Chinese "moved" term detected - strong indicator for address change');
    }

    // 4. Strong patterns: "change shipping address" or "update mailing address"
    if ((hasChangeEn || hasChangeZh) && (hasAddressEn || hasAddressZh)) {
      score += 40; // Increased from 30
      details.push('Strong pattern: change + address');
      
      // If subscription is also mentioned, boost further
      if (hasSubscriptionEn || hasSubscriptionZh) {
        score += 15;
        details.push('Boost: subscription context present');
      }
    }

    // 5. Pattern: "I moved, update address" or "我搬家了，更新地址"
    if (hasMovedZh || /(i moved|i've moved|we moved|just moved|recently moved)/i.test(lower)) {
      if (hasAddressEn || hasAddressZh || hasChangeEn || hasChangeZh) {
        score += 35;
        details.push('Pattern: "moved" + address change indicator');
      }
    }

    // 6. Pattern: "delivery address" or "shipping address" queries
    if (/(delivery address|shipping address|mailing address)/i.test(lower) ||
        /(配送地址|寄送地址|邮寄地址)/.test(trimmed)) {
      if (hasChangeEn || hasChangeZh || hasNeedEn || hasNeedZh) {
        score += 30;
        details.push('Pattern: specific address type + change/request');
      }
    }

    // 7. Pattern: "update my address" or "change my address" (subscription implied)
    if ((hasChangeEn || hasChangeZh) && (hasAddressEn || hasAddressZh)) {
      // Check if subscription is mentioned or if it's a standalone address change request
      if (hasSubscriptionEn || hasSubscriptionZh || 
          /(my|our|the).*(address|delivery|shipping|mailing)/i.test(lower) ||
          /(我的|我们的|订阅的).*(地址|寄送|邮寄|配送)/.test(trimmed)) {
        score += 20;
        details.push('Pattern: "my/our address" with change request');
      }
    }

    // 8. Pattern: "how do I change" or "如何更改" address queries
    if (/(how do i|how can i|how to|how do|how can).*(change|update|modify).*(address|shipping|mailing|delivery)/i.test(lower) ||
        /(如何|怎么|怎样).*(更改|修改|更新|改).*(地址|寄送|邮寄|配送)/.test(trimmed)) {
      score += 35;
      details.push('Pattern: "how to change address" question');
    }

    // 9. Lower threshold matching: if address + change are present, match with lower confidence
    const hasChange = hasChangeEn || hasChangeZh;
    const hasAddress = hasAddressEn || hasAddressZh;
    
    if (hasChange && hasAddress) {
      // Matched if we have change + address, regardless of subscription mention
      // Lower threshold to catch more cases
      const matched = score >= 30; // Lowered from 40
      const confidence = Math.min(score / 150, 1.0);
      
      if (matched) {
        return { matched: true, confidence, score, details };
      }
    }

    // 10. Very lenient match: if just "address" + request terms (for cases like "I need to update my mailing address")
    if (hasAddress && (hasNeedEn || hasNeedZh)) {
      // But require at least some change indicator
      if (hasChange || hasMovedZh || /(update|change|modify|改|更改|更新)/i.test(lower) ||
          /(更新|更改|修改|改)/.test(trimmed)) {
        score += 25;
        details.push('Lenient match: address + request + change indicator');
        
        const matched = score >= 30; // Lower threshold
        const confidence = Math.min(score / 150, 1.0);
        
        if (matched) {
          return { matched: true, confidence, score, details };
        }
      }
    }

    // 11. Additional pattern: queries with "地址" (address) in Chinese, even without explicit change verb
    if (hasAddressZh && (hasNeedZh || /(请|帮|可以|能)/.test(trimmed))) {
      score += 20;
      details.push('Chinese address query with request term');
    }

    // Final check: require change + address with lower threshold for better matching
    const matched = (hasChange && hasAddress && score >= 30) || 
                    (hasAddress && score >= 40 && (hasChange || hasNeedEn || hasNeedZh || hasMovedZh));
    const confidence = Math.min(score / 150, 1.0);

    return { matched, confidence, score, details };
  }
}
