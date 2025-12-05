/**
 * Enhanced Assignment Reattempt Matcher
 * Handles queries about attempting assignments multiple times
 */

export default class EnhancedAssignmentReattemptMatcher {
  constructor() {
    // Core patterns for reattempt queries
    this.patterns = {
      // "attempt more than once", "attempt multiple times", "attempt again"
      attemptMultiple: /(?:attempt|try|do|submit|take).*(?:more than once|multiple times?|again|many times?|twice|several times)/i,
      
      // "re-attempt", "retry", "retake", "redo", "resubmit"
      reattempt: /(?:re-?attempt|re-?try|re-?take|re-?do|re-?submit)/i,
      
      // "how many times can", "how many attempts"
      howManyTimes: /how many (?:times?|attempts?).*(?:attempt|try|do|submit|take)/i,
      
      // "is there a limit", "limit on attempts"
      limit: /(?:limit|maximum|max).*(?:attempt|try|submit)/i,
      
      // "after submit", "already submitted"
      afterSubmit: /(?:after|already).*(?:submit|hand in|turn in).*(?:again|more|change|improve|redo)/i,
      
      // "want to change", "improve score"
      improve: /(?:improve|change|fix|better).*(?:score|answer|grade|result)/i,
      
      // Specific "can students attempt" patterns
      canStudentsAttempt: /can (?:students?|i|we|my child|kids?).*(?:attempt|try|do|submit|take).*(?:assignment|homework|eassignment)/i,
      
      // "attempt policy", "reattempt rule"
      policy: /(?:attempt|reattempt|retry).*(?:policy|rule|regulation)/i,
      
      // "teacher see attempts", "what teacher sees"
      teacherView: /(?:teacher|instructor).*(?:see|view|know).*(?:attempt|submission)/i,
      
      // "practice again", "want to practice" (either order of practice/assignment)
      practiceAgain: /(?:(?:practice|practise|do|work on).*(?:assignment|homework)|(?:assignment|homework).*(?:practice|practise)).*(?:again|more|repeat)?/i,
      
      // "use the same assignment again just for practice after I have submitted it"
      assignmentPracticeAfterSubmit: /(?:assignment|homework).*(?:again).*(?:practice).*(?:after).*(?:submit|submitted)/i
    };
    
    // Keywords that indicate reattempt queries
    this.keywords = {
      strong: [
        'reattempt', 'retry', 'retake', 'redo', 'resubmit',
        'more than once', 'multiple times', 'attempt again',
        'try again', 'several times', 'many times',
        'practice again', 'do again',
        'use the same assignment again'
      ],
      medium: [
        'how many times', 'how many attempts', 'limit',
        'maximum', 'after submit', 'already submitted',
        'improve score', 'change answer', 'first attempt',
        'all my attempts', 'see attempts', 'teacher see',
        'learning purposes', 'practice purposes',
        'just for practice'
      ],
      context: [
        'assignment', 'homework', 'eassignment', 'work',
        'task', 'exercise'
      ]
    };
    
    // Exact match phrases
    this.exactPhrases = [
      'can students attempt an assignment more than once',
      'can i attempt my assignment multiple times',
      'can i do my homework more than once',
      'how many times can i attempt',
      'is there a limit to assignment attempts',
      'assignment reattempt policy',
      'will my teacher see all my attempts',
      'practice the assignment again',
      'practice assignment again'
    ];
  }
  
  /**
   * Match a query against reattempt patterns
   * @param {string} query - User query
   * @returns {Object} Match result with score and confidence
   */
  match(query) {
    if (!query || typeof query !== 'string') {
      return { matched: false, score: 0, confidence: 0 };
    }
    
    const lowerQuery = query.toLowerCase().trim();
    
    // EXCLUDE teacher queries about review/feedback - these should use teacher review matcher
    const hasTeacherTerm = /teacher|teachers|instructor|instructors|老师|教师/i.test(lowerQuery) || /老师|教师/.test(query);
    const hasReviewFeedbackTerm = /review|feedback|provide feedback|give feedback|查看|反馈|评价/i.test(lowerQuery) || /查看|反馈|评价/.test(query);
    
    if (hasTeacherTerm && hasReviewFeedbackTerm) {
      return { matched: false, score: 0, confidence: 0, details: ['Excluded: Teacher review/feedback query'] };
    }
    
    let score = 0;
    const details = [];
    
    // Check for exact phrase matches (highest priority)
    for (const phrase of this.exactPhrases) {
      if (lowerQuery.includes(phrase)) {
        score += 50;
        details.push(`Exact phrase match: "${phrase}"`);
        break;
      }
    }
    
    // Check patterns
    for (const [name, pattern] of Object.entries(this.patterns)) {
      if (pattern.test(lowerQuery)) {
        score += 30;
        details.push(`Pattern match: ${name}`);
      }
    }
    
    // Check strong keywords
    for (const keyword of this.keywords.strong) {
      if (lowerQuery.includes(keyword.toLowerCase())) {
        score += 20;
        details.push(`Strong keyword: "${keyword}"`);
      }
    }
    
    // Check medium keywords
    for (const keyword of this.keywords.medium) {
      if (lowerQuery.includes(keyword.toLowerCase())) {
        score += 10;
        details.push(`Medium keyword: "${keyword}"`);
      }
    }
    
    // Check for context (assignment/homework)
    const hasContext = this.keywords.context.some(ctx => 
      lowerQuery.includes(ctx.toLowerCase())
    );
    
    if (hasContext) {
      score += 15;
      details.push('Context: assignment/homework detected');
    }
    
    // Boost if contains both assignment/homework AND attempt-related terms
    const hasAssignment = /(?:assignment|homework|eassignment|work|task)/i.test(lowerQuery);
    const hasAttempt = /(?:attempt|try|time|again|limit|redo|retry|retake|resubmit|re-attempt)/i.test(lowerQuery);
    
    if (hasAssignment && hasAttempt) {
      score += 20;
      details.push('Combined: assignment + attempt terms');
    }
    
    // Special boost for "more than once" type queries
    if (/more than once|multiple times?/i.test(lowerQuery)) {
      score += 15;
      details.push('Boost: "more than once" phrasing');
    }
    
    // Special boost for "how many" questions
    if (/how many/i.test(lowerQuery) && hasAttempt) {
      score += 15;
      details.push('Boost: "how many" question about attempts');
    }
    
    // Penalize if it's clearly about other topics
    const penaltyTerms = [
      'login', 'password', 'account locked', 'forgot', 'reset password',
      'subscription', 'payment', 'reward', 'buddy', 'points'
    ];
    
    for (const term of penaltyTerms) {
      if (lowerQuery.includes(term)) {
        score -= 30;
        details.push(`Penalty: irrelevant term "${term}"`);
        break;
      }
    }
    
    // Calculate confidence
    const confidence = Math.min(score / 100, 1.0);
    const matched = score >= 40; // Threshold for match
    
    return {
      matched,
      score,
      confidence,
      details,
      threshold: 40
    };
  }
  
  /**
   * Get detailed match information for debugging
   * @param {string} query - User query
   * @returns {Object} Detailed match information
   */
  analyze(query) {
    const result = this.match(query);
    
    return {
      query,
      ...result,
      recommendation: result.matched ? 
        'Return assignment reattempt FAQ' : 
        'Use other matching methods',
      timestamp: new Date().toISOString()
    };
  }
}

// Example usage:
// const matcher = new EnhancedAssignmentReattemptMatcher();
// const result = matcher.match("Can students attempt an assignment more than once?");
// console.log(result); // { matched: true, score: 85, confidence: 0.85 }

