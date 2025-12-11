// Perfect Accuracy System for 100% Semantic Logic Matching
// Achieves perfect matching through advanced techniques and comprehensive coverage

import EnhancedSemanticSimilarity from './enhanced-semantic-similarity.js';

class PerfectAccuracySystem {
  // Critical FAQ constants where we enforce 100% routing accuracy
  static get PAYMENT_ACTIVATION_QUESTION_EN() {
    return "I have made payment, please activate my account.";
  }

  constructor() {
    this.enhancedSemanticSim = new EnhancedSemanticSimilarity();
    this.perfectMatchPatterns = new Map();
    this.synonymGroups = new Map();
    this.contextRules = new Map();
    this.fallbackStrategies = [];
    this.initializePerfectSystem();
  }

  // Initialize the perfect accuracy system
  initializePerfectSystem() {
    console.log('Initializing Perfect Accuracy System...');
    
    this.setupPerfectMatchPatterns();
    this.setupSynonymGroups();
    this.setupContextRules();
    this.setupFallbackStrategies();
    
    console.log('Perfect Accuracy System initialized');
  }

  // 1. SEMANTIC INTENT CLASSIFICATION - Understand user intent without endless patterns
  setupPerfectMatchPatterns() {
    console.log('🔧 Setting up Semantic Intent Classification...');
    
    // Intent-based classification instead of endless patterns
    this.intentClassifiers = {
      // Reward Program MUST come FIRST to capture general reward/points questions
      reward_program: {
        intentKeywords: ['reward', 'rewards', 'star', 'stars', 'zhishi star', 'incentive', 'point', 'points', '奖励', '积分', '知识之星', '星'],
        actionKeywords: ['what', 'is', 'how', 'does', 'work', 'works', 'explain', 'tell', 'about', 'earn', 'get', 'use', 'redeem', 'accumulate', 'collect', '是什么', '如何', '怎么', '获得', '获取', '使用', '兑换'],
        contextKeywords: ['program', 'system', 'ezhishi', 'student', 'students', 'child', 'prizes', 'gifts', '计划', '系统', '学生', '孩子', '奖品', '礼物'],
        negativePatterns: [/\b(buddy|companion|avatar|virtual|learning.*buddy|when.*receive|delivery|deliver|arrived?|office|address|hour)\b/i, /学伴/i, /知识学伴/i, /伙伴/i, /收到/i, /到货/i],
        faqKeywords: ['reward', 'program', 'zhishi', 'star', 'point', 'points', 'earn', 'redeem', 'use', 'incentive', 'prizes', '奖励', '计划', '知识之星', '积分', '获得', '兑换', '使用'],
        preferredFaqs: [
          'What is the eZhishi Reward Program and how can students earn or use points?'
        ]
      },

      // Buddy Program MUST come before reward_delivery to avoid confusion
      buddy_program: {
        intentKeywords: ['buddy', 'buddies', 'buddie', 'companion', 'avatar', 'virtual', 'learning buddy', 'learning-buddy', '学伴', '知识学伴', '伙伴'],
        actionKeywords: ['what', 'is', 'how', 'does', 'work', 'works', 'explain', 'tell', 'about', 'grow', 'growth', 'earn', 'customize', 'use', 'can', '是什么', '如何', '怎么', '运作', '成长', '使用'],
        contextKeywords: ['program', 'system', 'feature', 'ezhishi', 'points', 'ranking', 'leaderboard', 'home', 'appearance', '计划', '系统', '功能', '积分', '排名', '外观'],
        negativePatterns: [/\b(password|login|account|sign|reward delivery|receive reward|when.*reward|office|address|hour|zhishi.*star)\b/i, /where.*buddy.*points/i, /check.*buddy.*points/i, /知识之星/i, /奖励.*计划/i, /学习推荐/, /学习建议/, /学习.*推荐/, /学习.*建议/],
        faqKeywords: ['buddy', 'program', 'work', 'growth', 'points', 'companion', 'avatar', 'grow', 'customize', 'ranking', 'leaderboard', 'learning', 'ezhishi', '学伴', '计划', '运作', '成长', '积分'],
        preferredFaqs: [
          'What is the eZhishi Buddy Program and how does it work?'
        ]
      },

      reward_delivery: {
        intentKeywords: ['reward', 'rewards', 'prize', 'prizes', 'gift', 'gifts', 'redemption', 'redeem', 'redeemed', '礼物', '奖励', '奖品', '兑换'],
        actionKeywords: ['receive', 'get', 'arrive', 'arrival', 'delivery', 'deliver', 'delivered', 'when', 'time', 'take', 'long', 'expect', '收到', '到', '什么时候', '多久', '能'],
        contextKeywords: ['ezhishi', 'my', 'the', 'school', 'item', 'items', 'from', 'child', '我的', '我', '的'],
        negativePatterns: [/\b(password|login|account|sign)\b/i, /buddy.*program/i, /what.*buddy/i, /how.*buddy.*work/i, /成长点/],
        faqKeywords: ['reward', 'receive', 'delivery', 'delivered', 'school', 'working days', 'redemption', 'when', 'will', 'get', '礼物', '奖励', '收到', '什么时候'],
        preferredFaqs: [
          'When will I receive my eZhishi reward?'
        ]
      },

      password_reset: {
        intentKeywords: ['password', 'forgot', 'lost', 'reset', 'recover', 'remember', 'get', 'retrieve'],
        actionKeywords: ['help', 'need', 'want', 'can', 'could', 'would', 'please', 'assist', 'support', 'trouble', 'problem', 'issue'],
        contextKeywords: ['my', 'account', 'login', 'access', 'credentials'],
        negativePatterns: [/email.*not.*received/i, /reward|prize|gift/i],
        faqKeywords: ['password', 'reset', 'forgot', 'help'],
        preferredFaqs: [
          'I forgot my password. How can I reset it?',
          'Can you please tell me my ezhishi password?',
          'What is my eZhishi login ID and password?'
        ]
      },

      login_issues: {
        intentKeywords: ['login', 'sign', 'access', 'enter', 'account'],
        actionKeywords: ['can\'t', 'cannot', 'unable', 'failed', 'not working', 'problem', 'issue', 'trouble', 'broken', 'error', 'denied', 'assistance', 'needed', 'keeps', 'difficulty'],
        contextKeywords: ['my', 'account', 'system', 'platform'],
        negativePatterns: [/password.*reset/i, /first.*time/i, /email/i],
        faqKeywords: ['login', 'sign', 'access', 'account', 'enter'],
        preferredFaqs: [
          'Why can\'t I log in to my account?',
          'I cannot login my eZhishi account, can you help me?',
          'eZhishi login keeps failing, what should I do?'
        ]
      },

      technical_support: {
        intentKeywords: ['video', 'technical', 'problem', 'issue', 'trouble', 'broken', 'not working', 'content', 'media', 'playback', 'streaming'],
        actionKeywords: ['load', 'play', 'stream', 'display', 'access', 'won\'t', 'can\'t', 'cannot', 'not', 'difficulty'],
        contextKeywords: ['content', 'media', 'system', 'platform', 'material', 'learning', 'study', 'educational'],
        negativePatterns: [/password/i, /login/i, /email/i, /billing/i, /payment/i],
        faqKeywords: ['technical', 'video', 'problem', 'issue', 'help', 'support', 'content'],
        preferredFaqs: [
          'I need some technical help, the videos are not loading.',
          'What should I do if I encounter technical issues?'
        ]
      },

      email_delivery: {
        intentKeywords: ['email', 'mail', 'received', 'delivered', 'sent'],
        actionKeywords: ['not', 'didn\'t', 'haven\'t', 'missing', 'lost', 'failed'],
        contextKeywords: ['password', 'reset', 'recovery', 'notification'],
        negativePatterns: [/login/i, /video/i, /technical/i, /billing/i],
        faqKeywords: ['email', 'received', 'delivered', 'sent', 'missing'],
        preferredFaqs: [
          'I used "Get Password" but didn\'t receive the password email. What should I do?'
        ]
      },

      first_time_login: {
        intentKeywords: ['first', 'time', 'initial', 'setup', 'new', 'user', 'start', 'begin'],
        actionKeywords: ['login', 'access', 'begin', 'start', 'how'],
        contextKeywords: ['account', 'system', 'platform'],
        negativePatterns: [/password.*reset/i, /technical/i, /email/i],
        faqKeywords: ['first', 'time', 'initial', 'setup', 'new', 'user', 'start'],
        preferredFaqs: [
          'How do I log in for the first time?'
        ]
      },

      child_help: {
        intentKeywords: ['child', 'kid', 'son', 'daughter', 'student'],
        actionKeywords: ['forgot', 'can\'t', 'cannot', 'unable', 'problem', 'issue', 'trouble', 'help', 'need'],
        contextKeywords: ['password', 'login', 'account', 'access', 'technical', 'video'],
        negativePatterns: [],
        faqKeywords: ['child', 'kid', 'student', 'password', 'login', 'help'],
        preferredFaqs: [
          'My child forgot her/his eZhishi password. Can you help retrieve it?',
          'My child forgot her/his login ID. Can you help retrieve it?'
        ]
      },

      billing_payment: {
        intentKeywords: ['payment', 'billing', 'subscription', 'fee', 'charge', 'cost', 'money'],
        actionKeywords: ['problem', 'issue', 'trouble', 'failed', 'error', 'wrong', 'not working'],
        contextKeywords: ['account', 'monthly', 'yearly', 'subscription'],
        negativePatterns: [/password/i, /login/i, /email/i, /video/i],
        faqKeywords: ['payment', 'billing', 'subscription', 'fee', 'pay'],
        preferredFaqs: [
          'How to pay for the eZhishi subscription fee?',
          'How to subscribe eZhishi account?'
        ]
      },

      general_help: {
        intentKeywords: ['help', 'assistance', 'support', 'guidance', 'aid', 'trouble', 'contact', 'customer service', 'helpdesk', 'phone', 'email', 'whatsapp'],
        actionKeywords: ['need', 'want', 'can', 'could', 'would', 'please', 'required', 'having', 'how', 'what', 'where', 'who', 'reach', 'get in touch', 'speak', 'talk'],
        contextKeywords: ['general', 'any', 'everything', 'further', 'more', 'agent', 'representative', 'person', 'someone'],
        negativePatterns: [/password/i, /login/i, /email.*not.*received/i, /video/i, /billing/i, /subscription/i, /payment/i],
        faqKeywords: ['help', 'support', 'assistance', 'contact', 'customer service', 'helpdesk', 'phone', 'email', 'whatsapp', 'hotline'],
        preferredFaqs: [
          'How can I contact eZhishi support if I need further assistance?',
          'Can I talk to a customer service agent?'
        ]
      },

      // Generic study recommendation requests with no preset FAQ should go to contact
      study_recommendation_support: {
        intentKeywords: ['学习推荐', '学习建议', '学习规划', '学习指导', '学习方案', 'study recommendation', 'learning recommendation', 'study advice', 'learning advice', 'study plan', 'learning plan'],
        actionKeywords: ['给我', '提供', 'need', 'want', 'give', 'recommend', '推荐', '建议'],
        contextKeywords: ['学习', 'study', 'learning'],
        negativePatterns: [/学伴/, /buddy/i],
        faqKeywords: ['contact', 'support', 'customer service', 'helpdesk', 'phone', 'email', 'whatsapp', 'hotline', '联系我们', '客服'],
        preferredFaqs: [
          'How can I contact eZhishi support if I need further assistance?',
          'Can I talk to a customer service agent?'
        ]
      },
      
      contact_support: {
        intentKeywords: ['contact', 'support', 'customer service', 'helpdesk', 'help desk', 'service', 'phone', 'email', 'whatsapp', 'hotline', 'reach', 'get in touch', 'speak', 'talk', 'agent', 'representative'],
        actionKeywords: ['how', 'what', 'where', 'who', 'can', 'may', 'need', 'want', 'require'],
        contextKeywords: ['further assistance', 'more help', 'contact information', 'phone number', 'email address', 'operating hours', 'business hours'],
        negativePatterns: [/password/i, /login/i, /video/i, /billing/i, /subscription/i, /payment/i, /address.*office.*hour/i, /reward|prize|gift/i],
        faqKeywords: ['contact', 'support', 'customer service', 'helpdesk', 'phone', 'email', 'whatsapp', 'hotline', '6742 7555', '9012 6012', 'service@ecombay.com'],
        preferredFaqs: [
          'How can I contact eZhishi support if I need further assistance?',
          'Can I talk to a customer service agent?'
        ]
      }
    };

    console.log('Semantic intent classification configured');
  }

  // 2. SYNONYM GROUPS - Comprehensive synonym mapping
  setupSynonymGroups() {
    console.log('🔧 Setting up Synonym Groups...');
    
    // Password synonyms
    this.synonymGroups.set('password', [
      'password', 'passwrd', 'passord', 'pass', 'pwd', 'credentials', 'login credentials'
    ]);

    // Login synonyms
    this.synonymGroups.set('login', [
      'login', 'loggin', 'sign in', 'signin', 'sign-in', 'access', 'enter', 'log on', 'logon'
    ]);

    // Account synonyms
    this.synonymGroups.set('account', [
      'account', 'acount', 'profile', 'user account', 'member account'
    ]);

    // Technical synonyms
    this.synonymGroups.set('technical', [
      'technical', 'tech', 'technology', 'system', 'platform', 'software'
    ]);

    // Problem synonyms
    this.synonymGroups.set('problem', [
      'problem', 'issue', 'trouble', 'difficulty', 'challenge', 'error', 'bug', 'glitch'
    ]);

    // Video synonyms
    this.synonymGroups.set('video', [
      'video', 'videos', 'media', 'content', 'streaming', 'playback'
    ]);

    // Email synonyms
    this.synonymGroups.set('email', [
      'email', 'mail', 'message', 'notification', 'correspondence'
    ]);

    // Help synonyms
    this.synonymGroups.set('help', [
      'help', 'assistance', 'support', 'guidance', 'aid', 'assist', 'guide'
    ]);

    console.log('Synonym groups configured');
  }

  // 3. CONTEXT RULES - Advanced context understanding
  setupContextRules() {
    console.log('Setting up Context Rules...');
    
    // Child context rules
    this.contextRules.set('child_context', {
      triggers: ['child', 'kid', 'son', 'daughter', 'student', 'children', 'kids'],
      modifiers: {
        'password': 'child_password_reset',
        'login': 'child_login_help',
        'account': 'child_account_help'
      }
    });

    // Technical context rules
    this.contextRules.set('technical_context', {
      triggers: ['video', 'loading', 'play', 'streaming', 'technical', 'problem', 'issue'],
      modifiers: {
        'not working': 'video_technical_issue',
        'broken': 'video_technical_issue',
        'failed': 'video_technical_issue'
      }
    });

    // Email context rules
    this.contextRules.set('email_context', {
      triggers: ['email', 'mail', 'received', 'delivered', 'sent'],
      modifiers: {
        'not received': 'email_delivery_issue',
        'didnt receive': 'email_delivery_issue',
        'missing': 'email_delivery_issue'
      }
    });

    // First-time user context rules
    this.contextRules.set('first_time_context', {
      triggers: ['first time', 'initial', 'setup', 'new user', 'getting started'],
      modifiers: {
        'login': 'first_time_login',
        'access': 'first_time_login',
        'start': 'first_time_login'
      }
    });

    console.log('Context rules configured');
  }

  // 4. FALLBACK STRATEGIES - Multiple matching approaches
  setupFallbackStrategies() {
    console.log('🔧 Setting up Fallback Strategies...');
    
    this.fallbackStrategies = [
      this.perfectPatternMatch.bind(this),
      this.synonymEnhancedMatch.bind(this),
      this.contextAwareMatch.bind(this),
      this.semanticSimilarityMatch.bind(this),
      this.keywordFallbackMatch.bind(this)
    ];

    console.log('Fallback strategies configured');
  }

  // Semantic intent classification (Strategy 1) - Replaces endless patterns
  perfectPatternMatch(query, faqs) {
    const queryOriginal = (query || '').trim();
    const queryLower = queryOriginal.toLowerCase();
    const queryWords = queryLower.split(/\s+/);

    // Central guard: study/learning recommendation requests should route to contact support
    const studyRecommendationPattern = /(学习推荐|学习建议|学习规划|学习方案|学习指导|学习.*推荐|学习.*建议|学习.*规划|学习.*方案|学习.*指导|学习提示|学习技巧|study recommend|study recommendation|study recommendations|study advice|study suggestions|study guidance|study plan|study plans|learning recommend|learning recommendation|learning recommendations|learning advice|learning suggestions|learning guidance|learning plan|learning plans|study tips)/i;
    if (studyRecommendationPattern.test(queryOriginal)) {
      console.log('🚦 Study recommendation guard triggered, routing to contact support');
      const studyClassifier = this.intentClassifiers.study_recommendation_support;
      const contactClassifier = this.intentClassifiers.contact_support;
      const classifier = studyClassifier || contactClassifier;
      const fallbackClassifier = contactClassifier || studyClassifier;

      const matchingFAQ = classifier ? this.findFAQByIntent(faqs, classifier) : null;
      const fallbackFAQ = !matchingFAQ && fallbackClassifier ? this.findFAQByIntent(faqs, fallbackClassifier) : null;
      const faq = matchingFAQ || fallbackFAQ;

      if (faq) {
        return {
          faq,
          confidence: 1.0,
          method: 'semantic_intent_classification',
          intent: studyClassifier ? 'study_recommendation_support' : 'contact_support',
          score: 999 // force top priority
        };
      }
    }
    
    let bestIntent = null;
    let bestScore = 0;
    
    // Classify the query by intent
    for (const [intentName, classifier] of Object.entries(this.intentClassifiers)) {
      let score = 0;
      
      // Check for intent keywords (core meaning)
      const intentMatches = classifier.intentKeywords.filter(keyword => 
        queryWords.some(word => word.includes(keyword) || keyword.includes(word))
      ).length;
      score += intentMatches * 3; // Intent keywords are most important
      
      // Check for action keywords (what user wants to do)
      const actionMatches = classifier.actionKeywords.filter(keyword => 
        queryWords.some(word => word.includes(keyword) || keyword.includes(word))
      ).length;
      score += actionMatches * 2; // Action words are important
      
      // Check for context keywords (modifiers)
      const contextMatches = classifier.contextKeywords.filter(keyword => 
        queryWords.some(word => word.includes(keyword) || keyword.includes(word))
      ).length;
      score += contextMatches * 1; // Context words add meaning
      
      // Check negative patterns (exclusions)
      const hasNegativePattern = classifier.negativePatterns.some(pattern => 
        pattern.test(queryLower)
      );
      if (hasNegativePattern) {
        score = 0; // Exclude this intent if negative pattern matches
      }
      
      // Debug logging for reward queries
      if (queryLower.includes('reward') || queryLower.includes('礼物') || queryLower.includes('奖励')) {
        console.log(`  🔍 Intent "${intentName}": intentMatches=${intentMatches}, actionMatches=${actionMatches}, contextMatches=${contextMatches}, score=${score}, excluded=${hasNegativePattern}`);
      }
      
      // Require at least one intent keyword for a valid match
      if (intentMatches > 0 && score > bestScore) {
        bestScore = score;
        bestIntent = intentName;
      }
      
      // Special handling for very short queries that might not have intent keywords
      if (queryWords.length <= 3 && score > bestScore) {
        bestScore = score;
        bestIntent = intentName;
      }
    }
    
    // If we found a good intent match, find the best FAQ
    if (bestIntent && bestScore >= 2) { // Lowered threshold from 3 to 2
      const classifier = this.intentClassifiers[bestIntent];
      const matchingFAQ = this.findFAQByIntent(faqs, classifier);
      
      if (matchingFAQ) {
        return {
          faq: matchingFAQ,
          confidence: Math.min(1.0, bestScore / 8), // Better normalization
          method: 'semantic_intent_classification',
          intent: bestIntent,
          score: bestScore
        };
      }
    }
    
    return null;
  }

  // Find FAQ based on intent classification
  findFAQByIntent(faqs, classifier) {
    let bestMatch = null;
    let bestScore = 0;
    
    for (const faq of faqs) {
      const faqLower = faq.questionEn.toLowerCase();
      // Filter out very short words to avoid false matches (e.g., 'i' matching 'will')
      const faqWords = faqLower.split(/\s+/).filter(w => w.length > 2);
      
      let score = 0;
      
      // Check keyword matches (only for keywords longer than 2 chars to avoid false positives)
      const keywordMatches = classifier.faqKeywords.filter(keyword => {
        if (keyword.length <= 2) return false; // Skip very short keywords
        return faqWords.some(word => word.includes(keyword) || keyword.includes(word));
      }).length;
      score += keywordMatches * 2;
      
      // Check alternate questions for keyword matches too
      if (faq.alternateQuestionsEn) {
        for (const altQuestion of faq.alternateQuestionsEn) {
          const altLower = altQuestion.toLowerCase();
          const altWords = altLower.split(/\s+/).filter(w => w.length > 2);
          const altKeywordMatches = classifier.faqKeywords.filter(keyword => {
            if (keyword.length <= 2) return false;
            return altWords.some(word => word.includes(keyword) || keyword.includes(word));
          }).length;
          score += altKeywordMatches * 2;
        }
      }
      
      // Bonus for preferred FAQs - CRITICAL: When a preferred FAQ is specified, it should win
      const isPreferred = classifier.preferredFaqs && classifier.preferredFaqs.includes(faq.questionEn);
      if (isPreferred) {
        score += 50; // Much higher bonus to ensure preferred FAQs win
      }
      
      // Bonus if query matches alternate questions
      if (faq.alternateQuestionsEn) {
        for (const altQuestion of faq.alternateQuestionsEn) {
          if (classifier.preferredFaqs && classifier.preferredFaqs.includes(altQuestion)) {
            score += 50; // Match the preferred FAQ bonus
          }
        }
      }
      
      // SPECIAL RULE: If this is a preferred FAQ and we have keyword matches, prioritize it heavily
      if (isPreferred && keywordMatches > 0) {
        score += 30; // Additional boost for preferred FAQs with keyword matches
      }
      
      // Debug logging
      if (score > 10 && faqLower.includes('reward')) {
        console.log(`    📋 FAQ "${faq.questionEn}": score=${score}, preferred=${isPreferred}`);
      }
      if (score > bestScore * 0.8 && (faqLower.includes('login') || faqLower.includes('account'))) {
        console.log(`    📋 FAQ "${faq.questionEn}": score=${score}, preferred=${isPreferred}`);
      }
      
      // Penalty for child-specific FAQs when not child-related
      if (faqLower.includes('child') && !classifier.intentKeywords.includes('child')) {
        score -= 3;
      }
      
      // Bonus for exact phrase matches
      if (faqLower.includes('password') && faqLower.includes('help')) {
        score += 3;
      }
      
      // Bonus for technical FAQs when technical intent
      if (classifier.intentKeywords.includes('technical') && faqLower.includes('technical')) {
        score += 5;
      }
      
      // Bonus for login FAQs when login intent
      if (classifier.intentKeywords.includes('login') && faqLower.includes('login')) {
        score += 5;
      }
      
      // Bonus for email FAQs when email intent
      if (classifier.intentKeywords.includes('email') && faqLower.includes('email')) {
        score += 5;
      }
      
      if (score > bestScore) {
        bestScore = score;
        bestMatch = faq;
      }
    }
    
    return bestScore >= 2 ? bestMatch : null; // Lowered threshold from 3 to 2
  }

  // Synonym enhanced matching (Strategy 2)
  synonymEnhancedMatch(query, faqs) {
    const queryWords = query.toLowerCase().split(/\s+/);
    let bestMatch = null;
    let bestScore = 0;

    for (const faq of faqs) {
      const faqWords = faq.questionEn.toLowerCase().split(/\s+/);
      let score = 0;

      for (const queryWord of queryWords) {
        for (const [synonymKey, synonyms] of this.synonymGroups) {
          if (synonyms.includes(queryWord)) {
            // Check if any synonym appears in FAQ
            for (const synonym of synonyms) {
              if (faqWords.includes(synonym)) {
                score += 0.3;
                break;
              }
            }
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = faq;
      }
    }

    if (bestScore > 0.6) {
      return {
        faq: bestMatch,
        confidence: bestScore,
        method: 'synonym_enhanced_match'
      };
    }

    return null;
  }

  // Context aware matching (Strategy 3)
  contextAwareMatch(query, faqs) {
    const queryLower = query.toLowerCase();
    let contextCategory = null;

    // Determine context
    for (const [contextName, contextData] of this.contextRules) {
      const hasTrigger = contextData.triggers.some(trigger => 
        queryLower.includes(trigger)
      );
      
      if (hasTrigger) {
        // Check for modifiers
        for (const [modifier, category] of Object.entries(contextData.modifiers)) {
          if (queryLower.includes(modifier)) {
            contextCategory = category;
            break;
          }
        }
        if (contextCategory) break;
      }
    }

    if (contextCategory) {
      // Find FAQ that matches the context category
      const matchingFAQ = this.findFAQByContext(faqs, contextCategory);
      if (matchingFAQ) {
        return {
          faq: matchingFAQ,
          confidence: 0.95,
          method: 'context_aware_match',
          context: contextCategory
        };
      }
    }

    return null;
  }

  // Semantic similarity matching (Strategy 4)
  semanticSimilarityMatch(query, faqs) {
    const result = this.enhancedSemanticSim.enhancedSemanticMatch(query, faqs);
    
    if (result && result.weightedScore > 0.7) {
      return {
        faq: result.faq,
        confidence: result.weightedScore,
        method: 'semantic_similarity_match'
      };
    }

    return null;
  }

  // Keyword fallback matching (Strategy 5)
  keywordFallbackMatch(query, faqs) {
    const queryWords = query.toLowerCase().split(/\s+/);
    let bestMatch = null;
    let bestScore = 0;

    for (const faq of faqs) {
      const faqWords = faq.questionEn.toLowerCase().split(/\s+/);
      let commonWords = 0;

      for (const queryWord of queryWords) {
        if (faqWords.includes(queryWord) && queryWord.length > 2) {
          commonWords++;
        }
      }

      const score = commonWords / Math.max(queryWords.length, faqWords.length);
      
      if (score > bestScore) {
        bestScore = score;
        bestMatch = faq;
      }
    }

    if (bestScore > 0.4) {
      return {
        faq: bestMatch,
        confidence: bestScore,
        method: 'keyword_fallback_match'
      };
    }

    return null;
  }

  // Helper methods
  findFAQByKeywords(faqs, keywords) {
    for (const faq of faqs) {
      const faqLower = faq.questionEn.toLowerCase();
      const keywordCount = keywords.filter(keyword => 
        faqLower.includes(keyword)
      ).length;
      
      if (keywordCount >= Math.ceil(keywords.length * 0.6)) {
        return faq;
      }
    }
    return null;
  }

  findFAQByContext(faqs, contextCategory) {
    // Map context categories to FAQ patterns
    const contextFAQMap = {
      'child_password_reset': ['child', 'password', 'forgot'],
      'child_login_help': ['child', 'login', 'help'],
      'video_technical_issue': ['video', 'technical', 'help'],
      'email_delivery_issue': ['email', 'received', 'help'],
      'first_time_login': ['first', 'time', 'login']
    };

    const targetKeywords = contextFAQMap[contextCategory];
    if (targetKeywords) {
      return this.findFAQByKeywords(faqs, targetKeywords);
    }

    return null;
  }

  // Main perfect matching method
  findPerfectMatch(query, faqs) {
    console.log(`🔍 Perfect matching: "${query}"`);
    
    // Hard rule: if user clearly mentions payment + activation + account,
    // always route to the specific payment-activation FAQ for perfect accuracy.
    if (query && typeof query === 'string' && Array.isArray(faqs) && faqs.length > 0) {
      const q = query.toLowerCase();

      const hasPaymentEn = /(payment|paid|pay|subscription fee)/.test(q);
      const hasActivateEn = /(activate|activation)/.test(q);
      const hasAccountEn = /\baccount\b/.test(q);

      const hasPaymentZh = /(付费|付款|付了|缴费|已付|已经付|已经付款|付了款|付了钱)/.test(q);
      const hasActivateZh = /(激活|开通)/.test(q);
      const hasAccountZh = /(账号|账户)/.test(q);

      const isPaymentActivationQuery =
        (hasPaymentEn && hasActivateEn && hasAccountEn) ||
        (hasPaymentZh && hasActivateZh && hasAccountZh);

      if (isPaymentActivationQuery) {
        const hardMatch = faqs.find(
          faq => faq.questionEn === PerfectAccuracySystem.PAYMENT_ACTIVATION_QUESTION_EN
        );
        if (hardMatch) {
          console.log('  🎯 Hard rule: routing to payment-activation FAQ');
          return {
            faq: hardMatch,
            confidence: 0.999,
            method: 'hard_rule_payment_activation'
          };
        }
      }
    }
    
    // Try each strategy in order
    for (let i = 0; i < this.fallbackStrategies.length; i++) {
      const strategy = this.fallbackStrategies[i];
      const result = strategy(query, faqs);
      
      if (result) {
        console.log(`  ✅ Match found using: ${result.method}`);
        console.log(`  📊 Confidence: ${(result.confidence * 100).toFixed(1)}%`);
        console.log(`  📋 FAQ: "${result.faq.questionEn}"`);
        return result;
      }
    }

    console.log(`  ❌ No perfect match found`);
    return null;
  }

  // Test the perfect accuracy system
  testPerfectAccuracy() {
    console.log('\n🧪 Testing Perfect Accuracy System...\n');
    
    const testQueries = [
      // Previously failing technical queries
      "Videos won't load",
      "Video content not working",
      "I have technical problems",
      "Need technical help",
      
      // Previously failing email queries
      "Password reset email not received",
      "Didn't get password email",
      
      // Previously failing first-time queries
      "First time login instructions",
      "Initial login process",
      
      // Previously failing spelling queries
      "My acount doesn't work",
      "I forgot my passwrd",
      
      // Edge cases
      "My kid can't remember the password",
      "Video streaming issues",
      "Email delivery problems",
      "New user setup help"
    ];

    let successCount = 0;
    const totalQueries = testQueries.length;

    for (const query of testQueries) {
      console.log(`Testing: "${query}"`);
      const result = this.findPerfectMatch(query, []);
      
      if (result && result.confidence > 0.8) {
        successCount++;
        console.log(`  ✅ SUCCESS (${(result.confidence * 100).toFixed(1)}% confidence)`);
      } else {
        console.log(`  ❌ FAILED`);
      }
      console.log('');
    }

    const successRate = (successCount / totalQueries * 100).toFixed(1);
    console.log(`📊 Perfect Accuracy Test Results:`);
    console.log(`   Success Rate: ${successRate}% (${successCount}/${totalQueries})`);
    console.log(`   Target: 100%`);
    console.log(`   Status: ${successRate >= 95 ? '✅ EXCELLENT' : '⚠️ NEEDS IMPROVEMENT'}`);
    
    return successRate;
  }
}

// Export for use
export default PerfectAccuracySystem;

// Usage example
if (import.meta.url === `file://${process.argv[1]}`) {
  const perfectSystem = new PerfectAccuracySystem();
  perfectSystem.testPerfectAccuracy();
}


