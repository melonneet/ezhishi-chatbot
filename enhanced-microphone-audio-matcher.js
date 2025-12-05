/**
 * Enhanced Microphone and Audio Features Matcher
 * 
 * Specialized matcher for "How do I enable microphone and audio features on eZhishi (for speaking and listening activities)?" FAQ
 * Handles queries about enabling, turning on, activating, setting up microphone and audio features
 */

export default class EnhancedMicrophoneAudioMatcher {
  constructor() {
    // Microphone and audio related keywords and patterns
    this.keywords = {
      english: {
        deviceTerms: [
          'microphone',
          'mic',
          'audio',
          'speaker',
          'speakers',
          'headphone',
          'headphones',
          'sound'
        ],
        featureTerms: [
          'microphone',
          'mic',
          'audio',
          'audio feature',
          'audio features',
          'speaking',
          'listening',
          'eoral',
          'oral',
          'recording',
          'playback'
        ],
        actionTerms: [
          'enable',
          'enabling',
          'turn on',
          'turning on',
          'activate',
          'activating',
          'set up',
          'setting up',
          'setup',
          'configure',
          'configuring',
          'allow',
          'allowing',
          'grant',
          'granting',
          'permission',
          'permissions',
          'access',
          'use',
          'using',
          'get working',
          'fix',
          'fixing',
          'not working',
          "doesn't work",
          'not working',
          'working'
        ],
        contextTerms: [
          'speaking',
          'listening',
          'speaking activity',
          'speaking activities',
          'listening activity',
          'listening activities',
          'eoral',
          'oral practice',
          'oral',
          'browser',
          'browser settings',
          'settings',
          'permission',
          'permissions'
        ],
        questionTerms: [
          'how',
          'how to',
          'how do',
          'how can',
          'how do i',
          'how can i',
          'where',
          'where can',
          'what',
          'what is'
        ]
      },
      chinese: {
        deviceTerms: [
          '麦克风',
          '音频',
          '声音',
          '扬声器',
          '耳机'
        ],
        featureTerms: [
          '麦克风',
          '音频',
          '音频功能',
          '口语',
          '听力',
          '录音',
          '播放'
        ],
        actionTerms: [
          '启用',
          '开启',
          '打开',
          '设置',
          '配置',
          '允许',
          '授权',
          '权限',
          '访问',
          '使用',
          '修复',
          '无法使用',
          '不工作',
          '不能用'
        ],
        contextTerms: [
          '口语',
          '听力',
          '口语练习',
          '听力练习',
          '浏览器',
          '浏览器设置',
          '设置',
          '权限'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '哪里',
          '什么'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How do I enable microphone and audio features on eZhishi (for speaking and listening activities)?";
    this.targetFAQZh = "如何启用 eZhishi 上的麦克风和音频功能？（适用于口语与听力练习）";

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents
    this.negativePatterns = [
      /reward/i,
      /point/i,
      /积分/,
      /奖励/,
      /login/i,
      /password/i,
      /登录/,
      /密码/,
      /assignment/i,
      /homework/i,
      /作业/,
      /progress/i,
      /进度/,
      /record/i,
      /记录/
    ];
  }

  /**
   * Normalize common typos in the query
   */
  normalizeTypos(query) {
    if (!query || typeof query !== 'string') {
      return query;
    }
    
    // Common typo corrections
    const typoMap = {
      'enabel': 'enable',
      'enabale': 'enable',
      'enble': 'enable',
      'micophone': 'microphone',
      'micrphone': 'microphone',
      'micr': 'mic',
      'audo': 'audio',
      'audoi': 'audio',
      'spekaing': 'speaking',
      'listeing': 'listening',
      'listning': 'listening'
    };
    
    let normalized = query.toLowerCase();
    for (const [typo, correct] of Object.entries(typoMap)) {
      normalized = normalized.replace(new RegExp(typo, 'gi'), correct);
    }
    
    return normalized;
  }

  /**
   * Check if query is about microphone/audio features
   */
  isMicrophoneAudioQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    // Normalize typos first
    const normalizedQuery = this.normalizeTypos(query);
    const queryLower = normalizedQuery.toLowerCase().trim();
    
    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower) && 
      !queryLower.includes('microphone') && 
      !queryLower.includes('audio') &&
      !queryLower.includes('麦克风') &&
      !queryLower.includes('音频')
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for device/feature terms
    const hasDeviceTerm = this.keywords.english.deviceTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.deviceTerms.some(term =>
      query.includes(term)
    );

    // Check for feature terms
    const hasFeatureTerm = this.keywords.english.featureTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.featureTerms.some(term =>
      query.includes(term)
    );

    // Check for action terms
    const hasActionTerm = this.keywords.english.actionTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.actionTerms.some(term =>
      query.includes(term)
    );

    // Check for context terms (speaking/listening)
    const hasContextTerm = this.keywords.english.contextTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.contextTerms.some(term =>
      query.includes(term)
    );

    // Core patterns:
    // 1. (microphone OR audio) AND (enable/turn on/activate/etc)
    const corePattern = (hasDeviceTerm || hasFeatureTerm) && hasActionTerm;
    
    // 2. speaking/listening AND (microphone OR audio)
    const contextPattern = hasContextTerm && (hasDeviceTerm || hasFeatureTerm);
    
    // 3. eOral related queries
    const eOralPattern = queryLower.includes('eoral') || queryLower.includes('oral');
    
    // 4. Browser settings + microphone/audio
    const browserPattern = (queryLower.includes('browser') || queryLower.includes('浏览器')) && 
                          (hasDeviceTerm || hasFeatureTerm);
    
    // 5. Permission + microphone/audio
    const permissionPattern = (queryLower.includes('permission') || queryLower.includes('权限')) && 
                             (hasDeviceTerm || hasFeatureTerm);

    // Chinese patterns
    const chineseDevicePattern = this.keywords.chinese.deviceTerms.some(term => query.includes(term));
    const chineseActionPattern = this.keywords.chinese.actionTerms.some(term => query.includes(term));
    const chineseContextPattern = this.keywords.chinese.contextTerms.some(term => query.includes(term));
    const chinesePattern = (chineseDevicePattern || chineseContextPattern) && chineseActionPattern;

    // Very short queries with key terms
    const shortPattern = (
      (queryLower.includes('microphone') || queryLower.includes('audio') || queryLower.includes('mic')) &&
      (queryLower.includes('enable') || queryLower.includes('turn on') || queryLower.includes('activate') || 
       queryLower.includes('allow') || queryLower.includes('permission') || queryLower.includes('not working') ||
       queryLower.includes('fix') || queryLower.includes('working'))
    );

    // "not working" + microphone/audio
    const notWorkingPattern = (
      (queryLower.includes('not working') || queryLower.includes('doesn\'t work') || 
       queryLower.includes('not work') || queryLower.includes('无法使用') || 
       queryLower.includes('不工作') || queryLower.includes('不能用')) &&
      (hasDeviceTerm || hasFeatureTerm)
    );

    if (corePattern || contextPattern || eOralPattern || browserPattern || permissionPattern || 
        chinesePattern || shortPattern || notWorkingPattern) {
      console.log('🎯 Microphone/Audio Matcher: Microphone/audio query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for microphone/audio queries
   */
  findMatch(query, faqs) {
    // Normalize typos before checking
    const normalizedQuery = this.normalizeTypos(query);
    if (!this.isMicrophoneAudioQuery(normalizedQuery)) {
      return null;
    }

    console.log('🎯 Enhanced Microphone/Audio Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ || faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Microphone/Audio FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_microphone_audio_match',
          reason: 'Microphone/audio query detected'
        };
      }

      // Check by question content
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isMicrophoneAudioFAQ = (
        (faqLower.includes('microphone') && faqLower.includes('audio')) ||
        (faqLower.includes('enable') && (faqLower.includes('microphone') || faqLower.includes('audio'))) ||
        (faqZh.includes('麦克风') && faqZh.includes('音频')) ||
        (faqZh.includes('启用') && (faqZh.includes('麦克风') || faqZh.includes('音频')))
      );

      if (isMicrophoneAudioFAQ) {
        console.log(`✅ Microphone/Audio FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_microphone_audio_match',
          reason: 'Microphone/audio FAQ pattern matched'
        };
      }

      // Check answer content for microphone/audio context - be very specific
      // The correct FAQ should have "Microphone Access" and "Audio Playback" sections
      // OR have "speaking (eOral)" and "listening" together with browser instructions
      if (faq.answer && 
          ((faq.answer.includes('Microphone Access') && faq.answer.includes('Audio Playback')) ||
           (faq.answer.includes('speaking (eOral)') && faq.answer.includes('listening') && 
            (faq.answer.includes('Chrome') || faq.answer.includes('Safari') || faq.answer.includes('Edge'))) ||
           (faq.answer.includes('padlock icon') && faq.answer.includes('Microphone')) ||
           (faq.answer.includes('Settings > Websites > Microphone')))) {
        console.log(`✅ Microphone/Audio FAQ matched by answer content: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.97,
          matchType: 'enhanced_microphone_audio_match',
          reason: 'Microphone/audio FAQ identified by answer content'
        };
      }
    }

    console.log('⚠️ Microphone/audio query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
    let score = 0;

    // Exact match bonus
    if (queryLower === faqLower) {
      score += 50;
    }

    // Device/feature keyword match
    if (this.keywords.english.deviceTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 30;
    }

    // Action keyword match
    if (this.keywords.english.actionTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Context keyword match (speaking/listening)
    if (this.keywords.english.contextTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 15;
    }

    // Convert to confidence (0-1)
    return Math.min(score / 50, 1.0);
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
      
      console.log(`🎯 Microphone/Audio Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isMicrophoneAudioQuery(query);
  }
}

