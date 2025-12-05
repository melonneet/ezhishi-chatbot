/**
 * Enhanced Errors in Questions Matcher
 * 
 * Specialized matcher for queries about errors, mistakes, or wrong answers in questions on the eZhishi platform
 * Handles queries about reporting errors found in questions, exercises, assignments, etc.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class EnhancedErrorsInQuestionsMatcher {
  constructor() {
    // Error-related keywords
    this.errorKeywords = {
      english: {
        errorTerms: [
          'error',
          'errors',
          'mistake',
          'mistakes',
          'wrong',
          'incorrect',
          'problem',
          'problems',
          'issue',
          'issues',
          'bug',
          'bugs',
          'fault',
          'faulty'
        ],
        
        questionTerms: [
          'question',
          'questions',
          'exercise',
          'exercises',
          'assignment',
          'assignments',
          'homework',
          'problem',
          'problems',
          'task',
          'tasks',
          'quiz',
          'quizzes',
          'test',
          'tests'
        ],
        
        actionTerms: [
          'found',
          'find',
          'discovered',
          'notice',
          'noticed',
          'see',
          'saw',
          'see',
          'report',
          'reporting',
          'reporting',
          'tell',
          'telling',
          'inform',
          'informing'
        ],
        
        platformTerms: [
          'ezhishi',
          'platform',
          'website',
          'site',
          'app',
          'application'
        ]
      },
      
      chinese: {
        errorTerms: [
          '错误',
          '错误',
          '问题',
          '问题',
          '错误答案',
          '错误',
          '不对',
          '不正确',
          '有误',
          '有错误'
        ],
        
        questionTerms: [
          '题目',
          '题目',
          '练习',
          '作业',
          '题目',
          '问题',
          '题目',
          '测试',
          '测验'
        ],
        
        actionTerms: [
          '发现',
          '找到',
          '看到',
          '注意到',
          '报告',
          '告诉',
          '通知',
          '反馈'
        ],
        
        platformTerms: [
          'ezhishi',
          '平台',
          '网站',
          '应用'
        ]
      }
    };

    // Strong indicator patterns
    this.strongPatterns = [
      // English patterns - "found/discovered/noticed errors"
      /(found|find|discovered|notice|noticed|see|saw)\s+(some|an?|the)?\s*(error|errors|mistake|mistakes|wrong|incorrect|problem|problems|issue|issues)\s+(in|with|on)\s+(the\s+)?(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      /(found|find|discovered|notice|noticed|see|saw)\s+(some|an?|the)?\s*(error|errors|mistake|mistakes|wrong|incorrect|problem|problems|issue|issues)\s+(in|with|on)\s+(a\s+)?(question|exercise|assignment|homework)/i,
      
      // "There is/are error(s)"
      /(there\s+is|there\s+are)\s+(an?\s+)?(error|errors|mistake|mistakes|wrong|problem|problems|issue|issues)\s+(in|with|on)\s+(the\s+)?(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      /(there\s+is|there\s+are)\s+(an?\s+)?(error|errors|mistake|mistakes|wrong|problem|problems|issue|issues)\s+(in|with|on)\s+(a\s+)?(question|exercise|assignment|homework)/i,
      
      // "questions have errors"
      /(question|questions|exercise|exercises|assignment|assignments|homework)\s+(have|has|contain|contains)\s+(error|errors|mistake|mistakes|wrong|problem|problems|issue|issues)/i,
      
      // "error in questions"
      /(error|errors|mistake|mistakes|wrong|problem|problems|issue|issues)\s+(in|with|on)\s+(the\s+)?(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      /(error|errors|mistake|mistakes|wrong|problem|problems|issue|issues)\s+(in|with|on)\s+(a\s+)?(question|exercise|assignment|homework)/i,
      
      // "wrong/incorrect answers"
      /(found|find|discovered|notice|noticed|see|saw)\s+(some|an?|the)?\s*(wrong|incorrect)\s+(answer|answers)\s+(in|with|on)/i,
      /(wrong|incorrect)\s+(answer|answers)\s+(in|with|on)\s+(the\s+)?(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // "how/what/who to report errors"
      /(how|what|who)\s+(can|do|should)\s+(i|we)\s+(report|tell|inform)\s+(error|errors|mistake|mistakes|problem|problems|issue|issues)\s+(in|with|on)\s+(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // "I want/need to report"
      /(i|we)\s+(want|need|would\s+like)\s+to\s+(report|tell|inform)\s+(error|errors|mistake|mistakes|problem|problems|issue|issues)\s+(in|with|on)\s+(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // "can you help me report"
      /(can|will)\s+(you|someone)\s+(help|assist)\s+(me|us)\s+(report|with)\s+(error|errors|mistake|mistakes|problem|problems|issue|issues)\s+(in|with|on)\s+(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // "help me report"
      /(please\s+)?(help|assist)\s+(me|us)\s+(report|with)\s+(error|errors|mistake|mistakes|problem|problems|issue|issues)\s+(in|with|on)\s+(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // "I need help with errors"
      /(i|we)\s+(need|want)\s+help\s+(with|for)\s+(error|errors|mistake|mistakes|problem|problems|issue|issues)\s+(in|with|on)\s+(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      /(i|we)\s+(need|want)\s+help\s+(with|for)\s+(error|errors|mistake|mistakes|problem|problems|issue|issues)\s+(in|with|on)\s+(question|questions)/i,
      
      // "What should/can I do" with errors
      /(what|how)\s+(should|can|do)\s+(i|we)\s+(do|if)\s+.*(error|errors|mistake|mistakes|problem|problems|issue|issues).*(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      /(error|errors|mistake|mistakes|problem|problems|issue|issues).*(question|questions|exercise|exercises|assignment|assignments|homework).*(what|how)\s+(should|can|do)\s+(i|we)\s+(do|if)/i,
      
      // More flexible patterns for "there is/are" with singular question
      /there\s+is\s+(an?\s+)?(error|mistake|problem|issue)\s+(in|with|on)\s+(a\s+)?(question|exercise|assignment|homework)/i,
      /there\s+is\s+(a\s+)?(problem|issue)\s+(with|in|on)\s+(the\s+)?(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      /there\s+are\s+(mistakes|errors|problems|issues)\s+(in|with|on)\s+(the\s+)?(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // "found an error in a question" (singular)
      /(found|find|discovered)\s+(an?\s+)?(error|mistake|problem|issue)\s+(in|with|on)\s+(a\s+)?(question|exercise|assignment|homework)/i,
      
      // "what should/can I do" with errors in questions (at end)
      /(error|errors|mistake|mistakes|problem|problems|issue|issues).*(question|questions|exercise|exercises|assignment|assignments|homework).*(what\s+(should|can)\s+(i|we)\s+do)/i,
      /(found|find|discovered).*(error|errors|mistake|mistakes|problem|problems|issue|issues).*(question|questions|exercise|exercises|assignment|assignments|homework).*(what\s+(should|can)\s+(i|we)\s+do)/i,
      
      // "can you help me report" - more flexible
      /(can|will)\s+(you|someone)\s+(help|assist)\s+(me|us)\s+(report|with).*(error|errors|mistake|mistakes|problem|problems|issue|issues).*(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // "please help me report" - more flexible
      /(please\s+)?(help|assist)\s+(me|us)\s+(report|with).*(error|errors|mistake|mistakes|problem|problems|issue|issues).*(question|questions|exercise|exercises|assignment|assignments|homework)/i,
      
      // Chinese patterns
      /(发现|找到|看到|注意到)\s*(了)?\s*(一些|一个|有)?\s*(错误|问题|错误答案|不对|不正确|有误)\s*(在|于|的)?\s*(题目|练习|作业|问题)/,
      /(题目|练习|作业|问题)\s*(有|存在|包含)\s*(错误|问题|错误答案|不对|不正确|有误)/,
      /(错误|问题|错误答案|不对|不正确|有误)\s*(在|于|的)?\s*(题目|练习|作业|问题)/,
      /(如何|怎样|怎么|谁)\s*(可以|能|应该)\s*(报告|告诉|通知|反馈)\s*(题目|练习|作业|问题)\s*(中|里)?\s*(的)?\s*(错误|问题|错误答案)/,
      /(我|我们)\s*(想|要|需要)\s*(报告|告诉|通知|反馈)\s*(题目|练习|作业|问题)\s*(中|里)?\s*(的)?\s*(错误|问题|错误答案)/,
      /(可以|能)\s*(帮|帮助|协助)\s*(我|我们)\s*(报告|处理)\s*(题目|练习|作业|问题)\s*(中|里)?\s*(的)?\s*(错误|问题|错误答案)/,
      /(请)?\s*(帮|帮助|协助)\s*(我|我们)\s*(报告|处理)\s*(题目|练习|作业|问题)\s*(中|里)?\s*(的)?\s*(错误|问题|错误答案)/
    ];

    // Target FAQ
    this.targetFAQ = "I found some errors in the questions on the eZhishi platform.";
  }

  /**
   * Main matching function
   */
  async findMatch(userInput) {
    const normalizedInput = userInput.trim().toLowerCase();
    const originalInput = userInput.trim();

    // Special-case: generic "technical issues" phrasing in Chinese should go to
    // the general technical-support FAQ, not the "errors in questions" FAQ.
    if (/技术问题.*要怎么办/.test(originalInput)) {
      return { success: false };
    }

    // 🔒 SAFETY GUARD: Do NOT treat generic technical issues (without explicit question context)
    // as "errors in questions". This prevents conflicts with the general technical-issues FAQ.
    // If the query mentions technical/system/platform issues but NOT questions/exercises,
    // we immediately return no match so that the technical-support matcher/FAQ can take over.
    const hasTechWords =
      /(技术问题|技术上.*问题|系统问题|平台问题)/.test(originalInput) ||
      (normalizedInput.includes('technical') &&
        (normalizedInput.includes('problem') ||
         normalizedInput.includes('issue') ||
         normalizedInput.includes('trouble')));
    const hasQuestionContext =
      this.errorKeywords.english.questionTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.questionTerms.some(term => originalInput.includes(term));

    if (hasTechWords && !hasQuestionContext) {
      return { success: false };
    }
    
    // Check for error and question keywords directly (most lenient approach)
    // This is the PRIMARY matching logic - catch ALL queries with both terms
    const hasErrorTerm = this.errorKeywords.english.errorTerms.some(term => normalizedInput.includes(term)) ||
                        this.errorKeywords.chinese.errorTerms.some(term => originalInput.includes(term));
    const hasQuestionTerm = this.errorKeywords.english.questionTerms.some(term => normalizedInput.includes(term)) ||
                           this.errorKeywords.chinese.questionTerms.some(term => originalInput.includes(term));
    
    // CRITICAL: If it has both error and question terms, it's definitely about errors in questions
    // Return immediately with high confidence - this catches ALL variations
    if (hasErrorTerm && hasQuestionTerm) {
      const faq = await this.getTargetFAQ();
      if (faq) {
        return {
          success: true,
          matchedFAQ: faq.questionEn,
          answer: faq.answer,
          confidence: 0.99,
          matchType: 'enhanced_errors_in_questions'
        };
      }
    }
    
    // Check for strong patterns as secondary check
    const hasStrongPattern = this.strongPatterns.some(pattern => 
      pattern.test(normalizedInput) || pattern.test(originalInput)
    );
    
    if (hasStrongPattern) {
      const faq = await this.getTargetFAQ();
      if (faq) {
        return {
          success: true,
          matchedFAQ: faq.questionEn,
          answer: faq.answer,
          confidence: 0.98,
          matchType: 'enhanced_errors_in_questions'
        };
      }
    }
    
    // Calculate confidence score as final fallback
    const confidence = this.calculateConfidence(normalizedInput, originalInput);
    
    if (confidence >= 0.3) {
      const faq = await this.getTargetFAQ();
      if (faq) {
        return {
          success: true,
          matchedFAQ: faq.questionEn,
          answer: faq.answer,
          confidence: Math.max(confidence, 0.7),
          matchType: 'enhanced_errors_in_questions'
        };
      }
    }
    
    return { success: false };
  }

  /**
   * Quick check if query has error-related terms
   */
  hasErrorTerms(normalizedInput, originalInput) {
    // Check for error terms
    const hasErrorTerm = 
      this.errorKeywords.english.errorTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.errorTerms.some(term => originalInput.includes(term));
    
    // Check for question terms
    const hasQuestionTerm = 
      this.errorKeywords.english.questionTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.questionTerms.some(term => originalInput.includes(term));
    
    // Check for action terms (found, discovered, etc.)
    const hasActionTerm = 
      this.errorKeywords.english.actionTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.actionTerms.some(term => originalInput.includes(term));
    
    // Check for "help" with errors (special case)
    const hasHelpWithErrors = 
      (normalizedInput.includes('help') && hasErrorTerm && hasQuestionTerm) ||
      (normalizedInput.includes('help') && normalizedInput.includes('error') && normalizedInput.includes('question'));
    
    // Check for "there is/are" with error and question
    const hasThereIsAre = /there\s+(is|are)/i.test(normalizedInput) && hasErrorTerm && hasQuestionTerm;
    
    // Must have at least error term AND (question term OR action term OR help with errors OR there is/are pattern)
    // Also allow if it has both error and question terms (more lenient)
    return hasErrorTerm && (hasQuestionTerm || hasActionTerm || hasHelpWithErrors || hasThereIsAre || (hasErrorTerm && hasQuestionTerm));
  }

  /**
   * Calculate confidence score for the match
   */
  calculateConfidence(normalizedInput, originalInput) {
    let score = 0;
    const maxScore = 10;
    
    // 1. Strong pattern match (4 points) - highest weight
    const hasStrongPattern = this.strongPatterns.some(pattern => 
      pattern.test(normalizedInput) || pattern.test(originalInput)
    );
    if (hasStrongPattern) {
      score += 4;
    }
    
    // 2. Error terms (2 points)
    const errorTermCount = 
      this.errorKeywords.english.errorTerms.filter(term => normalizedInput.includes(term)).length +
      this.errorKeywords.chinese.errorTerms.filter(term => originalInput.includes(term)).length;
    if (errorTermCount > 0) {
      score += Math.min(2, errorTermCount * 0.5);
    }
    
    // 3. Question terms (2 points)
    const questionTermCount = 
      this.errorKeywords.english.questionTerms.filter(term => normalizedInput.includes(term)).length +
      this.errorKeywords.chinese.questionTerms.filter(term => originalInput.includes(term)).length;
    if (questionTermCount > 0) {
      score += Math.min(2, questionTermCount * 0.5);
    }
    
    // 4. Action terms (1 point)
    const hasActionTerm = 
      this.errorKeywords.english.actionTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.actionTerms.some(term => originalInput.includes(term));
    if (hasActionTerm) {
      score += 1;
    }
    
    // 5. Platform terms (1 point)
    const hasPlatformTerm = 
      this.errorKeywords.english.platformTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.platformTerms.some(term => originalInput.includes(term));
    if (hasPlatformTerm) {
      score += 1;
    }
    
    // Bonus: "found errors" together
    if (normalizedInput.includes('found error') || normalizedInput.includes('found mistake') ||
        normalizedInput.includes('found wrong') || normalizedInput.includes('found problem') ||
        originalInput.includes('发现错误') || originalInput.includes('发现问题')) {
      score += 2;
    }
    
    // Bonus: "report errors" together
    if (normalizedInput.includes('report error') || normalizedInput.includes('report mistake') ||
        normalizedInput.includes('report problem') || originalInput.includes('报告错误') ||
        originalInput.includes('报告问题')) {
      score += 2;
    }
    
    // Bonus: "help with errors" or "help me report"
    if ((normalizedInput.includes('help') && normalizedInput.includes('error') && normalizedInput.includes('question')) ||
        (normalizedInput.includes('help') && normalizedInput.includes('report') && normalizedInput.includes('error'))) {
      score += 2;
    }
    
    // Bonus: "what should/can I do" with errors
    if ((normalizedInput.includes('what') || normalizedInput.includes('how')) && 
        (normalizedInput.includes('should') || normalizedInput.includes('can') || normalizedInput.includes('do')) &&
        normalizedInput.includes('error') && normalizedInput.includes('question')) {
      score += 2;
    }
    
    // Penalty: If query is too generic (e.g., just "help" or "error") - but not if it has both error and question
    const hasErrorTerm =
      this.errorKeywords.english.errorTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.errorTerms.some(term => originalInput.includes(term));
    const hasQuestionTerm =
      this.errorKeywords.english.questionTerms.some(term => normalizedInput.includes(term)) ||
      this.errorKeywords.chinese.questionTerms.some(term => originalInput.includes(term));

    if (normalizedInput.split(/\s+/).length <= 2 && !hasStrongPattern && !(hasErrorTerm && hasQuestionTerm)) {
      score -= 1;
    }
    
    // Normalize score to 0-1 range
    return Math.min(Math.max(score / maxScore, 0), 1.0);
  }

  /**
   * Get the target FAQ
   */
  async getTargetFAQ() {
    try {
      const faqsPath = path.join(__dirname, 'data', 'faqs_updated_full.json');
      const faqs = JSON.parse(fs.readFileSync(faqsPath, 'utf-8'));
      
      const faq = faqs.find(f => 
        f.questionEn === this.targetFAQ ||
        f.questionEn === "I found some errors in the questions on the eZhishi platform."
      );
      
      return faq || null;
    } catch (error) {
      console.error('Error loading FAQs:', error);
      return null;
    }
  }
}

