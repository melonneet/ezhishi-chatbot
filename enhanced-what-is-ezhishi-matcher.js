/**
 * Enhanced "What is eZhishi?" Matcher
 *
 * Specialized matcher for the FAQ:
 *   EN: "What is eZhishi?"
 *   ZH: "eZhishi是什么？"
 *
 * It captures definition-style questions like:
 *   - "What is eZhishi?"
 *   - "Can you tell me what eZhishi is?"
 *   - "Could you explain what eZhishi is?"
 *   - "What exactly is eZhishi?"
 *   - "什么是eZhishi？"
 *   - "可以跟我解释一下eZhishi是什么吗？"
 */

export default class EnhancedWhatIsEzhishiMatcher {
  constructor() {
    this.targetFAQEn = 'What is eZhishi?';
    this.targetFAQZh = 'eZhishi是什么？';
  }

  /**
   * Try to find a match for "What is eZhishi?" style queries.
   * Returns either `null` or an object:
   *   { faq, confidence, matchType, reason }
   */
  findMatch(userInput, faqs) {
    if (!userInput || typeof userInput !== 'string' || !Array.isArray(faqs)) {
      return null;
    }

    const original = userInput.trim();
    const lower = original.toLowerCase();

    // Basic requirement: must mention eZhishi (case-insensitive)
    const hasEzhishi =
      /\bezhishi\b/i.test(original) || /eZhishi/.test(original);

    if (!hasEzhishi) {
      return null;
    }

    // Strong definition-style patterns (English)
    const enDefinitionPatterns = [
      /\bwhat\s+is\s+ezhishi\b/i,
      /\bwhat\s+exactly\s+is\s+ezhishi\b/i,
      /\bcan\s+you\s+tell\s+me\s+what\s+ezhishi\s+is\b/i,
      /\bcould\s+you\s+explain\s+what\s+ezhishi\s+is\b/i,
      /\btell\s+me\s+what\s+ezhishi\s+is\b/i,
      /\bexplain\s+what\s+ezhishi\s+is\b/i
    ];

    // Strong definition-style patterns (Chinese)
    const zhDefinitionPatterns = [
      /eZhishi是什么[？?]?/i,
      /什么是eZhishi[？?]?/i,
      /解释一下eZhishi是什么/i,
      /跟我解释.*eZhishi是什么/i,
      /告诉我.*eZhishi是什么/i,
      /请问.*eZhishi是什么/i
    ];

    const isDefinitionEn = enDefinitionPatterns.some(p => p.test(original));
    const isDefinitionZh = zhDefinitionPatterns.some(p => p.test(original));

    if (!isDefinitionEn && !isDefinitionZh) {
      return null;
    }

    // Locate the canonical FAQ from the loaded list
    const faq =
      faqs.find(
        f =>
          f.questionEn === this.targetFAQEn ||
          f.questionZh === this.targetFAQZh
      ) || null;

    if (!faq) {
      return null;
    }

    // High confidence since patterns are very specific
    return {
      faq,
      confidence: 0.98,
      matchType: 'enhanced_what_is_ezhishi_match',
      reason: 'Definition-style "What is eZhishi?" query detected'
    };
  }
}



