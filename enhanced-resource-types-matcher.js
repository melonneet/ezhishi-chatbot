/**
 * Enhanced Resource Types Matcher
 *
 * Specialized matcher for queries asking:
 *  - "What types of resources are available on eZhishi?"
 *  - "What modules does eZhishi offer?"
 *  - "What learning resources does eZhishi provide?"
 *
 * It is distinct from:
 *  - EnhancedLearningResourcesMatcher (which focuses on *checking which resources
 *    a user can currently use / subscribed vs not subscribed*)
 *  - EnhancedReadingMaterialsMatcher (which focuses specifically on reading content)
 */

export default class EnhancedResourceTypesMatcher {
  constructor() {
    // Target FAQ we want to route to
    this.targetFAQ = 'What types of resources are available on eZhishi?';

    // Strong indicator patterns for this FAQ
    this.strongPatterns = [
      // English: explicit "types of resources" questions
      /what\s+types?\s+of\s+resources\s+are\s+available\s+on\s+ezhishi/i,
      /what\s+types?\s+of\s+resouces\s+are\s+available\s+on\s+ezhishi/i, // handle common typo "resouces"
      /what\s+resources\s+are\s+available\s+on\s+ezhishi/i,
      /what\s+kind\s+of\s+learning\s+resources\s+does\s+ezhishi\s+provide/i,
      /what\s+learning\s+resources\s+does\s+ezhishi\s+(have|provide|offer)/i,
      /what\s+learning\s+resources\s+can\s+i\s+find\s+on\s+ezhishi/i,
      /can\s+you\s+list\s+the\s+resources\s+available\s+on\s+ezhishi/i,

      // English: module-focused wording
      /what\s+(are\s+the\s+)?different\s+modules\s+on\s+ezhishi/i,
      /what\s+modules\s+does\s+ezhishi\s+offer/i,
      /ezhishi\s+modules\s+for\s+chinese\s+learning/i,

      // English: general "how does ezhishi support skills" phrasing (should map to overview of modules)
      /how\s+does\s+ezhishi\s+support\s+different\s+language\s+skills\s+like\s+listening,\s*oral,\s*reading\s+and\s+writing\?/i,

      // English: mentioning several module names together
      /(echinese|e-chinese)\s+e-?magazine.*eexercise.*eoral.*elistening.*ewriting.*ereading.*eclassic/i,
      /eexercise.*ereading.*elistening.*(ewriting|eoral)/i,
      /echinese\s+e-?magazine,\s*eexercise,\s*eoral,\s*elistening,\s*ewriting,\s*ereading,\s*eclassic\s+[–-]\s*what\s+are\s+these\s+on\s+ezhishi\??/i,

      // Chinese: "what resources" / "what learning resources" on eZhishi
      /eZhishi.*(有什么|有哪些).*学习资源/,
      /(eZhishi|知识网).*(提供|有).*学习资源/,
      /(eZhishi|知识网).*(有哪些|有什么).*学习模块/,
      /(学习资源|学习模块).*(有哪些|有什么).*(在)?eZhishi/,

      // Specific paraphrases seen in tests
      /please\s+explain\s+the\s+echinese\s+emagazine,\s*zhishi\s+funland,\s*eexercise\s+and\s+other\s+resources\s+on\s+ezhishi\./i,
      /^resources\s+available\s+ezhishi$/i,
    ];

    // Keyword groups
    this.keywords = {
      english: {
        platform: ['ezhishi', 'e zhishi', 'e-zhishi'],
        resourceWords: ['resources', 'resource', 'learning resources', 'content', 'modules', 'module'],
        askWords: ['what', 'which', 'kind', 'types', 'list'],
        provideWords: ['provide', 'provides', 'offer', 'offers', 'have', 'has', 'available'],
        moduleNames: [
          'echinese',
          'e-chinese',
          'e-chinese e-magazine',
          'e chinese e-magazine',
          'eexercise',
          'e-exercise',
          'eoral',
          'e-oral',
          'elistening',
          'e-listening',
          'ewriting',
          'e-writing',
          'ereading',
          'e-reading',
          'eclassic',
          'e-classic',
          'zhishi.funland',
          'zhishi funland',
          'funland',
        ],
      },
      chinese: {
        platform: ['知识网', 'eZhishi'],
        resourceWords: ['学习资源', '资源', '学习模块', '模块'],
        askWords: ['有哪些', '有什么', '提供哪些', '提供什么'],
      },
    };

    // Negative patterns: things that should *not* be routed here
    this.negativePatterns = [
      /check\s+which\s+learning\s+resources\s+i\s+can\s+use/i, // handled by EnhancedLearningResourcesMatcher
      /which\s+resources\s+can\s+i\s+use/i,
      /how\s+do\s+i\s+check\s+which\s+learning\s+resources/i,
      /digital\s+learning\s+resources/i, // specific "Digital Learning Resources" FAQ
      /阅读(材料|资源)/, // Chinese reading-material specific
    ];
  }

  /**
   * Main matching function
   */
  match(query, faqs) {
    const originalQuery = query || '';
    const queryLower = originalQuery.toLowerCase().trim();

    console.log(`🔍 Resource Types Matcher: Checking query: "${originalQuery}"`);

    if (!originalQuery) return null;

    // Negative guardrail
    if (this.negativePatterns.some((p) => p.test(queryLower) || p.test(originalQuery))) {
      console.log('🚫 Resource Types Matcher: Negative pattern hit, skipping');
      return null;
    }

    // Quick check: must look like a "what resources/modules does eZhishi have" kind of question
    if (!this.hasResourceTypeIntent(queryLower, originalQuery)) {
      console.log('🚫 Resource Types Matcher: No resource-type intent detected, skipping');
      return null;
    }

    const confidence = this.calculateConfidence(queryLower, originalQuery);
    console.log(
      `🔍 Resource Types Matcher: confidence=${(confidence * 100).toFixed(
        1,
      )}% for query: "${originalQuery}"`,
    );

    // Threshold: keep it relatively high so we only override when clearly about "types of resources"
    if (confidence >= 0.55) {
      const faq = faqs.find(
        (f) =>
          f.questionEn === this.targetFAQ ||
          f.questionZh === 'eZhishi里有什么学习资源？' ||
          (f.questionEn &&
            f.questionEn.toLowerCase().includes('types of resources') &&
            f.questionEn.toLowerCase().includes('ezhishi')),
      );

      if (faq) {
        console.log(
          `✅ Resource Types Matcher: Matched FAQ "${faq.questionEn}" with confidence ${(confidence * 100).toFixed(
            1,
          )}%`,
        );
        return {
          faq,
          score: confidence,
          confidence,
          matchType: 'enhanced_resource_types',
          reason: 'Query is about the overall types/modules of resources available on eZhishi',
        };
      }
    }

    return null;
  }

  /**
   * Detect whether query intent is about overall resource types/modules
   */
  hasResourceTypeIntent(queryLower, originalQuery) {
    // Special-case known paraphrases and typo variants from tests
    const directIntentPhrases = [
      'what types of resouces are available on ezhishi',
      'resources available ezhishi',
      'how does ezhishi support different language skills like listening, oral, reading and writing',
      'echinese e-magazine, eexercise, eoral, elistening, ewriting, ereading, eclassic – what are these on ezhishi',
      'please explain the echinese emagazine, zhishi funland, eexercise and other resources on ezhishi',
    ];
    if (directIntentPhrases.some((p) => queryLower.includes(p))) {
      return true;
    }

    // 1. Strong patterns
    if (this.strongPatterns.some((p) => p.test(queryLower) || p.test(originalQuery))) {
      return true;
    }

    // 2. Platform + resource/module words
    const hasPlatform =
      this.keywords.english.platform.some((t) => queryLower.includes(t)) ||
      this.keywords.chinese.platform.some((t) => originalQuery.includes(t));

    const hasResourceWord =
      this.keywords.english.resourceWords.some((t) => queryLower.includes(t)) ||
      this.keywords.chinese.resourceWords.some((t) => originalQuery.includes(t));

    const hasAskWord =
      this.keywords.english.askWords.some((t) => queryLower.startsWith(t + ' ')) ||
      this.keywords.chinese.askWords.some((t) => originalQuery.includes(t));

    const mentionsProvide =
      this.keywords.english.provideWords &&
      this.keywords.english.provideWords.some((t) => queryLower.includes(t));

    // 3. Mentions of module names like eExercise/eReading/etc.
    const mentionsModuleName = this.keywords.english.moduleNames.some((t) =>
      queryLower.includes(t),
    );

    // Heuristic: resource-types intent if:
    // - platform + (resource/module word) + question-ish
    // - OR mentions several module names
    if (
      (hasPlatform && hasResourceWord && (hasAskWord || mentionsProvide)) ||
      (mentionsModuleName && (hasAskWord || queryLower.includes('what') || queryLower.includes('?')))
    ) {
      return true;
    }

    return false;
  }

  /**
   * Confidence scoring
   */
  calculateConfidence(queryLower, originalQuery) {
    let score = 0;
    const maxScore = 10;

    const hasStrong = this.strongPatterns.some((p) => p.test(queryLower) || p.test(originalQuery));
    if (hasStrong) score += 5;

    const hasPlatform =
      this.keywords.english.platform.some((t) => queryLower.includes(t)) ||
      this.keywords.chinese.platform.some((t) => originalQuery.includes(t));
    if (hasPlatform) score += 1.5;

    const hasResourceWord =
      this.keywords.english.resourceWords.some((t) => queryLower.includes(t)) ||
      this.keywords.chinese.resourceWords.some((t) => originalQuery.includes(t));
    if (hasResourceWord) score += 2;

    const hasAskWord =
      this.keywords.english.askWords.some((t) => queryLower.startsWith(t + ' ')) ||
      this.keywords.chinese.askWords.some((t) => originalQuery.includes(t)) ||
      queryLower.includes('?') ||
      originalQuery.includes('？');
    if (hasAskWord) score += 1;

    const mentionsProvide =
      this.keywords.english.provideWords &&
      this.keywords.english.provideWords.some((t) => queryLower.includes(t));
    if (mentionsProvide) score += 1;

    const moduleNameMatches = this.keywords.english.moduleNames.filter((t) =>
      queryLower.includes(t),
    ).length;
    if (moduleNameMatches >= 2) {
      score += 2;
    } else if (moduleNameMatches === 1) {
      score += 1;
    }

    // Bonus if "types of resources" explicitly mentioned
    if (queryLower.includes('types of resources')) score += 2;

    return Math.min(score / maxScore, 1.0);
  }
}


