/**
 * Enhanced Curriculum Alignment Matcher
 * 
 * Specialized matcher for "How does eZhishi align with school curricula?" FAQ
 * Handles queries about curriculum alignment, syllabus matching, MOE alignment, etc.
 */

export default class EnhancedCurriculumAlignmentMatcher {
  constructor() {
    // Curriculum alignment related keywords and patterns
    this.alignmentKeywords = {
      english: {
        alignmentTerms: [
          'align',
          'aligned',
          'alignment',
          'aligns',
          'aligning',
          'match',
          'matched',
          'matches',
          'matching',
          'follow',
          'follows',
          'followed',
          'following',
          'based on',
          'based',
          'connect',
          'connects',
          'connected',
          'connecting',
          'relate',
          'relates',
          'related',
          'relating',
          'link',
          'links',
          'linked',
          'linking',
          'tied',
          'ties',
          'correspond',
          'corresponds',
          'corresponding'
        ],
        curriculumTerms: [
          'curriculum',
          'curricula',
          'syllabus',
          'syllabi',
          'program',
          'programs',
          'course',
          'courses',
          'standards',
          'standard',
          'requirements',
          'requirement',
          'framework',
          'frameworks',
          'content',
          'contents',
          'materials',
          'material',
          'lessons',
          'lesson',
          'topics',
          'topic'
        ],
        schoolTerms: [
          'school',
          'schools',
          'moe',
          'singapore',
          'educational',
          'education',
          'academic',
          'primary',
          'secondary'
        ],
        textbookTerms: [
          'huanle huoban',
          'huan le huoban',
          'huanle',
          'huoban',
          'textbook',
          'textbooks',
          'book',
          'books'
        ],
        supportTerms: [
          'support',
          'supports',
          'supported',
          'cover',
          'covers',
          'covered',
          'covering',
          'use',
          'uses',
          'used',
          'using',
          'help',
          'helps',
          'helped',
          'helping',
          'design',
          'designed',
          'designs',
          'designing'
        ],
        questionTerms: [
          'how',
          'what',
          'does',
          'do',
          'is',
          'are',
          'can',
          'will',
          'would'
        ]
      },
      chinese: {
        alignmentTerms: [
          '一致',
          '对齐',
          '对齐',
          '匹配',
          '遵循',
          '遵循',
          '基于',
          '连接',
          '相关',
          '对应'
        ],
        curriculumTerms: [
          '课程',
          '课程大纲',
          '课程表',
          '教学大纲',
          '大纲',
          '标准',
          '要求',
          '框架',
          '内容',
          '材料',
          '课程',
          '课',
          '题目',
          '主题'
        ],
        schoolTerms: [
          '学校',
          '教育',
          'moe',
          '新加坡',
          '小学',
          '中学',
          '学术'
        ],
        textbookTerms: [
          '欢乐伙伴',
          '教科书',
          '课本',
          '教材',
          '书'
        ],
        supportTerms: [
          '支持',
          '覆盖',
          '使用',
          '帮助',
          '设计'
        ],
        questionTerms: [
          '如何',
          '怎么',
          '怎样',
          '什么',
          '是否',
          '有没有'
        ],
        specificPhrases: [
          '课程一致',
          '课程对齐',
          '学校课程',
          'moe课程',
          '课程大纲',
          '教学大纲',
          '是否与学校课程一致',
          '是否遵循学校课程',
          '是否与moe课程一致',
          '与学校课程',
          '和学校课程',
          '学校标准',
          '课程匹配'
        ]
      }
    };

    // Target FAQ
    this.targetFAQ = "How does eZhishi align with school curricula?";
    this.targetFAQZh = "eZhishi 如何与学校课程大纲保持一致？";

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /how\s+does\s+ezhishi\s+align\s+with\s+school\s+curricul/i,
      /does\s+ezhishi\s+align\s+with\s+school\s+curricul/i,
      /is\s+ezhishi\s+aligned\s+with\s+school\s+curricul/i,
      /how\s+is\s+ezhishi\s+aligned\s+with\s+school\s+curricul/i,
      /ezhishi.*align.*school.*curricul/i,
      /ezhishi.*aligned.*school.*curricul/i,
      /school.*curricul.*align.*ezhishi/i,
      /curricul.*align.*ezhishi/i,
      /does\s+ezhishi\s+follow\s+(the\s+)?school\s+curricul/i,
      /does\s+ezhishi\s+match\s+(the\s+)?school\s+(curricul|syllabus)/i,
      /does\s+ezhishi\s+support\s+(the\s+)?school\s+curricul/i,
      /does\s+ezhishi\s+cover\s+(the\s+)?school\s+curricul/i,
      /how\s+does\s+ezhishi\s+(relate|connect)\s+to\s+school\s+curricul/i,
      /is\s+ezhishi\s+based\s+on\s+school\s+curricul/i,
      /ezhishi.*(follow|match|support|cover|relate|connect).*curricul/i,
      /ezhishi.*(follow|match|support|cover|relate|connect).*syllabus/i,
      /does\s+ezhishi\s+use\s+(school\s+)?curriculum\s+(material|materials|content)/i,
      /ezhishi.*use.*curriculum.*material/i
    ];

    // Negative patterns that should NOT match this matcher
    this.negativePatterns = [
      /how\s+to\s+change/i,
      /how\s+do\s+i\s+change/i,
      /change\s+curriculum/i,
      /update\s+curriculum/i,
      /modify\s+curriculum/i,
      /curriculum\s+settings/i,
      // Audio download queries (should use Etutorstar audio download matcher)
      /(?:download|下载|下載|添加|传输|傳輸).*(?:audio|音频|音頻|音档|音檔|sound|声音|聲音).*(?:to|到|for|进|進).*(?:etutorstar|learning pen|pen|点读笔|點讀筆|笔|筆)/i,
      /(?:点读笔|點讀筆|笔|筆|etutorstar|learning pen).*(?:download|下载|下載|添加|传输|傳輸).*(?:audio|音频|音頻|音档|音檔|sound|声音|聲音)/i,
      /(?:如何|怎样|怎樣|怎么|怎麼|哪里|哪裡).*(?:下载|下載|添加|传输|傳輸).*(?:音频|音頻|音档|音檔|声音|聲音).*(?:到|进|進).*(?:点读笔|點讀筆|笔|筆|etutorstar|learning pen)/i
    ];
  }

  /**
   * Check if query is about curriculum alignment
   */
  isCurriculumAlignmentQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ');

    // Check for negative patterns first
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check exact patterns (most reliable)
    const matchesExactPattern = this.exactPatterns.some(pattern => 
      pattern.test(normalizedQuery)
    );

    if (matchesExactPattern) {
      return true;
    }

    // Check for eZhishi mention (usually required, but lenient for curriculum-focused queries)
    const mentionsEzhishi = /ezhishi|ezhi\s*shi|知识网/i.test(query);
    
    // Check for Chinese exact match patterns
    const chinesePatterns = [
      /ezhishi.*课程大纲/i,
      /课程大纲.*ezhishi/i,
      /是否与学校课程一致/i,
      /是否遵循学校课程/i,
      /是否与moe课程一致/i,
      /与学校课程一致/i,
      /和学校课程一致/i,
      /学校课程.*一致/i,
      /课程.*对齐/i,
      /课程.*匹配/i,
      /课程大纲.*保持一致/i,
      /eZhishi.*如何.*课程/i
    ];

    const matchesChinesePattern = chinesePatterns.some(pattern => pattern.test(query));

    if (matchesChinesePattern) {
      return true;
    }

    // Check for alignment term + curriculum term combination
    const hasAlignmentTerm = this.alignmentKeywords.english.alignmentTerms.some(term =>
      queryLower.includes(term)
    ) || this.alignmentKeywords.chinese.alignmentTerms.some(term =>
      query.includes(term)
    );

    const hasCurriculumTerm = this.alignmentKeywords.english.curriculumTerms.some(term =>
      queryLower.includes(term)
    ) || this.alignmentKeywords.chinese.curriculumTerms.some(term =>
      query.includes(term)
    );

    // Check for school/MOE/textbook terms
    const hasSchoolTerm = this.alignmentKeywords.english.schoolTerms.some(term =>
      queryLower.includes(term)
    ) || this.alignmentKeywords.chinese.schoolTerms.some(term =>
      query.includes(term)
    );

    const hasTextbookTerm = this.alignmentKeywords.english.textbookTerms.some(term =>
      queryLower.includes(term)
    ) || this.alignmentKeywords.chinese.textbookTerms.some(term =>
      query.includes(term)
    );

    // Check for support/cover/use terms with curriculum
    const hasSupportTerm = this.alignmentKeywords.english.supportTerms.some(term =>
      queryLower.includes(term)
    ) || this.alignmentKeywords.chinese.supportTerms.some(term =>
      query.includes(term)
    );

    // Key combinations that indicate curriculum alignment query
    // Pattern 1: Alignment verb + curriculum/syllabus
    const hasAlignmentCurriculumPattern = (
      hasAlignmentTerm && hasCurriculumTerm
    );

    // Pattern 2: eZhishi + alignment + school curriculum (or curriculum alignment keywords without eZhishi)
    const hasEzhishiAlignmentPattern = (
      (mentionsEzhishi || queryLower.includes('curriculum alignment') || 
       queryLower.includes('curriculum') && queryLower.includes('alignment')) && 
      (hasAlignmentTerm || queryLower.includes('align') || queryLower.includes('aligned')) && 
      (hasCurriculumTerm || hasSchoolTerm || queryLower.includes('curriculum') || 
       queryLower.includes('syllabus'))
    );

    // Pattern 3: eZhishi + follow/match + curriculum/syllabus (more lenient)
    // Special handling for "use curriculum materials" - should match curriculum alignment
    const hasCurriculumMaterialsPattern = (
      queryLower.includes('use') &&
      (queryLower.includes('curriculum material') || queryLower.includes('curriculum content') ||
       queryLower.includes('school curriculum material') || queryLower.includes('curriculum resources'))
    );
    
    const hasFollowMatchPattern = (
      (mentionsEzhishi || queryLower.includes('ezhishi') || hasCurriculumMaterialsPattern) &&
      (queryLower.includes('follow') || queryLower.includes('match') || 
       queryLower.includes('support') || queryLower.includes('cover') ||
       queryLower.includes('based on') || queryLower.includes('based') ||
       queryLower.includes('connect') || queryLower.includes('relate') ||
       (queryLower.includes('use') && (hasCurriculumTerm || queryLower.includes('curriculum material') ||
        queryLower.includes('curriculum content'))) ||
       queryLower.includes('help') || queryLower.includes('design')) &&
      (hasCurriculumTerm || hasSchoolTerm || queryLower.includes('curriculum') ||
       queryLower.includes('syllabus') || queryLower.includes('standard') ||
       queryLower.includes('requirement') || queryLower.includes('material'))
    );

    // Pattern 4: MOE/Singapore/School + curriculum/syllabus alignment
    const hasMOEAlignmentPattern = (
      (hasSchoolTerm || queryLower.includes('moe') || queryLower.includes('singapore')) &&
      hasAlignmentTerm &&
      (hasCurriculumTerm || queryLower.includes('syllabus'))
    );

    // Pattern 5: Huanle Huoban mentions (strong indicator)
    const hasHuanleHuobanPattern = (
      hasTextbookTerm && (hasAlignmentTerm || hasCurriculumTerm || mentionsEzhishi)
    );

    // Pattern 6: Questions about school curriculum/syllabus matching (more lenient)
    // Special case: "use curriculum materials" means alignment, not resource usage
    const isUseCurriculumMaterials = (
      queryLower.includes('use') &&
      (queryLower.includes('curriculum material') || queryLower.includes('curriculum content') ||
       queryLower.includes('school curriculum material') || (queryLower.includes('curriculum') && 
       (queryLower.includes('material') || queryLower.includes('content'))))
    );
    
    const hasSchoolCurriculumQuestionPattern = (
      (queryLower.includes('does') || queryLower.includes('is') || queryLower.includes('how') ||
       queryLower.includes('can') || queryLower.includes('will') || queryLower.startsWith('does') ||
       queryLower.startsWith('is') || queryLower.startsWith('how')) &&
      (mentionsEzhishi || queryLower.includes('ezhishi')) &&
      (hasCurriculumTerm || hasSchoolTerm || queryLower.includes('curriculum') ||
       queryLower.includes('curricula') || queryLower.includes('syllabus') ||
       queryLower.includes('school') || queryLower.includes('moe') ||
       queryLower.includes('standards') || queryLower.includes('requirements') ||
       queryLower.includes('lessons') || queryLower.includes('topics')) &&
      (hasAlignmentTerm || hasSupportTerm || queryLower.includes('match') || 
       queryLower.includes('follow') || queryLower.includes('cover') ||
       queryLower.includes('support') || queryLower.includes('based') ||
       queryLower.includes('help') || queryLower.includes('design') ||
       queryLower.includes('aligned') || queryLower.includes('align') ||
       queryLower.includes('connect') || queryLower.includes('relate') ||
       queryLower.includes('tied') || queryLower.includes('linked') ||
       isUseCurriculumMaterials)
    );

    // Pattern 7: Short keyword queries (more comprehensive)
    const shortKeywordPatterns = [
      /curriculum\s+alignment\s+ezhishi/i,
      /ezhishi\s+curriculum\s+alignment/i,
      /ezhishi\s+school\s+curriculum/i,
      /ezhishi\s+moe/i,
      /ezhishi\s+syllabus/i,
      /ezhishi\s+curriculum/i,
      /curriculum\s+ezhishi/i,
      /syllabus\s+ezhishi/i,
      /school\s+curriculum\s+ezhishi/i,
      /moe\s+curriculum\s+ezhishi/i,
      /huanle\s+huoban/i,
      /aligned\s+curriculum/i,
      /align\s+curriculum/i,
      /match\s+curriculum/i,
      /follow\s+curriculum/i,
      /school\s+standards/i,
      /school\s+requirements/i,
      /curriculum\s+alignment/i,
      /school\s+curriculum/i,
      /moe\s+curriculum/i,
      /curriculum\s+align/i,
      /align.*curriculum/i,
      /curriculum.*align/i,
      /syllabus.*align/i,
      /align.*syllabus/i,
      /curriculum.*match/i,
      /match.*curriculum/i,
      /curriculum.*follow/i,
      /follow.*curriculum/i
    ];

    const matchesShortPattern = shortKeywordPatterns.some(pattern => 
      pattern.test(normalizedQuery)
    );

    // Pattern 8: Questions about content matching school learning
    const hasContentSchoolMatchPattern = (
      (queryLower.includes('content') || queryLower.includes('material') || 
       queryLower.includes('resource')) &&
      mentionsEzhishi &&
      (hasAlignmentTerm || queryLower.includes('match') || queryLower.includes('align')) &&
      (queryLower.includes('school') || queryLower.includes('child learns') || 
       queryLower.includes('my child') || queryLower.includes('student'))
    );

    // Pattern 9: Questions about covering same topics
    const hasCoverSameTopicsPattern = (
      (queryLower.includes('cover') || queryLower.includes('same') || 
       queryLower.includes('topic')) &&
      mentionsEzhishi &&
      (queryLower.includes('school') || hasCurriculumTerm)
    );

    // Pattern 10: Questions about standards/requirements
    const hasStandardsPattern = (
      (queryLower.includes('standard') || queryLower.includes('requirement')) &&
      mentionsEzhishi &&
      (queryLower.includes('school') || hasCurriculumTerm)
    );

    // Special case: "use curriculum materials" should match curriculum alignment
    if (hasCurriculumMaterialsPattern && (mentionsEzhishi || queryLower.includes('ezhishi'))) {
      return true;
    }
    
    // Return true if any pattern matches
    return (
      hasAlignmentCurriculumPattern ||
      hasEzhishiAlignmentPattern ||
      hasFollowMatchPattern ||
      hasMOEAlignmentPattern ||
      hasHuanleHuobanPattern ||
      hasSchoolCurriculumQuestionPattern ||
      matchesShortPattern ||
      hasContentSchoolMatchPattern ||
      hasCoverSameTopicsPattern ||
      hasStandardsPattern ||
      matchesChinesePattern ||
      hasCurriculumMaterialsPattern
    );
  }

  /**
   * Find matching FAQ for curriculum alignment queries
   */
  findMatch(query, faqs) {
    if (!this.isCurriculumAlignmentQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Curriculum Alignment Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Curriculum Alignment FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_curriculum_alignment_match',
          reason: 'Curriculum alignment query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about curriculum alignment
      const isCurriculumAlignmentFAQ = (
        (faqLower.includes('align') && (faqLower.includes('curricul') || faqLower.includes('syllabus'))) ||
        (faqLower.includes('curricul') && (faqLower.includes('align') || faqLower.includes('match'))) ||
        (faqZh.includes('课程大纲') && (faqZh.includes('一致') || faqZh.includes('对齐'))) ||
        (faqZh.includes('课程') && faqZh.includes('一致'))
      );

      if (isCurriculumAlignmentFAQ) {
        console.log(`✅ Curriculum Alignment FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_curriculum_alignment_match',
          reason: 'Curriculum alignment FAQ pattern matched'
        };
      }

      // Check answer content for curriculum alignment indicators
      if (faq.answer && 
          (faq.answer.includes('Singapore MOE') || faq.answer.includes('MOE')) &&
          (faq.answer.includes('Huanle Huoban') || faq.answer.includes('HuanleHuoban')) &&
          (faq.answer.includes('aligned') || faq.answer.includes('align') || 
           faq.answer.includes('curriculum') || faq.answer.includes('syllabus'))) {
        // Double-check it's the right FAQ
        if (faqLower.includes('align') || faqLower.includes('curricul') || faqZh.includes('课程')) {
          console.log(`✅ Curriculum Alignment FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_curriculum_alignment_match',
            reason: 'Curriculum alignment FAQ identified by answer content'
          };
        }
      }
    }

    console.log('⚠️ Curriculum alignment query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = (faq.questionEn || '').toLowerCase();
    let score = 0;

    // Exact match bonus
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').trim();
    const normalizedFAQ = faqLower.replace(/[.,!?;:]/g, '').trim();
    
    if (normalizedQuery === normalizedFAQ) {
      score += 50;
    }

    // Alignment keyword match
    if (this.alignmentKeywords.english.alignmentTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Curriculum keyword match
    if (this.alignmentKeywords.english.curriculumTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 20;
    }

    // MOE/School mention bonus
    if (queryLower.includes('moe') || queryLower.includes('singapore') || queryLower.includes('school')) {
      score += 15;
    }

    // Huanle Huoban mention bonus (very specific)
    if (queryLower.includes('huanle') || queryLower.includes('huoban')) {
      score += 25;
    }

    // eZhishi mention bonus
    if (/ezhishi|ezhi\s*shi/i.test(queryLower)) {
      score += 10;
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
      
      console.log(`🎯 Curriculum Alignment Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isCurriculumAlignmentQuery(query);
  }
}

