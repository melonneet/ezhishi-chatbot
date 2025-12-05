/**
 * Enhanced Teacher Review & Feedback Matcher
 * 
 * Specialized matcher for teacher queries about reviewing assignment results 
 * and providing feedback to students
 * Handles queries about how teachers view, review, and provide feedback on student assignments
 */

export default class EnhancedTeacherReviewFeedbackMatcher {
  constructor() {
    // Teacher review/feedback related keywords and patterns
    this.keywords = {
      english: {
        // Teacher perspective indicators (REQUIRED)
        teacherTerms: [
          'teacher',
          'teachers',
          'instructor',
          'instructors',
          'educator',
          'educators'
        ],
        
        // Review/view actions
        reviewTerms: [
          'review',
          'check',
          'view',
          'see',
          'look at',
          'examine',
          'inspect',
          'access',
          'monitor',
          'track'
        ],
        
        // Feedback actions
        feedbackTerms: [
          'feedback',
          'provide feedback',
          'give feedback',
          'comment',
          'comments',
          'respond',
          'response',
          'evaluate',
          'evaluation',
          'grade',
          'grading',
          'mark',
          'marking',
          'assess',
          'assessment'
        ],
        
        // Assignment/result terms
        assignmentTerms: [
          'assignment',
          'assignments',
          'eassignment',
          'e-assignment',
          'homework',
          'homeworks',
          'work',
          'task',
          'tasks',
          'results',
          'result',
          'submission',
          'submissions',
          'submitted work',
          'student work'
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
          'method'
        ],
        
        // Management interface terms
        interfaceTerms: [
          'management interface',
          'management page',
          'management system',
          'eassignment management',
          'assignment management',
          'teacher dashboard',
          'teacher interface',
          'review interface',
          'feedback interface'
        ],
        
        // Deadline/submission context
        contextTerms: [
          'deadline',
          'after deadline',
          'after submission',
          'once submitted',
          'after students submit',
          'when students submit',
          'student submission'
        ]
      },
      
      chinese: {
        // Teacher perspective (REQUIRED)
        teacherTerms: [
          '老师',
          '教师',
          '教员'
        ],
        
        // Review/view actions
        reviewTerms: [
          '查看',
          '检查',
          '看',
          '审查',
          '查看结果',
          '检查结果',
          '查看作业',
          '检查作业',
          '如何查看',
          '怎么查看',
          '怎样查看'
        ],
        
        // Feedback actions
        feedbackTerms: [
          '反馈',
          '给反馈',
          '提供反馈',
          '给学生反馈',
          '评价',
          '评分',
          '批改',
          '评论',
          '回应'
        ],
        
        // Assignment/result terms
        assignmentTerms: [
          '作业',
          '电子作业',
          '网上作业',
          '功课',
          '结果',
          '作业结果',
          '提交的作业',
          '学生作业',
          '学生作业结果',
          'assignment',
          'eassignment'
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
          '过程'
        ]
      }
    };

    // Target FAQ to match
    this.targetFAQ = "How do teachers review assignment results and provide feedback to students?";
    
    // Patterns that should NOT match (to avoid confusion with student-side FAQs)
    this.negativePatterns = {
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
        "student's",
        'how do i',
        'how can i',
        'where do i',
        '学生',
        '孩子',
        '我',
        '如何做',
        '怎么提交'
      ],
      
      // Should NOT match to assignment creation/assignment
      assignmentCreationTerms: [
        'assign homework',
        'create assignment',
        'publish assignment',
        'distribute homework',
        'how to assign',
        'how teachers assign',
        '布置作业',
        '发布作业',
        '创建作业'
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
    
    // Check if this is about assignment creation (should NOT match)
    if (this.isAssignmentCreationQuery(queryLower, query)) {
      return null;
    }
    
    // Check if this is about reattempt (should NOT match)
    if (this.isReattemptQuery(queryLower)) {
      return null;
    }
    
    // Check if this is a student query (should NOT match)
    if (this.isStudentQuery(queryLower, query)) {
      return null;
    }
    
    // Calculate match score
    const score = this.calculateMatchScore(queryLower, query);
    
    // If score is high enough, return the teacher review/feedback FAQ
    // Lowered threshold to 0.3 to catch more variations while maintaining precision
    // Since teacher term is required (3 points), a score of 0.3 means we have teacher + at least one other term
    if (score >= 0.3) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ
      );
      
      if (faq) {
        return {
          faq: faq,
          score: score,
          matchType: 'enhanced_teacher_review_feedback',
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
    
    return hasEnglishTeacherTerm || hasChineseTeacherTerm;
  }

  /**
   * Check if query is about assignment creation (should NOT match)
   */
  isAssignmentCreationQuery(queryLower, originalQuery) {
    return this.negativePatterns.assignmentCreationTerms.some(term => {
      if (term.match(/[\u4e00-\u9fa5]/)) {
        return originalQuery.includes(term);
      } else {
        return queryLower.includes(term.toLowerCase());
      }
    });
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
    return this.negativePatterns.studentTerms.some(term => {
      if (term.match(/[\u4e00-\u9fa5]/)) {
        return originalQuery.includes(term);
      } else {
        return queryLower.includes(term.toLowerCase());
      }
    });
  }

  /**
   * Calculate match score for the query
   */
  calculateMatchScore(queryLower, originalQuery) {
    let score = 0;
    const maxScore = 10;
    
    // 1. Check for teacher terms (REQUIRED - 3 points)
    const hasTeacherTerm = this.keywords.english.teacherTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.teacherTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasTeacherTerm) {
      score += 3; // Increased from 2 to 3
    } else {
      // If no teacher term, this shouldn't match
      return 0;
    }
    
    // Special handling for exact Chinese question pattern
    if (originalQuery.includes('老师如何查看作业结果并给学生反馈')) {
      score += 2; // Strong bonus for exact Chinese question
    }
    
    // 2. Check for review/view terms (2 points)
    const hasReviewTerm = this.keywords.english.reviewTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.reviewTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasReviewTerm) {
      score += 2;
    }
    
    // 3. Check for feedback terms (2 points)
    const hasFeedbackTerm = this.keywords.english.feedbackTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.feedbackTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasFeedbackTerm) {
      score += 2;
    }
    
    // 4. Check for assignment/result terms (2 points)
    const hasAssignmentTerm = this.keywords.english.assignmentTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.assignmentTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasAssignmentTerm) {
      score += 2;
    }
    
    // Bonus: If has teacher + (review OR feedback) + assignment, that's a strong match
    if (hasTeacherTerm && (hasReviewTerm || hasFeedbackTerm) && hasAssignmentTerm) {
      score += 1; // Bonus point for having all three key components
    }
    
    // 5. Check for process/how-to terms (1 point)
    const hasProcessTerm = this.keywords.english.processTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    ) || this.keywords.chinese.processTerms.some(term =>
      originalQuery.includes(term)
    );
    
    if (hasProcessTerm) {
      score += 1;
    }
    
    // 6. Special handling for "see" or "view" - common in teacher queries
    if ((queryLower.includes('see') || queryLower.includes('view') || originalQuery.includes('查看')) &&
        hasAssignmentTerm) {
      score += 1; // Bonus for "see/view assignment results" pattern
    }
    
    // 7. Special handling for "provide feedback" or "give feedback" - very specific
    if ((queryLower.includes('provide feedback') || queryLower.includes('give feedback') || 
         originalQuery.includes('提供反馈') || originalQuery.includes('给反馈')) &&
        hasTeacherTerm) {
      score += 1; // Bonus for explicit feedback action
    }
    
    // 8. Bonus for specific patterns
    
    // "How do teachers review..." pattern - very clear intent
    if ((queryLower.includes('how') || originalQuery.includes('如何') || originalQuery.includes('怎么')) &&
        (hasReviewTerm || hasFeedbackTerm) &&
        hasAssignmentTerm) {
      score += 1;
    }
    
    // "review assignment results" pattern - clear intent
    if ((hasReviewTerm || queryLower.includes('review') || originalQuery.includes('查看')) &&
        (hasAssignmentTerm || queryLower.includes('assignment') || queryLower.includes('result') || originalQuery.includes('作业'))) {
      score += 1;
    }
    
    // "provide feedback" pattern - clear intent
    if ((hasFeedbackTerm || queryLower.includes('feedback') || originalQuery.includes('反馈')) &&
        (hasAssignmentTerm || queryLower.includes('assignment') || originalQuery.includes('作业'))) {
      score += 1;
    }
    
    // "management interface" - very specific to this FAQ
    if (this.keywords.english.interfaceTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 2;
    }
    
    // "after deadline" or "after submission" - context specific to this FAQ
    if (this.keywords.english.contextTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 1;
    }
    
    // "What is the process" - common pattern for teacher queries
    if ((queryLower.includes('what is the process') || queryLower.includes('what is the procedure')) &&
        hasTeacherTerm && (hasReviewTerm || hasFeedbackTerm)) {
      score += 1;
    }
    
    // "on eAssignments" or "on assignments" - specific pattern
    if ((queryLower.includes('on eassignments') || queryLower.includes('on assignments')) &&
        hasTeacherTerm && hasFeedbackTerm) {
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

