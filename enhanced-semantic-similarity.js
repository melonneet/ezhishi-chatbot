// Enhanced Semantic Similarity System for Maximum Accuracy
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class EnhancedSemanticSimilarity {
  // Special-case constants for critical FAQs where we require 100% accuracy
  static get PAYMENT_ACTIVATION_QUESTION_EN() {
    return "I have made payment, please activate my account.";
  }

  constructor() {
    this.wordVectors = new Map();
    this.contextVectors = new Map();
    this.semanticClusters = new Map();
    this.initializeEnhancedWordVectors();
    this.initializeContextVectors();
    this.initializeSemanticClusters();
  }

  // Initialize enhanced word vectors with more dimensions
  initializeEnhancedWordVectors() {
    const enhancedTerms = {
      // Password-related terms (dimension 1)
      'password': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'forgot': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'lost': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'reset': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'recover': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'remember': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'passwrd': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'passord': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'pass': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'pwd': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'credentials': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Login-related terms (dimension 2)
      'login': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'sign': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'signin': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'sign-in': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'access': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'enter': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'account': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'cant': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'cannot': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'unable': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'loggin': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'logged': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'logging': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Help-related terms (dimension 3)
      'help': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'assistance': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'support': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'guidance': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'assistnce': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'suport': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'gidance': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'assist': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'guide': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Child-related terms (dimension 4)
      'child': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'kid': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'son': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'daughter': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'student': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'children': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'kids': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Subscription-related terms (dimension 5)
      'subscription': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'payment': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'billing': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'cost': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'fee': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'pay': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'pricing': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'subscrition': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'subscibe': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'paymnt': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'subscribe': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'price': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'paid': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'free': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Device-related terms (dimension 6)
      'phone': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'mobile': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'tablet': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'ipad': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'device': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'handphone': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'smartphone': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'computer': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'laptop': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'pc': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Problem-related terms (dimension 7)
      'problem': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'issue': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'trouble': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'error': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'failed': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'broken': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'not working': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'doesn\'t work': [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Question words (dimension 8)
      'how': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      'what': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      'why': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      'when': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      'where': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      'can': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      'could': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      'would': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      
      // Need-related terms (dimension 9)
      'need': [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      'want': [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      'require': [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      'looking': [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      'seeking': [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      
      // eZhishi-specific terms (dimension 10)
      'ezhishi': [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
      'platform': [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
      'system': [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
      'ezhisi': [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
      
      // Credential-related terms (dimension 11)
      'username': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      'userid': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      'user': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      'id': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      'loginid': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      
      // Account-related terms (dimension 12)
      'acount': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      'profile': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      'membership': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      'expired': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      'expiry': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      'active': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      'activation': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      
      // Security-related terms (dimension 13)
      'security': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      'secure': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      'safe': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      'protect': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      'question': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      
      // Multi-device terms (dimension 14)
      'multiple': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      'many': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      'several': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      'concurrent': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      'simultaneous': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      'same time': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      
      // Email-related terms (dimension 15)
      'email': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      'mail': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      'receive': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      'sent': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      'delivery': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      
      // General terms (dimension 16)
      'the': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'and': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'or': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'but': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'in': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'on': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'at': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'to': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'for': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'of': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'with': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      'by': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
    };

    for (const [term, vector] of Object.entries(enhancedTerms)) {
      this.wordVectors.set(term.toLowerCase(), vector);
    }
  }

  // Initialize context vectors for better semantic understanding
  initializeContextVectors() {
    const contextPatterns = {
      'password_reset_context': [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'login_help_context': [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'child_help_context': [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'subscription_context': [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'device_access_context': [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'account_issues_context': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      'credentials_context': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      'assistance_context': [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'security_context': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      'multi_device_context': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      'email_context': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]
    };

    for (const [context, vector] of Object.entries(contextPatterns)) {
      this.contextVectors.set(context, vector);
    }
  }

  // Initialize semantic clusters for better grouping
  initializeSemanticClusters() {
    this.semanticClusters.set('password_cluster', [
      'password', 'forgot', 'lost', 'reset', 'recover', 'remember', 'passwrd', 'passord', 'pass', 'pwd', 'credentials'
    ]);
    
    this.semanticClusters.set('login_cluster', [
      'login', 'sign', 'signin', 'sign-in', 'access', 'enter', 'account', 'cant', 'cannot', 'unable', 'loggin', 'logged', 'logging'
    ]);
    
    this.semanticClusters.set('help_cluster', [
      'help', 'assistance', 'support', 'guidance', 'assistnce', 'suport', 'gidance', 'assist', 'guide'
    ]);
    
    this.semanticClusters.set('child_cluster', [
      'child', 'kid', 'son', 'daughter', 'student', 'children', 'kids'
    ]);
    
    this.semanticClusters.set('subscription_cluster', [
      'subscription', 'payment', 'billing', 'cost', 'fee', 'pay', 'pricing', 'subscrition', 'subscibe', 'paymnt', 'subscribe', 'price', 'paid', 'free'
    ]);

    this.semanticClusters.set('device_cluster', [
      'phone', 'mobile', 'tablet', 'ipad', 'device', 'handphone', 'smartphone', 'computer', 'laptop', 'pc'
    ]);

    this.semanticClusters.set('account_issues_cluster', [
      'account', 'acount', 'profile', 'membership', 'expired', 'expiry', 'active', 'activation', 'broken', 'not working', 'doesnt work'
    ]);

    this.semanticClusters.set('credentials_cluster', [
      'username', 'userid', 'user', 'id', 'loginid', 'credentials'
    ]);

    this.semanticClusters.set('security_cluster', [
      'security', 'secure', 'safe', 'protect', 'question'
    ]);

    this.semanticClusters.set('multi_device_cluster', [
      'multiple', 'many', 'several', 'concurrent', 'simultaneous', 'same time', 'device', 'devices'
    ]);

    this.semanticClusters.set('email_cluster', [
      'email', 'mail', 'receive', 'sent', 'delivery'
    ]);

    this.semanticClusters.set('problem_cluster', [
      'problem', 'issue', 'trouble', 'error', 'failed', 'broken', 'not working', 'doesnt work'
    ]);

    this.semanticClusters.set('question_cluster', [
      'how', 'what', 'why', 'when', 'where', 'can', 'could', 'would'
    ]);

    this.semanticClusters.set('need_cluster', [
      'need', 'want', 'require', 'looking', 'seeking'
    ]);
  }

  // Get enhanced word vector
  getEnhancedWordVector(word) {
    return this.wordVectors.get(word.toLowerCase()) || new Array(16).fill(0);
  }

  // Calculate enhanced cosine similarity
  calculateEnhancedCosineSimilarity(vec1, vec2) {
    const dotProduct = vec1.reduce((sum, val, i) => sum + val * vec2[i], 0);
    const magnitude1 = Math.sqrt(vec1.reduce((sum, val) => sum + val * val, 0));
    const magnitude2 = Math.sqrt(vec2.reduce((sum, val) => sum + val * val, 0));
    
    if (magnitude1 === 0 || magnitude2 === 0) return 0;
    return dotProduct / (magnitude1 * magnitude2);
  }

  // Create enhanced embedding with context awareness
  createEnhancedEmbedding(text) {
    if (!text || typeof text !== 'string') {
      return new Array(16).fill(0);
    }
    const words = text.toLowerCase().match(/\b[a-z]{2,}\b/g) || [];
    if (words.length === 0) return new Array(16).fill(0);

    const wordVectors = words.map(word => this.getEnhancedWordVector(word));
    const sumVector = wordVectors.reduce((sum, vec) => 
      sum.map((val, i) => val + vec[i]), new Array(16).fill(0)
    );

    // Add context awareness
    const contextVector = this.getContextVector(text);
    const enhancedVector = sumVector.map((val, i) => 
      (val / words.length) + (contextVector[i] * 0.3)
    );

    return enhancedVector;
  }

  // Get context vector based on text content
  getContextVector(text) {
    const textLower = text.toLowerCase();
    let contextVector = new Array(16).fill(0);

    // Enhanced context detection with better logic
    if (this.isPasswordResetContext(textLower)) {
      contextVector = this.contextVectors.get('password_reset_context');
    } else if (this.isLoginIssueContext(textLower)) {
      contextVector = this.contextVectors.get('login_help_context');
    } else if (this.isChildHelpContext(textLower)) {
      contextVector = this.contextVectors.get('child_help_context');
    } else if (this.isSubscriptionContext(textLower)) {
      contextVector = this.contextVectors.get('subscription_context');
    } else if (this.isDeviceAccessContext(textLower)) {
      contextVector = this.contextVectors.get('device_access_context');
    } else if (this.isAccountIssuesContext(textLower)) {
      contextVector = this.contextVectors.get('account_issues_context');
    } else if (this.isCredentialsContext(textLower)) {
      contextVector = this.contextVectors.get('credentials_context');
    } else if (this.isSecurityContext(textLower)) {
      contextVector = this.contextVectors.get('security_context');
    } else if (this.isMultiDeviceContext(textLower)) {
      contextVector = this.contextVectors.get('multi_device_context');
    } else if (this.isEmailContext(textLower)) {
      contextVector = this.contextVectors.get('email_context');
    } else if (this.isAssistanceContext(textLower)) {
      contextVector = this.contextVectors.get('assistance_context');
    }

    return contextVector;
  }

  // Context detection methods
  isPasswordResetContext(text) {
    const passwordTerms = ['password', 'passwrd', 'passord', 'pass', 'pwd'];
    const resetTerms = ['forgot', 'lost', 'reset', 'recover', 'remember', 'cant remember'];
    return passwordTerms.some(term => text.includes(term)) && 
           resetTerms.some(term => text.includes(term));
  }

  isLoginIssueContext(text) {
    const loginTerms = ['login', 'signin', 'sign-in', 'access', 'enter'];
    const problemTerms = ['cant', 'cannot', 'unable', 'not working', 'failed', 'error'];
    return loginTerms.some(term => text.includes(term)) && 
           problemTerms.some(term => text.includes(term));
  }

  isChildHelpContext(text) {
    const childTerms = ['child', 'kid', 'son', 'daughter', 'children', 'kids'];
    return childTerms.some(term => text.includes(term));
  }

  isSubscriptionContext(text) {
    const subscriptionTerms = ['subscription', 'subscribe', 'payment', 'cost', 'fee', 'price', 'paid', 'free'];
    return subscriptionTerms.some(term => text.includes(term));
  }

  isDeviceAccessContext(text) {
    const deviceTerms = ['phone', 'mobile', 'tablet', 'ipad', 'device', 'handphone', 'smartphone', 'computer', 'laptop', 'pc'];
    return deviceTerms.some(term => text.includes(term));
  }

  isAccountIssuesContext(text) {
    const accountTerms = ['account', 'acount', 'profile', 'membership'];
    const issueTerms = ['expired', 'expiry', 'not active', 'doesnt work', 'not working', 'broken'];
    return accountTerms.some(term => text.includes(term)) && 
           issueTerms.some(term => text.includes(term));
  }

  isCredentialsContext(text) {
    const credentialTerms = ['username', 'userid', 'user', 'id', 'loginid', 'credentials'];
    return credentialTerms.some(term => text.includes(term));
  }

  isSecurityContext(text) {
    const securityTerms = ['security', 'secure', 'safe', 'protect', 'question'];
    return securityTerms.some(term => text.includes(term));
  }

  isMultiDeviceContext(text) {
    const multiTerms = ['multiple', 'many', 'several', 'concurrent', 'simultaneous', 'same time'];
    const deviceTerms = ['device', 'devices', 'phone', 'computer', 'tablet'];
    return multiTerms.some(term => text.includes(term)) && 
           deviceTerms.some(term => text.includes(term));
  }

  isEmailContext(text) {
    const emailTerms = ['email', 'mail', 'receive', 'sent', 'delivery'];
    return emailTerms.some(term => text.includes(term));
  }

  isAssistanceContext(text) {
    const helpTerms = ['help', 'assistance', 'support', 'guidance', 'assist', 'guide'];
    return helpTerms.some(term => text.includes(term));
  }

  // Calculate semantic cluster similarity
  calculateClusterSimilarity(query, faqQuestion) {
    if (!query || !faqQuestion || typeof query !== 'string' || typeof faqQuestion !== 'string') {
      return 0;
    }
    
    let clusterScore = 0;
    
    for (const [clusterName, clusterWords] of this.semanticClusters) {
      const queryWords = query.toLowerCase().match(/\b[a-z]{2,}\b/g) || [];
      const faqWords = faqQuestion.toLowerCase().match(/\b[a-z]{2,}\b/g) || [];
      
      const queryClusterMatches = queryWords.filter(word => clusterWords.includes(word));
      const faqClusterMatches = faqWords.filter(word => clusterWords.includes(word));
      
      if (queryClusterMatches.length > 0 && faqClusterMatches.length > 0) {
        clusterScore += (queryClusterMatches.length + faqClusterMatches.length) * 0.2;
      }
    }
    
    return Math.min(clusterScore, 1.0);
  }

  // Enhanced semantic similarity calculation
  calculateEnhancedSemanticSimilarity(query, faqQuestion) {
    const queryEmbedding = this.createEnhancedEmbedding(query);
    const faqEmbedding = this.createEnhancedEmbedding(faqQuestion);
    
    const cosineSimilarity = this.calculateEnhancedCosineSimilarity(queryEmbedding, faqEmbedding);
    const clusterSimilarity = this.calculateClusterSimilarity(query, faqQuestion);
    
    // Weighted combination
    const enhancedSimilarity = (cosineSimilarity * 0.7) + (clusterSimilarity * 0.3);
    
    return enhancedSimilarity;
  }

  // Find best enhanced semantic match
  findEnhancedSemanticMatch(query, faqs) {
    // Hard rule: if user clearly mentions payment + activation + account,
    // always route to the specific payment-activation FAQ for perfect accuracy.
    if (query && typeof query === 'string') {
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
          faq => faq.questionEn === EnhancedSemanticSimilarity.PAYMENT_ACTIVATION_QUESTION_EN
        );
        if (hardMatch) {
          return {
            faq: hardMatch,
            score: 0.999, // Very high confidence
            weightedScore: 0.999
          };
        }
      }
    }

    let bestMatch = null;
    let bestScore = 0;

    for (const faq of faqs) {
      const similarity = this.calculateEnhancedSemanticSimilarity(query, faq.questionEn);
      
      if (similarity > bestScore) {
        bestScore = similarity;
        bestMatch = faq;
      }
    }

    return bestMatch ? { faq: bestMatch, score: bestScore } : null;
  }

  // Query classification method
  classifyQuery(query) {
    if (!query || typeof query !== 'string') {
      return 'general';
    }
    const text = query.toLowerCase();
    
    // Device access queries
    if (this.isDeviceAccessContext(text)) {
      return 'device_access';
    }
    
    // Subscription queries
    if (this.isSubscriptionContext(text)) {
      return 'subscription';
    }
    
    // Login vs Password distinction
    if (this.isLoginIssueContext(text) && !this.isPasswordResetContext(text)) {
      return 'login_issue';
    }
    
    if (this.isPasswordResetContext(text)) {
      return 'password_reset';
    }
    
    // Account issues
    if (this.isAccountIssuesContext(text)) {
      return 'account_issues';
    }
    
    // Child-related queries
    if (this.isChildHelpContext(text)) {
      return 'child_help';
    }
    
    // Credential queries
    if (this.isCredentialsContext(text)) {
      return 'credentials';
    }
    
    // Security queries
    if (this.isSecurityContext(text)) {
      return 'security';
    }
    
    // Multi-device queries
    if (this.isMultiDeviceContext(text)) {
      return 'multi_device';
    }
    
    // Email queries
    if (this.isEmailContext(text)) {
      return 'email';
    }
    
    // General assistance
    if (this.isAssistanceContext(text)) {
      return 'assistance';
    }
    
    return 'general';
  }

  // Multi-factor scoring algorithm
  calculateMultiFactorScore(query, faq) {
    const queryClass = this.classifyQuery(query);
    const faqClass = this.classifyQuery(faq.questionEn);
    
    // Base semantic similarity
    const semanticScore = this.calculateEnhancedSemanticSimilarity(query, faq.questionEn);
    
    // Context match score
    const contextScore = queryClass === faqClass ? 1.0 : 0.0;
    
    // Keyword match score
    const keywordScore = this.calculateKeywordMatchScore(query, faq.questionEn);
    
    // Cluster similarity score
    const clusterScore = this.calculateClusterSimilarity(query, faq.questionEn);
    
    // Category match score (if FAQ has category)
    const categoryScore = faq.category ? this.calculateCategoryMatchScore(query, faq.category) : 0.5;
    
    // Weighted combination
    const multiFactorScore = (
      semanticScore * 0.4 +
      contextScore * 0.3 +
      keywordScore * 0.15 +
      clusterScore * 0.1 +
      categoryScore * 0.05
    );
    
    return {
      semanticScore,
      contextScore,
      keywordScore,
      clusterScore,
      categoryScore,
      multiFactorScore
    };
  }

  // Calculate keyword match score
  calculateKeywordMatchScore(query, faqQuestion) {
    if (!query || !faqQuestion || typeof query !== 'string' || typeof faqQuestion !== 'string') {
      return 0;
    }
    const queryWords = query.toLowerCase().match(/\b[a-z]{2,}\b/g) || [];
    const faqWords = faqQuestion.toLowerCase().match(/\b[a-z]{2,}\b/g) || [];
    
    if (queryWords.length === 0 || faqWords.length === 0) return 0;
    
    const commonWords = queryWords.filter(word => faqWords.includes(word));
    return commonWords.length / Math.max(queryWords.length, faqWords.length);
  }

  // Calculate category match score
  calculateCategoryMatchScore(query, category) {
    const queryClass = this.classifyQuery(query);
    const categoryLower = category.toLowerCase();
    
    // Map categories to query classes
    const categoryMap = {
      '账号相关问题': ['login_issue', 'password_reset', 'credentials', 'account_issues'],
      '项目激活 / 使用问题': ['subscription', 'account_issues'],
      '技术问题': ['device_access', 'multi_device', 'assistance'],
      '支付问题': ['subscription'],
      '安全问题': ['security']
    };
    
    for (const [cat, classes] of Object.entries(categoryMap)) {
      if (categoryLower.includes(cat.toLowerCase()) && classes.includes(queryClass)) {
        return 1.0;
      }
    }
    
    return 0.5; // Default neutral score
  }

  // Enhanced semantic matching with multiple criteria
  enhancedSemanticMatch(query, faqs) {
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
          faq => faq.questionEn === EnhancedSemanticSimilarity.PAYMENT_ACTIVATION_QUESTION_EN
        );
        if (hardMatch) {
          return {
            faq: hardMatch,
            questionSimilarity: 1.0,
            answerSimilarity: 1.0,
            weightedScore: 0.999,
            contextScore: 1.0,
            keywordScore: 1.0,
            clusterScore: 1.0,
            categoryScore: 1.0,
            queryClass: this.classifyQuery(query),
            faqClass: this.classifyQuery(hardMatch.questionEn)
          };
        }
      }
    }

    const results = [];

    for (const faq of faqs) {
      const multiFactorResult = this.calculateMultiFactorScore(query, faq);
      const answerSimilarity = this.calculateEnhancedSemanticSimilarity(query, faq.answer);
      
      // Final weighted score including answer similarity
      const finalScore = multiFactorResult.multiFactorScore * 0.8 + answerSimilarity * 0.2;
      
      results.push({
        faq,
        questionSimilarity: multiFactorResult.semanticScore,
        answerSimilarity,
        weightedScore: finalScore,
        contextScore: multiFactorResult.contextScore,
        keywordScore: multiFactorResult.keywordScore,
        clusterScore: multiFactorResult.clusterScore,
        categoryScore: multiFactorResult.categoryScore,
        queryClass: this.classifyQuery(query),
        faqClass: this.classifyQuery(faq.questionEn)
      });
    }

    // Sort by final weighted score
    results.sort((a, b) => b.weightedScore - a.weightedScore);
    
    return results.length > 0 ? results[0] : null;
  }
}

// Export the enhanced semantic similarity system
export default EnhancedSemanticSimilarity;

// Test function
function testEnhancedSemanticSimilarity() {
  const enhancedSemanticSim = new EnhancedSemanticSimilarity();
  
  const testQueries = [
    "I can't login",
    "Login not working", 
    "I need help logging in",
    "Login assistance needed",
    "Why can't I sign in?",
    "Access denied to my account",
    "I cant loggin",
    "Login assistnce needed",
    "Why cant I sign in?",
    "Access denid to my account"
  ];

  const testFaqs = [
    {
      questionEn: "I cannot login my eZhishi account, can you help me?",
      answer: "Please ensure that the username and password you entered for eZhishi.com are correct..."
    },
    {
      questionEn: "I need help to login to Ezhishi.",
      answer: "If you have forgotten your Login ID or password, please follow the steps below..."
    }
  ];

  console.log('🧪 Testing Enhanced Semantic Similarity System\n');

  for (const query of testQueries) {
    console.log(`Query: "${query}"`);
    
    const result = enhancedSemanticSim.enhancedSemanticMatch(query, testFaqs);
    
    if (result) {
      console.log(`  → Best match: "${result.faq.questionEn}"`);
      console.log(`  → Question similarity: ${(result.questionSimilarity * 100).toFixed(1)}%`);
      console.log(`  → Answer similarity: ${(result.answerSimilarity * 100).toFixed(1)}%`);
      console.log(`  → Enhanced weighted score: ${(result.weightedScore * 100).toFixed(1)}%`);
    } else {
      console.log(`  → No match found`);
    }
    console.log('');
  }
}

// Run test if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  testEnhancedSemanticSimilarity();
}


