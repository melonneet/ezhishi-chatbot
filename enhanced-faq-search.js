// Enhanced FAQ Search with Improved Semantic Matcher Integration
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Fuse from 'fuse.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load FAQ data
const faqs = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, 'data/faqs_updated_full.json'), 'utf8')
);

// High-priority FAQ: listening & writing practice
const listeningWritingFAQ = faqs.find(
  f => f.questionEn === 'Does eZhishi offer listening and writing practice as well?'
);

// High-priority FAQ: Who can use eZhishi?
const whoCanUseFAQ = faqs.find(
  f => f.questionEn === 'Who can use eZhishi?'
);

// High-priority FAQ: How does eZhishi support Chinese language learning?
const chineseLearningSupportFAQ = faqs.find(
  f => f.questionEn === 'How does eZhishi support Chinese language learning?'
);

// High-priority FAQ: Is there a mobile app for eZhishi?
const mobileAppFAQ = faqs.find(
  f => f.questionEn === 'Is there a mobile app for eZhishi?'
);

// High-priority FAQ: General technical issues
const technicalIssuesFAQ = faqs.find(
  f => f.questionEn === 'What should I do if I encounter technical issues?'
);

// Optional import - create a stub matcher if the file doesn't exist
// Using a stub since improved-semantic-matcher.js doesn't exist
const improvedMatcher = {
  findBestMatch(query) {
    // Always return null to fall back to traditional search
    return null;
  }
};

// Performance monitoring
class PerformanceMonitor {
  constructor() {
    this.stats = {
      totalQueries: 0,
      semanticMatches: 0,
      traditionalMatches: 0,
      noMatches: 0,
      averageResponseTime: 0
    };
  }

  recordQuery(query, result, matchType, responseTime) {
    this.stats.totalQueries++;
    
    if (result) {
      if (matchType === 'semantic') {
        this.stats.semanticMatches++;
      } else {
        this.stats.traditionalMatches++;
      }
    } else {
      this.stats.noMatches++;
    }
    
    this.stats.averageResponseTime = 
      (this.stats.averageResponseTime * (this.stats.totalQueries - 1) + responseTime) / this.stats.totalQueries;
  }

  getStats() {
    return {
      ...this.stats,
      semanticMatchRate: this.stats.totalQueries > 0 ? 
        ((this.stats.semanticMatches / this.stats.totalQueries) * 100).toFixed(1) + '%' : '0%',
      traditionalMatchRate: this.stats.totalQueries > 0 ? 
        ((this.stats.traditionalMatches / this.stats.totalQueries) * 100).toFixed(1) + '%' : '0%',
      noMatchRate: this.stats.totalQueries > 0 ? 
        ((this.stats.noMatches / this.stats.totalQueries) * 100).toFixed(1) + '%' : '0%'
    };
  }
}

const performanceMonitor = new PerformanceMonitor();

// Traditional search function (fallback)
function traditionalSearch(rawQuery) {
  const raw = (rawQuery || '').trim();

  // Normalize common punctuation variants (e.g. smart quotes) so that
  // copied/pasted questions still match the stored FAQ text.
  const normalizedRaw = raw
    .replace(/[\u2018\u2019]/g, "'") // left/right single quotes to ASCII '
    .replace(/[\u201C\u201D]/g, '"'); // left/right double quotes to ASCII "

  const qLower = normalizedRaw.toLowerCase();

  // Rule-based override: General technical issues (EN & ZH)
  try {
    if (technicalIssuesFAQ) {
      const isTechnicalIssuesEn =
        /\btechnical\b/i.test(raw) &&
        /\bissue|issues|problem|problems|trouble|error|errors\b/i.test(raw);

      const isTechnicalIssuesZh =
        /(技术问题|技术上.*问题|系统问题|平台问题)/.test(raw) ||
        /遇到了一些技术问题要怎么办/.test(raw);

      if (isTechnicalIssuesEn || isTechnicalIssuesZh) {
        return {
          faq: technicalIssuesFAQ,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_technical_issues_match',
          queryIntent: 'technical_issues_support'
        };
      }
    }
  } catch (e) {
    console.error('"What should I do if I encounter technical issues" override failed:', e);
  }

  // Rule-based override: "Is there a mobile app for eZhishi?" intent (EN & ZH)
  try {
    if (mobileAppFAQ) {
      const mentionsEzhishi =
        /\bezhishi\b/i.test(raw) ||
        /ezhi\s*shi/i.test(raw) ||
        /知识网/.test(raw);

      // English-style mobile/app / phone intent
      const mentionsAppEn =
        /\bmobile\s+app\b/i.test(raw) ||
        /\bmobile\b/i.test(raw) ||
        /\bapp\b/i.test(raw) ||
        /\bapps\b/i.test(raw) ||
        /\bapplication\b/i.test(raw) ||
        /\bphone\b/i.test(raw) ||
        /\biphone\b/i.test(raw) ||
        /\bandroid\b/i.test(raw) ||
        /\btablet\b/i.test(raw);

      const isMobileAppIntentEn =
        mentionsEzhishi &&
        mentionsAppEn &&
        // avoid device capability FAQ unless clearly about app
        !/\brecommended browsers|system requirements|device requirements/i.test(
          raw
        );

      // Chinese-style mobile/app intent
      const isMobileAppIntentZh =
        /(手机|平板|iPad).*(应用程序|app|应用)/i.test(raw) ||
        /应用程序.*(手机|平板|iPad)/i.test(raw) ||
        /手机app/i.test(raw) ||
        /手机\s*APP/i.test(raw) ||
        /手机\s*应用程序/i.test(raw) ||
        /手机.*学习\s*eZhishi/i.test(raw) ||
        /eZhishi.*手机(应用程序|app|应用)/i.test(raw) ||
        /知识网.*手机(应用程序|app|应用)/i.test(raw);

      if (isMobileAppIntentEn || isMobileAppIntentZh) {
        return {
          faq: mobileAppFAQ,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_mobile_app_match',
          queryIntent: 'mobile_app_availability'
        };
      }
    }
  } catch (e) {
    console.error('"Is there a mobile app for eZhishi" override failed:', e);
  }

  // Rule-based override: "How does eZhishi support Chinese language learning?" intent (EN & ZH)
  try {
    if (chineseLearningSupportFAQ) {
      const mentionsEzhishi =
        /\bezhishi\b/i.test(raw) ||
        /ezhi\s*shi/i.test(raw);

      // English-style queries about supporting / helping Chinese learning
      const mentionsChinese =
        /\bchinese\b/i.test(raw) ||
        /\bchinese language\b/i.test(raw) ||
        /\bchinese learning\b/i.test(raw) ||
        /\blearn chinese\b/i.test(raw);

      const mentionsSupportOrHelp =
        /\bsupport(s|ing)?\b/i.test(raw) ||
        /\bhelp(s|ing)?\b/i.test(raw) ||
        /\bimprove(s|ing)?\b/i.test(raw) ||
        /\bsupport\b.*\blearning\b/i.test(raw);

      const isChineseLearningSupportEn =
        mentionsEzhishi && mentionsChinese && mentionsSupportOrHelp;

      // Chinese-style queries about how eZhishi helps / supports Chinese learning
      const isChineseLearningSupportZh =
        /eZhishi.*(如何|怎样|怎么).*(支持|帮助).*(中文|华文).*学习/i.test(raw) ||
        /eZhishi.*(如何|怎样|怎么).*(中文|华文).*学习/i.test(raw) ||
        /eZhishi.*(对|对於).*中文学习.*(有什么)?帮助/i.test(raw) ||
        /(中文|华文).*学习.*(如何|怎样|怎么).*用eZhishi/i.test(raw);

      if (isChineseLearningSupportEn || isChineseLearningSupportZh) {
        return {
          faq: chineseLearningSupportFAQ,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_chinese_learning_support_match',
          queryIntent: 'chinese_learning_support'
        };
      }
    }
  } catch (e) {
    console.error('"How does eZhishi support Chinese language learning" override failed:', e);
  }

  // Rule-based override: "Who can use eZhishi?" intent (EN & ZH variants)
  try {
    if (whoCanUseFAQ) {
      const mentionsEzhishi =
        /\bezhishi\b/i.test(raw) ||
        /ezhi\s*shi/i.test(raw);

      // English-style "who can use / access / is eZhishi for / eligible"
      const isWhoUsageEn =
        /\bwho\b/i.test(raw) &&
        /\b(use|using|access|accessing|for|eligible|able to use)\b/i.test(raw) &&
        mentionsEzhishi;

      // Chinese-style "who can use eZhishi" / "适合哪些人使用"
      const isWhoUsageZh =
        /谁.*(可以|能).*(使用|用).*eZhishi/i.test(raw) ||
        /eZhishi.*适合哪些人使用/i.test(raw) ||
        /谁可以访问eZhishi/i.test(raw) ||
        /谁可以使用\s*eZhishi\s*平台/i.test(raw);

      if (isWhoUsageEn || isWhoUsageZh) {
        return {
          faq: whoCanUseFAQ,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_who_can_use_match',
          queryIntent: 'who_can_use_ezhishi'
        };
      }
    }
  } catch (e) {
    console.error('"Who can use eZhishi" override failed:', e);
  }

  // Rule-based override: listening & writing practice intent
  try {
    if (listeningWritingFAQ) {
      const mentionsListening =
        /elistening/i.test(raw) ||
        /\blistening\b/i.test(raw);
      const mentionsWriting =
        /ewriting/i.test(raw) ||
        /\bwriting\b/i.test(raw);
      const mentionsEzhishi =
        /\bezhishi\b/i.test(raw) ||
        /ezhi\s*shi/i.test(raw);

      // If the user clearly talks about listening + writing + eZhishi,
      // we route directly to the dedicated FAQ, even if phrased differently.
      if (mentionsListening && mentionsWriting && mentionsEzhishi) {
        return {
          faq: listeningWritingFAQ,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_listening_writing_match',
          queryIntent: 'listening_writing_practice'
        };
      }
    }
  } catch (e) {
    console.error('Listening & writing override failed:', e);
  }

  // Quick substring match
  const match = faqs.find(faq => 
    faq.questionEn.toLowerCase().includes(qLower) ||
    faq.questionZh.includes(normalizedRaw)
  );
  
  if (match) {
    return {
      faq: match,
      score: 0.8,
      similarity: 0.8,
      matchType: 'traditional',
      queryIntent: 'general'
    };
  }
  
  return null;
}

// Enhanced findBestMatch function
async function findBestMatch(rawQuery) {
  const startTime = Date.now();
  const query = (rawQuery || '').trim();
  
  if (!query) return null;

  // High-priority: detect feedback / feature request intent and route directly
  try {
    const feedbackIntentPatterns = [
      /feedback/i,
      /suggest(ion)?/i,
      /feature\s+request/i,
      /new\s+feature/i,
      /report\s+(an?\s+)?(issue|problem|bug)/i,
      /改进意见/,
      /反馈/,
      /建议/
    ];

    const negativeFeedbackPatterns = [
      // Avoid teacher-marking / assignment feedback FAQs
      /assignment/i,
      /homework/i,
      /作业/,
      /teacher/i,
      /mark(ing)?/i,
      /grade|grading|评分|批改/
    ];

    const hasFeedbackIntent = feedbackIntentPatterns.some(p => p.test(query));
    const hasNegativeContext = negativeFeedbackPatterns.some(p => p.test(query));

    if (hasFeedbackIntent && !hasNegativeContext) {
      const feedbackFAQ = faqs.find(
        f => f.questionEn === 'Can I provide feedback or suggest new features?'
      );
      if (feedbackFAQ) {
        const responseTime = Date.now() - startTime;
        performanceMonitor.recordQuery(query, { faq: feedbackFAQ }, 'traditional', responseTime);
        return {
          faq: feedbackFAQ,
          score: 0.99,
          similarity: 0.99,
          matchType: 'enhanced_feedback_match',
          queryIntent: 'feedback_feature_request'
        };
      }
    }
  } catch (error) {
    console.error('Enhanced feedback intent detection failed:', error);
  }

  // 1. Try improved semantic matcher first
  try {
    const semanticResult = improvedMatcher.findBestMatch(query);
    if (semanticResult && semanticResult.score >= 0.4) {
      const responseTime = Date.now() - startTime;
      performanceMonitor.recordQuery(query, semanticResult, 'semantic', responseTime);
      
      return {
        faq: semanticResult.faq,
        score: semanticResult.score,
        similarity: semanticResult.score,
        matchType: 'semantic_improved',
        queryIntent: semanticResult.queryIntent,
        faqIntent: semanticResult.faqIntent,
        correctedQuery: semanticResult.correctedQuery
      };
    }
  } catch (error) {
    console.error('Semantic matching failed:', error);
  }

  // 2. Fallback to traditional search
  const traditionalResult = traditionalSearch(query);
  if (traditionalResult) {
    const responseTime = Date.now() - startTime;
    performanceMonitor.recordQuery(query, traditionalResult, 'traditional', responseTime);
    return traditionalResult;
  }

  // 3. No match found
  const responseTime = Date.now() - startTime;
  performanceMonitor.recordQuery(query, null, 'none', responseTime);
  return null;
}

// Performance monitoring functions
function getPerformanceStats() {
  return performanceMonitor.getStats();
}

function resetPerformanceStats() {
  performanceMonitor.stats = {
    totalQueries: 0,
    semanticMatches: 0,
    traditionalMatches: 0,
    noMatches: 0,
    averageResponseTime: 0
  };
}

export { 
  findBestMatch, 
  getPerformanceStats, 
  resetPerformanceStats,
  improvedMatcher 
};
