/**
 * Enhanced Homework Deletion Matcher
 * 
 * Specialized matcher for queries about accidentally submitting homework/assignments
 * and requesting deletion/removal of the submission
 */

export default class EnhancedHomeworkDeletionMatcher {
  constructor() {
    // Target FAQ to match
    this.targetFAQ = "I accidentally submitted my homework without completing it. Can you delete it for me?";
    
    // Strong indicator patterns - these are high-confidence patterns
    this.strongPatterns = [
      // English patterns
      /accidentally\s+submitted.*(?:homework|assignment|eassignment).*(?:delete|remove)/i,
      /(?:submitted|submit).*(?:homework|assignment|eassignment).*(?:by mistake|mistakenly|accidentally).*(?:delete|remove)/i,
      /(?:submitted|submit).*(?:homework|assignment|eassignment).*(?:without completing|before finishing|too early|incomplete)/i,
      /(?:delete|remove).*(?:homework|assignment|eassignment).*(?:accidentally|by mistake|mistakenly|submitted)/i,
      /(?:homework|assignment|eassignment).*(?:accidentally|by mistake|mistakenly).*(?:submitted|submit).*(?:delete|remove)/i,
      /can you (?:delete|remove).*(?:homework|assignment|eassignment).*(?:accidentally|by mistake|mistakenly|submitted)/i,
      /(?:homework|assignment|eassignment).*(?:submitted|submit).*(?:too early|before finishing|without completing|incomplete).*(?:delete|remove)/i,
      
      // Chinese patterns
      /不小心.*(?:提交|交).*(?:作业|功课|电子作业).*(?:删除|移除|取消)/,
      /(?:提交|交).*(?:作业|功课|电子作业).*(?:误|不小心|错误).*(?:删除|移除|取消)/,
      /(?:删除|移除|取消).*(?:提交|交).*(?:作业|功课|电子作业)/,
      /(?:作业|功课|电子作业).*(?:误提交|不小心提交).*(?:删除|移除|取消)/,
      /(?:提交|交).*(?:未完成|没完成).*(?:作业|功课|电子作业).*(?:删除|移除|取消)/,
      /可以.*(?:删除|移除|取消).*(?:提交|交).*(?:作业|功课|电子作业)/
    ];
    
    // Keywords that strongly indicate deletion intent
    this.deletionKeywords = {
      english: {
        // Deletion/removal terms
        deletionTerms: [
          'delete',
          'remove',
          'cancel',
          'undo',
          'erase',
          'clear',
          'withdraw'
        ],
        
        // Mistake indicators
        mistakeTerms: [
          'accidentally',
          'by mistake',
          'mistakenly',
          'error',
          'wrong',
          'oops',
          'oopsie'
        ],
        
        // Timing/completion issues
        timingTerms: [
          'too early',
          'too soon',
          'before finishing',
          'before i finished',
          'without completing',
          'without finishing',
          'incomplete',
          'not complete',
          'not finished',
          "wasn't complete",
          "wasn't finished",
          "didn't complete",
          "didn't finish"
        ],
        
        // Assignment/homework terms
        assignmentTerms: [
          'homework',
          'assignment',
          'eassignment',
          'e-assignment',
          'online homework',
          'online assignment',
          'work',
          'task'
        ],
        
        // Request patterns
        requestTerms: [
          'can you',
          'could you',
          'please',
          'help me',
          'i need to',
          'i want to',
          'would you'
        ]
      },
      
      chinese: {
        // Deletion/removal terms
        deletionTerms: [
          '删除',
          '移除',
          '取消',
          '撤销',
          '清除'
        ],
        
        // Mistake indicators
        mistakeTerms: [
          '不小心',
          '误',
          '错误',
          '错误地'
        ],
        
        // Timing/completion issues
        timingTerms: [
          '未完成',
          '没完成',
          '未做完',
          '没做完',
          '提前提交',
          '太早提交'
        ],
        
        // Assignment/homework terms
        assignmentTerms: [
          '作业',
          '功课',
          '电子作业',
          '网上作业',
          '任务'
        ],
        
        // Request patterns
        requestTerms: [
          '可以',
          '能',
          '请',
          '帮我',
          '帮我删除',
          '帮我移除'
        ]
      }
    };
  }

  /**
   * Main matching function
   */
  match(query, faqs) {
    if (!query || typeof query !== 'string') {
      return null;
    }
    
    const queryLower = query.toLowerCase().trim();
    const originalQuery = query;
    
    // Quick check: if it doesn't contain any deletion, mistake, or assignment terms, skip
    // But be more lenient - allow through if it has deletion terms OR (mistake/timing + assignment)
    const hasDeletionTerm = 
      this.deletionKeywords.english.deletionTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.deletionTerms.some(term => originalQuery.includes(term));
    
    const hasMistakeOrTiming = 
      this.deletionKeywords.english.mistakeTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.english.timingTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.mistakeTerms.some(term => originalQuery.includes(term)) ||
      this.deletionKeywords.chinese.timingTerms.some(term => originalQuery.includes(term));
    
    const hasAssignmentTerm = 
      this.deletionKeywords.english.assignmentTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.assignmentTerms.some(term => originalQuery.includes(term));
    
    // Allow through if: has deletion term OR (has mistake/timing AND assignment)
    if (!hasDeletionTerm && !(hasMistakeOrTiming && hasAssignmentTerm)) {
      return null;
    }
    
    // Check for strong patterns first (highest confidence)
    const hasStrongPattern = this.strongPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    
    if (hasStrongPattern) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ ||
        f.questionEn === "I accidentally submitted my homework without completing it. Can you delete it for me?"
      );
      
      if (faq) {
        return {
          faq: faq,
          score: 0.95,
          confidence: 0.95,
          matchType: 'enhanced_homework_deletion',
          reason: 'Strong pattern match for homework deletion query'
        };
      }
    }
    
    // Calculate match confidence
    const confidence = this.calculateConfidence(queryLower, originalQuery);
    
    // If confidence is high enough, return the homework deletion FAQ
    // Lower threshold to catch more variations
    if (confidence >= 0.4) {
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ ||
        f.questionEn === "I accidentally submitted my homework without completing it. Can you delete it for me?"
      );
      
      if (faq) {
        return {
          faq: faq,
          score: confidence,
          confidence: confidence,
          matchType: 'enhanced_homework_deletion',
          reason: 'Query is about deleting accidentally submitted homework'
        };
      }
    }
    
    return null;
  }

  /**
   * Quick check if query has deletion or mistake terms
   */
  hasDeletionOrMistakeTerms(queryLower, originalQuery) {
    // Check for deletion terms
    const hasDeletionTerm = 
      this.deletionKeywords.english.deletionTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.deletionTerms.some(term => originalQuery.includes(term));
    
    // Check for mistake terms
    const hasMistakeTerm = 
      this.deletionKeywords.english.mistakeTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.mistakeTerms.some(term => originalQuery.includes(term));
    
    // Check for timing/completion terms
    const hasTimingTerm = 
      this.deletionKeywords.english.timingTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.timingTerms.some(term => originalQuery.includes(term));
    
    // Check for submitted/submit terms (indicates submission happened)
    const hasSubmitTerm = /(?:submitted|submit|交|提交)/i.test(queryLower) || /(?:交|提交)/.test(originalQuery);
    
    // Must have at least one deletion term AND (mistake term OR timing term OR submit term)
    // OR if it has strong pattern, allow it through
    const hasStrongPattern = this.strongPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    
    if (hasStrongPattern) {
      return true;
    }
    
    return hasDeletionTerm && (hasMistakeTerm || hasTimingTerm || hasSubmitTerm);
  }

  /**
   * Calculate confidence score for the match
   */
  calculateConfidence(queryLower, originalQuery) {
    let score = 0;
    const maxScore = 10;
    
    // 1. Strong pattern match (5 points) - highest weight
    const hasStrongPattern = this.strongPatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    if (hasStrongPattern) {
      score += 5;
    }
    
    // 2. Deletion terms (3 points) - very important
    const hasDeletionTerm = 
      this.deletionKeywords.english.deletionTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.deletionTerms.some(term => originalQuery.includes(term));
    if (hasDeletionTerm) {
      score += 3;
    }
    
    // 3. Mistake terms (3 points) - very important
    const hasMistakeTerm = 
      this.deletionKeywords.english.mistakeTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.mistakeTerms.some(term => originalQuery.includes(term));
    if (hasMistakeTerm) {
      score += 3;
    }
    
    // 4. Timing/completion terms (3 points) - very important
    const hasTimingTerm = 
      this.deletionKeywords.english.timingTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.timingTerms.some(term => originalQuery.includes(term));
    if (hasTimingTerm) {
      score += 3;
    }
    
    // 5. Assignment/homework terms (2 points) - important context
    const hasAssignmentTerm = 
      this.deletionKeywords.english.assignmentTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.assignmentTerms.some(term => originalQuery.includes(term));
    if (hasAssignmentTerm) {
      score += 2;
    }
    
    // 5.5. Submitted/submit terms (2 points) - indicates submission happened
    const hasSubmitTerm = /(?:submitted|submit|交|提交)/i.test(queryLower) || /(?:交|提交)/.test(originalQuery);
    if (hasSubmitTerm) {
      score += 2;
    }
    
    // 6. Request patterns (1 point)
    const hasRequestTerm = 
      this.deletionKeywords.english.requestTerms.some(term => queryLower.includes(term)) ||
      this.deletionKeywords.chinese.requestTerms.some(term => originalQuery.includes(term));
    if (hasRequestTerm) {
      score += 1;
    }
    
    // Bonus: Multiple deletion terms
    const deletionTermCount = this.deletionKeywords.english.deletionTerms.filter(term => 
      queryLower.includes(term)
    ).length + this.deletionKeywords.chinese.deletionTerms.filter(term => 
      originalQuery.includes(term)
    ).length;
    if (deletionTermCount > 1) {
      score += 2;
    }
    
    // Bonus: Multiple mistake/timing terms
    const mistakeTimingCount = 
      this.deletionKeywords.english.mistakeTerms.filter(term => queryLower.includes(term)).length +
      this.deletionKeywords.english.timingTerms.filter(term => queryLower.includes(term)).length +
      this.deletionKeywords.chinese.mistakeTerms.filter(term => originalQuery.includes(term)).length +
      this.deletionKeywords.chinese.timingTerms.filter(term => originalQuery.includes(term)).length;
    if (mistakeTimingCount > 1) {
      score += 2;
    }
    
    // Big bonus: Has deletion + mistake/timing + assignment (classic pattern)
    if (hasDeletionTerm && (hasMistakeTerm || hasTimingTerm) && hasAssignmentTerm) {
      score += 3;
    }
    
    // Penalty: If it mentions teacher or assignment creation without deletion intent, it's probably not about deletion
    const hasTeacherOrCreate = /teacher|teachers|instructor|create|assign|publish|发布|创建|布置/i.test(queryLower);
    const hasDeletionIntent = /delete|remove|取消|删除/i.test(queryLower) || 
                              /accidentally|by mistake|mistakenly|不小心|误/i.test(queryLower);
    if (hasTeacherOrCreate && !hasDeletionIntent) {
      score -= 2;
    }
    
    // Special handling for queries that mention "delete" or "remove" with homework/assignment
    // These should have high confidence even without mistake terms if deletion is explicit
    if (hasDeletionTerm && hasAssignmentTerm && !hasMistakeTerm && !hasTimingTerm) {
      // If deletion is explicit but no mistake/timing, still give points
      score += 2;
    }
    
    // Special handling: "accidentally submitted" or "by mistake" with assignment = high confidence
    if ((hasMistakeTerm || hasTimingTerm) && hasAssignmentTerm && hasSubmitTerm) {
      score += 2;
    }
    
    // Normalize score to 0-1 range
    return Math.min(Math.max(score / maxScore, 0), 1.0);
  }

  /**
   * Get confidence level description
   */
  getConfidenceLevel(score) {
    if (score >= 0.9) return 'very_high';
    if (score >= 0.7) return 'high';
    if (score >= 0.6) return 'medium';
    if (score >= 0.4) return 'low';
    return 'very_low';
  }
}

