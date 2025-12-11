// Enhanced Contact Support Matcher
// Specifically designed to match queries about contacting eZhishi support

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class EnhancedContactSupportMatcher {
  constructor() {
    this.contactSupportPatterns = [
      // Direct contact queries - more flexible patterns
      /how\s+(can|do|will)\s+i\s+(contact|reach|get\s+in\s+touch|speak|talk)\s+(ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk|service)/i,
      /how\s+(can|do|will)\s+i\s+(contact|reach|get\s+in\s+touch|speak|talk)\s+(to|with)\s+(ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk|service)/i,
      /(contact|reach|get\s+in\s+touch|speak|talk)\s+(to|with)\s+(ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk|service)/i,
      /(ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk)\s+(contact|phone|email|whatsapp|number|information|details)/i,
      /(what|where)\s+(is|are)\s+(the|ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk)\s+(contact|phone|email|whatsapp|number|information|details|hours|operating\s+hours)/i,
      /(need|want|require)\s+(help|assistance|support|further\s+assistance)\s*[,.]?\s*(how|who|where)\s+(can|do|should)\s+i\s+(contact|reach|get\s+in\s+touch|speak|talk)/i,
      /(can|may)\s+i\s+(talk|speak)\s+(to|with)\s+(a\s+)?(customer\s+service\s+)?(agent|representative|person|someone)/i,
      /(can|may)\s+i\s+(talk|speak|chat)\s+(to|with)\s+(a\s+)?(real|live)?\s*(person|human|someone|somebody)/i,
      /(is|are)\s+there\s+(a\s+)?(real|live)?\s*(person|human|someone|somebody)\s+(i\s+)?(can\s+)?(talk|speak|chat)\s+(to|with)/i,
      /(speak|talk|chat)\s+(with|to)\s+(a\s+)?(real|live)?\s*(person|human|someone|somebody)/i,
      /(human|person|someone|somebody)\s+(to\s+)?(talk|speak|chat)\s+(to|with)/i,
      /(who)\s+can\s+i\s+(speak|talk|chat)\s+(with|to).*(ezhishi|support|someone|person|human)/i,
      /(how|what)\s+(to|do)\s+(contact|reach|get\s+in\s+touch)\s+(with\s+)?(ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk|service)/i,
      /(support|customer\s+service|helpdesk|help\s+desk)\s+(phone|email|whatsapp|contact|number|information)/i,
      /(phone|email|whatsapp|contact)\s+(number|address|information|details)\s+(for|of)\s+(ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk|service)/i,
      /(operating|business|support)\s+hours?\s+(for|of)\s+(ezhishi\s+)?(support|customer\s+service|helpdesk|help\s+desk|service)/i,
      // More flexible patterns
      /(how|what|where|who).*contact.*(ezhishi|support|service)/i,
      /contact.*(ezhishi|support|service|customer)/i,
      /(support|service).*contact/i,
      
      // Chinese patterns
      /(如何|怎样|怎么)\s*(联系|联络|联系到|找到|联系上)\s*(ezhishi\s*)?(客服|支持|服务|技术支持|客户服务|帮助)/i,
      /(ezhishi\s*)?(客服|支持|服务|技术支持|客户服务|帮助)\s*(联系|电话|邮箱|whatsapp|号码|信息|详情)/i,
      /(需要|想要|要)\s*(帮助|协助|支持|更多帮助)\s*[,，]?\s*(如何|怎样|怎么|谁|哪里)\s*(联系|联络|联系到|找到|联系上)/i,
      /(可以|能)\s*(和|与)\s*(客服|支持|服务)\s*(联系|联络|联系到|找到|联系上|说话|交谈)/i,
      /(客服|支持|服务)\s*(电话|邮箱|whatsapp|联系|号码|信息)/i,
      /(电话|邮箱|whatsapp|联系)\s*(号码|地址|信息|详情)\s*(是|为|的)/i,
      /(有|有没有)\s*(真人|人工)\s*(客服|服务|支持)?\s*(可以)?\s*(直接)?\s*(联系|联络|沟通|说话|交谈)/i,
      /(找|联系|联络)\s*(真人|人工)\s*(客服|客服人员|客服代表|服务人员)/i,
      /(可以)?\s*(和|跟)\s*(真人|人工)\s*(客服|客服人员|客服代表)\s*(说话|聊天|沟通)/i,
      /(找|询问)\s*个人\s*(直接)?\s*(问|咨询|问问题)/i,
      /(我)?\s*(想|需要)\s*(和|跟)?\s*(真人|人工)\s*(说话|讲|聊|沟通)/i,
    ];
    
    this.contactKeywords = [
      'contact', 'support', 'customer service', 'helpdesk', 'help desk', 'service',
      'phone', 'email', 'whatsapp', 'hotline', 'reach', 'get in touch', 'speak to', 'talk to', 'speak with', 'talk with',
      'assistance', 'further assistance', 'help', 'agent', 'representative', 'person', 'someone', 'somebody', 'human', 'live agent', 'real person',
      '联系', '客服', '支持', '服务', '技术支持', '客户服务', '帮助', '电话', '邮箱', '真人', '人工', '真人客服', '人工客服'
    ];
    
    this.targetFAQs = [
      'How can I contact eZhishi support if I need further assistance?',
      'Can I talk to a customer service agent?'
    ];
  }

  async findMatch(userInput) {
    const normalizedInput = userInput.trim().toLowerCase();
    
    // Exclude PSLE-related queries (they should be handled by PSLE matcher)
    const psleKeywords = ['psle', 'p.s.l.e', 'primary school leaving examination', '小六会考'];
    const hasPSLE = psleKeywords.some(keyword => normalizedInput.includes(keyword.toLowerCase()));
    if (hasPSLE) {
      return { success: false };
    }
    
    // Check if query matches any contact support pattern
    const patternMatch = this.contactSupportPatterns.some(pattern => 
      pattern.test(userInput)
    );
    
    const hasPersonTerm = /(person|someone|somebody|human|真人|人工)/i.test(userInput);
    const hasSpeakVerb = /(speak|talk|chat|说话|沟通|交谈|聊天)/i.test(userInput);
    const hasPersonSpeakIntent = hasPersonTerm && hasSpeakVerb;
    
    if (!patternMatch) {
      // Check for keyword matches
      const keywordMatches = this.contactKeywords.filter(keyword => 
        normalizedInput.includes(keyword.toLowerCase())
      );
      
      // Need at least 2 contact-related keywords or one strong keyword
      const strongKeywords = ['contact', 'support', 'customer service', 'helpdesk', 'phone', 'email', 'whatsapp', 'hotline', 'person', 'someone', 'human', '真人', '人工', '联系', '客服', '支持'];
      const hasStrongKeyword = strongKeywords.some(kw => normalizedInput.includes(kw.toLowerCase()));
      
      // Heuristic: asking to speak/talk + person/human should qualify
      if (keywordMatches.length < 2 && !hasStrongKeyword && !hasPersonSpeakIntent) {
        return { success: false };
      }
    }
    
    // Load FAQs
    const faqsPath = path.join(__dirname, 'data', 'faqs_updated_full.json');
    const faqs = JSON.parse(fs.readFileSync(faqsPath, 'utf-8'));
    
    // Find the target FAQ
    let targetFAQ = faqs.find(faq => 
      this.targetFAQs.includes(faq.questionEn)
    );
    
    if (!targetFAQ) {
      // Try to find by keywords in answer
      targetFAQ = faqs.find(faq => 
        faq.answer && (
          faq.answer.includes('6742 7555') || 
          faq.answer.includes('9012 6012') ||
          faq.answer.includes('service@ecombay.com') ||
          (faq.answer.includes('Customer Care Helpdesk') && faq.answer.includes('Hotline'))
        )
      );
    }
    
    if (!targetFAQ) {
      return { success: false };
    }
    
    // Calculate confidence based on pattern match and keyword matches
    let confidence = 0.7; // Base confidence
    
    if (patternMatch) {
      confidence = 0.95; // High confidence for pattern matches
    } else {
      const keywordMatches = this.contactKeywords.filter(keyword => 
        normalizedInput.includes(keyword.toLowerCase())
      );
      confidence = Math.min(0.9, 0.6 + (keywordMatches.length * 0.1));
      if (hasPersonTerm && hasSpeakVerb) {
        confidence = Math.max(confidence, 0.9);
      }
    }
    
    // Exact question match gets perfect confidence
    if (this.targetFAQs.some(target => 
      userInput.trim().toLowerCase() === target.toLowerCase()
    )) {
      confidence = 1.0;
    }
    
    return {
      success: true,
      matchedFAQ: targetFAQ.questionEn,
      answer: targetFAQ.answer,
      confidence: confidence,
      matchType: 'contact_support'
    };
  }
}

export default EnhancedContactSupportMatcher;

