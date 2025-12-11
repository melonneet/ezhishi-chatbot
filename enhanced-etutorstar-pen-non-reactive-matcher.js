/**
 * Enhanced Etutorstar Learning Pen Non-Reactive Matcher
 * 
 * Specialized matcher for "The Etutorstar Learning Pen after the file is stored in non-reactive" FAQ
 * Handles queries about the pen not working/not responding after files are stored/downloaded
 * This MUST run early (after audio download matcher) to prevent false matches with other FAQs
 */

export default class EnhancedEtutorstarPenNonReactiveMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "The Etutorstar Learning Pen after the file is stored in non-reactive";
    this.targetFAQZh = "点读笔下载音档后不能使用。";

    // Keywords and patterns for non-reactive queries
    this.nonReactiveKeywords = {
      english: {
        nonReactiveTerms: [
          'non-reactive',
          'non reactive',
          'not reactive',
          'not responding',
          'not respond',
          'doesn\'t respond',
          'does not respond',
          'not working',
          'doesn\'t work',
          'does not work',
          'stopped working',
          'stop working',
          'not functioning',
          'doesn\'t function',
          'does not function',
          'not usable',
          'cannot use',
          'can\'t use',
          'unable to use',
          'not operational',
          'not operate',
          'doesn\'t operate',
          'broken',
          'malfunction',
          'malfunctioning',
          'not react',
          'doesn\'t react',
          'does not react',
          'no response',
          'no reaction',
          'unresponsive',
          'dead',
          'frozen',
          'stuck'
        ],
        penTerms: [
          'etutorstar learning pen',
          'etutorstar pen',
          'learning pen',
          'pen',
          'point reading pen',
          'point-reading pen',
          'reading pen'
        ],
        fileStorageTerms: [
          'after storing',
          'after stored',
          'after file is stored',
          'after files are stored',
          'after storing files',
          'after stored files',
          'after file storage',
          'after storing file',
          'stored in',
          'file stored',
          'files stored',
          'storing files',
          'stored files',
          'after downloading',
          'after downloaded',
          'after download',
          'after downloading files',
          'after downloaded files',
          'after file download',
          'after files download',
          'downloaded files',
          'downloading files',
          'files downloaded',
          'files downloading',
          'after download files',
          'after file is downloaded',
          'after files are downloaded',
          'after i stored',
          'after i downloaded',
          'after i download',
          'after i store',
          'stored the files',
          'downloaded the files',
          'stored files in',
          'downloaded files to',
          'stored file',
          'downloaded file',
          'file is stored',
          'files are stored',
          'file is downloaded',
          'files are downloaded',
          'storing in',
          'downloading to',
          'stored in non-reactive',
          'stored in non reactive'
        ],
        questionTerms: [
          'why',
          'why does',
          'why is',
          'what\'s wrong',
          'what is wrong',
          'what happened',
          'how to fix',
          'how do i fix',
          'how can i fix',
          'how to solve',
          'how to resolve',
          'issue',
          'problem',
          'problem with',
          'trouble',
          'trouble with',
          'help',
          'need help'
        ]
      },
      chinese: {
        nonReactiveTerms: [
          '不能使用',
          '不能使用。',
          '無法使用',
          '無法使用。',
          '不能用了',
          '不能用了。',
          '無法用了',
          '無法用了。',
          '不能用',
          '無法用',
          '不工作',
          '不工作。',
          '不工作了',
          '不工作了。',
          '不工作',
          '不工作。',
          '没反应',
          '沒反應',
          '没反应。',
          '沒反應。',
          '没反應',
          '没反應。',
          '没反應了',
          '没反應了。',
          '没反應了',
          '没反應了。',
          '不响应',
          '不響應',
          '不响应。',
          '不響應。',
          '不响应了',
          '不響應了',
          '不響應了',
          '不響應了。',
          '不能用',
          '無法用',
          '不能用了',
          '無法用了',
          '不工作',
          '不工作了',
          '不响应',
          '不响应了',
          '不響應',
          '不響應了',
          '没反应',
          '没反应了',
          '沒反應',
          '沒反應了',
          '坏了',
          '壞了',
          '坏了。',
          '壞了。',
          '出故障',
          '出故障了',
          '出故障。',
          '出故障了。',
          '故障',
          '故障了',
          '故障。',
          '故障了。',
          '不能用',
          '不能用。',
          '不能用了',
          '不能用了。',
          '无法使用',
          '無法使用',
          '无法使用。',
          '無法使用。',
          '无法用了',
          '無法用了',
          '无法用了。',
          '無法用了。'
        ],
        penTerms: [
          '点读笔',
          '點讀筆',
          '点读',
          '點讀',
          '读笔',
          '讀筆',
          '笔',
          '筆',
          'etutorstar',
          'Etutorstar',
          'learning pen',
          'Learning Pen'
        ],
        fileStorageTerms: [
          '下载音档后',
          '下載音檔後',
          '下载音档后。',
          '下載音檔後。',
          '下载音档后不能',
          '下載音檔後不能',
          '下载音档后无法',
          '下載音檔後無法',
          '下载音档后不',
          '下載音檔後不',
          '下载后',
          '下載後',
          '下载后。',
          '下載後。',
          '下载后不能',
          '下載後不能',
          '下载后无法',
          '下載後無法',
          '下载后不',
          '下載後不',
          '下载文件后',
          '下載文件後',
          '下载文件后。',
          '下載文件後。',
          '下载文件后不能',
          '下載文件後不能',
          '下载文件后无法',
          '下載文件後無法',
          '下载文件后不',
          '下載文件後不',
          '下载后不能使用',
          '下載後不能使用',
          '下载后无法使用',
          '下載後無法使用',
          '下载后不工作',
          '下載後不工作',
          '下载后没反应',
          '下載後沒反應',
          '下载后不响应',
          '下載後不響應',
          '下载音档后不能使用',
          '下載音檔後不能使用',
          '下载音档后无法使用',
          '下載音檔後無法使用',
          '下载音档后不工作',
          '下載音檔後不工作',
          '下载音档后没反应',
          '下載音檔後沒反應',
          '下载音档后不响应',
          '下載音檔後不響應',
          '音档下载后',
          '音檔下載後',
          '音档下载后不能',
          '音檔下載後不能',
          '音档下载后无法',
          '音檔下載後無法',
          '音档下载后不',
          '音檔下載後不',
          '音档下载后不能使用',
          '音檔下載後不能使用',
          '音档下载后无法使用',
          '音檔下載後無法使用',
          '音档下载后不工作',
          '音檔下載後不工作',
          '音档下载后没反应',
          '音檔下載後沒反應',
          '音档下载后不响应',
          '音檔下載後不響應',
          '文件下载后',
          '文件下載後',
          '文件下载后不能',
          '文件下載後不能',
          '文件下载后无法',
          '文件下載後無法',
          '文件下载后不',
          '文件下載後不',
          '文件下载后不能使用',
          '文件下載後不能使用',
          '文件下载后无法使用',
          '文件下載後無法使用',
          '文件下载后不工作',
          '文件下載後不工作',
          '文件下载后没反应',
          '文件下載後沒反應',
          '文件下载后不响应',
          '文件下載後不響應',
          '存储后',
          '存儲後',
          '存储后不能',
          '存儲後不能',
          '存储后无法',
          '存儲後無法',
          '存储后不',
          '存儲後不',
          '存储后不能使用',
          '存儲後不能使用',
          '存储后无法使用',
          '存儲後無法使用',
          '存储后不工作',
          '存儲後不工作',
          '存储后没反应',
          '存儲後沒反應',
          '存储后不响应',
          '存儲後不響應',
          '存储文件后',
          '存儲文件後',
          '存储文件后不能',
          '存儲文件後不能',
          '存储文件后无法',
          '存儲文件後無法',
          '存储文件后不',
          '存儲文件後不',
          '存储文件后不能使用',
          '存儲文件後不能使用',
          '存储文件后无法使用',
          '存儲文件後無法使用',
          '存储文件后不工作',
          '存儲文件後不工作',
          '存储文件后没反应',
          '存儲文件後沒反應',
          '存储文件后不响应',
          '存儲文件後不響應',
          '文件存储后',
          '文件存儲後',
          '文件存储后不能',
          '文件存儲後不能',
          '文件存储后无法',
          '文件存儲後無法',
          '文件存储后不',
          '文件存儲後不',
          '文件存储后不能使用',
          '文件存儲後不能使用',
          '文件存储后无法使用',
          '文件存儲後無法使用',
          '文件存储后不工作',
          '文件存儲後不工作',
          '文件存储后没反应',
          '文件存儲後沒反應',
          '文件存储后不响应',
          '文件存儲後不響應'
        ],
        questionTerms: [
          '为什么',
          '為什麼',
          '为何',
          '為何',
          '怎么',
          '怎麼',
          '怎样',
          '怎樣',
          '如何',
          '怎么办',
          '怎麼辦',
          '怎么解决',
          '怎麼解決',
          '如何解决',
          '如何解決',
          '怎么处理',
          '怎麼處理',
          '如何处理',
          '如何處理',
          '怎么修复',
          '怎麼修復',
          '如何修复',
          '如何修復',
          '问题',
          '問題',
          '故障',
          '原因',
          '是什么原因',
          '是什麼原因',
          '是什么问题',
          '是什麼問題',
          '怎么了',
          '怎麼了',
          '出什么事了',
          '出什麼事了',
          '怎么回事',
          '怎麼回事',
          '怎么回事',
          '怎麼回事'
        ]
      }
    };

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /the\s+etutorstar\s+learning\s+pen\s+after\s+the\s+file\s+is\s+stored\s+in\s+non-reactive/i,
      /etutorstar\s+learning\s+pen\s+after\s+the\s+file\s+is\s+stored\s+in\s+non-reactive/i,
      /etutorstar\s+learning\s+pen\s+after\s+file\s+is\s+stored\s+non-reactive/i,
      /the\s+pen\s+after\s+the\s+file\s+is\s+stored\s+in\s+non-reactive/i,
      /the\s+pen\s+after\s+file\s+is\s+stored\s+non-reactive/i,
      /learning\s+pen\s+after\s+the\s+file\s+is\s+stored\s+in\s+non-reactive/i,
      /learning\s+pen\s+after\s+file\s+is\s+stored\s+non-reactive/i,
      /pen\s+not\s+reactive\s+after\s+storing\s+files/i,
      /pen\s+not\s+reactive\s+after\s+stored\s+files/i,
      /pen\s+not\s+working\s+after\s+storing\s+files/i,
      /pen\s+not\s+working\s+after\s+stored\s+files/i,
      /pen\s+not\s+working\s+after\s+downloading\s+files/i,
      /pen\s+not\s+working\s+after\s+downloaded\s+files/i,
      /pen\s+doesn\'t\s+work\s+after\s+storing\s+files/i,
      /pen\s+doesn\'t\s+work\s+after\s+downloading\s+files/i,
      /pen\s+stopped\s+working\s+after\s+storing\s+files/i,
      /pen\s+stopped\s+working\s+after\s+downloading\s+files/i,
      /pen\s+not\s+responding\s+after\s+storing\s+files/i,
      /pen\s+not\s+responding\s+after\s+downloading\s+files/i,
      /pen\s+doesn\'t\s+respond\s+after\s+storing\s+files/i,
      /pen\s+doesn\'t\s+respond\s+after\s+downloading\s+files/i,
      /after\s+storing\s+files.*pen\s+(not\s+reactive|not\s+working|doesn\'t\s+work|stopped\s+working|not\s+responding|doesn\'t\s+respond)/i,
      /after\s+downloading\s+files.*pen\s+(not\s+reactive|not\s+working|doesn\'t\s+work|stopped\s+working|not\s+responding|doesn\'t\s+respond)/i,
      /after\s+stored\s+files.*pen\s+(not\s+reactive|not\s+working|doesn\'t\s+work|stopped\s+working|not\s+responding|doesn\'t\s+respond)/i,
      /after\s+downloaded\s+files.*pen\s+(not\s+reactive|not\s+working|doesn\'t\s+work|stopped\s+working|not\s+responding|doesn\'t\s+respond)/i
    ];

    // Negative patterns that should NOT match this matcher
    // These are queries about HOW to download, which should go to audio download FAQ
    this.negativePatterns = [
      /how\s+to\s+download/i,
      /how\s+do\s+i\s+download/i,
      /how\s+can\s+i\s+download/i,
      /how\s+to\s+get\s+audio/i,
      /how\s+to\s+get\s+files/i,
      /how\s+to\s+transfer/i,
      /how\s+to\s+save/i,
      /how\s+to\s+store/i,
      /how\s+to\s+put/i,
      /how\s+to\s+add/i,
      /how\s+to\s+install/i,
      /way\s+to\s+download/i,
      /method\s+to\s+download/i,
      /steps\s+to\s+download/i,
      /guide\s+to\s+download/i,
      /instructions\s+to\s+download/i,
      /tutorial\s+to\s+download/i,
      /如何下载/i,
      /怎麼下载/i,
      /怎样下载/i,
      /怎樣下载/i,
      /怎么下载/i,
      /怎麼下载/i,
      /如何下載/i,
      /怎麼下載/i,
      /怎样下載/i,
      /怎樣下載/i,
      /怎么下載/i,
      /怎麼下載/i,
      /下载方法/i,
      /下載方法/i,
      /下载方式/i,
      /下載方式/i,
      /下载步骤/i,
      /下載步驟/i,
      /下载教程/i,
      /下載教程/i,
      /下载指南/i,
      /下載指南/i,
      /下载说明/i,
      /下載說明/i,
      /下载指导/i,
      /下載指導/i,
      /下载教学/i,
      /下載教學/i,
      /下载流程/i,
      /下載流程/i,
      /shutdown|关机|關機/i,
      /automatic\s+shutdown|自动关机|自動關機/i,
      /record|录音|錄音/i,
      /cannot\s+record|不能录音|不能錄音/i,
      /power\s+on|开机|開機|cannot\s+power\s+on|不能开机|不能開機/i,
      /purchase|buy|buying|购买|購買/i,
      /subscription|订阅|訂閱/i,
      /price|cost|fee|价格|價格|费用|費用/i
    ];
  }

  /**
   * Check if query is about pen being non-reactive after file storage/download
   */
  isNonReactiveQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query.trim();

    // CRITICAL: Exclude "cannot download/copy" queries - these should match "unable to copy file" FAQ
    // The key difference: non-reactive is about "AFTER downloading, cannot use"
    // vs "cannot download" which is about failure to download in the first place
    const isCannotDownloadCopyQuery = (
      // English: "cannot download" without "after" or "how to"
      (queryLower.includes('cannot download') || queryLower.includes("can't download") ||
       queryLower.includes('unable to download') || queryLower.includes('cannot copy') ||
       queryLower.includes("can't copy") || queryLower.includes('unable to copy') ||
       queryLower.includes('cannot transfer') || queryLower.includes("can't transfer") ||
       queryLower.includes('unable to transfer')) &&
      !queryLower.includes('after') && !queryLower.includes('how to') && 
      !queryLower.includes('how do') && !queryLower.includes('how can')
    ) || (
      // Chinese: "不能下载/复制" without "后" (after) or "如何" (how to)
      (originalQuery.includes('不能下载') || originalQuery.includes('不能下載') ||
       originalQuery.includes('无法下载') || originalQuery.includes('無法下載') ||
       originalQuery.includes('不可以下载') || originalQuery.includes('不可以下載') ||
       originalQuery.includes('不能复制') || originalQuery.includes('不能複製') ||
       originalQuery.includes('无法复制') || originalQuery.includes('無法複製') ||
       originalQuery.includes('不可以复制') || originalQuery.includes('不可以複製') ||
       originalQuery.includes('不可以下载音档进点读笔') || originalQuery.includes('不可以下載音檔進點讀筆') ||
       originalQuery.includes('不能下载音档进点读笔') || originalQuery.includes('不能下載音檔進點讀筆') ||
       originalQuery.includes('无法下载音档进点读笔') || originalQuery.includes('無法下載音檔進點讀筆')) &&
      !originalQuery.includes('后') && !originalQuery.includes('後') && // Must NOT have "after"
      !originalQuery.includes('如何') && !originalQuery.includes('怎样') && !originalQuery.includes('怎樣') &&
      !originalQuery.includes('怎么') && !originalQuery.includes('怎麼') && !originalQuery.includes('哪里') &&
      !originalQuery.includes('哪裡')
    );
    
    if (isCannotDownloadCopyQuery) {
      console.log('🎯 Non-Reactive Matcher: Excluding "cannot download/copy" query - should match copy file FAQ');
      return false;
    }

    // Check for negative patterns first (HOW to download queries should not match)
    if (this.negativePatterns.some(pattern => pattern.test(originalQuery))) {
      return false;
    }

    // Check exact patterns
    if (this.exactPatterns.some(pattern => pattern.test(originalQuery))) {
      return true;
    }

    // Check for Chinese characters
    const hasChinese = /[\u4e00-\u9fa5]/.test(originalQuery);
    const isChineseQuery = hasChinese;

    // For Chinese queries
    if (isChineseQuery) {
      const hasNonReactiveTerm = this.nonReactiveKeywords.chinese.nonReactiveTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasPenTerm = this.nonReactiveKeywords.chinese.penTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasFileStorageTerm = this.nonReactiveKeywords.chinese.fileStorageTerms.some(term => 
        originalQuery.includes(term)
      );

      // Check for common patterns: "下载...后...不能" or "下载...后...无法" etc.
      // This is more permissive and catches variations like "点读笔下载音档后不能使用"
      // CRITICAL: Must have "后" (after) to distinguish from "cannot download" queries
      // "下载音档后不能使用" = after downloading, cannot use (non-reactive)
      // "不可以下载音档" = cannot download (unable to copy file)
      const hasDownloadAfterPattern = /(下载|下載).*(后|後).*(不能|無法|不工作|没反应|沒反應|不响应|不響應|不能用|無法用|坏了|壞了|故障)/.test(originalQuery) ||
                                      /(不能|無法|不工作|没反应|沒反應|不响应|不響應|不能用|無法用|坏了|壞了|故障).*(下载|下載).*(后|後)/.test(originalQuery);
      
      // Only match if it has "后" (after) - this distinguishes "after download, cannot use" from "cannot download"
      if (hasDownloadAfterPattern && (originalQuery.includes('后') || originalQuery.includes('後'))) {
        return true;
      }
      
      // Explicitly exclude "cannot download" patterns (without "after")
      if ((originalQuery.includes('不能下载') || originalQuery.includes('不能下載') ||
           originalQuery.includes('无法下载') || originalQuery.includes('無法下載') ||
           originalQuery.includes('不可以下载') || originalQuery.includes('不可以下載')) &&
          !originalQuery.includes('后') && !originalQuery.includes('後')) {
        return false; // This is a "cannot download" query, not "after download cannot use"
      }

      // Must have both non-reactive term AND file storage term (to distinguish from other pen issues)
      if (hasNonReactiveTerm && hasFileStorageTerm) {
        return true;
      }

      // If it has pen term + non-reactive term + file storage term, it's definitely a match
      if (hasPenTerm && hasNonReactiveTerm && hasFileStorageTerm) {
        return true;
      }

      // Question words + non-reactive term + file storage term
      const hasQuestionTerm = this.nonReactiveKeywords.chinese.questionTerms.some(term => 
        originalQuery.includes(term)
      );
      if (hasQuestionTerm && hasNonReactiveTerm && hasFileStorageTerm) {
        return true;
      }

      // Special case: "点读笔下载音档后不能使用" (exact match pattern)
      // Also check for variations with "下载后" (after downloading) + negative terms
      if (originalQuery.includes('下载音档后不能使用') || 
          originalQuery.includes('下載音檔後不能使用') ||
          originalQuery.includes('下载音档后无法使用') ||
          originalQuery.includes('下載音檔後無法使用') ||
          originalQuery.includes('下载音档后不工作') ||
          originalQuery.includes('下載音檔後不工作') ||
          originalQuery.includes('下载音档后没反应') ||
          originalQuery.includes('下載音檔後沒反應') ||
          originalQuery.includes('下载音档后不响应') ||
          originalQuery.includes('下載音檔後不響應') ||
          originalQuery.includes('下载后不能使用') ||
          originalQuery.includes('下載後不能使用') ||
          originalQuery.includes('下载后无法使用') ||
          originalQuery.includes('下載後無法使用') ||
          originalQuery.includes('下载后不工作') ||
          originalQuery.includes('下載後不工作') ||
          originalQuery.includes('下载后没反应') ||
          originalQuery.includes('下載後沒反應') ||
          originalQuery.includes('下载后不响应') ||
          originalQuery.includes('下載後不響應')) {
        return true;
      }

      // More permissive: if query has "下载" (download) + "后" (after) + any negative term, it's likely this FAQ
      if ((originalQuery.includes('下载') || originalQuery.includes('下載')) && 
          (originalQuery.includes('后') || originalQuery.includes('後')) &&
          hasNonReactiveTerm) {
        return true;
      }
    }

    // For English queries
    const hasNonReactiveTerm = this.nonReactiveKeywords.english.nonReactiveTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasPenTerm = this.nonReactiveKeywords.english.penTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasFileStorageTerm = this.nonReactiveKeywords.english.fileStorageTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );

    // Check for common patterns: "after downloading...not working" or "downloaded...not working"
    // This is more permissive and catches variations
    const hasAfterDownloadPattern = /after\s+(downloading|downloaded|storing|stored).*(not\s+working|doesn\'t\s+work|not\s+reactive|not\s+responding|doesn\'t\s+respond|stopped\s+working)/i.test(queryLower) ||
                                     /(not\s+working|doesn\'t\s+work|not\s+reactive|not\s+responding|doesn\'t\s+respond|stopped\s+working).*after\s+(downloading|downloaded|storing|stored)/i.test(queryLower) ||
                                     /(downloading|downloaded|storing|stored).*(not\s+working|doesn\'t\s+work|not\s+reactive|not\s+responding|doesn\'t\s+respond|stopped\s+working)/i.test(queryLower);
    
    if (hasAfterDownloadPattern) {
      return true;
    }

    // Must have both non-reactive term AND file storage term (to distinguish from other pen issues)
    if (!hasNonReactiveTerm || !hasFileStorageTerm) {
      return false;
    }

    // If it has non-reactive term and file storage term, it's likely a match
    if (hasNonReactiveTerm && hasFileStorageTerm) {
      return true;
    }

    // If it has pen term + non-reactive term + file storage term, it's definitely a match
    if (hasPenTerm && hasNonReactiveTerm && hasFileStorageTerm) {
      return true;
    }

    // Question words + non-reactive term + file storage term
    const hasQuestionTerm = this.nonReactiveKeywords.english.questionTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    if (hasQuestionTerm && hasNonReactiveTerm && hasFileStorageTerm) {
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for non-reactive queries
   */
  findMatch(query, faqs) {
    if (!this.isNonReactiveQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Etutorstar Pen Non-Reactive Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Etutorstar Pen Non-Reactive FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorstar_pen_non_reactive_match',
          reason: 'Non-reactive after file storage query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about non-reactive after file storage
      const isNonReactiveFAQ = (
        (faqLower.includes('non-reactive') && faqLower.includes('file is stored') && faqLower.includes('etutorstar learning pen')) ||
        (faqLower.includes('non-reactive') && faqLower.includes('file is stored') && faqLower.includes('pen')) ||
        (faqZh.includes('下载音档后不能使用') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('下载后不能使用') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('下载音档后无法使用') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆'))) ||
        (faqZh.includes('下载后无法使用') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆') || faqZh.includes('笔') || faqZh.includes('筆')))
      );

      if (isNonReactiveFAQ) {
        console.log(`✅ Etutorstar Pen Non-Reactive FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorstar_pen_non_reactive_match',
          reason: 'Non-reactive after file storage FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrase
      if (faq.answer && 
          (faq.answer.includes('check whether the file is stored') ||
           faq.answer.includes('file is stored in the corresponding folder') ||
           faq.answer.includes('corresponding folder') ||
           (faq.answer.includes('90126012') || faq.answer.includes('9012 6012')) ||
           (faq.answer.includes('service@ecombay.com') || faq.answer.includes('ecombay')))) {
        // Double-check it's the right FAQ by checking the question too
        const faqLowerCheck = (faq.questionEn || '').toLowerCase();
        const faqZhCheck = faq.questionZh || '';
        if ((faqLowerCheck.includes('non-reactive') && faqLowerCheck.includes('file is stored')) ||
            (faqZhCheck.includes('下载音档后不能使用') || faqZhCheck.includes('下载后不能使用') || 
             faqZhCheck.includes('下载音档后无法使用') || faqZhCheck.includes('下载后无法使用'))) {
          console.log(`✅ Etutorstar Pen Non-Reactive FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_etutorstar_pen_non_reactive_match',
            reason: 'Non-reactive after file storage FAQ identified by unique answer content'
          };
        }
      }
    }

    console.log('⚠️ Non-reactive after file storage query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = (faq.questionEn || '').toLowerCase();
    let score = 0;

    // Exact match bonus
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').trim();
    const normalizedFAQ = faqLower.replace(/[.,!?;:]/g, '').trim();
    
    if (normalizedQuery === normalizedFAQ) {
      score += 50;
    }

    // Non-reactive keyword match
    if (this.nonReactiveKeywords.english.nonReactiveTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 20;
    }

    // File storage keyword match (very important to distinguish from other issues)
    if (this.nonReactiveKeywords.english.fileStorageTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 25;
    }

    // Pen keyword match
    if (this.nonReactiveKeywords.english.penTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    )) {
      score += 15;
    }

    // Etutorstar mention bonus
    if (/etutorstar/i.test(queryLower)) {
      score += 10;
    }

    // Convert to confidence (0-1)
    return Math.min(score / 50, 1.0);
  }

  /**
   * Detailed matching with scoring
   */
  match(query, faqs) {
    if (!query || !faqs || faqs.length === 0) {
      return null;
    }

    const result = this.findMatch(query, faqs);
    
    if (result) {
      // Add additional scoring
      const confidenceScore = this.getConfidenceScore(query, result.faq);
      result.confidence = Math.max(result.confidence, confidenceScore);
      
      console.log(`🎯 Etutorstar Pen Non-Reactive Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isNonReactiveQuery(query);
  }
}
