/**
 * Enhanced Teacher Assign eAssignment Matcher
 * 
 * Specialized matcher for teacher queries about assigning/creating/publishing eAssignments
 * Handles queries about how teachers assign, create, publish, or distribute online homework
 */

export default class EnhancedTeacherAssignEAssignmentMatcher {
  constructor() {
    // Teacher assignment related keywords and patterns
    this.keywords = {
      english: {
        // Teacher perspective indicators (REQUIRED)
        teacherTerms: [
          'teacher',
          'teachers',
          'instructor',
          'instructors',
          'educator',
          'educators',
          'i', // First person when combined with assignment context
          "i'm",
          "i am",
          'my students',
          'my class',
          'my classes'
        ],
        
        // Assignment/creation actions (REQUIRED)
        assignTerms: [
          'assign',
          'assigns',
          'assigned',
          'assigning',
          'assignment',
          'assignments',
          'create',
          'creates',
          'created',
          'creating',
          'publish',
          'publishes',
          'published',
          'publishing',
          'distribute',
          'distributes',
          'distributed',
          'distributing',
          'give',
          'gives',
          'gave',
          'giving',
          'set up',
          'sets up',
          'setting up',
          'post',
          'posts',
          'posted',
          'posting',
          'send',
          'sends',
          'sent',
          'sending',
          'share',
          'shares',
          'shared',
          'sharing'
        ],
        
        // Homework/assignment terms (REQUIRED)
        homeworkTerms: [
          'homework',
          'homeworks',
          'eassignment',
          'e-assignment',
          'eassignments',
          'e-assignments',
          'assignment',
          'assignments',
          'work',
          'task',
          'tasks',
          'exercise',
          'exercises',
          'online homework',
          'online assignment',
          'digital homework',
          'digital assignment'
        ],
        
        // Process/instruction requests
        processTerms: [
          'how to',
          'how do',
          'how can',
          'how does',
          'what is the process',
          'what is the procedure',
          'steps',
          'process',
          'procedure',
          'way to',
          'method',
          'guide',
          'tutorial'
        ],
        
        // Platform/context terms
        platformTerms: [
          'ezhishi',
          'e-zhishi',
          'on ezhishi',
          'in ezhishi',
          'using ezhishi',
          'through ezhishi'
        ]
      },
      
      chinese: {
        // Teacher perspective (REQUIRED)
        teacherTerms: [
          '老师',
          '教师',
          '教员',
          '我', // First person
          '我的学生',
          '我的班级',
          '给学生' // "to students" indicates teacher context
        ],
        
        // Assignment/creation actions (REQUIRED)
        assignTerms: [
          '布置',
          '分配',
          '发布',
          '创建',
          '设立',
          '设置',
          '给',
          '发给',
          '派发',
          '下发',
          '发布作业',
          '布置作业',
          '创建作业',
          '分配作业'
        ],
        
        // Homework/assignment terms (REQUIRED)
        homeworkTerms: [
          '作业',
          '电子作业',
          '网上作业',
          '线上作业',
          '功课',
          'eassignment',
          'e-assignment'
        ],
        
        // Process/instruction requests
        processTerms: [
          '如何',
          '怎么',
          '怎样',
          '怎么样',
          '步骤',
          '方法',
          '流程',
          '过程',
          '指南'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How do teachers assign online homework (eAssignment) on eZhishi?";
    
    // Patterns that should NOT match (to avoid confusion with other FAQs)
    this.negativePatterns = {
      // Should NOT match to review/feedback queries
      reviewFeedbackTerms: [
        'review',
        'reviews',
        'reviewing',
        'feedback',
        'provide feedback',
        'give feedback',
        'check',
        'view results',
        'see results',
        '查看',
        '检查',
        '反馈',
        '提供反馈',
        '给反馈',
        '查看结果',
        '检查结果',
        '查看作业结果'
      ],
      
      // Should NOT match to student queries
      studentTerms: [
        'student',
        'students',
        'child',
        'kid',
        'son',
        'daughter',
        "child's",
        "student's",
        'how do i access',
        'how do i submit',
        'how can i access',
        'where do i find',
        '学生',
        '孩子',
        '如何查看',
        '如何提交',
        '怎么提交',
        '在哪里'
      ],
      
      // Should NOT match to reattempt queries
      reattemptTerms: [
        'reattempt',
        'retry',
        'retake',
        'redo',
        'resubmit',
        'more than once',
        'multiple times',
        'attempt again',
        '重做',
        '重新提交',
        '多次尝试'
      ]
    };
  }

  /**
   * Main matching function
   */
  findMatch(query, faqs) {
    const queryLower = query.toLowerCase().trim();
    
    // Check if this is a teacher query (REQUIRED)
    if (!this.isTeacherQuery(queryLower, query)) {
      return null;
    }
    
    // Check if this is about review/feedback (should NOT match)
    if (this.isReviewFeedbackQuery(queryLower, query)) {
      return null;
    }
    
    // Check if this is about reattempt (should NOT match)
    if (this.isReattemptQuery(queryLower)) {
      return null;
    }
    
    // Check if this is a student query (should NOT match) - do this BEFORE score calculation
    if (this.isStudentQuery(queryLower, query)) {
      return null;
    }
    
    // Calculate match score
    const score = this.calculateMatchScore(queryLower, query);
    
    // Double-check: if score is high but it's a student query, don't match
    if (score > 0 && this.isStudentQuery(queryLower, query)) {
      return null;
    }
    
    // If score is high enough, return the teacher assign eAssignment FAQ
    // Lower threshold to 0.3 to catch more variations while maintaining precision
    if (score >= 0.3) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ
      );
      
      if (faq) {
        return {
          faq: faq,
          score: score,
          matchType: 'enhanced_teacher_assign_eassignment',
          confidence: score
        };
      }
    }
    
    return null;
  }

  /**
   * Check if query is about teachers (REQUIRED for this matcher)
   */
  isTeacherQuery(queryLower, originalQuery) {
    // Check English teacher terms
    const hasEnglishTeacherTerm = this.keywords.english.teacherTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    
    // Check Chinese teacher terms
    const hasChineseTeacherTerm = this.keywords.chinese.teacherTerms.some(term => 
      originalQuery.includes(term)
    );
    
    // Special case: First person "I" with assignment context
    const hasFirstPerson = (queryLower.includes(' i ') || queryLower.startsWith('i ') || 
                           queryLower.includes(" i'm") || queryLower.includes(" i am") ||
                           originalQuery.includes('我'));
    const hasMyStudents = queryLower.includes('my students') || queryLower.includes('my class') ||
                         originalQuery.includes('我的学生') || originalQuery.includes('我的班级') ||
                         originalQuery.includes('给学生'); // "给学生" (to students) is also teacher context
    const hasAssignmentContext = this.keywords.english.homeworkTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.homeworkTerms.some(term => 
      originalQuery.includes(term)
    );
    const hasAssignAction = this.keywords.english.assignTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.assignTerms.some(term => 
      originalQuery.includes(term)
    );
    
    // First person with assignment context OR "my students" counts as teacher query
    // Also: "I" + assign action + homework = teacher (e.g., "How do I assign homework")
    const isFirstPersonTeacher = hasFirstPerson && (hasMyStudents || (hasAssignAction && hasAssignmentContext));
    
    // Special case: Chinese queries with "创建" (create) + "电子作业" (eAssignment) = teacher context
    // Only teachers can create assignments, so this is implicitly a teacher query
    const hasChineseChars = /[\u4e00-\u9fa5]/.test(originalQuery);
    const hasCreateTerm = originalQuery.includes('创建') || originalQuery.includes('创建作业');
    const hasEAssignmentTerm = originalQuery.includes('电子作业') || originalQuery.includes('作业');
    const isChineseCreateQuery = hasChineseChars && hasCreateTerm && hasEAssignmentTerm;
    
    return hasEnglishTeacherTerm || hasChineseTeacherTerm || isFirstPersonTeacher || isChineseCreateQuery;
  }

  /**
   * Check if query is about review/feedback (should NOT match)
   */
  isReviewFeedbackQuery(queryLower, originalQuery) {
    // Check for review/feedback terms
    const hasReviewFeedback = this.negativePatterns.reviewFeedbackTerms.some(term => {
      if (term.match(/[\u4e00-\u9fa5]/)) {
        return originalQuery.includes(term);
      } else {
        return queryLower.includes(term.toLowerCase());
      }
    });
    
    // If it has review/feedback terms, it's a review query (don't need assignment term check)
    // This is more strict to avoid false positives
    if (hasReviewFeedback) {
      return true;
    }
    
    // Also check for "review assignment results" pattern specifically
    if ((queryLower.includes('review') || originalQuery.includes('查看')) &&
        (queryLower.includes('result') || queryLower.includes('results') || originalQuery.includes('结果'))) {
      return true;
    }
    
    return false;
  }

  /**
   * Check if query is about reattempt (should NOT match)
   */
  isReattemptQuery(queryLower) {
    return this.negativePatterns.reattemptTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
  }

  /**
   * Check if query is from student perspective (should NOT match)
   */
  isStudentQuery(queryLower, originalQuery) {
    // Check for explicit student terms first
    const hasStudentTerm = /student|students|child|kid|学生|孩子/i.test(queryLower) || 
                          /学生|孩子/.test(originalQuery);
    
    // Check if it's clearly a student query (access, submit, find, etc.)
    const studentActionTerms = ['access', 'submit', 'find', 'view my', 'see my', 'do my', 'complete my', 'how do i access', 'how can i access'];
    const hasStudentAction = studentActionTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    
    // If it has student term AND student action, it's definitely a student query
    if (hasStudentTerm && hasStudentAction) {
      return true;
    }
    
    // If it has student term and no teacher term, it's a student query
    if (hasStudentTerm && !this.isTeacherQuery(queryLower, originalQuery)) {
      return true;
    }
    
    // If it has student action and no teacher term, it's a student query
    if (hasStudentAction && !this.isTeacherQuery(queryLower, originalQuery)) {
      return true;
    }
    
    return false;
  }

  /**
   * Calculate match score for the query
   */
  calculateMatchScore(queryLower, originalQuery) {
    let score = 0;
    const maxScore = 12;
    
    // 1. Check for teacher terms (REQUIRED - 3 points)
    const hasTeacherTerm = this.keywords.english.teacherTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.teacherTerms.some(term =>
      originalQuery.includes(term)
    );
    
    // First person check
    const hasFirstPerson = (queryLower.includes(' i ') || queryLower.startsWith('i ') || 
                           queryLower.includes(" i'm") || queryLower.includes(" i am") ||
                           originalQuery.includes('我'));
    const hasMyStudents = queryLower.includes('my students') || queryLower.includes('my class') || 
                         originalQuery.includes('我的学生') || originalQuery.includes('我的班级') ||
                         originalQuery.includes('给学生'); // "给学生" (to students) is also teacher context
    
    // 2. Check for assign/create/publish terms (REQUIRED - 3 points) - DO THIS FIRST
    const hasAssignTerm = this.keywords.english.assignTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.assignTerms.some(term =>
      originalQuery.includes(term)
    );
    
    // 3. Check for homework/assignment terms (REQUIRED - 2 points) - DO THIS SECOND
    const hasHomeworkTerm = this.keywords.english.homeworkTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.homeworkTerms.some(term =>
      originalQuery.includes(term)
    );
    
    // Check if first person has assignment context (assign/homework terms)
    const hasAssignContext = hasAssignTerm;
    const hasHomeworkContext = hasHomeworkTerm;
    
    if (hasTeacherTerm) {
      score += 3;
    } else if (hasFirstPerson && (hasMyStudents || hasAssignContext || hasHomeworkContext)) {
      // First person with assignment context counts as teacher
      score += 3;
    } else if (hasFirstPerson && hasAssignTerm) {
      // First person with assign action (e.g., "How do I assign...")
      score += 3;
    } else if (hasFirstPerson) {
      // First person without explicit teacher term but with assignment context
      score += 2;
    } else if (hasAssignTerm && hasHomeworkTerm && originalQuery.match(/[\u4e00-\u9fa5]/)) {
      // Chinese query with assign + homework (e.g., "如何创建电子作业？") - assume teacher context
      // Only teachers can create/assign homework, so this is implicitly a teacher query
      score += 3;
    } else {
      // If no teacher term at all, this shouldn't match
      return 0;
    }
    
    if (hasAssignTerm) {
      score += 3;
    } else {
      // If no assign term, this shouldn't match
      return 0;
    }
    
    if (hasHomeworkTerm) {
      score += 2;
    } else {
      // If no homework term, this shouldn't match
      return 0;
    }
    
    // 4. Check for process/how-to terms (1 point)
    const hasProcessTerm = this.keywords.english.processTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.processTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasProcessTerm) {
      score += 1;
    }
    
    // 5. Check for platform terms (1 point)
    const hasPlatformTerm = this.keywords.english.platformTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || originalQuery.includes('ezhishi') || originalQuery.includes('eZhishi');
    
    if (hasPlatformTerm) {
      score += 1;
    }
    
    // 6. Special pattern bonuses
    
    // "How do teachers assign..." pattern - very clear intent
    if ((queryLower.includes('how') || originalQuery.includes('如何') || originalQuery.includes('怎么')) &&
        hasAssignTerm && hasHomeworkTerm) {
      score += 1;
    }
    
    // "assign homework" or "create assignment" pattern - clear intent
    if (hasAssignTerm && hasHomeworkTerm) {
      score += 1;
    }
    
    // First person with "my students" - very specific teacher context
    if (hasFirstPerson && hasMyStudents && hasAssignTerm) {
      score += 1;
    }
    
    // "I'm a teacher" or similar - explicit teacher identification
    if ((queryLower.includes("i'm a teacher") || queryLower.includes("i am a teacher") ||
         queryLower.includes("as a teacher") || originalQuery.includes('我是老师'))) {
      score += 1;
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

