/**
 * Enhanced eAssignment Matcher
 * 
 * Specialized matcher for student homework/eAssignment access and submission questions
 * Handles queries about how students view, access, complete, and submit online homework
 */

export default class EnhancedEAssignmentMatcher {
  constructor() {
    // eAssignment/homework related keywords and patterns
    this.eassignmentKeywords = {
      english: {
        // Assignment/homework terms
        assignmentTerms: [
          'eassignment',
          'e-assignment',
          'assignment',
          'homework',
          'online homework',
          'online assignment',
          'work',
          'task'
        ],
        
        // Student perspective indicators
        studentTerms: [
          'student',
          'students',
          'i',
          'my',
          'me',
          'child',
          'kid',
          'son',
          'daughter',
          "child's",
          "student's"
        ],
        
        // Access/view actions
        accessTerms: [
          'access',
          'view',
          'see',
          'find',
          'locate',
          'open',
          'check',
          'look at',
          'where',
          'where is',
          'where can',
          'get to'
        ],
        
        // Submit/complete actions
        submitTerms: [
          'submit',
          'hand in',
          'turn in',
          'complete',
          'finish',
          'do',
          'answer',
          'work on'
        ],
        
        // Process/instruction requests
        processTerms: [
          'how to',
          'how do',
          'how can',
          'how does',
          'steps',
          'process',
          'procedure',
          'way to',
          'method'
        ],
        
        // Specific features
        featureTerms: [
          'my homework',
          'homework section',
          'submit button',
          'save progress',
          'notification',
          'incomplete',
          'results',
          'feedback'
        ],
        
        // Problem statements
        problemTerms: [
          "can't find",
          "cannot find",
          "unable to",
          "don't know",
          "how do i",
          "where do i",
          "help me"
        ]
      },
      
      chinese: {
        // Assignment/homework terms
        assignmentTerms: [
          '电子作业',
          '作业',
          '网上作业',
          '功课',
          '线上作业'
        ],
        
        // Student perspective
        studentTerms: [
          '学生',
          '孩子',
          '我'
        ],
        
        // Access/view actions
        accessTerms: [
          '查看',
          '看',
          '找',
          '打开',
          '访问',
          '在哪里',
          '哪里'
        ],
        
        // Submit/complete actions
        submitTerms: [
          '提交',
          '交',
          '完成',
          '做',
          '答题'
        ],
        
        // Process/instruction requests
        processTerms: [
          '如何',
          '怎么',
          '怎样',
          '怎么样',
          '步骤',
          '方法',
          '流程'
        ],
        
        // Specific features
        featureTerms: [
          '我的作业',
          '作业区',
          '提交按钮',
          '保存',
          '未完成',
          '通知'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How do students' access and submit eAssignments (online homework)?";
    
    // Patterns that should NOT match (to avoid confusion with teacher-side FAQ)
    this.negativePatterns = {
      teacherTerms: [
        'teacher',
        'teachers',
        'assign homework',
        'create assignment',
        'publish assignment',
        'teacher account',
        'distribute homework',
        'how to assign',
        'how teachers',
        '老师如何',
        '教师如何',
        '布置作业'
      ],
      
      // Reading materials terms - should NOT match to eAssignment
      readingMaterialsTerms: [
        'reading materials',
        'reading material',
        'reading resources',
        'reading resource',
        'reading content',
        'reading texts',
        'reading text',
        'ereading',
        'e-reading',
        'eclassic',
        'e-classic',
        'chinese books',
        'chinese book',
        'story books',
        'storybooks',
        'story book',
        'ebooks',
        'ebook',
        'e-books',
        'e-book',
        'stories',
        'reading practice',
        'extra reading',
        'supplementary reading',
        'zhishi funland',
        'funland',
        'picture books',
        'leveled books',
        'levelled books',
        '阅读材料',
        '阅读资料',
        '阅读资源',
        '阅读内容',
        '课外阅读',
        '华文阅读',
        '中文阅读',
        '故事书',
        '电子书',
        '图书',
        '读物'
      ]
    };
  }

  /**
   * Main matching function
   */
  findMatch(query, faqs) {
    const queryLower = query.toLowerCase().trim();
    
    // Check if this is NOT a teacher query
    if (this.isTeacherQuery(queryLower)) {
      return null;
    }
    
    // Check if this is about reading materials (should NOT match)
    if (this.isReadingMaterialsQuery(queryLower, query)) {
      return null;
    }
    
    // Calculate match score
    const score = this.calculateMatchScore(queryLower, query);
    
    // If score is high enough, return the student eAssignment FAQ
    // Increased threshold from 0.4 to 0.7 for better precision
    if (score >= 0.7) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ ||
        f.questionEn === "How do students' access and submit eAssignments (online homework)?"
      );
      
      if (faq) {
        return {
          faq: faq,
          score: score,
          matchType: 'enhanced_eassignment',
          confidence: score
        };
      }
    }
    
    return null;
  }

  /**
   * Check if query is about teachers (not students)
   */
  isTeacherQuery(queryLower) {
    return this.negativePatterns.teacherTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
  }

  /**
   * Check if query is about reading materials (not assignments)
   * This prevents false matches for queries about eReading, eClassic, books, etc.
   */
  isReadingMaterialsQuery(queryLower, originalQuery) {
    // Check if query contains reading materials terms
    const hasReadingTerm = this.negativePatterns.readingMaterialsTerms.some(term => {
      if (term.match(/[\u4e00-\u9fa5]/)) {
        // Chinese term - check original query
        return originalQuery.includes(term);
      } else {
        // English term - check lowercase query
        return queryLower.includes(term.toLowerCase());
      }
    });
    
    if (!hasReadingTerm) {
      return false;
    }
    
    // Additional validation: if it has "reading" + ("materials" OR "books" OR "resources" OR "content")
    // it's definitely about reading materials, not assignments
    const readingIndicators = [
      /reading\s+(materials?|resources?|content|texts?|books?)/i,
      /chinese\s+(books?|stories|reading)/i,
      /(ereading|eclassic|ebook|story\s*book)/i,
      /阅读(材料|资料|资源|内容|书籍)/,
      /(课外|华文|中文)阅读/,
      /故事书|电子书|图书|读物/
    ];
    
    return readingIndicators.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
  }

  /**
   * Calculate match score for the query
   */
  calculateMatchScore(queryLower, originalQuery) {
    let score = 0;
    const maxScore = 10;
    
    // 1. Check for assignment/homework terms (3 points)
    const hasAssignmentTerm = this.eassignmentKeywords.english.assignmentTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.eassignmentKeywords.chinese.assignmentTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasAssignmentTerm) {
      score += 3;
    }
    
    // 2. Check for student perspective (2 points)
    const hasStudentPerspective = this.eassignmentKeywords.english.studentTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.eassignmentKeywords.chinese.studentTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasStudentPerspective) {
      score += 2;
    }
    
    // 3. Check for access/view terms (2 points)
    const hasAccessTerm = this.eassignmentKeywords.english.accessTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.eassignmentKeywords.chinese.accessTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasAccessTerm) {
      score += 2;
    }
    
    // 4. Check for submit/complete terms (2 points)
    const hasSubmitTerm = this.eassignmentKeywords.english.submitTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.eassignmentKeywords.chinese.submitTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasSubmitTerm) {
      score += 2;
    }
    
    // 5. Check for process/how-to terms (1 point)
    const hasProcessTerm = this.eassignmentKeywords.english.processTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.eassignmentKeywords.chinese.processTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasProcessTerm) {
      score += 1;
    }
    
    // 6. Bonus for specific features (1 point)
    const hasFeatureTerm = this.eassignmentKeywords.english.featureTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.eassignmentKeywords.chinese.featureTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasFeatureTerm) {
      score += 1;
    }
    
    // 7. Bonus for problem statements (1 point)
    const hasProblemTerm = this.eassignmentKeywords.english.problemTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );
    
    if (hasProblemTerm) {
      score += 1;
    }
    
    // Special pattern bonuses
    
    // "How to do homework" pattern - very clear intent
    if ((queryLower.includes('how') || queryLower.includes('如何') || originalQuery.includes('怎么')) &&
        (queryLower.includes('homework') || queryLower.includes('assignment') || originalQuery.includes('作业'))) {
      score += 1;
    }
    
    // "Submit homework/assignment" pattern - clear intent
    if ((queryLower.includes('submit') || queryLower.includes('hand in') || originalQuery.includes('提交') || originalQuery.includes('交')) &&
        (queryLower.includes('homework') || queryLower.includes('assignment') || originalQuery.includes('作业'))) {
      score += 1;
    }
    
    // "Access homework/assignment" pattern - clear intent
    if ((queryLower.includes('access') || queryLower.includes('find') || queryLower.includes('view') || 
         originalQuery.includes('查看') || originalQuery.includes('找')) &&
        (queryLower.includes('homework') || queryLower.includes('assignment') || originalQuery.includes('作业'))) {
      score += 1;
    }
    
    // "My homework" - very specific to this FAQ
    if (queryLower.includes('my homework') || originalQuery.includes('我的作业')) {
      score += 2;
    }
    
    // Normalize score to 0-1 range
    return Math.min(score / maxScore, 1.0);
  }

  /**
   * Get confidence level description
   */
  getConfidenceLevel(score) {
    if (score >= 0.8) return 'very_high';
    if (score >= 0.6) return 'high';
    if (score >= 0.4) return 'medium';
    if (score >= 0.2) return 'low';
    return 'very_low';
  }
}

