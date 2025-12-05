// Enhanced PSLE Support Matcher
// Specifically designed to match queries about PSLE exam support on eZhishi

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class EnhancedPSLESupportMatcher {
  constructor() {
    this.pslePatterns = [
      // Direct PSLE support queries - more flexible patterns
      /(does|do|is|can|will)\s+(ezhishi|e[-\s]?zhishi)\s+(offer|provide|have|support|help|assist|give)\s+(support|help|assistance|practice|preparation|materials|resources|content)\s+(for|with|on)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      /(does|do|is|can|will)\s+(ezhishi|e[-\s]?zhishi)\s+(support|help|assist|provide|offer|have)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      /(is\s+there|does\s+(ezhishi|e[-\s]?zhishi)\s+have)\s+(psle|p\.?s\.?l\.?e\.?)\s+(support|help|practice|preparation|materials|resources|content)/i,
      /(psle|p\.?s\.?l\.?e\.?)\s+(support|help|practice|preparation|materials|resources|content|exam|examination)\s+(on|in|for|with)\s+(ezhishi|e[-\s]?zhishi)/i,
      /(ezhishi|e[-\s]?zhishi)\s+(psle|p\.?s\.?l\.?e\.?)\s+(support|help|practice|preparation|materials|resources|content)/i,
      // More flexible: PSLE anywhere in query with support/help keywords
      /(psle|p\.?s\.?l\.?e\.?).*(support|help|assist|provide|offer|have)/i,
      /(support|help|assist|provide|offer|have).*(psle|p\.?s\.?l\.?e\.?)/i,
      
      // PSLE preparation queries
      /(can|how\s+can|does|do)\s+(i|you|ezhishi|e[-\s]?zhishi)\s+(use|prepare|help|assist|support)\s+(for|with)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      /(prepare|preparation|prepare\s+for|get\s+ready\s+for)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      /(psle|p\.?s\.?l\.?e\.?)\s+(preparation|prep|practice|exam\s+preparation)/i,
      
      // PSLE practice queries
      /(does|do|is|can|are)\s+(ezhishi|e[-\s]?zhishi|there)\s+(have|offer|provide|include)\s+(psle|p\.?s\.?l\.?e\.?)\s+(practice|questions|exercises|tests|assessments|materials|format)/i,
      /(psle|p\.?s\.?l\.?e\.?)\s+(practice|questions|exercises|tests|assessments|materials|format|oral|listening|composition|comprehension|language\s+use)/i,
      /(practice|questions|exercises|tests|assessments)\s+(for|on|with)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      
      // PSLE exam content queries
      /(does|do|is|can)\s+(ezhishi|e[-\s]?zhishi)\s+(cover|include|have|offer|provide)\s+(psle|p\.?s\.?l\.?e\.?)\s+(exam|examination|content|materials|resources)/i,
      /(psle|p\.?s\.?l\.?e\.?)\s+(exam|examination|content|materials|resources|coverage)/i,
      
      // PSLE usefulness queries - more specific patterns
      /(is|does)\s+(ezhishi|e[-\s]?zhishi)\s+(useful|good|suitable|helpful|appropriate)\s+(for|with)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      /(is|does)\s+(ezhishi|e[-\s]?zhishi)\s+(useful|good|suitable|helpful|appropriate)\s+(for|with)\s+(psle|p\.?s\.?l\.?e\.?)\s+(exam|examination)/i,
      /(can|how\s+can)\s+(ezhishi|e[-\s]?zhishi)\s+(help|assist|support)\s+(with|for)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      // Catch "useful for PSLE" pattern
      /(useful|good|suitable|helpful|appropriate)\s+(for|with)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      
      // PSLE revision queries
      /(psle|p\.?s\.?l\.?e\.?)\s+(revision|review|study)/i,
      /(revision|review|study)\s+(for|with)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      
      // Timed assessments
      /(timed|time[-\s]?based)\s+(assessments?|tests?|exams?)\s+(for|on|with)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      /(psle|p\.?s\.?l\.?e\.?)\s+(timed|time[-\s]?based)\s+(assessments?|tests?|exams?)/i,
      
      // Exam readiness
      /(exam|examination)\s+(readiness|preparation|prep)\s+(for|with)\s+(psle|p\.?s\.?l\.?e\.?)/i,
      /(psle|p\.?s\.?l\.?e\.?)\s+(exam|examination)\s+(readiness|preparation|prep)/i,
      
      // Chinese patterns
      /(ezhishi|e[-\s]?zhishi|知识网)\s*(是否|有|提供|支持|帮助|可以)\s*(psle|p\.?s\.?l\.?e\.?|小六会考)\s*(支持|帮助|练习|准备|材料|资源|内容|考试)/i,
      /(psle|p\.?s\.?l\.?e\.?|小六会考)\s*(支持|帮助|练习|准备|材料|资源|内容|考试)\s*(在|于|用|通过)\s*(ezhishi|e[-\s]?zhishi|知识网)/i,
      /(可以|能|如何|怎样)\s*(用|使用|通过)\s*(ezhishi|e[-\s]?zhishi|知识网)\s*(准备|帮助|支持)\s*(psle|p\.?s\.?l\.?e\.?|小六会考)/i,
      /(ezhishi|e[-\s]?zhishi|知识网)\s*(有|提供|支持)\s*(psle|p\.?s\.?l\.?e\.?|小六会考)\s*(练习|口试|听力|作文|理解|语言运用)/i,
      /(psle|p\.?s\.?l\.?e\.?|小六会考)\s*(练习|口试|听力|作文|理解|语言运用)\s*(在|于|用|通过)\s*(ezhishi|e[-\s]?zhishi|知识网)/i,
      /(准备|复习|练习)\s*(psle|p\.?s\.?l\.?e\.?|小六会考)/i,
      /(psle|p\.?s\.?l\.?e\.?|小六会考)\s*(准备|复习|练习)/i,
      
      // General PSLE mentions with eZhishi
      /(psle|p\.?s\.?l\.?e\.?)\s*(ezhishi|e[-\s]?zhishi)/i,
      /(ezhishi|e[-\s]?zhishi)\s*(psle|p\.?s\.?l\.?e\.?)/i,
      
      // Child taking PSLE
      /(my|my\s+child|child)\s+(is\s+taking|taking|will\s+take|taking)\s+(psle|p\.?s\.?l\.?e\.?)/i,
    ];
    
    this.psleKeywords = [
      'psle', 'p.s.l.e', 'primary school leaving examination',
      '小六会考', '小学离校考试'
    ];
    
    this.targetFAQ = 'Does eZhishi offer support for PSLE exam?';
  }

  async findMatch(userInput) {
    const normalizedInput = userInput.trim().toLowerCase();
    
    // Must contain PSLE keyword
    const hasPSLE = this.psleKeywords.some(keyword => 
      normalizedInput.includes(keyword.toLowerCase())
    );
    
    if (!hasPSLE) {
      return { success: false };
    }
    
    // Check if query matches any PSLE pattern
    const patternMatch = this.pslePatterns.some(pattern => 
      pattern.test(userInput)
    );
    
    // Also check for common PSLE-related words
    const psleRelatedWords = [
      'support', 'help', 'practice', 'preparation', 'prep', 'exam', 'examination',
      'materials', 'resources', 'content', 'questions', 'exercises', 'tests',
      'assessments', 'oral', 'listening', 'composition', 'comprehension',
      'language use', 'format', 'timed', 'readiness', 'revision', 'study',
      '准备', '练习', '考试', '材料', '资源', '内容', '问题', '练习', '测试',
      '口试', '听力', '作文', '理解', '语言运用', '格式', '定时', '准备', '复习'
    ];
    
    const hasRelatedWords = psleRelatedWords.some(word => 
      normalizedInput.includes(word.toLowerCase())
    );
    
    // If no pattern match, check if it has PSLE + related words
    // Also accept if PSLE is mentioned with eZhishi in the query
    const mentionsEZhishi = /(ezhishi|e[-\s]?zhishi|知识网)/i.test(userInput);
    
    // If PSLE is mentioned with eZhishi, it's very likely a PSLE support query
    // Accept it even without pattern match
    if (hasPSLE && mentionsEZhishi) {
      // This is a PSLE query, proceed to return the FAQ
      // Force match even if no pattern matched
    } else if (!patternMatch && !hasRelatedWords) {
      return { success: false };
    }
    
    // Additional check: if PSLE is present and query contains words like "useful", "good", "suitable", etc.
    // it's asking about PSLE support
    const usefulnessWords = ['useful', 'good', 'suitable', 'helpful', 'appropriate', 'can help', 'will help'];
    const hasUsefulnessWord = usefulnessWords.some(word => normalizedInput.includes(word));
    if (hasPSLE && hasUsefulnessWord && mentionsEZhishi) {
      // Definitely a PSLE support query
    } else if (hasPSLE && !mentionsEZhishi && !patternMatch && !hasRelatedWords) {
      return { success: false };
    }
    
    // Load FAQs
    const faqsPath = path.join(__dirname, 'data', 'faqs_updated_full.json');
    const faqs = JSON.parse(fs.readFileSync(faqsPath, 'utf-8'));
    
    // Find the target FAQ
    let targetFAQ = faqs.find(faq => 
      faq.questionEn === this.targetFAQ
    );
    
    if (!targetFAQ) {
      return { success: false };
    }
    
    // Calculate confidence based on pattern match and keyword matches
    let confidence = 0.85; // Base confidence for PSLE queries
    
    if (patternMatch) {
      confidence = 0.98; // Very high confidence for pattern matches
    } else if (hasRelatedWords) {
      confidence = 0.90; // High confidence for keyword matches
    }
    
    // Exact question match gets perfect confidence
    if (userInput.trim().toLowerCase() === this.targetFAQ.toLowerCase()) {
      confidence = 1.0;
    }
    
    // Boost confidence if query contains multiple PSLE-related terms
    const psleTermCount = psleRelatedWords.filter(word => 
      normalizedInput.includes(word.toLowerCase())
    ).length;
    if (psleTermCount >= 2) {
      confidence = Math.min(1.0, confidence + 0.05);
    }
    
    return {
      success: true,
      matchedFAQ: targetFAQ.questionEn,
      answer: targetFAQ.answer,
      confidence: confidence,
      matchType: 'psle_support'
    };
  }
}

export default EnhancedPSLESupportMatcher;

