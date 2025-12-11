/**
 * Enhanced Etutorstar Learning Pen Unable to Copy File Matcher
 * 
 * Specialized matcher for "The Etutorstar Learning Pen unable to copy file." FAQ
 * Handles queries about the pen being unable to copy/transfer files (memory card full, USB issues, etc.)
 * This MUST run BEFORE audio download matcher to prevent false matches
 */

export default class EnhancedEtutorstarPenUnableToCopyFileMatcher {
  constructor() {
    // Target FAQ
    this.targetFAQ = "The Etutorstar Learning Pen unable to copy file.";
    this.targetFAQZh = "不可以下载音档进点读笔。";

    // Keywords and patterns for unable to copy file queries
    this.unableToCopyKeywords = {
      english: {
        copyTerms: [
          'copy',
          'copying',
          'copied',
          'copies',
          'transfer',
          'transferring',
          'transferred',
          'transfers',
          'download',
          'downloading',
          'downloaded',
          'downloads',
          'put',
          'putting',
          'put into',
          'put in',
          'add',
          'adding',
          'added',
          'install',
          'installing',
          'installed',
          'load',
          'loading',
          'loaded',
          'save',
          'saving',
          'saved',
          'store',
          'storing',
          'stored',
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
        unableTerms: [
          'unable',
          'cannot',
          "can't",
          'cant',
          'can not',
          'not able',
          "doesn't work",
          'doesnt work',
          'dont work',
          "don't work",
          'not working',
          'not work',
          'fails',
          'failed',
          'failing',
          'failure',
          'fail',
          'trouble',
          'having trouble',
          'have trouble',
          'problem',
          'problems',
          'issue',
          'issues',
          'error',
          'errors',
          'not detected',
          'not recognized',
          'cannot detect',
          'cannot recognize',
          'full',
          'space',
          'storage',
          'memory',
          'card',
          'usb',
          'cable',
          'connector',
          'connection',
          'connected',
          'connect'
        ],
        failureTerms: [
          'full',
          'space',
          'storage',
          'memory',
          'card',
          'usb',
          'cable',
          'connector',
          'connection',
          'connected',
          'connect',
          'not detected',
          'not recognized',
          'cannot detect',
          'cannot recognize',
          'delete',
          'deleting',
          'deleted',
          'remove',
          'removing',
          'removed',
          'clear',
          'clearing',
          'cleared',
          'cleanup',
          'clean up'
        ]
      },
      chinese: {
        copyTerms: [
          '复制',
          '複製',
          '复制到',
          '複製到',
          '复制进',
          '複製進',
          '下载',
          '下載',
          '下载到',
          '下載到',
          '下载进',
          '下載進',
          '传输',
          '傳輸',
          '传输到',
          '傳輸到',
          '传到',
          '傳到',
          '传进',
          '傳進',
          '放到',
          '放进',
          '放進',
          '放入',
          '将',
          '將',
          '把',
          '文件',
          '檔案',
          '档',
          '檔',
          '音档',
          '音檔',
          '音频',
          '音頻',
          '音频文件',
          '音頻文件',
          '音频档',
          '音頻檔',
          '资料',
          '資料',
          '数据',
          '數據',
          '资料',
          '資料'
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
          '学习笔',
          '學習筆'
        ],
        unableTerms: [
          '无法',
          '無法',
          '不能',
          '不可以',
          '不行',
          '不工作',
          '不能用',
          '无法使用',
          '無法使用',
          '有问题',
          '有問題',
          '出问题',
          '出問題',
          '故障',
          '失败',
          '失敗',
          '不了',
          '失效',
          '坏了',
          '壞了',
          '满',
          '滿',
          '空间',
          '空間',
          '容量',
          '存储',
          '存儲',
          '内存',
          '記憶卡',
          '记忆卡',
          '记忆',
          '記憶',
          'usb',
          'USB',
          '线',
          '線',
          '连接',
          '連接',
          '接口',
          '识别',
          '識別',
          '不被识别',
          '不被識別',
          '无法识别',
          '無法識別',
          '不能识别',
          '不能識別',
          '删除',
          '刪除',
          '移除',
          '清理',
          '腾出',
          '騰出'
        ],
        failureTerms: [
          '满',
          '滿',
          '空间',
          '空間',
          '容量',
          '存储',
          '存儲',
          '内存',
          '記憶卡',
          '记忆卡',
          '记忆',
          '記憶',
          'usb',
          'USB',
          '线',
          '線',
          '连接',
          '連接',
          '接口',
          '识别',
          '識別',
          '不被识别',
          '不被識別',
          '无法识别',
          '無法識別',
          '不能识别',
          '不能識別',
          '删除',
          '刪除',
          '移除',
          '清理',
          '腾出',
          '騰出',
          '电脑',
          '電腦',
          '计算机',
          '計算機',
          '不识别',
          '不識別',
          '识别不了',
          '識別不了'
        ]
      }
    };

    // Exact match patterns (case-insensitive, punctuation-insensitive)
    this.exactPatterns = [
      /the\s+etutorstar\s+learning\s+pen\s+unable\s+to\s+copy\s+file/i,
      /etutorstar\s+learning\s+pen\s+unable\s+to\s+copy\s+file/i,
      /etutorstar\s+pen\s+unable\s+to\s+copy\s+file/i,
      /the\s+pen\s+unable\s+to\s+copy\s+file/i,
      /the\s+pen\s+cannot\s+copy\s+file/i,
      /the\s+pen\s+can'?t\s+copy\s+file/i,
      /learning\s+pen\s+unable\s+to\s+copy\s+file/i,
      /learning\s+pen\s+cannot\s+copy\s+file/i,
      /pen\s+unable\s+to\s+copy/i,
      /pen\s+cannot\s+copy/i,
      /pen\s+can'?t\s+copy/i,
      /cannot\s+copy\s+files?\s+to\s+(the\s+)?(etutorstar\s+learning\s+)?pen/i,
      /unable\s+to\s+copy\s+files?\s+to\s+(the\s+)?(etutorstar\s+learning\s+)?pen/i,
      /cannot\s+transfer\s+files?\s+to\s+(the\s+)?(etutorstar\s+learning\s+)?pen/i,
      /unable\s+to\s+transfer\s+files?\s+to\s+(the\s+)?(etutorstar\s+learning\s+)?pen/i,
      /cannot\s+download\s+(audio\s+)?files?\s+to\s+(the\s+)?(etutorstar\s+learning\s+)?pen/i,
      /unable\s+to\s+download\s+(audio\s+)?files?\s+to\s+(the\s+)?(etutorstar\s+learning\s+)?pen/i,
      /pen\s+storage\s+full/i,
      /memory\s+card\s+full/i,
      /pen\s+not\s+detected/i,
      /pen\s+not\s+recognized/i,
      /usb\s+cable\s+connected\s+but\s+cannot\s+copy/i,
      /usb\s+connected\s+but\s+cannot\s+copy/i,
      // Chinese exact patterns
      /不可以下载音档进点读笔/,
      /不可以下載音檔進點讀筆/,
      /不能下载音档进点读笔/,
      /不能下載音檔進點讀筆/,
      /无法下载音档进点读笔/,
      /無法下載音檔進點讀筆/,
      /点读笔.*无法.*复制.*文件/,
      /點讀筆.*無法.*複製.*文件/,
      /点读笔.*不能.*复制.*文件/,
      /點讀筆.*不能.*複製.*文件/,
      /点读笔.*拷贝.*文件.*失败/,
      /點讀筆.*拷貝.*文件.*失敗/,
      /点读笔.*存储.*满.*无法.*复制/,
      /點讀筆.*存儲.*滿.*無法.*複製/,
      /点读笔.*空间.*不足.*无法.*复制/,
      /點讀筆.*空間.*不足.*無法.*複製/,
      /USB.*连接.*点读笔.*无法.*拷贝/,
      /USB.*連接.*點讀筆.*無法.*拷貝/,
      /点读笔.*不被.*电脑.*识别.*无法.*复制/,
      /點讀筆.*不被.*電腦.*識別.*無法.*複製/,
      /记忆卡.*满.*无法.*复制.*点读笔/,
      /記憶卡.*滿.*無法.*複製.*點讀筆/,
      /USB.*线.*接上.*无法.*传.*文件/,
      /USB.*線.*接上.*無法.*傳.*文件/,
      /点读笔.*无法.*接收.*文件/,
      /點讀筆.*無法.*接收.*文件/
    ];

    // Negative patterns that should NOT match this matcher
    // These patterns indicate "how to download" queries (should go to audio download FAQ)
    this.negativePatterns = [
      // "How to" queries about downloading (instructions, not problems)
      /how\s+(to|do|can)\s+(download|transfer|copy|add|put|install|load)/i,
      /where\s+(to|can|do)\s+(download|transfer|copy|add|put|install|load)/i,
      /what\s+(is|are)\s+(the\s+)?(way|ways|method|methods|step|steps|process|procedure)\s+(to\s+)?(download|transfer|copy|add|put|install|load)/i,
      /(way|ways|method|methods|step|steps|process|procedure)\s+(to\s+)?(download|transfer|copy|add|put|install|load)/i,
      // Chinese "how to" patterns
      /如何(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /怎样(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /怎樣(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /怎么(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /怎麼(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /哪里(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /哪裡(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /方法.*(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /方式.*(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /步骤.*(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      /步驟.*(下载|下載|传输|傳輸|复制|複製|添加|安装|安裝|加载|加載)/,
      // Other unrelated patterns
      /purchase|buy|buying|购买|購買/i,
      /subscription|订阅|訂閱/i,
      /price|cost|fee|价格|價格|费用|費用/i,
      /warranty|保修|保固/i,
      /power\s+on|开机|開機/i,
      /shutdown|关机|關機/i,
      /record|录音|錄音/i,
      /cannot\s+record|不能录音|不能錄音/i
    ];
  }

  /**
   * Check if query is about unable to copy file (failure/problem, not how-to)
   */
  isUnableToCopyFileQuery(query) {
    if (!query || typeof query !== 'string') {
      return false;
    }

    const queryLower = query.toLowerCase().trim();
    const originalQuery = query.trim();

    // Check for negative patterns first - exclude "how to" queries
    if (this.negativePatterns.some(pattern => pattern.test(originalQuery) || pattern.test(queryLower))) {
      return false;
    }

    // Check exact patterns
    if (this.exactPatterns.some(pattern => pattern.test(originalQuery) || pattern.test(queryLower))) {
      return true;
    }

    // Check for Chinese characters
    const hasChinese = /[\u4e00-\u9fa5]/.test(originalQuery);
    const isChineseQuery = hasChinese;

    // For Chinese queries
    if (isChineseQuery) {
      const hasCopyTerm = this.unableToCopyKeywords.chinese.copyTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasPenTerm = this.unableToCopyKeywords.chinese.penTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasUnableTerm = this.unableToCopyKeywords.chinese.unableTerms.some(term => 
        originalQuery.includes(term)
      );
      const hasFailureTerm = this.unableToCopyKeywords.chinese.failureTerms.some(term => 
        originalQuery.includes(term)
      );

      // CRITICAL: Exact match for the Chinese FAQ question (with and without punctuation)
      const normalizedChineseQuery = originalQuery.replace(/[。，！？]/g, '').trim();
      if (originalQuery.includes('不可以下载音档进点读笔') || 
          originalQuery.includes('不可以下載音檔進點讀筆') ||
          originalQuery.includes('不能下载音档进点读笔') ||
          originalQuery.includes('不能下載音檔進點讀筆') ||
          originalQuery.includes('无法下载音档进点读笔') ||
          originalQuery.includes('無法下載音檔進點讀筆') ||
          normalizedChineseQuery.includes('不可以下载音档进点读笔') ||
          normalizedChineseQuery.includes('不可以下載音檔進點讀筆') ||
          normalizedChineseQuery.includes('不能下载音档进点读笔') ||
          normalizedChineseQuery.includes('不能下載音檔進點讀筆') ||
          normalizedChineseQuery.includes('无法下载音档进点读笔') ||
          normalizedChineseQuery.includes('無法下載音檔進點讀筆')) {
        console.log('🎯 Unable to Copy File Matcher: Exact Chinese FAQ question match detected');
        return true;
      }
      
      // Also check for partial matches of the key phrase
      if ((originalQuery.includes('不可以') || originalQuery.includes('不能') || 
           originalQuery.includes('无法') || originalQuery.includes('無法')) &&
          (originalQuery.includes('下载音档') || originalQuery.includes('下載音檔')) &&
          (originalQuery.includes('进点读笔') || originalQuery.includes('進點讀筆') ||
           originalQuery.includes('点读笔') || originalQuery.includes('點讀筆'))) {
        console.log('🎯 Unable to Copy File Matcher: Key phrase match detected');
        return true;
      }

      // Key pattern: unable/cannot + copy/download + pen
      if (hasUnableTerm && hasCopyTerm && hasPenTerm) {
        return true;
      }

      // Pattern: pen + copy/download + failure (full, USB, etc.)
      if (hasPenTerm && hasCopyTerm && hasFailureTerm) {
        return true;
      }

      // Pattern: copy/download + failure + pen
      if (hasCopyTerm && hasFailureTerm && hasPenTerm) {
        return true;
      }

      // Pattern: storage/memory full + cannot copy
      if ((hasFailureTerm || originalQuery.includes('满') || originalQuery.includes('滿') || 
           originalQuery.includes('空间') || originalQuery.includes('空間') || 
           originalQuery.includes('记忆卡') || originalQuery.includes('記憶卡') ||
           originalQuery.includes('存储') || originalQuery.includes('存儲') ||
           originalQuery.includes('容量')) &&
          (hasCopyTerm || originalQuery.includes('下载') || originalQuery.includes('下載') || 
           originalQuery.includes('复制') || originalQuery.includes('複製') ||
           originalQuery.includes('传输') || originalQuery.includes('傳輸') ||
           originalQuery.includes('传') || originalQuery.includes('傳'))) {
        return true;
      }

      // Pattern: USB/cable + cannot copy
      if ((originalQuery.includes('USB') || originalQuery.includes('usb') || 
           originalQuery.includes('线') || originalQuery.includes('線') || 
           originalQuery.includes('连接') || originalQuery.includes('連接') ||
           originalQuery.includes('接口') || originalQuery.includes('接上')) &&
          (hasCopyTerm || originalQuery.includes('下载') || originalQuery.includes('下載') || 
           originalQuery.includes('复制') || originalQuery.includes('複製') ||
           originalQuery.includes('传输') || originalQuery.includes('傳輸') ||
           originalQuery.includes('传') || originalQuery.includes('傳')) &&
          (hasUnableTerm || originalQuery.includes('不能') || originalQuery.includes('无法') || 
           originalQuery.includes('無法') || originalQuery.includes('不可以'))) {
        return true;
      }

      // Pattern: not detected/recognized + cannot copy
      if ((originalQuery.includes('识别') || originalQuery.includes('識別') || 
           originalQuery.includes('识别不了') || originalQuery.includes('識別不了') ||
           originalQuery.includes('不被识别') || originalQuery.includes('不被識別') ||
           originalQuery.includes('无法识别') || originalQuery.includes('無法識別') ||
           originalQuery.includes('不能识别') || originalQuery.includes('不能識別') ||
           originalQuery.includes('电脑') || originalQuery.includes('電腦') ||
           originalQuery.includes('计算机') || originalQuery.includes('計算機')) &&
          (hasCopyTerm || originalQuery.includes('下载') || originalQuery.includes('下載') || 
           originalQuery.includes('复制') || originalQuery.includes('複製') ||
           originalQuery.includes('传输') || originalQuery.includes('傳輸'))) {
        return true;
      }

      // Pattern: failure/failed + copy/download + pen
      if ((originalQuery.includes('失败') || originalQuery.includes('失敗') ||
           originalQuery.includes('失败') || originalQuery.includes('失敗')) &&
          (hasCopyTerm || originalQuery.includes('下载') || originalQuery.includes('下載') || 
           originalQuery.includes('复制') || originalQuery.includes('複製') ||
           originalQuery.includes('传输') || originalQuery.includes('傳輸') ||
           originalQuery.includes('传') || originalQuery.includes('傳')) &&
          (hasPenTerm || originalQuery.includes('点读笔') || originalQuery.includes('點讀筆') ||
           originalQuery.includes('笔') || originalQuery.includes('筆'))) {
        return true;
      }

      // Pattern: cannot download/copy + pen (very permissive for Chinese)
      // This is a catch-all for any query that has "cannot" + "download/copy" + "pen" without "how to"
      const hasCannotIndicator = hasUnableTerm || originalQuery.includes('不能') || 
                                  originalQuery.includes('无法') || originalQuery.includes('無法') || 
                                  originalQuery.includes('不可以') || originalQuery.includes('不行');
      const hasDownloadCopyTerm = hasCopyTerm || originalQuery.includes('下载') || 
                                 originalQuery.includes('下載') || originalQuery.includes('复制') || 
                                 originalQuery.includes('複製') || originalQuery.includes('传输') || 
                                 originalQuery.includes('傳輸') || originalQuery.includes('传') || 
                                 originalQuery.includes('傳') || originalQuery.includes('接收') ||
                                 originalQuery.includes('音档') || originalQuery.includes('音檔');
      const hasPenContext = hasPenTerm || originalQuery.includes('点读笔') || 
                           originalQuery.includes('點讀筆') || originalQuery.includes('笔') || 
                           originalQuery.includes('筆');
      const isNotHowTo = !originalQuery.includes('如何') && !originalQuery.includes('怎样') && 
                         !originalQuery.includes('怎樣') && !originalQuery.includes('怎么') && 
                         !originalQuery.includes('怎麼') && !originalQuery.includes('哪里') && 
                         !originalQuery.includes('哪裡') && !originalQuery.includes('方法') && 
                         !originalQuery.includes('方式') && !originalQuery.includes('步骤') && 
                         !originalQuery.includes('步驟');
      
      if (hasCannotIndicator && hasDownloadCopyTerm && hasPenContext && isNotHowTo) {
        console.log('🎯 Unable to Copy File Matcher: Cannot download/copy + pen pattern detected');
        return true;
      }

      // Very permissive: copy/download + pen + problem indicator (but NOT "how to")
      if (hasCopyTerm && hasPenTerm && 
          (hasUnableTerm || hasFailureTerm) &&
          !originalQuery.includes('如何') && !originalQuery.includes('怎样') && 
          !originalQuery.includes('怎樣') && !originalQuery.includes('怎么') && 
          !originalQuery.includes('怎麼') && !originalQuery.includes('哪里') && 
          !originalQuery.includes('哪裡') && !originalQuery.includes('方法') && 
          !originalQuery.includes('方式') && !originalQuery.includes('步骤') && 
          !originalQuery.includes('步驟')) {
        return true;
      }
    }

    // For English queries
    const hasCopyTerm = this.unableToCopyKeywords.english.copyTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasPenTerm = this.unableToCopyKeywords.english.penTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasUnableTerm = this.unableToCopyKeywords.english.unableTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );
    const hasFailureTerm = this.unableToCopyKeywords.english.failureTerms.some(term => 
      queryLower.includes(term.toLowerCase())
    );

    // CRITICAL: Check for "cannot download" vs "how to download" - if it's about failure, it's this FAQ
    // "Cannot download" without "how to" indicates a problem, not instructions
    const hasHowTo = queryLower.includes('how to') || queryLower.includes('how do') || 
                     queryLower.includes('how can') || queryLower.includes('where to') ||
                     queryLower.includes('where can') || queryLower.includes('where do');
    const hasCannotDownload = (queryLower.includes('cannot download') || 
                               queryLower.includes("can't download") ||
                               queryLower.includes('unable to download') ||
                               queryLower.includes('cannot transfer') ||
                               queryLower.includes("can't transfer") ||
                               queryLower.includes('unable to transfer') ||
                               queryLower.includes('cannot copy') ||
                               queryLower.includes("can't copy") ||
                               queryLower.includes('unable to copy')) &&
                              hasPenTerm &&
                              !hasHowTo;
    
    if (hasCannotDownload) {
      return true;
    }

    // Core patterns:
    // 1. (unable/cannot) + (copy/transfer/download) + (file) + (pen)
    const corePattern1 = hasUnableTerm && hasCopyTerm && hasPenTerm;
    
    // 2. (pen) + (cannot/unable) + (copy/transfer/download) + (file)
    const corePattern2 = hasPenTerm && hasUnableTerm && hasCopyTerm;
    
    // 3. (copy/transfer) + (fails/failed/failure) + (pen)
    const failurePattern = hasCopyTerm && (queryLower.includes('fail') || queryLower.includes('error')) && hasPenTerm;
    
    // 4. (pen) + (storage/memory) + (full) + (cannot copy)
    const storageFullPattern = hasPenTerm && 
                               (queryLower.includes('full') || queryLower.includes('space') || 
                                queryLower.includes('storage') || queryLower.includes('memory')) &&
                               hasCopyTerm && hasUnableTerm;
    
    // 5. (USB/cable) + (connected) + (cannot copy)
    const usbPattern = (queryLower.includes('usb') || queryLower.includes('cable') || 
                       queryLower.includes('connector')) &&
                      (queryLower.includes('connected') || queryLower.includes('connect')) &&
                      hasCopyTerm && hasUnableTerm;
    
    // 6. (pen) + (not detected/recognized) + (cannot copy)
    const detectionPattern = hasPenTerm && 
                             (queryLower.includes('not detected') || queryLower.includes('not recognized') ||
                              queryLower.includes('cannot detect') || queryLower.includes('cannot recognize')) &&
                             hasCopyTerm;
    
    // 7. (copying) + (files) + (to pen) + (fails/not working)
    const copyingFailsPattern = hasCopyTerm && hasPenTerm && 
                                (queryLower.includes('fail') || queryLower.includes('not working') ||
                                 queryLower.includes("doesn't work") || queryLower.includes('error'));

    // Exact phrase matches
    const exactPhrasePattern = (
      queryLower.includes('unable to copy file') ||
      queryLower.includes('cannot copy file') ||
      queryLower.includes("can't copy file") ||
      queryLower.includes('unable to copy files') ||
      queryLower.includes('cannot copy files') ||
      queryLower.includes("can't copy files") ||
      queryLower.includes('unable to transfer file') ||
      queryLower.includes('cannot transfer file') ||
      queryLower.includes('unable to transfer files') ||
      queryLower.includes('cannot transfer files') ||
      queryLower.includes('copying files to the pen fails') ||
      queryLower.includes('copying files fails') ||
      queryLower.includes('pen storage full') ||
      queryLower.includes('memory card full') ||
      queryLower.includes('pen not detected') ||
      queryLower.includes('pen not recognized') ||
      queryLower.includes('usb cable connected but cannot copy') ||
      queryLower.includes('usb connected but cannot copy')
    );

    // Mixed patterns - copy + pen + problem indicator
    const mixedPattern = (
      hasCopyTerm && 
      hasPenTerm && 
      (hasUnableTerm || hasFailureTerm || queryLower.includes('help') || queryLower.includes('fix') || 
       queryLower.includes('what') || queryLower.includes('why') || queryLower.includes('problem') ||
       queryLower.includes('issue') || queryLower.includes('error'))
    );

    if (corePattern1 || corePattern2 || failurePattern || storageFullPattern || usbPattern || 
        detectionPattern || copyingFailsPattern || exactPhrasePattern || mixedPattern) {
      console.log('Unable to Copy File Matcher: Query detected');
      return true;
    }

    return false;
  }

  /**
   * Find matching FAQ for unable to copy file queries
   */
  findMatch(query, faqs) {
    if (!this.isUnableToCopyFileQuery(query)) {
      console.log(`🎯 Unable to Copy File Matcher: Query "${query}" did not match patterns`);
      return null;
    }

    console.log(`🎯 Enhanced Etutorstar Pen Unable to Copy File Matcher activated for: "${query}"`);

    // Find the target FAQ
    for (const faq of faqs) {
      // Direct FAQ match by exact question text (with and without punctuation)
      const queryNormalized = query.trim().replace(/[。，！？]/g, '');
      const faqEnNormalized = (faq.questionEn || '').trim().replace(/[.,!?]/g, '');
      const faqZhNormalized = (faq.questionZh || '').trim().replace(/[。，！？]/g, '');
      
      if (faq.questionEn === this.targetFAQ ||
          faq.questionZh === this.targetFAQZh ||
          queryNormalized === faqEnNormalized ||
          queryNormalized === faqZhNormalized ||
          query.trim() === faq.questionEn ||
          query.trim() === faq.questionZh) {
        console.log(`✅ Etutorstar Pen Unable to Copy File FAQ matched (exact): "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.99,
          matchType: 'enhanced_etutorstar_pen_unable_to_copy_file_match',
          reason: 'Unable to copy file query detected (exact match)'
        };
      }

      // Check question content patterns
      const faqLower = (faq.questionEn || '').toLowerCase();
      const faqZh = faq.questionZh || '';
      
      // Match if question is about pen unable to copy file
      // CRITICAL: Must be specific to avoid matching non-reactive FAQ
      // Non-reactive FAQ: "点读笔下载音档后不能使用" (after downloading, cannot use)
      // Copy file FAQ: "不可以下载音档进点读笔" (cannot download into pen)
      const isUnableToCopyFileFAQ = (
        // English: exact match for "unable to copy file"
        (faqLower.includes('unable to copy file') && faqLower.includes('etutorstar learning pen')) ||
        (faqLower === 'the etutorstar learning pen unable to copy file.') ||
        // Chinese: exact match for the copy file FAQ question (with/without punctuation)
        (faqZh.includes('不可以下载音档进点读笔') && !faqZh.includes('后') && !faqZh.includes('後')) ||
        (faqZh.includes('不可以下載音檔進點讀筆') && !faqZh.includes('后') && !faqZh.includes('後')) ||
        (faqZh.includes('不能下载音档进点读笔') && !faqZh.includes('后') && !faqZh.includes('後')) ||
        (faqZh.includes('不能下載音檔進點讀筆') && !faqZh.includes('后') && !faqZh.includes('後')) ||
        (faqZh.includes('无法下载音档进点读笔') && !faqZh.includes('后') && !faqZh.includes('後')) ||
        (faqZh.includes('無法下載音檔進點讀筆') && !faqZh.includes('后') && !faqZh.includes('後')) ||
        // Pattern: "不能/无法/不可以" + "下载音档" + "进点读笔" (into pen, not "after")
        ((faqZh.includes('不可以') || faqZh.includes('不能') || faqZh.includes('无法') || faqZh.includes('無法')) &&
         (faqZh.includes('下载音档') || faqZh.includes('下載音檔')) &&
         (faqZh.includes('进点读笔') || faqZh.includes('進點讀筆') || faqZh.includes('进') || faqZh.includes('進')) &&
         !faqZh.includes('后') && !faqZh.includes('後')) // Must NOT have "after"
      );

      if (isUnableToCopyFileFAQ) {
        console.log(`✅ Etutorstar Pen Unable to Copy File FAQ matched by pattern: "${faq.questionEn}"`);
        return {
          faq: faq,
          confidence: 0.98,
          matchType: 'enhanced_etutorstar_pen_unable_to_copy_file_match',
          reason: 'Unable to copy file FAQ pattern matched'
        };
      }

      // Check answer content for unique key phrases
      // The correct FAQ answer mentions: memory card full, delete files, USB cable, USB connector
      // CRITICAL: Must check that it's NOT the non-reactive FAQ (which mentions "file is stored in corresponding folder")
      if (faq.answer && 
          ((faq.answer.includes('memory card is full') || (faq.answer.includes('memory card') && faq.answer.includes('full'))) ||
           (faq.answer.includes('Delete unnecessary files') || (faq.answer.includes('delete') && faq.answer.includes('files'))) ||
           (faq.answer.includes('USB cable is properly connected') || faq.answer.includes('USB cable')) ||
           (faq.answer.includes('USB connector is in good condition') || faq.answer.includes('USB connector')))) {
        // Make sure it's not another FAQ
        // Exclude non-reactive FAQ (mentions "file is stored in corresponding folder")
        // Exclude audio download FAQ (mentions AudioDownload.aspx)
        // Exclude cannot record FAQ (mentions "recording audio file is too large")
        if (!faq.answer.includes('AudioDownload.aspx') && 
            !faq.answer.includes('download audio files here') &&
            !faq.answer.includes('recording audio file is too large') &&
            !faq.answer.includes('file is stored in the corresponding folder') &&
            !faq.answer.includes('file is stored in corresponding folder')) {
          // Double-check it's the right FAQ by checking the question
          const faqLowerCheck = (faq.questionEn || '').toLowerCase();
          const faqZhCheck = faq.questionZh || '';
          if (faqLowerCheck.includes('unable to copy file') ||
              (faqZhCheck.includes('不可以下载音档进点读笔') || faqZhCheck.includes('不能下载音档进点读笔') ||
               faqZhCheck.includes('无法下载音档进点读笔')) &&
              !faqZhCheck.includes('后') && !faqZhCheck.includes('後')) {
            console.log(`✅ Etutorstar Pen Unable to Copy File FAQ matched by answer content: "${faq.questionEn}"`);
            return {
              faq: faq,
              confidence: 0.97,
              matchType: 'enhanced_etutorstar_pen_unable_to_copy_file_match',
              reason: 'Unable to copy file FAQ identified by answer content'
            };
          }
        }
      }
    }

    console.log('Unable to copy file query detected but no specific FAQ found');
    return null;
  }

  /**
   * Get confidence score for a potential match
   */
  getConfidenceScore(query, faq) {
    const queryLower = query.toLowerCase();
    const faqLower = faq.questionEn ? faq.questionEn.toLowerCase() : '';
    let score = 0;

    // Exact match bonus
    if (queryLower === faqLower) {
      score += 50;
    }

    // Key phrase matches
    if (queryLower.includes('unable to copy file') && faqLower.includes('unable to copy file')) {
      score += 40;
    }

    if (queryLower.includes('copy') && queryLower.includes('pen') && 
        faqLower.includes('copy') && faqLower.includes('pen')) {
      score += 35;
    }

    // Copy/transfer keyword match
    if (this.unableToCopyKeywords.english.copyTerms.some(term => 
      queryLower.includes(term) && (faqLower.includes(term) || faqLower.includes('copy'))
    )) {
      score += 25;
    }

    // Pen keyword match
    if (this.unableToCopyKeywords.english.penTerms.some(term => 
      queryLower.includes(term) && faqLower.includes(term)
    )) {
      score += 20;
    }

    // Unable/failure keyword match
    if (this.unableToCopyKeywords.english.unableTerms.some(term => 
      queryLower.includes(term)
    )) {
      score += 15;
    }

    // Failure term match (memory, USB, etc.)
    if (this.unableToCopyKeywords.english.failureTerms.some(term => 
      queryLower.includes(term)
    )) {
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
      
      console.log(`🎯 Unable to Copy File Match confidence: ${(result.confidence * 100).toFixed(1)}%`);
    }

    return result;
  }

  /**
   * Quick test if this matcher should be used
   */
  shouldHandle(query) {
    return this.isUnableToCopyFileQuery(query);
  }
}
