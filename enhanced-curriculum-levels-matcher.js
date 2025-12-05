/**
 * Enhanced Curriculum Levels Matcher
 * 
 * Specialized matcher for "Which curriculum levels or subjects does eZhishi cover?" FAQ
 * Handles queries about curriculum levels, grade levels, subjects, Primary 1-6, etc.
 * 
 * This matcher MUST run BEFORE curriculum alignment matcher to avoid confusion.
 */

export default class EnhancedCurriculumLevelsMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "Which curriculum levels or subjects does eZhishi cover?";
    this.targetFAQZh = "eZhishi 涵盖哪些年级或课程内容？";

    // Curriculum levels related keywords
    this.levelsKeywords = {
      english: {
        // Level/grade terms
        levelTerms: [
          'level',
          'levels',
          'grade',
          'grades',
          'year level',
          'year levels',
          'curriculum level',
          'curriculum levels',
          'primary level',
          'primary levels',
          'school level',
          'school levels',
          'grade level',
          'grade levels'
        ],
        
        // Primary school notation
        primaryNotation: [
          'primary 1',
          'primary 2',
          'primary 3',
          'primary 4',
          'primary 5',
          'primary 6',
          'p1',
          'p2',
          'p3',
          'p4',
          'p5',
          'p6',
          'p1-p6',
          'p1 to p6',
          'p1 through p6',
          'primary 1 to primary 6',
          'primary 1-6',
          'primary 1 through primary 6'
        ],
        
        // Subject terms
        subjectTerms: [
          'subject',
          'subjects',
          'course',
          'courses'
        ],
        
        // Curriculum terms
        curriculumTerms: [
          'curriculum',
          'curricula',
          'syllabus',
          'syllabi',
          'program',
          'programs'
        ],
        
        // Coverage terms
        coverageTerms: [
          'cover',
          'covers',
          'covered',
          'covering',
          'support',
          'supports',
          'supported',
          'supporting',
          'offer',
          'offers',
          'offered',
          'include',
          'includes',
          'included',
          'available',
          'have',
          'has',
          'provide',
          'provides'
        ],
        
        // School level terms
        schoolTerms: [
          'primary school',
          'primary',
          'secondary school',
          'secondary',
          'elementary',
          'lower primary',
          'upper primary'
        ],
        
        // Question terms
        questionTerms: [
          'which',
          'what',
          'does',
          'do',
          'is',
          'are',
          'can'
        ]
      },
      
      chinese: {
        // Grade/level terms
        gradeTerms: [
          '年级',
          '课程',
          '级别',
          '程度'
        ],
        
        // Primary school notation (Chinese)
        primaryNotation: [
          '小一',
          '小二',
          '小三',
          '小四',
          '小五',
          '小六',
          'p1',
          'p2',
          'p3',
          'p4',
          'p5',
          'p6',
          'p1到p6',
          'p1-p6',
          '一年级',
          '二年级',
          '三年级',
          '四年级',
          '五年级',
          '六年级'
        ],
        
        // Coverage terms
        coverageTerms: [
          '涵盖',
          '覆盖',
          '支持',
          '提供',
          '有',
          '包括',
          '包含'
        ],
        
        // School terms
        schoolTerms: [
          '小学',
          '中学',
          '初级',
          '高级'
        ],
        
        // Question terms
        questionTerms: [
          '哪些',
          '什么',
          '哪个',
          '是否'
        ]
      }
    };

    // Exact match patterns (high priority)
    this.exactPatterns = [
      // English patterns
      /which\s+curriculum\s+levels?\s+(or\s+)?subjects?\s+does\s+ezhishi\s+cover/i,
      /what\s+curriculum\s+levels?\s+does\s+ezhishi\s+cover/i,
      /which\s+curriculum\s+does\s+ezhishi\s+cover/i,
      /what\s+levels?\s+does\s+ezhishi\s+cover/i,
      /which\s+levels?\s+are\s+covered\s+by\s+ezhishi/i,
      /what\s+curriculum\s+is\s+covered\s+by\s+ezhishi/i,
      /which\s+grade\s+levels?\s+does\s+ezhishi\s+cover/i,
      /what\s+grade\s+levels?\s+(does\s+)?ezhishi\s+cover/i,
      /what\s+grade\s+levels?\s+are\s+available\s+on\s+ezhishi/i,
      /which\s+grade\s+levels?\s+are\s+(covered|available|supported)\s+(by|on)\s+ezhishi/i,
      /which\s+year\s+levels?\s+does\s+ezhishi\s+cover/i,
      /what\s+year\s+levels?\s+are\s+supported\s+by\s+ezhishi/i,
      /what\s+subjects?\s+does\s+ezhishi\s+cover/i,
      /which\s+subjects?\s+does\s+ezhishi\s+cover/i,
      /which\s+subjects?\s+are\s+available\s+on\s+ezhishi/i,
      /what\s+subjects?\s+does\s+ezhishi\s+support/i,
      /which\s+subjects?\s+does\s+ezhishi\s+support/i,
      /which\s+subjects?\s+can\s+i\s+learn\s+on\s+ezhishi/i,
      /what\s+subjects?\s+(are|is)\s+(available|covered|supported)\s+(on|by|in)\s+ezhishi/i,
      /what\s+grades?\s+does\s+ezhishi\s+cover/i,
      /which\s+grades?\s+are\s+available\s+on\s+ezhishi/i,
      /does\s+ezhishi\s+cover\s+primary\s+school/i,
      /does\s+ezhishi\s+cover\s+secondary\s+school/i,
      /is\s+ezhishi\s+for\s+primary\s+or\s+secondary\s+school/i,
      /what\s+primary\s+school\s+levels?\s+does\s+ezhishi\s+cover/i,
      /which\s+primary\s+school\s+grades?\s+are\s+covered/i,
      /does\s+ezhishi\s+cover\s+p1\s+to\s+p6/i,
      /does\s+ezhishi\s+cover\s+p1[\s-]?to[\s-]?p6/i,
      /ezhishi.*p1.*p6|p1.*p6.*ezhishi/i,
      /does\s+ezhishi\s+have\s+content\s+for\s+all\s+primary\s+levels/i,
      /is\s+ezhishi\s+for\s+primary\s+1\s+to\s+primary\s+6/i,
      /what\s+chinese\s+curriculum\s+levels?\s+does\s+ezhishi\s+cover/i,
      /which\s+chinese\s+language\s+levels?\s+are\s+available/i,
      /what\s+chinese\s+levels?\s+does\s+ezhishi\s+support/i,
      /what\s+primary\s+levels?\s+does\s+ezhishi\s+cover/i,
      
      // Chinese patterns
      /ezhishi\s*涵盖\s*哪些\s*年级/i,
      /ezhishi\s*涵盖\s*哪些\s*课程/i,
      /ezhishi\s*覆盖\s*哪些\s*年级/i,
      /ezhishi\s*支持\s*哪些\s*年级/i,
      /ezhishi\s*有哪些\s*年级/i,
      /ezhishi\s*是\s*给\s*哪个\s*年级\s*用的/i,
      /ezhishi\s*是\s*小学\s*还是\s*中学/i,
      /ezhishi\s*涵盖\s*小学\s*哪些\s*年级/i,
      /ezhishi\s*有\s*p1\s*到\s*p6/i,
      /ezhishi\s*包含\s*哪些\s*课程\s*内容/i,
      
      // General patterns
      /curriculum\s+levels?\s+ezhishi/i,
      /ezhishi\s+curriculum/i,
      /what\s+levels/i,
      /which\s+grades/i,
      /ezhishi\s+curriculum/i
    ];

    // Negative patterns that should NOT match this matcher
    // These are about curriculum ALIGNMENT, not curriculum LEVELS
    this.negativePatterns = [
      /how\s+does\s+ezhishi\s+align/i,
      /does\s+ezhishi\s+align/i,
      /is\s+ezhishi\s+aligned/i,
      /how\s+is\s+ezhishi\s+aligned/i,
      /curriculum\s+alignment/i,
      /align.*curriculum/i,
      /curriculum.*align/i,
      /如何.*课程.*一致/i,
      /课程.*对齐/i
    ];
  }

  /**
   * Check if query is about curriculum levels/coverage
   */
  isCurriculumLevelsQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ');

    // Check for negative patterns first (curriculum alignment queries)
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check exact patterns first (most reliable)
    const matchesExactPattern = this.exactPatterns.some(pattern => 
      pattern.test(normalizedQuery) || pattern.test(query)
    );

    if (matchesExactPattern) {
      return true;
    }

    // Check for Chinese exact match patterns
    const chinesePatterns = [
      /ezhishi.*涵盖.*年级/i,
      /ezhishi.*覆盖.*年级/i,
      /ezhishi.*支持.*年级/i,
      /ezhishi.*哪些.*年级/i,
      /年级.*ezhishi/i,
      /课程.*ezhishi/i,
      /ezhishi.*课程/i
    ];

    const matchesChinesePattern = chinesePatterns.some(pattern => pattern.test(query));

    if (matchesChinesePattern) {
      return true;
    }

    // Check for eZhishi mention
    const mentionsEzhishi = /ezhishi|ezhi\s*shi|知识网/i.test(query);
    
    // Check for level/grade/subject terms (case-insensitive)
    const hasLevelTerm = this.levelsKeywords.english.levelTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.levelsKeywords.chinese.gradeTerms.some(term =>
      query.toLowerCase().includes(term)
    ) || queryLower.includes('grade') || queryLower.includes('level') || query.includes('年级');

    const hasSubjectTerm = this.levelsKeywords.english.subjectTerms.some(term =>
      queryLower.includes(term)
    );

    const hasCoverageTerm = this.levelsKeywords.english.coverageTerms.some(term =>
      queryLower.includes(term)
    ) || this.levelsKeywords.chinese.coverageTerms.some(term =>
      query.includes(term)
    );

    const hasPrimaryNotation = this.levelsKeywords.english.primaryNotation.some(term =>
      queryLower.includes(term)
    ) || this.levelsKeywords.chinese.primaryNotation.some(term =>
      query.toLowerCase().includes(term)
    );

    const hasSchoolTerm = this.levelsKeywords.english.schoolTerms.some(term =>
      queryLower.includes(term)
    ) || this.levelsKeywords.chinese.schoolTerms.some(term =>
      query.includes(term)
    );

    // Key combinations that indicate curriculum levels query
    // Pattern 1: Levels/grades + coverage
    const hasLevelCoveragePattern = (
      hasLevelTerm && hasCoverageTerm
    );

    // Pattern 2: Subjects + coverage
    const hasSubjectCoveragePattern = (
      hasSubjectTerm && hasCoverageTerm
    );

    // Pattern 3: Primary notation (P1-P6)
    const hasPrimaryNotationPattern = (
      hasPrimaryNotation && (mentionsEzhishi || hasCoverageTerm || queryLower.includes('cover') || 
                             queryLower.includes('support') || queryLower.includes('have'))
    );

    // Pattern 4: School level + coverage/levels
    const hasSchoolLevelPattern = (
      hasSchoolTerm && (hasCoverageTerm || hasLevelTerm || queryLower.includes('level') || 
                        queryLower.includes('grade') || queryLower.includes('cover'))
    );

    // Pattern 5: Curriculum + levels/grades
    const hasCurriculumLevelsPattern = (
      queryLower.includes('curriculum') && (hasLevelTerm || queryLower.includes('grade') || 
                                            queryLower.includes('level') || queryLower.includes('subject'))
    );

    // Pattern 6: Questions about what levels/grades/subjects (very lenient)
    const hasWhatLevelsPattern = (
      (queryLower.startsWith('what') || queryLower.startsWith('which') || 
       queryLower.includes('what ') || queryLower.includes('which ') || 
       queryLower.includes('does') || queryLower.includes('do')) &&
      (hasLevelTerm || hasSubjectTerm || hasSchoolTerm || queryLower.includes('grade') || 
       queryLower.includes('levels') || queryLower.includes('level') || queryLower.includes('subject') || 
       queryLower.includes('subjects') || queryLower.includes('primary') ||
       queryLower.includes('secondary') || query.includes('年级') || query.includes('课程')) &&
      (mentionsEzhishi || hasCoverageTerm || queryLower.includes('cover') || 
       queryLower.includes('support') || queryLower.includes('available') || queryLower.includes('have') ||
       query.includes('涵盖') || query.includes('覆盖') || query.includes('支持') || query.includes('有'))
    );
    
    // Pattern 6a: Simple questions about grades/levels (very lenient - catch "which grade levels", "what grades", etc.)
    const hasSimpleLevelQuestionPattern = (
      (queryLower.includes('grade') || queryLower.includes('level') || queryLower.includes('subject') ||
       queryLower.includes('year level') || query.includes('年级')) &&
      (queryLower.includes('cover') || queryLower.includes('support') || queryLower.includes('available') ||
       queryLower.includes('have') || queryLower.includes('include') || query.includes('涵盖') ||
       query.includes('覆盖') || query.includes('支持') || query.includes('有')) &&
      (mentionsEzhishi || queryLower.includes('ezhishi'))
    );

    // Pattern 7: Simple coverage questions (very lenient)
    const hasSimpleCoveragePattern = (
      (queryLower.includes('cover') || queryLower.includes('support') || queryLower.includes('available') ||
       queryLower.includes('have') || queryLower.includes('include') || queryLower.includes('covered') ||
       query.includes('涵盖') || query.includes('覆盖') || query.includes('支持') || query.includes('有')) &&
      (hasLevelTerm || hasSubjectTerm || hasSchoolTerm || queryLower.includes('grade') || 
       queryLower.includes('grades') || queryLower.includes('level') || queryLower.includes('levels') || 
       queryLower.includes('subject') || queryLower.includes('subjects') || queryLower.includes('primary') ||
       query.includes('年级') || query.includes('课程')) &&
      (mentionsEzhishi || queryLower.includes('ezhishi'))
    );
    
    // Pattern 7b: Very simple "what is covered" queries (catch ambiguous coverage questions)
    const hasWhatIsCoveredPattern = (
      (queryLower.includes('what') && (queryLower.includes('covered') || queryLower.includes('cover'))) &&
      (queryLower.includes('ezhishi') || queryLower.includes('in ezhishi')) &&
      !queryLower.includes('reward') && !queryLower.includes('point') && !queryLower.includes('buddy')
    );
    
    // Pattern 7a: Very simple - just "grade/level/subject" + "cover/support" + "ezhishi"
    const hasVerySimplePattern = (
      (queryLower.includes('grade') || queryLower.includes('level') || queryLower.includes('subject') ||
       queryLower.includes('year level') || query.includes('年级')) &&
      (queryLower.includes('cover') || queryLower.includes('support') || queryLower.includes('available') ||
       queryLower.includes('have')) &&
      (queryLower.includes('ezhishi') || mentionsEzhishi)
    );

    // Pattern 8: P1-P6 queries
    const hasP1P6Pattern = (
      /p1[\s-]?to[\s-]?p6|p1[\s-]?through[\s-]?p6|p1[\s-]?[\-][\s-]?p6|primary\s+1\s+to\s+primary\s+6/i.test(queryLower) ||
      query.includes('P1到P6') || query.includes('P1-P6') || query.includes('p1到p6')
    );

    // Pattern 9: Chinese queries about grades/levels
    const hasChineseGradePattern = (
      (query.includes('哪些') || query.includes('什么') || query.includes('哪个')) &&
      (query.includes('年级') || query.includes('课程') || query.includes('级别')) &&
      (mentionsEzhishi || query.includes('ezhishi') || query.includes('eZhishi'))
    );

    // Return true if any pattern matches
    return (
      hasLevelCoveragePattern ||
      hasSubjectCoveragePattern ||
      hasPrimaryNotationPattern ||
      hasSchoolLevelPattern ||
      hasCurriculumLevelsPattern ||
      hasWhatLevelsPattern ||
      hasSimpleLevelQuestionPattern ||
      hasSimpleCoveragePattern ||
      hasWhatIsCoveredPattern ||
      hasVerySimplePattern ||
      hasP1P6Pattern ||
      hasChineseGradePattern ||
      matchesChinesePattern ||
      matchesExactPattern
    );
  }

  /**
   * Find matching FAQ for curriculum levels queries
   */
  findMatch(query, faqs) {
    if (!this.isCurriculumLevelsQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Curriculum Levels Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Curriculum Levels FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_curriculum_levels_match',
          reason: 'Curriculum levels query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about curriculum levels/coverage
      const isCurriculumLevelsFAQ = (
        (faqLower.includes('curriculum levels') || faqLower.includes('curriculum level')) &&
        (faqLower.includes('subjects') || faqLower.includes('cover')) ||
        (faqLower.includes('which') && (faqLower.includes('levels') || faqLower.includes('grades')) &&
         faqLower.includes('cover')) ||
        (faqZh.includes('年级') && (faqZh.includes('涵盖') || faqZh.includes('课程内容'))) ||
        (faqZh.includes('课程') && faqZh.includes('涵盖'))
      );

      if (isCurriculumLevelsFAQ) {
        console.log(`✅ Curriculum Levels FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_curriculum_levels_match',
          reason: 'Curriculum levels FAQ pattern matched'
        };
      }

      // Check answer content for curriculum levels indicators
      if (faq.answer && 
          (faq.answer.includes('Primary 1') || faq.answer.includes('Primary 6') || 
           faq.answer.includes('P1') || faq.answer.includes('P6')) &&
          (faq.answer.includes('primary school') || faq.answer.includes('Singapore MOE')) &&
          (faq.answer.includes('curriculum') || faq.answer.includes('Huanle Huoban'))) {
        // Double-check it's the right FAQ (not curriculum alignment)
        if (!faqLower.includes('align') && !faqLower.includes('how does')) {
          console.log(`✅ Curriculum Levels FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_curriculum_levels_match',
            reason: 'Curriculum levels FAQ identified by answer content'
          };
        }
      }
    }

    console.log('⚠️ Curriculum levels query detected but no specific FAQ found');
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

    // Level/grade keyword match
    if (this.levelsKeywords.english.levelTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 20;
    }

    // Primary notation match (P1-P6)
    if (this.levelsKeywords.english.primaryNotation.some(term => 
      queryLower.includes(term)
    )) {
      score += 25;
    }

    // Subject keyword match
    if (this.levelsKeywords.english.subjectTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 15;
    }

    // Coverage keyword match
    if (this.levelsKeywords.english.coverageTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 15;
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

    // First check if this should be handled
    if (!this.isCurriculumLevelsQuery(query)) {
      return null;
    }

    const result = this.findMatch(query, faqs);
    
    if (result) {
      // Add additional scoring
      const confidenceScore = this.getConfidenceScore(query, result.faq);
      result.confidence = Math.max(result.confidence, confidenceScore);
      
      console.log(`🎯 Curriculum Levels Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    } else {
      // If query matches but FAQ not found, log it
      console.log(`⚠️ Curriculum levels query detected but FAQ not found: "${query}"`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isCurriculumLevelsQuery(query);
  }
}

