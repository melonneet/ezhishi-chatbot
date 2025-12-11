/**
 * Enhanced Etutorstar Audio Download Matcher
 * 
 * Specialized matcher for "How to download the audio files to Etutorstar Learning Pen?" FAQ
 * Handles queries about downloading audio files to the Etutorstar Learning Pen
 * This MUST run early to prevent false matches with other FAQs
 */

export default class EnhancedEtutorstarAudioDownloadMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "How to download the audio files to Etutorstar Learning Pen?";
    this.targetFAQZh = "如何下载音频到点读笔";

    // Keywords and patterns for audio download queries
    this.audioDownloadKeywords = {
      english: {
        downloadTerms: [
          'download',
          'downloading',
          'transfer',
          'transferring',
          'add',
          'adding',
          'get',
          'getting',
          'copy',
          'copying',
          'put',
          'putting',
          'install',
          'installing',
          'load',
          'loading'
        ],
        audioTerms: [
          'audio',
          'audio file',
          'audio files',
          'sound',
          'sound file',
          'sound files',
          'file',
          'files'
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
        questionTerms: [
          'how',
          'how to',
          'how do',
          'how can',
          'what',
          'where',
          'where to',
          'where can',
          'where do',
          'way',
          'ways',
          'method',
          'methods',
          'process',
          'steps',
          'procedure'
        ]
      },
      chinese: {
        downloadTerms: [
          '下载',
          '下載',
          '下载到',
          '下載到',
          '下载进',
          '下載進',
          '下载到',
          '下載到',
          '传输',
          '傳輸',
          '传输到',
          '傳輸到',
          '添加',
          '加到',
          '放到',
          '放进',
          '放進',
          '装',
          '裝',
          '安装',
          '安裝',
          '复制',
          '複製',
          '复制到',
          '複製到',
          '将',
          '將',
          '把'
        ],
        audioTerms: [
          '音频',
          '音頻',
          '音频文件',
          '音頻文件',
          '音频档',
          '音頻檔',
          '音档',
          '音檔',
          '音频档',
          '音頻檔',
          '声音',
          '聲音',
          '声音文件',
          '聲音文件',
          '文件',
          '檔案',
          '档',
          '檔'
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
        questionTerms: [
          '如何',
          '怎样',
          '怎樣',
          '怎么',
          '怎麼',
          '哪里',
          '哪裡',
          '在哪',
          '在哪裡',
          '方法',
          '方式',
          '步骤',
          '步驟',
          '过程',
          '過程',
          '途径',
          '途徑',
          '途径',
          '途徑'
        ]
      }
    };

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /how\s+to\s+download\s+(the\s+)?audio\s+files?\s+to\s+etutorstar\s+learning\s+pen/i,
      /how\s+do\s+i\s+download\s+(the\s+)?audio\s+files?\s+to\s+etutorstar\s+learning\s+pen/i,
      /how\s+can\s+i\s+download\s+(the\s+)?audio\s+files?\s+to\s+etutorstar\s+learning\s+pen/i,
      /how\s+to\s+download\s+audio\s+to\s+etutorstar\s+learning\s+pen/i,
      /how\s+do\s+i\s+download\s+audio\s+to\s+etutorstar\s+learning\s+pen/i,
      /how\s+can\s+i\s+download\s+audio\s+to\s+etutorstar\s+learning\s+pen/i,
      /where\s+(can\s+i|to|do\s+i)\s+download\s+(the\s+)?audio\s+files?\s+(for|to)\s+etutorstar\s+learning\s+pen/i,
      /how\s+to\s+(transfer|add|get|put)\s+(the\s+)?audio\s+files?\s+to\s+etutorstar\s+learning\s+pen/i
    ];

    // Negative patterns that should NOT match this matcher
    // Note: "add" is allowed if it's clearly about downloading/transferring audio
    this.negativePatterns = [
      /purchase|buy|buying|购买|購買/i,
      /subscription|订阅|訂閱/i,
      /price|cost|fee|价格|價格|费用|費用/i,
      /warranty|保修|保固/i,
      /power\s+on|开机|開機/i,
      /shutdown|关机|關機/i,
      /record|录音|錄音/i,
      /cannot\s+record|不能录音|不能錄音/i,
      // Exclude "unable to copy file" queries - these should match the copy file FAQ
      /unable\s+to\s+copy\s+file|cannot\s+copy\s+file|can'?t\s+copy\s+file|不能复制文件|不能複製文件|无法复制文件|無法複製文件|不可以复制文件|不可以複製文件/i,
      /cannot\s+copy\s+files|unable\s+to\s+copy\s+files|can'?t\s+copy\s+files|不能复制文件|不能複製文件|无法复制文件|無法複製文件/i,
      /copying\s+files?\s+(to|into)\s+(the\s+)?(etutorstar\s+learning\s+)?pen\s+(fails|failed|failure|not\s+working|doesn'?t\s+work)/i,
      /pen\s+storage\s+full|memory\s+card\s+full|存储满|存儲滿|空间满|空間滿|记忆卡满|記憶卡滿/i,
      /usb\s+cable\s+connected\s+but\s+cannot\s+copy|usb\s+connected\s+but\s+cannot\s+copy|USB连接但无法复制|USB連接但無法複製/i,
      /pen\s+not\s+detected|pen\s+not\s+recognized|点读笔不被识别|點讀筆不被識別|点读笔无法识别|點讀筆無法識別/i,
      /cannot\s+copy|不能下载|不能下載/i,
      // Exclude queries that are clearly about purchasing the pen (not downloading audio)
      /where\s+(can\s+i\s+)?buy|where\s+to\s+buy|哪里.*买|哪裡.*買/i,
      // Exclude queries about pen not working/not responding after downloading/storing files
      // These should match the non-reactive FAQ instead
      // English patterns: "not working after downloading", "after downloading not working", etc.
      /(not\s+working|doesn\'t\s+work|does\s+not\s+work|stopped\s+working|not\s+responding|doesn\'t\s+respond|does\s+not\s+respond|not\s+reactive|non-reactive|non\s+reactive|not\s+functioning|doesn\'t\s+function|does\s+not\s+function|not\s+usable|cannot\s+use|can\'t\s+use|unable\s+to\s+use|not\s+operational|broken|malfunction|malfunctioning|not\s+react|doesn\'t\s+react|does\s+not\s+react|no\s+response|no\s+reaction|unresponsive|dead|frozen|stuck).*(after|after\s+downloading|after\s+storing|after\s+downloaded|after\s+stored|downloading|downloaded|storing|stored)/i,
      /(after|after\s+downloading|after\s+storing|after\s+downloaded|after\s+stored|downloading|downloaded|storing|stored).*(not\s+working|doesn\'t\s+work|does\s+not\s+work|stopped\s+working|not\s+responding|doesn\'t\s+respond|does\s+not\s+respond|not\s+reactive|non-reactive|non\s+reactive|not\s+functioning|doesn\'t\s+function|does\s+not\s+function|not\s+usable|cannot\s+use|can\'t\s+use|unable\s+to\s+use|not\s+operational|broken|malfunction|malfunctioning|not\s+react|doesn\'t\s+react|does\s+not\s+react|no\s+response|no\s+reaction|unresponsive|dead|frozen|stuck)/i,
      // Chinese patterns: simple check for "不能使用" (cannot use) or similar terms when combined with download/storage
      /下载.*不能使用|下載.*不能使用|下载.*無法使用|下載.*無法使用|下载.*不能用|下載.*不能用|下载.*不工作|下載.*不工作|下载.*没反应|下載.*沒反應|下载.*不响应|下載.*不響應|下载音档后.*不能|下載音檔後.*不能|下载音档后.*无法|下載音檔後.*無法|下载音档后.*不|下載音檔後.*不|下载后.*不能|下載後.*不能|下载后.*无法|下載後.*無法|下载后.*不|下載後.*不/i,
      /不能使用.*下载|無法使用.*下载|不能用.*下载|不工作.*下载|没反应.*下载|不响应.*下载|不能使用.*下載|無法使用.*下載|不能用.*下載|不工作.*下載|没反应.*下載|不响应.*下載/i,
      // Also check for standalone "不能使用" when it appears with download context
      /(下载|下載).*(后|後).*(不能使用|無法使用|不能用了|無法用了|不能用|無法用|不工作|不工作了|没反应|沒反應|没反應|没反應了|沒反應了|不响应|不響應|不响应了|不響應了|坏了|壞了|出故障|出故障了|故障|故障了)/i
    ];
  }

  /**
   * Check if query is about downloading audio files to Etutorstar Learning Pen
   */
  isAudioDownloadQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const normalizedQuery = queryLower.replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ');
    const originalQuery = query.trim();

    // CRITICAL: Check for "cannot download" / "unable to download" patterns FIRST (before any other checks)
    // These should NOT match this matcher - they should go to "unable to copy file" FAQ
    // English patterns
    if ((queryLower.includes('cannot download') || 
         queryLower.includes("can't download") ||
         queryLower.includes('unable to download') ||
         queryLower.includes('cannot transfer') ||
         queryLower.includes("can't transfer") ||
         queryLower.includes('unable to transfer') ||
         queryLower.includes('cannot copy') ||
         queryLower.includes("can't copy") ||
         queryLower.includes('unable to copy') ||
         queryLower.includes('copying fails') ||
         queryLower.includes('copy fails') ||
         queryLower.includes('transfer fails') ||
         queryLower.includes('download fails')) &&
        !queryLower.includes('how to') &&
        !queryLower.includes('how do') &&
        !queryLower.includes('how can') &&
        !queryLower.includes('where to') &&
        !queryLower.includes('where can')) {
      console.log('🎯 Audio Download Matcher: Excluding "cannot download" query (EN) - should match copy file FAQ');
      return false;
    }
    
    // Chinese patterns - check for "不能/无法/不可以" + "下载/复制/传输" combinations
    if ((originalQuery.includes('不能下载') || 
         originalQuery.includes('不能下載') ||
         originalQuery.includes('无法下载') ||
         originalQuery.includes('無法下載') ||
         originalQuery.includes('不可以下载') ||
         originalQuery.includes('不可以下載') ||
         originalQuery.includes('不能复制') ||
         originalQuery.includes('不能複製') ||
         originalQuery.includes('无法复制') ||
         originalQuery.includes('無法複製') ||
         originalQuery.includes('不可以复制') ||
         originalQuery.includes('不可以複製') ||
         originalQuery.includes('下载失败') ||
         originalQuery.includes('下載失敗') ||
         originalQuery.includes('复制失败') ||
         originalQuery.includes('複製失敗') ||
         originalQuery.includes('传输失败') ||
         originalQuery.includes('傳輸失敗') ||
         originalQuery.includes('拷贝失败') ||
         originalQuery.includes('拷貝失敗') ||
         originalQuery.includes('下载音档失败') ||
         originalQuery.includes('下載音檔失敗') ||
         // Exact match for the copy file FAQ question
         originalQuery.includes('不可以下载音档进点读笔') ||
         originalQuery.includes('不可以下載音檔進點讀筆') ||
         originalQuery.includes('不能下载音档进点读笔') ||
         originalQuery.includes('不能下載音檔進點讀筆') ||
         originalQuery.includes('无法下载音档进点读笔') ||
         originalQuery.includes('無法下載音檔進點讀筆')) &&
        !originalQuery.includes('如何') &&
        !originalQuery.includes('怎样') &&
        !originalQuery.includes('怎樣') &&
        !originalQuery.includes('怎么') &&
        !originalQuery.includes('怎麼') &&
        !originalQuery.includes('哪里') &&
        !originalQuery.includes('哪裡') &&
        !originalQuery.includes('方法') &&
        !originalQuery.includes('方式') &&
        !originalQuery.includes('步骤') &&
        !originalQuery.includes('步驟')) {
      console.log('🎯 Audio Download Matcher: Excluding "cannot download" query (ZH) - should match copy file FAQ');
      return false;
    }

    // Check for negative patterns
    const hasNegativePattern = this.negativePatterns.some(pattern => 
      pattern.test(queryLower) || pattern.test(originalQuery)
    );
    
    if (hasNegativePattern) {
      return false;
    }

    // Check exact patterns (most reliable)
    const matchesExactPattern = this.exactPatterns.some(pattern => 
      pattern.test(normalizedQuery)
    );

    if (matchesExactPattern) {
      return true;
    }

    // Check for download term (required)
    // BUT exclude "cannot download" / "unable to download" patterns - those should match copy file FAQ
    const hasCannotDownloadEn = (queryLower.includes('cannot download') || 
                                 queryLower.includes("can't download") ||
                                 queryLower.includes('unable to download') ||
                                 queryLower.includes('cannot transfer') ||
                                 queryLower.includes("can't transfer") ||
                                 queryLower.includes('unable to transfer') ||
                                 queryLower.includes('cannot copy') ||
                                 queryLower.includes("can't copy") ||
                                 queryLower.includes('unable to copy')) &&
                                !queryLower.includes('how to') &&
                                !queryLower.includes('how do') &&
                                !queryLower.includes('how can');
    
    const hasCannotDownloadZh = (originalQuery.includes('不能下载') || 
                                originalQuery.includes('不能下載') ||
                                originalQuery.includes('无法下载') ||
                                originalQuery.includes('無法下載') ||
                                originalQuery.includes('不可以下载') ||
                                originalQuery.includes('不可以下載') ||
                                originalQuery.includes('不能复制') ||
                                originalQuery.includes('不能複製') ||
                                originalQuery.includes('无法复制') ||
                                originalQuery.includes('無法複製') ||
                                originalQuery.includes('不可以复制') ||
                                originalQuery.includes('不可以複製')) &&
                               !originalQuery.includes('如何') &&
                               !originalQuery.includes('怎样') &&
                               !originalQuery.includes('怎樣') &&
                               !originalQuery.includes('怎么') &&
                               !originalQuery.includes('怎麼') &&
                               !originalQuery.includes('哪里') &&
                               !originalQuery.includes('哪裡');
    
    // If it's a "cannot download" query (not "how to download"), exclude it
    if (hasCannotDownloadEn || hasCannotDownloadZh) {
      return false;
    }
    
    const hasDownloadTermEn = this.audioDownloadKeywords.english.downloadTerms.some(term =>
      queryLower.includes(term)
    );
    const hasDownloadTermZh = this.audioDownloadKeywords.chinese.downloadTerms.some(term =>
      originalQuery.includes(term)
    );

    if (!hasDownloadTermEn && !hasDownloadTermZh) {
      return false;
    }

    // Check for audio term (required)
    // Also check for "音频文件" (audio file) which is a common variation
    const hasAudioTermEn = this.audioDownloadKeywords.english.audioTerms.some(term =>
      queryLower.includes(term)
    );
    const hasAudioTermZh = this.audioDownloadKeywords.chinese.audioTerms.some(term =>
      originalQuery.includes(term)
    ) || originalQuery.includes('音频文件') || originalQuery.includes('音頻文件');

    if (!hasAudioTermEn && !hasAudioTermZh) {
      return false;
    }

    // Check for pen/point reading pen term (required)
    const hasPenTermEn = this.audioDownloadKeywords.english.penTerms.some(term =>
      queryLower.includes(term.toLowerCase())
    );
    const hasPenTermZh = this.audioDownloadKeywords.chinese.penTerms.some(term =>
      originalQuery.includes(term)
    );

    // Also check for common variations
    // Include "Etutorstar Learning Pen" even in Chinese queries
    const hasPenContext = hasPenTermEn || hasPenTermZh || 
                         queryLower.includes('pen') ||
                         queryLower.includes('etutorstar learning pen') ||
                         originalQuery.includes('点读笔') ||
                         originalQuery.includes('點讀筆') ||
                         originalQuery.includes('笔') ||
                         originalQuery.includes('筆') ||
                         originalQuery.includes('Etutorstar') ||
                         originalQuery.includes('etutorstar') ||
                         queryLower.includes('etutorstar');

    if (!hasPenContext) {
      return false;
    }

    // Pattern 1: "How to download audio to pen" (English)
    const hasHowToPatternEn = (
      (queryLower.includes('how') && (queryLower.includes('to') || queryLower.includes('do') || queryLower.includes('can'))) &&
      hasDownloadTermEn &&
      hasAudioTermEn &&
      hasPenContext
    );

    // Pattern 2: "Where to download audio for pen" (English)
    const hasWherePatternEn = (
      queryLower.includes('where') &&
      hasDownloadTermEn &&
      hasAudioTermEn &&
      hasPenContext
    );

    // Pattern 3: "如何下载音频到点读笔" (Chinese) - be more permissive
    const hasHowToPatternZh = (
      (originalQuery.includes('如何') || originalQuery.includes('怎样') || originalQuery.includes('怎樣') || originalQuery.includes('怎么') || originalQuery.includes('怎麼')) &&
      hasDownloadTermZh &&
      hasAudioTermZh &&
      hasPenContext
    );

    // Pattern 3b: More permissive - just need download + audio + pen with question word
    // BUT must NOT have negative terms indicating the pen is not working
    const hasSimpleHowToPatternZh = (
      (originalQuery.includes('如何') || originalQuery.includes('怎样') || originalQuery.includes('怎樣') || originalQuery.includes('怎么') || originalQuery.includes('怎麼') || originalQuery.includes('哪里') || originalQuery.includes('哪裡')) &&
      (hasDownloadTermZh || originalQuery.includes('下载') || originalQuery.includes('下載')) &&
      (hasAudioTermZh || originalQuery.includes('音频') || originalQuery.includes('音頻') || originalQuery.includes('音档') || originalQuery.includes('音檔')) &&
      (hasPenContext || originalQuery.includes('点读笔') || originalQuery.includes('點讀筆') || originalQuery.includes('笔') || originalQuery.includes('筆')) &&
      // Must NOT have negative terms indicating the pen is not working
      !originalQuery.includes('不能使用') && !originalQuery.includes('無法使用') && 
      !originalQuery.includes('不能用了') && !originalQuery.includes('無法用了') &&
      !originalQuery.includes('不能用') && !originalQuery.includes('無法用') &&
      !originalQuery.includes('不工作') && !originalQuery.includes('没反应') && !originalQuery.includes('沒反應') &&
      !originalQuery.includes('不响应') && !originalQuery.includes('不響應') && !originalQuery.includes('坏了') && !originalQuery.includes('壞了') &&
      !originalQuery.includes('出故障') && !originalQuery.includes('故障')
    );

    // Pattern 4: "在哪里下载音频到点读笔" (Chinese)
    const hasWherePatternZh = (
      (originalQuery.includes('在哪里') || originalQuery.includes('在哪裡') || originalQuery.includes('哪里') || originalQuery.includes('哪裡')) &&
      hasDownloadTermZh &&
      hasAudioTermZh &&
      hasPenContext
    );

    // Pattern 5: "点读笔如何下载音频" (Chinese - pen first)
    const hasPenFirstPatternZh = (
      (originalQuery.includes('点读笔') || originalQuery.includes('點讀筆') || originalQuery.includes('笔') || originalQuery.includes('筆')) &&
      (originalQuery.includes('如何') || originalQuery.includes('怎样') || originalQuery.includes('怎樣') || originalQuery.includes('怎么') || originalQuery.includes('怎麼')) &&
      hasDownloadTermZh &&
      hasAudioTermZh
    );

    // Pattern 5b: "点读笔怎样下载音频" (Chinese - pen first, without explicit question word in some cases)
    // More permissive - just need pen + download + audio, BUT must NOT have "不能使用" or similar negative terms
    // This pattern should NOT match "点读笔下载音档后不能使用" - that should go to non-reactive FAQ
    const hasPenFirstSimplePatternZh = (
      (originalQuery.includes('点读笔') || originalQuery.includes('點讀筆') || originalQuery.includes('笔') || originalQuery.includes('筆')) &&
      (hasDownloadTermZh || originalQuery.includes('下载') || originalQuery.includes('下載')) &&
      (hasAudioTermZh || originalQuery.includes('音频') || originalQuery.includes('音頻') || originalQuery.includes('音档') || originalQuery.includes('音檔')) &&
      // Must NOT have negative terms indicating the pen is not working
      !originalQuery.includes('不能使用') && !originalQuery.includes('無法使用') && 
      !originalQuery.includes('不能用了') && !originalQuery.includes('無法用了') &&
      !originalQuery.includes('不能用') && !originalQuery.includes('無法用') &&
      !originalQuery.includes('不工作') && !originalQuery.includes('没反应') && !originalQuery.includes('沒反應') &&
      !originalQuery.includes('不响应') && !originalQuery.includes('不響應') && !originalQuery.includes('坏了') && !originalQuery.includes('壞了') &&
      !originalQuery.includes('出故障') && !originalQuery.includes('故障')
    );

    // Pattern 6: "如何将/把音频下载到点读笔" (Chinese - with 将/把)
    const hasTransferPatternZh = (
      (originalQuery.includes('将') || originalQuery.includes('將') || originalQuery.includes('把')) &&
      hasDownloadTermZh &&
      hasAudioTermZh &&
      hasPenContext
    );

    // Pattern 7: "如何为点读笔下载音频" (Chinese - 为)
    const hasForPatternZh = (
      originalQuery.includes('为') &&
      hasDownloadTermZh &&
      hasAudioTermZh &&
      hasPenContext
    );

    // Also check for simple pattern: download + audio + pen (very permissive for Chinese)
    // BUT: Must have question words to distinguish from "not working after download" queries
    // This is a catch-all for any query that has all three key elements WITH question words
    const hasSimplePattern = (
      (hasDownloadTermZh || hasDownloadTermEn) &&
      (hasAudioTermZh || hasAudioTermEn) &&
      hasPenContext &&
      // Must have question words to avoid matching "not working after download" queries
      (hasHowToPatternEn || hasWherePatternEn || hasHowToPatternZh || hasWherePatternZh || 
       hasPenFirstPatternZh || hasTransferPatternZh || hasForPatternZh ||
       queryLower.includes('how') || queryLower.includes('where') || queryLower.includes('way') || queryLower.includes('method') ||
       originalQuery.includes('如何') || originalQuery.includes('怎样') || originalQuery.includes('怎樣') || 
       originalQuery.includes('怎么') || originalQuery.includes('怎麼') || originalQuery.includes('哪里') || originalQuery.includes('哪裡') ||
       originalQuery.includes('方法') || originalQuery.includes('方式') || originalQuery.includes('步骤') || originalQuery.includes('步驟'))
    );

    // Very permissive: if we have download + audio + pen, it's likely this FAQ
    // BUT: Must have question words to distinguish from "not working after download" queries
    // This catches edge cases like "怎么下载音频到点读笔" where "怎么" might not be in questionTerms
    const hasAllKeyElements = (
      (hasDownloadTermZh || hasDownloadTermEn || originalQuery.includes('下载') || originalQuery.includes('下載')) &&
      (hasAudioTermZh || hasAudioTermEn || originalQuery.includes('音频') || originalQuery.includes('音頻') || originalQuery.includes('音档') || originalQuery.includes('音檔')) &&
      (hasPenContext || originalQuery.includes('点读笔') || originalQuery.includes('點讀筆') || originalQuery.includes('笔') || originalQuery.includes('筆')) &&
      // Must have question words to avoid matching "not working after download" queries
      (hasHowToPatternEn || hasWherePatternEn || hasHowToPatternZh || hasWherePatternZh || 
       hasPenFirstPatternZh || hasTransferPatternZh || hasForPatternZh ||
       queryLower.includes('how') || queryLower.includes('where') || queryLower.includes('way') || queryLower.includes('method') ||
       originalQuery.includes('如何') || originalQuery.includes('怎样') || originalQuery.includes('怎樣') || 
       originalQuery.includes('怎么') || originalQuery.includes('怎麼') || originalQuery.includes('哪里') || originalQuery.includes('哪裡') ||
       originalQuery.includes('方法') || originalQuery.includes('方式') || originalQuery.includes('步骤') || originalQuery.includes('步驟'))
    );

    return (
      hasHowToPatternEn ||
      hasWherePatternEn ||
      hasHowToPatternZh ||
      hasSimpleHowToPatternZh ||
      hasWherePatternZh ||
      hasPenFirstPatternZh ||
      hasPenFirstSimplePatternZh ||
      hasTransferPatternZh ||
      hasForPatternZh ||
      hasSimplePattern ||
      hasAllKeyElements
    );
  }

  /**
   * Find matching FAQ for audio download queries
   */
  findMatch(query, faqs) {
    if (!this.isAudioDownloadQuery(query)) {
      return null;
    }

    console.log('🎯 Enhanced Etutorstar Audio Download Matcher activated');

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh) {
        console.log(`✅ Etutorstar Audio Download FAQ matched: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorstar_audio_download_match',
          reason: 'Audio download query detected'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about downloading audio to Etutorstar Learning Pen
      const isAudioDownloadFAQ = (
        (faqLower.includes('download') && faqLower.includes('audio') && faqLower.includes('etutorstar learning pen')) ||
        (faqZh.includes('下载') && faqZh.includes('音频') && (faqZh.includes('点读笔') || faqZh.includes('點讀筆')))
      );

      if (isAudioDownloadFAQ) {
        console.log(`✅ Etutorstar Audio Download FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorstar_audio_download_match',
          reason: 'Audio download FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrase
      if (faq.answer && 
          (faq.answer.includes('etutorstar.com/AudioDownload.aspx') ||
           faq.answer.includes('AudioDownload.aspx') ||
           (faq.answer.includes('download audio') && faq.answer.includes('etutorstar')))) {
        // Double-check it's the right FAQ by checking the question too
        const faqLowerCheck = (faq.questionEn || '').toLowerCase();
        const faqZhCheck = faq.questionZh || '';
        if ((faqLowerCheck.includes('download') && faqLowerCheck.includes('audio') && faqLowerCheck.includes('pen')) ||
            (faqZhCheck.includes('下载') && faqZhCheck.includes('音频') && (faqZhCheck.includes('点读笔') || faqZhCheck.includes('點讀筆') || faqZhCheck.includes('笔') || faqZhCheck.includes('筆')))) {
          console.log(`✅ Etutorstar Audio Download FAQ matched by answer content: "${faq.questionEn}"`);
          return {
            faq: faq,
            confidence: 0.97,
            matchType: 'enhanced_etutorstar_audio_download_match',
            reason: 'Audio download FAQ identified by unique answer content'
          };
        }
      }
    }

    console.log('⚠️ Audio download query detected but no specific FAQ found');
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

    // Download keyword match
    if (this.audioDownloadKeywords.english.downloadTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Audio keyword match
    if (this.audioDownloadKeywords.english.audioTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Pen keyword match
    if (this.audioDownloadKeywords.english.penTerms.some(term => 
      queryLower.includes(term.toLowerCase()) && faqLower.includes(term.toLowerCase())
    )) {
      score += 20;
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
      
      console.log(`🎯 Etutorstar Audio Download Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isAudioDownloadQuery(query);
  }
}
