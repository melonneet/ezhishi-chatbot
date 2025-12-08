/**
 * Enhanced Unable to Record Voice for Oral Questions Matcher
 * 
 * Specialized matcher for "I'm unable to record my voice for the oral questions. What can I do?" FAQ
 * Handles queries about recording issues, voice recording problems, and oral question recording failures
 */

export default class EnhancedUnableToRecordVoiceMatcher {
  constructor() {
    // Recording and voice related keywords and patterns
    this.keywords = {
      english: {
        recordingTerms: [
          'record',
          'recording',
          'recored',
          'recorde',
          'recorded',
          'records',
          'upload',
          'uploading',
          'upload voice',
          'upload audio',
          'upload sound',
          "can't upload",
          'cannot upload',
          'unable to upload'
        ],
        voiceTerms: [
          'voice',
          'voise',
          'voices',
          'my voice',
          'voice recording',
          'recording voice',
          'record voice',
          'record my voice',
          'upload voice',
          'upload audio',
          'upload sound'
        ],
        unableTerms: [
          'unable',
          "can't",
          'cannot',
          'cant',
          'can not',
          'not able',
          "doesn't work",
          'doesnt work',
          'dont work',
          "don't work",
          'not working',
          'not work',
          'not working',
          'trouble',
          'having trouble',
          'have trouble',
          'problem',
          'problems',
          'issue',
          'issues',
          'fail',
          'failed',
          'failing',
          'failure'
        ],
        oralTerms: [
          'oral',
          'orla',
          'orall',
          'oral question',
          'oral questions',
          'oral practice',
          'eoral',
          'e-oral',
          'eorall'
        ],
        questionTerms: [
          'question',
          'questions',
          'questons',
          'queston',
          'what',
          'what can',
          'what should',
          'what to do',
          'how',
          'how to',
          'how do',
          'how can',
          'help',
          'fix',
          'fixing'
        ]
      },
      chinese: {
        recordingTerms: [
          '录音',
          '录制',
          '录',
          '录音功能',
          '录音不了',
          '录不了音',
          '不能录音',
          '无法录音',
          '不能录',
          '录不到',
          '录不成',
          '完成录音',
          '上传',
          '上传声音',
          '上传语音',
          '上传录音',
          '不能上传',
          '无法上传',
          '不可以上传'
        ],
        voiceTerms: [
          '声音',
          '语音',
          '我的声音',
          '声音录制',
          '语音录制',
          '录音',
          '录声音',
          '上传声音',
          '上传语音',
          '上传录音'
        ],
        unableTerms: [
          '无法',
          '不能',
          '不可以',
          '不行',
          '不工作',
          '不能用',
          '无法使用',
          '有问题',
          '出问题',
          '故障',
          '失败',
          '不了'
        ],
        oralTerms: [
          '口试',
          '口试题',
          '口试问题',
          '口试题目',
          '口语',
          '口语练习',
          '口语问题'
        ],
        questionTerms: [
          '问题',
          '题目',
          '怎么办',
          '如何',
          '怎么',
          '怎样',
          '帮助',
          '修复',
          '请问'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "I'm unable to record my voice for the oral questions. What can I do?";
    this.targetFAQZh = "口试问题我不可以完成录音，请问怎么办？";

    // Negative patterns that should NOT match this matcher
    // These patterns indicate other intents
    this.negativePatterns = [
      /reward/i,
      /point/i,
      /积分/,
      /奖励/,
      /enable.*microphone/i,
      /enable.*audio/i,
      /turn on.*microphone/i,
      /turn on.*audio/i,
      /activate.*microphone/i,
      /激活.*麦克风/,
      /启用.*麦克风/,
      /learning record/i,
      /学习记录/,
      /progress tracking/i,
      /进度追踪/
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
      'recored': 'record',
      'recorde': 'record',
      'voise': 'voice',
      'orla': 'oral',
      'orall': 'oral',
      'questons': 'questions',
      'queston': 'question',
      'cant': "can't",
      'dont': "don't",
      'doesnt': "doesn't"
    };
    
    let normalized = query.toLowerCase();
    for (const [typo, correct] of Object.entries(typoMap)) {
      normalized = normalized.replace(new RegExp(`\\b${typo}\\b`, 'gi'), correct);
    }
    
    return normalized;
  }

  /**
   * Check if query is about unable to record voice for oral questions
   */
  isUnableToRecordVoiceQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    // Normalize typos first
    const normalizedQuery = this.normalizeTypos(query);
    const queryLower = normalizedQuery.toLowerCase().trim();
    const originalQuery = query;
    
    // Check for negative patterns first - exclude queries about enabling features
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check for recording terms
    const hasRecordingTerm = this.keywords.english.recordingTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.recordingTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for voice terms
    const hasVoiceTerm = this.keywords.english.voiceTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.voiceTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for unable/problem terms
    const hasUnableTerm = this.keywords.english.unableTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.unableTerms.some(term =>
      originalQuery.includes(term)
    );

    // Check for oral terms
    const hasOralTerm = this.keywords.english.oralTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.oralTerms.some(term =>
      originalQuery.includes(term)
    );

    // Core patterns:
    // 1. (unable/can't/cannot) + (record) + (voice) + (oral)
    const corePattern1 = hasUnableTerm && hasRecordingTerm && (hasVoiceTerm || hasOralTerm);
    
    // 2. (record) + (voice) + (oral) + (not working/problem)
    const corePattern2 = hasRecordingTerm && hasVoiceTerm && hasOralTerm && hasUnableTerm;
    
    // 3. (recording) + (not working/doesn't work) + (oral)
    const recordingProblemPattern = hasRecordingTerm && hasUnableTerm && hasOralTerm;
    
    // 4. (voice recording) + (oral) + (problem/unable)
    const voiceRecordingPattern = (hasVoiceTerm || hasRecordingTerm) && hasOralTerm && hasUnableTerm;
    
    // 5. (oral) + (recording/record) + (unable/problem)
    const oralRecordingPattern = hasOralTerm && hasRecordingTerm && hasUnableTerm;
    
    // 6. (can't record) + (voice) + (oral)
    const cantRecordPattern = (queryLower.includes("can't") || queryLower.includes('cannot') || 
                               queryLower.includes('cant') || queryLower.includes('unable')) &&
                              hasRecordingTerm && (hasVoiceTerm || hasOralTerm);
    
    // 7. (trouble/having trouble) + (recording/record) + (voice) + (oral)
    const troublePattern = (queryLower.includes('trouble') || queryLower.includes('problem')) &&
                          hasRecordingTerm && (hasVoiceTerm || hasOralTerm);
    
    // 8. (unable/cannot) + (upload) + (voice/audio/sound) - for upload issues
    const uploadPattern = hasUnableTerm && hasRecordingTerm && hasVoiceTerm;
    
    // 9. (upload) + (voice/audio) + (not working/problem) - for upload issues
    const uploadProblemPattern = hasRecordingTerm && hasVoiceTerm && hasUnableTerm;
    
    // Chinese patterns
    const chineseRecordingPattern = this.keywords.chinese.recordingTerms.some(term => originalQuery.includes(term));
    const chineseOralPattern = this.keywords.chinese.oralTerms.some(term => originalQuery.includes(term));
    const chineseUnablePattern = this.keywords.chinese.unableTerms.some(term => originalQuery.includes(term));
    const chinesePattern = (chineseRecordingPattern || chineseOralPattern) && chineseUnablePattern;
    
    // Chinese upload pattern - (不可以/不能/无法) + (上传) + (声音/语音)
    const chineseUploadPattern = chineseUnablePattern && 
                                 (originalQuery.includes('上传') || originalQuery.includes('上传声音') || originalQuery.includes('上传语音')) &&
                                 (originalQuery.includes('声音') || originalQuery.includes('语音'));

    // Very short queries with key terms
    const shortPattern = (
      (hasRecordingTerm || hasVoiceTerm) && 
      (hasOralTerm || queryLower.includes('oral')) && 
      (hasUnableTerm || queryLower.includes("can't") || queryLower.includes('cannot') || queryLower.includes('unable'))
    );

    // Exact phrase matches
    const exactPhrasePattern = (
      queryLower.includes('unable to record') ||
      queryLower.includes("can't record") ||
      queryLower.includes('cannot record') ||
      queryLower.includes('not able to record') ||
      queryLower.includes('recording not working') ||
      queryLower.includes("recording doesn't work") ||
      queryLower.includes('voice recording') && hasOralTerm ||
      queryLower.includes('record voice') && hasOralTerm ||
      queryLower.includes("can't upload") ||
      queryLower.includes('cannot upload') ||
      queryLower.includes('unable to upload') ||
      originalQuery.includes('不可以上传') ||
      originalQuery.includes('不能上传') ||
      originalQuery.includes('无法上传')
    );

    // Mixed patterns - recording + oral + problem indicator
    const mixedPattern = (
      (hasRecordingTerm || hasVoiceTerm) && 
      hasOralTerm && 
      (hasUnableTerm || queryLower.includes('help') || queryLower.includes('fix') || 
       queryLower.includes('what') || queryLower.includes('how'))
    );

    if (corePattern1 || corePattern2 || recordingProblemPattern || voiceRecordingPattern || 
        oralRecordingPattern || cantRecordPattern || troublePattern || uploadPattern || 
        uploadProblemPattern || chinesePattern || chineseUploadPattern || shortPattern || 
        exactPhrasePattern || mixedPattern) {
      console.log('🎯 Unable to Record Voice Matcher: Query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for unable to record voice queries
   */
  findMatch(query, faqs) {
    // Normalize typos before checking
    const normalizedQuery = this.normalizeTypos(query);
    if (!this.isUnableToRecordVoiceQuery(normalizedQuery)) {
      return null;
    }

    console.log('🎯 Enhanced Unable to Record Voice Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match
      if (faq.questionEn === this.targetFAQ || faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Unable to Record Voice FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_unable_to_record_voice_match',
          reason: 'Unable to record voice query detected'
        };
      }

      // Check by question content
      const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
      const faqZh = faq.questionZh || '';
      
      const isUnableToRecordVoiceFAQ = (
        (faqLower.includes('unable to record') && faqLower.includes('voice') && faqLower.includes('oral')) ||
        (faqLower.includes('record') && faqLower.includes('voice') && faqLower.includes('oral questions')) ||
        (faqZh.includes('录音') && faqZh.includes('口试问题')) ||
        (faqZh.includes('不能') && faqZh.includes('录音') && faqZh.includes('口试')) ||
        (faqZh.includes('无法') && faqZh.includes('录音') && faqZh.includes('口试'))
      );

      if (isUnableToRecordVoiceFAQ) {
        console.log(`✅ Unable to Record Voice FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_unable_to_record_voice_match',
          reason: 'Unable to record voice FAQ pattern matched'
        };
      }

      // Check answer content for browser settings and microphone context
      // The correct FAQ answer says: "Please check your browser settings and ensure that your microphone is enabled."
      if (faq.answer && 
          ((faq.answer.includes('browser settings') && faq.answer.includes('microphone is enabled')) ||
           (faq.answer.includes('浏览器设置') && faq.answer.includes('麦克风')))) {
        // Make sure it's not the enable microphone FAQ (which has more detailed instructions)
        if (!faq.answer.includes('Microphone Access') && 
            !faq.answer.includes('Audio Playback') &&
            !faq.answer.includes('Chrome') &&
            !faq.answer.includes('Safari') &&
            !faq.answer.includes('Edge')) {
          console.log(`✅ Unable to Record Voice FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_unable_to_record_voice_match',
            reason: 'Unable to record voice FAQ identified by answer content'
          };
        }
      }
    }

    console.log('⚠️ Unable to record voice query detected but no specific FAQ found');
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

    // Key phrase matches
    if (queryLower.includes('unable to record') && faqLower.includes('unable to record')) {
      score += 40;
    }

    if (queryLower.includes('record') && queryLower.includes('voice') && 
        queryLower.includes('oral') && faqLower.includes('record') && 
        faqLower.includes('voice') && faqLower.includes('oral')) {
      score += 35;
    }

    // Recording keyword match
    if (this.keywords.english.recordingTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 25;
    }

    // Voice keyword match
    if (this.keywords.english.voiceTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Oral keyword match
    if (this.keywords.english.oralTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Unable/problem keyword match
    if (this.keywords.english.unableTerms.some(term => 
      queryLower.includes(term)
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
      
      console.log(`🎯 Unable to Record Voice Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isUnableToRecordVoiceQuery(query);
  }
}

