/**
 * Enhanced Account Hacked & Reward Points Matcher
 * 
 * Specialized matcher for account hacking + reward points recovery FAQ
 * Handles queries about unauthorized access, stolen/redeemed points, and recovery procedures
 */

export default class EnhancedAccountHackedMatcher {
  constructor() {
    // Keywords for account security breach
    this.securityBreachKeywords = {
      english: [
        'hack', 'hacked', 'hacker', 'haking', 'haking', 'haked',  // Including typos
        'compromised', 'compromise', 'breach', 'breached',
        'stolen', 'stole', 'theft', 'steal',
        'unauthorized', 'unauthorised', 'unauthorize',
        'intruded', 'intrusion', 'invaded',
        'accessed by someone', 'someone else logged',
        'someone used', 'someone accessed',
        'taken by', 'used by someone'
      ],
      chinese: [
        '被盗', '盗用', '被黑', '黑客', '入侵',
        '被别人', '他人', '被人'
      ]
    };

    // Keywords for reward points
    this.rewardPointsKeywords = {
      english: [
        'reward point', 'reward points', 'reward', 'rewards',
        'rewrad', 'reword',  // Common typos
        'point', 'points', 'prize', 'prizes'
      ],
      chinese: [
        '积分', '奖励', '奖励积分', '奖品'
      ]
    };

    // Keywords for redemption/usage
    this.redemptionKeywords = {
      english: [
        'redeem', 'redeemed', 'redeeming', 'redemption',
        'redemed', 'redem',  // Typos
        'used', 'use', 'spent', 'spend', 'taken', 'take',
        'gone', 'missing', 'disappeared',
        'exchanged', 'exchange'
      ],
      chinese: [
        '兑换', '使用', '用', '被兑换', '用了', '用掉'
      ]
    };

    // Keywords for recovery/change password
    this.recoveryKeywords = {
      english: [
        'recover', 'recovery', 'get back', 'retrieve', 'retrieval',
        'get them back', 'get it back', 'return',
        'cancel', 'reverse', 'undo',
        'change password', 'reset password', 'modify password',
        'secure account', 'fix', 'help'
      ],
      chinese: [
        '追回', '找回', '恢复', '取回', '退回',
        '修改密码', '重置密码', '改密码',
        '怎么办'
      ]
    };

    // Target FAQ
    this.targetFAQ = {
      questionEn: "My account was hacked and reward points were redeemed by someone. How can she change the password and recover the points?",
      questionZh: "我孩子的账号被盗，积分被他人兑换了。请问如何修改密码并追回积分？"
    };
  }

  /**
   * Check if query contains security breach indicators
   */
  hasSecurityBreachConcept(query) {
    const queryLower = query.toLowerCase();
    
    return this.securityBreachKeywords.english.some(keyword => 
      queryLower.includes(keyword.toLowerCase())
    ) || this.securityBreachKeywords.chinese.some(keyword => 
      query.includes(keyword)
    );
  }

  /**
   * Check if query contains reward points indicators
   */
  hasRewardPointsConcept(query) {
    const queryLower = query.toLowerCase();
    
    return this.rewardPointsKeywords.english.some(keyword => 
      queryLower.includes(keyword.toLowerCase())
    ) || this.rewardPointsKeywords.chinese.some(keyword => 
      query.includes(keyword)
    );
  }

  /**
   * Check if query contains redemption/usage indicators
   */
  hasRedemptionConcept(query) {
    const queryLower = query.toLowerCase();
    
    return this.redemptionKeywords.english.some(keyword => 
      queryLower.includes(keyword.toLowerCase())
    ) || this.redemptionKeywords.chinese.some(keyword => 
      query.includes(keyword)
    );
  }

  /**
   * Check if query contains recovery/password change indicators
   */
  hasRecoveryConcept(query) {
    const queryLower = query.toLowerCase();
    
    return this.recoveryKeywords.english.some(keyword => 
      queryLower.includes(keyword.toLowerCase())
    ) || this.recoveryKeywords.chinese.some(keyword => 
      query.includes(keyword)
    );
  }

  /**
   * Check if query is specifically about account hacking + reward points recovery
   */
  isAccountHackedRewardPointsQuery(query) {
    const hasSecurity = this.hasSecurityBreachConcept(query);
    const hasReward = this.hasRewardPointsConcept(query);
    const hasRedemption = this.hasRedemptionConcept(query);
    const hasRecovery = this.hasRecoveryConcept(query);
    
    // Core pattern: security breach + reward points + (redemption OR recovery)
    // This covers cases like:
    // - "My account was hacked and reward points were redeemed"
    // - "Someone used my reward points after hacking my account"
    // - "Account compromised, need to recover reward points"
    const corePattern = hasSecurity && hasReward && (hasRedemption || hasRecovery);
    
    // Alternative pattern: reward points + redemption + recovery (implies unauthorized)
    // This covers cases like:
    // - "Reward points redeemed without permission, need recovery"
    const alternativePattern = hasReward && hasRedemption && hasRecovery;
    
    // Pattern for queries focusing on unauthorized redemption
    // Check for "without permission", "didn't authorize", etc.
    const queryLower = query.toLowerCase();
    const hasUnauthorizedIndicator = 
      queryLower.includes('without permission') ||
      queryLower.includes('without my permission') ||
      queryLower.includes("didn't authorize") ||
      queryLower.includes("not authorize") ||
      queryLower.includes("not authorized") ||
      queryLower.includes('未经') ||
      query.includes('未经');
    
    const unauthorizedPattern = hasReward && hasRedemption && hasUnauthorizedIndicator;
    
    return corePattern || alternativePattern || unauthorizedPattern;
  }

  /**
   * Find matching FAQ for account hacked + reward points queries
   */
  findMatch(query, faqs) {
    if (!this.isAccountHackedRewardPointsQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Account Hacked Matcher activated');

    // Find the specific FAQ
    for (const faq of faqs) {
      if (faq.questionEn === this.targetFAQ.questionEn ||
          faq.questionZh === this.targetFAQ.questionZh) {
        console.log(`✅ Account Hacked & Reward Points FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_account_hacked_rewards_match',
          reason: 'Account hacking + reward points recovery query detected'
        };
      }
    }

    // Fallback: search by answer content
    for (const faq of faqs) {
      const answerLower = (faq.answer || '').toLowerCase();
      
      // Check if answer contains key phrases for this scenario
      if (answerLower.includes('change your password immediately') &&
          answerLower.includes('login id') &&
          answerLower.includes('reward') &&
          answerLower.includes('cancel')) {
        console.log(`✅ Account Hacked & Reward Points FAQ matched by content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.95,
          matchType: 'enhanced_account_hacked_rewards_content_match',
          reason: 'FAQ identified by answer content about password change and reward cancellation'
        };
      }
    }

    console.log('⚠️ Account hacked + reward points query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    let score = 0;

    const hasSecurity = this.hasSecurityBreachConcept(query);
    const hasReward = this.hasRewardPointsConcept(query);
    const hasRedemption = this.hasRedemptionConcept(query);
    const hasRecovery = this.hasRecoveryConcept(query);

    // Score based on concept coverage
    if (hasSecurity) score += 25;
    if (hasReward) score += 25;
    if (hasRedemption) score += 20;
    if (hasRecovery) score += 20;

    // Bonus for having all concepts
    if (hasSecurity && hasReward && hasRedemption && hasRecovery) {
      score += 10;
    }

    // Convert to confidence (0-1)
    return Math.min(score / 100, 1.0);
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
      
      console.log(`🎯 Account Hacked Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isAccountHackedRewardPointsQuery(query);
  }
}

