export type Language = 'zh-CN' | 'zh-TW' | 'en' | 'ja' | 'ko';

export interface TranslationStrings {
  siteName: string;
  siteTaglineShort: string;
  siteSubtitle: string;
  home: string;
  verses: string;
  interpret: string;
  counsel: string;
  versesTitle: string;
  versesDesc: string;
  versesSearchPlaceholder: string;
  versesInstantNote: string;
  versesReadMore: string;
  versesBackToList: string;
  versesPrev: string;
  versesNext: string;
  versesAskDeeper: string;
  versesEmptySearch: string;
  versesAllCategory: string;
  versesPrevPage: string;
  versesNextPage: string;
  versesPageInfo: string;
  language: string;
  themeLight: string;
  themeDark: string;
  toggleTheme: string;
  supportNavBtn: string;
  supportInlinePrompt: string;
  supportFooterTitle: string;
  supportFooterDesc: string;
  supportFooterBtn: string;
  supportDialogTitle: string;
  supportDialogDesc: string;
  supportDialogVerse: string;
  supportDialogGraceNote: string;
  supportChannelBmcDesc: string;
  supportChannelKofiDesc: string;
  supportChannelPaypalDesc: string;
  supportCryptoToggle: string;
  supportCryptoSub: string;
  supportCryptoCopyBtn: string;
  supportCryptoWarning: string;
  supportCryptoTrc20Hint: string;
  supportCryptoErc20Hint: string;
  supportComingSoonTag: string;
  supportNotConfigured: string;
  supportCloseBtn: string;
  dailyScripture: string;
  dailyScriptureDesc: string;
  todaysVerse: string;
  interpretation: string;
  refreshDaily: string;
  anotherVerse: string;
  deepInterpret: string;
  createShareCard: string;
  scriptureInterpretation: string;
  scriptureInterpretationDesc: string;
  inputPlaceholder: string;
  interpretBtn: string;
  interpreting: string;
  interpretFocusNotice: string;
  quickVersesLabel: string;
  scriptureCounsel: string;
  scriptureCounselDesc: string;
  counselPlaceholder: string;
  counselBtn: string;
  seekingCounsel: string;
  counselFocusNotice: string;
  quickTopicsLabel: string;
  divineGuidance: string;
  yourQuestion: string;
  yourVerse: string;
  guardrailNoticeTitle: string;
  demoModeNotice: string;
  loading: string;
  error: string;
  tryAgain: string;
  copyText: string;
  copySuccess: string;
  share: string;
  shareCardTitle: string;
  shareCardDesc: string;
  cardThemeMorning: string;
  cardThemeSanctuary: string;
  downloadCard: string;
  downloadingCard: string;
  shareCardBtn: string;
  savedToGallery: string;
  pressBackAgainToExit: string;
  backBtn: string;
  exploreHeading: string;
  exploreSubheading: string;
  scriptureQuoteBannerLabel: string;
  footerText: string;
  footerVerse: string;
  footerColophon: string;
  features: {
    daily: { title: string; desc: string };
    interpret: { title: string; desc: string };
    counsel: { title: string; desc: string };
  };
}

export const quickInterpretVerses: Record<Language, string[]> = {
  'zh-CN': [
    '约翰福音 3:16',
    '诗篇 23:1-4',
    '腓立比书 4:6-7',
    '罗马书 8:28',
    '以赛亚书 40:31',
    '马太福音 11:28',
  ],
  'zh-TW': [
    '約翰福音 3:16',
    '詩篇 23:1-4',
    '腓立比書 4:6-7',
    '羅馬書 8:28',
    '以賽亞書 40:31',
    '馬太福音 11:28',
  ],
  en: [
    'John 3:16',
    'Psalm 23:1-4',
    'Philippians 4:6-7',
    'Romans 8:28',
    'Isaiah 40:31',
    'Matthew 11:28',
  ],
  ja: [
    'ヨハネによる福音書 3:16',
    '詩編 23:1-4',
    'ピリピ人への手紙 4:6-7',
    'ローマ人への手紙 8:28',
    'イザヤ書 40:31',
    'マタイによる福音書 11:28',
  ],
  ko: [
    '요한복음 3:16',
    '시편 23:1-4',
    '빌립보서 4:6-7',
    '로마서 8:28',
    '이사야 40:31',
    '마태복음 11:28',
  ],
};

export const quickCounselPrompts: Record<Language, string[]> = {
  'zh-CN': [
    '最近工作和生活压得人喘不过气，晚上老是睡不着，圣经里有没有能让我安心一点的话？',
    '被亲近的人伤了心，嘴上说算了，心里还是过不去，该怎么慢慢放下和原谅？',
    '很想把信仰带给我的平安分享给父母，又怕他们觉得我在说教，该怎么自然开口？',
    '想和几位好奇圣经的朋友一起读《约翰福音 3:16》，能帮我理一份轻松温暖的聊天提纲吗？',
  ],
  'zh-TW': [
    '最近工作和生活壓得人喘不過氣，晚上老是睡不著，聖經裡有沒有能讓我安心一點的話？',
    '被親近的人傷了心，嘴上說算了，心裡還是過不去，該怎麼慢慢放下和原諒？',
    '很想把信仰帶給我的平安分享給父母，又怕他們覺得我在說教，該怎麼自然開口？',
    '想和幾位好奇聖經的朋友一起讀《約翰福音 3:16》，能幫我理一份輕鬆溫暖的聊天提綱嗎？',
  ],
  en: [
    'Work and life feel heavy lately and I struggle to sleep at night. What words in the Bible can bring peace?',
    'Someone close hurt me deeply. I want to let go of the bitterness, but my heart still aches—how do I begin to forgive?',
    'I want to share the peace of my faith with my parents without sounding preachy. How can I open up gently?',
    'Help me prepare a warm, relaxed conversation guide on John 3:16 for friends who are new to the Bible.',
  ],
  ja: [
    '仕事や日々の重荷で夜も眠れないほど疲れています。心をそっと落ち着かせてくれる聖書の言葉はありますか？',
    '大切な人に傷つけられ、頭では赦したいのに心が追いつきません。どう向き合えばよいでしょうか？',
    '押しつけにならず、大切な家族に信仰の温かさを自然に伝えるにはどうすればよいでしょうか？',
    '聖書が初めての友人たちと「ヨハネ 3:16」を気軽に語り合える、優しい進行メモを作ってもらえますか？',
  ],
  ko: [
    '요즘 일과 삶이 버거워 밤마다 잠을 이루기 어렵습니다. 마음을 다독여 주는 성경 말씀이 있을까요?',
    '가까운 사람에게 깊은 상처를 받았는데 말처럼 쉽게 용서가 되지 않습니다. 마음을 어떻게 추스르면 좋을까요?',
    '부담스럽지 않게 부모님께 신앙이 준 평안을 따뜻하게 나누고 싶은데, 어떻게 대화를 시작하면 좋을까요?',
    '성경이 처음인 친구들과 요한복음 3장 16절을 편안하게 나눌 수 있는 소모임 대화 가이드를 부탁해요.',
  ],
};

export const translations: Record<Language, TranslationStrings> = {
  'zh-CN': {
    siteName: '微光圣言',
    siteTaglineShort: '愿你得着平安',
    siteSubtitle: '累了就坐会儿 · 在古老的经文里，找一点亮光与安慰',
    home: '首页',
    verses: '经文典藏',
    interpret: '读懂圣经',
    counsel: '倾诉与分享',
    versesTitle: '经典经文伴读典藏',
    versesDesc: '精选历代最温暖人心的圣经金句与平实伴读，免等待即刻静心阅读，也可任选一句继续深入聊聊',
    versesSearchPlaceholder: '搜索经文、书卷或心情关键词（如：平安、诗篇）',
    versesInstantNote: '精选静态伴读 · 零等待即开即读',
    versesReadMore: '阅读伴读',
    versesBackToList: '返回全部经文典藏',
    versesPrev: '上一篇',
    versesNext: '下一篇',
    versesAskDeeper: '结合我的近况深入伴读这句经文',
    versesEmptySearch: '没找到包含这个词的典藏经文，换个关键词或去「读懂圣经」直接输入任意章节吧',
    versesAllCategory: '全部典藏',
    versesPrevPage: '上一页',
    versesNextPage: '下一页',
    versesPageInfo: '共 {total} 篇 · 第 {page} / {pages} 页',
    language: '语言',
    themeLight: '晨曦暖卷',
    themeDark: '夜间烛光',
    toggleTheme: '切换晨曦暖卷或夜间烛光模式',
    supportNavBtn: '支持微光',
    supportInlinePrompt: '如果这番话给了你一点安慰，欢迎帮这盏小灯续一点油',
    supportFooterTitle: '让这盏微光一直亮着',
    supportFooterDesc: '这里一直免费、没有广告。你的每一份心意，都在帮我们把这份安静留给更多需要的人。',
    supportFooterBtn: '支持微光',
    supportDialogTitle: '为「微光圣言」续一点油',
    supportDialogDesc: '做这个小角落的初衷很简单：让疲惫、迷茫，或者只是想安静一会儿的人，都能随时推门进来，没有广告，也没有付费门槛。如果你愿意随心支持一点，会让这份陪伴走得更稳、更远。',
    supportDialogVerse: '“各人要随本心所酌定的，不要作难，不要勉强，因为捐得乐意的人是神所喜爱的。” — 哥林多后书 9:7',
    supportDialogGraceNote: '把这里分享给一位正需要安慰的朋友，或者偶尔想起时为我们轻轻祷告，一样让我们非常感动。',
    supportChannelBmcDesc: '通过海外信用卡 / Apple Pay 请我喝杯咖啡',
    supportChannelKofiDesc: '支持国际信用卡 / Apple Pay / Google Pay',
    supportChannelPaypalDesc: '使用 PayPal 国际安全支持',
    supportCryptoToggle: '使用 USDT 支持',
    supportCryptoSub: '支持 TRC20 / ERC20 网络',
    supportCryptoCopyBtn: '复制地址',
    supportCryptoWarning: '请务必核对网络为 {network}，转入其他网络可能导致资产无法找回。',
    supportCryptoTrc20Hint: '波场网络（通常手续费更低）',
    supportCryptoErc20Hint: '以太坊主网',
    supportComingSoonTag: '整理中',
    supportNotConfigured: '站长正在整理该支持链接，可先通过分享或祷告来支持我们。',
    supportCloseBtn: '回到阅读',
    dailyScripture: '今日寄语',
    dailyScriptureDesc: '每天一句温暖的话，陪你走过日常',
    todaysVerse: '今日寄语',
    interpretation: '温暖伴读',
    refreshDaily: '每一天，都有新的盼望',
    anotherVerse: '换一句看看',
    deepInterpret: '细读这句经文',
    createShareCard: '做成精美卡片',
    scriptureInterpretation: '一起读懂圣经',
    scriptureInterpretationDesc: '不管是偶然听过的一句经文，还是读不太懂的段落，写下来，我们用平实温暖的话陪你慢慢读懂它',
    inputPlaceholder: '输入经文或章节，如：约翰福音 3:16、诗篇 23',
    interpretBtn: '一起读懂它',
    interpreting: '正在为你细细品读...',
    interpretFocusNotice: '这里是一处安静读经的小角落，我们只聊圣经里的话语与故事，把片刻时光留给内心吧。',
    quickVersesLabel: '不知道读哪句？先挑一句经典看看',
    scriptureCounsel: '倾诉心事与分享温暖',
    scriptureCounselDesc: '心里累了可以写下来在圣经里找安慰，想向亲友温和地分享信仰或准备轻松读经提纲也欢迎聊聊',
    counselPlaceholder: '最近有委屈、焦虑、拿不定主意的事，或者想把信仰里的平安自然地分享给家人朋友？放心写下来，我们一起在圣经里找亮光……',
    counselBtn: '写好了，听听回信',
    seekingCounsel: '正在认真听你倾诉，为你寻找亮光...',
    counselFocusNotice: '这里是一间陪你读经、聊心事、聊信仰分享的安静小屋，愿你在这里放慢脚步、心里轻省一点。',
    quickTopicsLabel: '也可以点下面的一句话，作为聊天的开始',
    divineGuidance: '给你的温暖回信',
    yourQuestion: '你刚刚写下的话',
    yourVerse: '正在一起读的经文',
    guardrailNoticeTitle: '轻轻和你说一声',
    demoModeNotice: '当前正在展示精选离线伴读示范；在本地配置好 GEMINI_API_KEY 或 OPENAI_API_KEY 后，就能随时与你实时对话啦。',
    loading: '稍候片刻...',
    error: '网络开了一点小差，稍等一下再试试看吧',
    tryAgain: '再试一次',
    copyText: '复制文字',
    copySuccess: '已帮你复制好啦',
    share: '分享',
    shareCardTitle: '制作一份温暖书签',
    shareCardDesc: '把这句打动你的话做成精致卡片，存在手机里提醒自己，或送给牵挂的人',
    cardThemeMorning: '晨曦暖纸',
    cardThemeSanctuary: '烛光夜蓝',
    downloadCard: '保存这份卡片',
    downloadingCard: '正在为你绘制...',
    shareCardBtn: '分享卡片',
    savedToGallery: '卡片已保存到手机相册',
    pressBackAgainToExit: '再按一次返回键退出微光圣言',
    backBtn: '返回',
    exploreHeading: '累了的时候，进来坐一会儿',
    exploreSubheading: '无论你是否读过圣经，这里都欢迎你用最自在的方式，遇见一份安静的力量',
    scriptureQuoteBannerLabel: '送给你的一句话',
    footerText: '生活难免有风雨，愿这里的一句经文、一段陪伴，能给你一点安慰与亮光',
    footerVerse: '“你的话是我脚前的灯，是我路上的光。” — 诗篇 119:105',
    footerColophon: '愿平安与盼望常伴你左右 · 微光圣言',
    features: {
      daily: {
        title: '今日寄语',
        desc: '每天挑一句温柔有力的圣经短句陪你开启一天，不长、不累，刚好暖心。',
      },
      interpret: {
        title: '一起读懂圣经',
        desc: '不掉书袋、不说难懂的术语，把古老经文背后的故事与温度，讲给今天的你听。',
      },
      counsel: {
        title: '说说心里话 · 分享温暖',
        desc: '心里堵着难受时来这里聊聊，让圣经接住你的疲惫；也可以一起准备给亲友的温暖分享。',
      },
    },
  },
  'zh-TW': {
    siteName: '微光聖言',
    siteTaglineShort: '願你得著平安',
    siteSubtitle: '累了就坐會兒 · 在古老的經文裡，找一點亮光與安慰',
    home: '首頁',
    verses: '經文典藏',
    interpret: '讀懂聖經',
    counsel: '傾訴與分享',
    versesTitle: '經典經文伴讀典藏',
    versesDesc: '精選歷代最溫暖人心的聖經金句與平實伴讀，免等待即刻靜心閱讀，也可任選一句繼續深入聊聊',
    versesSearchPlaceholder: '搜尋經文、書卷或心情關鍵字（如：平安、詩篇）',
    versesInstantNote: '精選靜態伴讀 · 零等待即開即讀',
    versesReadMore: '閱讀伴讀',
    versesBackToList: '返回全部經文典藏',
    versesPrev: '上一篇',
    versesNext: '下一篇',
    versesAskDeeper: '結合我的近況深入伴讀這句經文',
    versesEmptySearch: '沒找到包含這個詞的典藏經文，換個關鍵字或去「讀懂聖經」直接輸入任意章節吧',
    versesAllCategory: '全部典藏',
    versesPrevPage: '上一頁',
    versesNextPage: '下一頁',
    versesPageInfo: '共 {total} 篇 · 第 {page} / {pages} 頁',
    language: '語言',
    themeLight: '晨曦暖卷',
    themeDark: '夜間燭光',
    toggleTheme: '切換晨曦暖卷或夜間燭光模式',
    supportNavBtn: '支持微光',
    supportInlinePrompt: '如果這番話給了你一點安慰，歡迎幫這盞小燈續一點油',
    supportFooterTitle: '讓這盞微光一直亮著',
    supportFooterDesc: '這裡一直免費、沒有廣告。你的每一份心意，都在幫我們把這份安靜留給更多需要的人。',
    supportFooterBtn: '支持微光',
    supportDialogTitle: '為「微光聖言」續一點油',
    supportDialogDesc: '做這個小角落的初衷很簡單：讓疲憊、迷茫，或者只是想安靜一會兒的人，都能隨時推門進來，沒有廣告，也沒有付費門檻。如果你願意隨心支持一點，會讓這份陪伴走得更穩、更遠。',
    supportDialogVerse: '「各人要隨本心所酌定的，不要作難，不要勉強，因為捐得樂意的人是神所喜愛的。」 — 哥林多後書 9:7',
    supportDialogGraceNote: '把這裡分享給一位正需要安慰的朋友，或者偶爾想起時為我們輕輕禱告，一樣讓我們非常感動。',
    supportChannelBmcDesc: '透過海外信用卡 / Apple Pay 請我喝杯咖啡',
    supportChannelKofiDesc: '支援國際信用卡 / Apple Pay / Google Pay',
    supportChannelPaypalDesc: '使用 PayPal 國際安全支持',
    supportCryptoToggle: '使用 USDT 支持',
    supportCryptoSub: '支援 TRC20 / ERC20 網路',
    supportCryptoCopyBtn: '複製地址',
    supportCryptoWarning: '請務必核對網路為 {network}，轉入其他網路可能導致資產無法找回。',
    supportCryptoTrc20Hint: '波場網路（通常手續費較低）',
    supportCryptoErc20Hint: '乙太坊主網',
    supportComingSoonTag: '整理中',
    supportNotConfigured: '站長正在整理該支持連結，可先透過分享或禱告來支持我們。',
    supportCloseBtn: '回到閱讀',
    dailyScripture: '今日寄語',
    dailyScriptureDesc: '每天一句溫暖的話，陪你走過日常',
    todaysVerse: '今日寄語',
    interpretation: '溫暖伴讀',
    refreshDaily: '每一天，都有新的盼望',
    anotherVerse: '換一句看看',
    deepInterpret: '細讀這句經文',
    createShareCard: '做成精美卡片',
    scriptureInterpretation: '一起讀懂聖經',
    scriptureInterpretationDesc: '不管是偶然聽過的一句經文，還是讀不太懂的段落，寫下來，我們用平實溫暖的話陪你慢慢讀懂它',
    inputPlaceholder: '輸入經文或章節，如：約翰福音 3:16、詩篇 23',
    interpretBtn: '一起讀懂它',
    interpreting: '正在為你細細品讀...',
    interpretFocusNotice: '這裡是一處安靜讀經的小角落，我們只聊聖經裡的話語與故事，把片刻時光留給內心吧。',
    quickVersesLabel: '不知道讀哪句？先挑一句經典看看',
    scriptureCounsel: '傾訴心事與分享溫暖',
    scriptureCounselDesc: '心裡累了可以寫下來在聖經裡找安慰，想向親友溫和地分享信仰或準備輕鬆讀經提綱也歡迎聊聊',
    counselPlaceholder: '最近有委屈、焦慮、拿不定主意的事，或者想把信仰裡的平安自然地分享給家人朋友？放心寫下來，我們一起在聖經裡找亮光……',
    counselBtn: '寫好了，聽聽回信',
    seekingCounsel: '正在認真聽你傾訴，為你尋找亮光...',
    counselFocusNotice: '這裡是一間陪你讀經、聊心事、聊信仰分享的安靜小屋，願你在這裡放慢腳步、心裡輕省一點。',
    quickTopicsLabel: '也可以點下面的一句話，作為聊天的開始',
    divineGuidance: '給你的溫暖回信',
    yourQuestion: '你剛剛寫下的話',
    yourVerse: '正在一起讀的經文',
    guardrailNoticeTitle: '輕輕和你說一聲',
    demoModeNotice: '目前正在展示精選離線伴讀示範；在本地配置好 GEMINI_API_KEY 或 OPENAI_API_KEY 後，就能隨時與你即時對話啦。',
    loading: '稍候片刻...',
    error: '網路開了一點小差，稍等一下再試試看吧',
    tryAgain: '再試一次',
    copyText: '複製文字',
    copySuccess: '已幫你複製好啦',
    share: '分享',
    shareCardTitle: '製作一份溫暖書籤',
    shareCardDesc: '把這句打動你的話做成精緻卡片，存在手機裡提醒自己，或送給牽掛的人',
    cardThemeMorning: '晨曦暖紙',
    cardThemeSanctuary: '燭光夜藍',
    downloadCard: '保存這份卡片',
    downloadingCard: '正在為你繪製...',
    shareCardBtn: '分享卡片',
    savedToGallery: '卡片已儲存到手機相簿',
    pressBackAgainToExit: '再按一次返回鍵退出微光聖言',
    backBtn: '返回',
    exploreHeading: '累了的時候，進來坐一會兒',
    exploreSubheading: '無論你是否讀過聖經，這裡都歡迎你用最自在的方式，遇見一份安靜的力量',
    scriptureQuoteBannerLabel: '送給你的一句話',
    footerText: '生活難免有風雨，願這裡的一句經文、一段陪伴，能給你一點安慰與亮光',
    footerVerse: '「你的話是我腳前的燈，是我路上的光。」 — 詩篇 119:105',
    footerColophon: '願平安與盼望常伴你左右 · 微光聖言',
    features: {
      daily: {
        title: '今日寄語',
        desc: '每天挑一句溫柔有力的聖經短句陪你開啟一天，不長、不累，剛好暖心。',
      },
      interpret: {
        title: '一起讀懂聖經',
        desc: '不掉書袋、不說難懂的術語，把古老經文背後的故事與溫度，講給今天的你聽。',
      },
      counsel: {
        title: '說說心裡話 · 分享溫暖',
        desc: '心裡堵著難受時來這裡聊聊，讓聖經接住你的疲憊；也可以一起準備給親友的溫暖分享。',
      },
    },
  },
  en: {
    siteName: 'Light of the Word',
    siteTaglineShort: 'Peace be with you',
    siteSubtitle: 'Rest a moment · Find gentle light and comfort in timeless Scripture',
    home: 'Home',
    verses: 'Scripture Library',
    interpret: 'Read Together',
    counsel: 'Talk & Share',
    versesTitle: 'Curated Scripture Library',
    versesDesc: 'Timeless comforting Bible passages paired with warm, plain-language companion notes—instant to read anytime',
    versesSearchPlaceholder: 'Search verse, book, or theme (e.g., peace, Psalm)',
    versesInstantNote: 'Curated companion edition · Instant read',
    versesReadMore: 'Read Note',
    versesBackToList: 'Back to Scripture Library',
    versesPrev: 'Previous',
    versesNext: 'Next',
    versesAskDeeper: 'Explore this verse deeper for my situation',
    versesEmptySearch: 'No curated passage matched that keyword—try another word or ask directly in Read Together.',
    versesAllCategory: 'All Passages',
    versesPrevPage: 'Previous',
    versesNextPage: 'Next',
    versesPageInfo: '{total} passages · Page {page} of {pages}',
    language: 'Language',
    themeLight: 'Morning Light',
    themeDark: 'Candlelight',
    toggleTheme: 'Switch between Morning Light and Candlelight themes',
    supportNavBtn: 'Support',
    supportInlinePrompt: 'If these words brought a little warmth, help keep this small lamp lit',
    supportFooterTitle: 'Keep This Quiet Lamp Lit',
    supportFooterDesc: 'Always free and ad-free. Every thoughtful gift helps keep this quiet space open for more people.',
    supportFooterBtn: 'Support',
    supportDialogTitle: 'Keep Light of the Word Lit',
    supportDialogDesc: 'Our hope for this little corner is simple: anyone feeling tired, lost, or simply in need of quiet can step in anytime—with no ads and no paywalls. Any voluntary support helps this companionship go further.',
    supportDialogVerse: '"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." — 2 Corinthians 9:7',
    supportDialogGraceNote: 'Sharing this place with a friend who needs comfort, or keeping us in a brief prayer now and then, means just as much to us.',
    supportChannelBmcDesc: 'Quick support via card or Apple Pay',
    supportChannelKofiDesc: 'Credit/debit card, Apple Pay & Google Pay',
    supportChannelPaypalDesc: 'Secure global support via PayPal',
    supportCryptoToggle: 'Support with USDT',
    supportCryptoSub: 'TRC20 & ERC20 networks',
    supportCryptoCopyBtn: 'Copy Address',
    supportCryptoWarning: 'Please send USDT via {network} only. Other networks may cause permanent loss.',
    supportCryptoTrc20Hint: 'TRON network (usually lower fee)',
    supportCryptoErc20Hint: 'Ethereum mainnet',
    supportComingSoonTag: 'Coming soon',
    supportNotConfigured: 'This link is still being prepared—sharing the site or praying for us means so much.',
    supportCloseBtn: 'Back to Reading',
    dailyScripture: 'Daily Note',
    dailyScriptureDesc: 'A gentle word of hope to walk with you today',
    todaysVerse: 'Today’s Word for You',
    interpretation: 'Warm Companion Note',
    refreshDaily: 'Fresh hope for a new day',
    anotherVerse: 'Read Another',
    deepInterpret: 'Read This Closer',
    createShareCard: 'Make a Keepsake Card',
    scriptureInterpretation: 'Read the Bible Together',
    scriptureInterpretationDesc: 'Whether it is a verse you overheard once or a chapter that feels hard to grasp, bring it here and let’s read it in plain, warm words',
    inputPlaceholder: 'Type a verse or chapter, e.g., John 3:16, Psalm 23',
    interpretBtn: 'Read Together',
    interpreting: 'Reading slowly with you...',
    interpretFocusNotice: 'This is a quiet little corner just for reading Scripture and hearing its stories—let’s keep this moment for your heart.',
    quickVersesLabel: 'Not sure where to start? Try one of these comforting passages',
    scriptureCounsel: 'Share What’s on Your Heart',
    scriptureCounselDesc: 'Write freely when life feels heavy for gentle biblical comfort, or ask how to share faith naturally with people you love',
    counselPlaceholder: 'Carrying stress, hurt, or a tough choice—or wondering how to share faith warmly with family or friends? Write freely, and let’s find light in Scripture together...',
    counselBtn: 'Send & Read Reply',
    seekingCounsel: 'Listening carefully and gathering words of comfort...',
    counselFocusNotice: 'This quiet room is here for reading the Bible, talking through life’s burdens, and sharing faith gently. Take a breath and stay a while.',
    quickTopicsLabel: 'Or tap a gentle starter below to begin',
    divineGuidance: 'A Warm Note for You',
    yourQuestion: 'What you shared',
    yourVerse: 'Reading together',
    guardrailNoticeTitle: 'A Friendly Note',
    demoModeNotice: 'Showing a warm offline companion sample for now. Add GEMINI_API_KEY or OPENAI_API_KEY anytime to enjoy live conversations.',
    loading: 'Just a moment...',
    error: 'The connection flickered for a moment—please try once more.',
    tryAgain: 'Try Again',
    copyText: 'Copy Text',
    copySuccess: 'Copied for you',
    share: 'Share',
    shareCardTitle: 'Create a Keepsake Card',
    shareCardDesc: 'Turn these words into a gentle card to save on your phone or send to someone you care about',
    cardThemeMorning: 'Morning Paper',
    cardThemeSanctuary: 'Candlelit Navy',
    downloadCard: 'Save Image Card',
    downloadingCard: 'Crafting your card...',
    shareCardBtn: 'Share Card',
    savedToGallery: 'Card saved to your gallery',
    pressBackAgainToExit: 'Press back again to exit Light of the Word',
    backBtn: 'Back',
    exploreHeading: 'Whenever life feels heavy, come sit a while',
    exploreSubheading: 'Whether you have read the Bible for years or are opening it for the very first time, you are warmly welcome here',
    scriptureQuoteBannerLabel: 'A Word to Carry With You',
    footerText: 'Life has its storms—may a single verse and a little kindness here bring warmth to your day',
    footerVerse: '"Your word is a lamp for my feet, a light on my path." — Psalm 119:105',
    footerColophon: 'May peace and hope stay close to you · Light of the Word',
    features: {
      daily: {
        title: 'Today’s Word',
        desc: 'One short, comforting verse each morning to steady your heart before a busy day.',
      },
      interpret: {
        title: 'Read the Bible Together',
        desc: 'No heavy jargon—just clear, warm explanations that bring ancient verses close to real life.',
      },
      counsel: {
        title: 'Talk Through Life · Share Hope',
        desc: 'Pour out everyday worries for gentle biblical comfort, or plan natural faith conversations with loved ones.',
      },
    },
  },
  ja: {
    siteName: '微光聖言',
    siteTaglineShort: 'あなたに平安を',
    siteSubtitle: '疲れたときにひと休み · 古い御言葉の中に、やさしい光と慰めを',
    home: 'ホーム',
    verses: '聖句ライブラリー',
    interpret: '聖書を読む',
    counsel: '相談・分かち合い',
    versesTitle: '心のよりどころとなる聖句集',
    versesDesc: '時代を超えて愛される聖書の言葉とやさしい伴走メモをまとめました。待ち時間なく静かに味わえます',
    versesSearchPlaceholder: '聖句・書名・テーマで検索（例：平安、詩編、力）...',
    versesInstantNote: '厳選コラム · すぐに静かに読めます',
    versesReadMore: '解説を読む',
    versesBackToList: '聖句ライブラリーに戻る',
    versesPrev: '前の言葉',
    versesNext: '次の言葉',
    versesAskDeeper: '自分の状況に合わせてさらに深く読む',
    versesEmptySearch: '一致する聖句が見つかりませんでした。別の言葉で探すか「聖書を読む」でお尋ねください。',
    versesAllCategory: 'すべて',
    versesPrevPage: '前へ',
    versesNextPage: '次へ',
    versesPageInfo: '全 {total} 篇 · {page} / {pages} ページ',
    language: '言語',
    themeLight: '朝のぬくもり',
    themeDark: '夜のともしび',
    toggleTheme: '朝のぬくもりモードと夜のともしびモードを切り替え',
    supportNavBtn: 'ともしびを支える',
    supportInlinePrompt: 'この言葉が少しでも心の支えになったら、小さな灯りに油を注ぐ応援を',
    supportFooterTitle: 'この小さな灯りを絶やさずに',
    supportFooterDesc: 'ここはいつでも無料・広告なし。皆さまのお気持ちが、この静かな場所をより多くの方へ届ける力になります。',
    supportFooterBtn: 'ともしびを支える',
    supportDialogTitle: '「微光聖言」の小さな灯りを支える',
    supportDialogDesc: '疲れた日や迷ったとき、ただ少し静かに過ごしたいときに、広告も有料の壁もなくいつでも立ち寄れる場所でありたいと願っています。お気持ちのままの応援が、この歩みをより穏やかに続けていく支えになります。',
    supportDialogVerse: '「各自、不承不承ではなく、強制されてでもなく、こうしようと心に決めたとおりにしなさい。神は喜んで与える人を愛してくださいます。」 — Ⅱコリント 9:7',
    supportDialogGraceNote: '今慰めを必要としている大切な方へここを紹介してくださることや、ふと思い出したときにそっと祈ってくださることも、同じように心から嬉しく思っています。',
    supportChannelBmcDesc: 'クレジットカード・Apple Pay でコーヒー1杯分の応援',
    supportChannelKofiDesc: 'クレジットカード / Apple Pay / Google Pay 対応',
    supportChannelPaypalDesc: 'PayPal で安心の国際サポート',
    supportCryptoToggle: 'USDT で応援する',
    supportCryptoSub: 'TRC20 / ERC20 ネットワーク対応',
    supportCryptoCopyBtn: 'アドレスをコピー',
    supportCryptoWarning: '必ず {network} ネットワークで送金してください。別ネットワークからの送金は復元できない場合があります。',
    supportCryptoTrc20Hint: 'TRON ネットワーク（手数料が安価）',
    supportCryptoErc20Hint: 'Ethereum メインネット',
    supportComingSoonTag: '準備中',
    supportNotConfigured: 'リンクを準備中です。よろしければシェアや祈りで応援していただけると嬉しいです。',
    supportCloseBtn: '読書に戻る',
    dailyScripture: '今日のことば',
    dailyScriptureDesc: '毎日ひとこと、心に寄り添う温かい言葉',
    todaysVerse: 'あなたへの今日の言葉',
    interpretation: 'やさしい伴走メモ',
    refreshDaily: '新しい朝に、新しい希望を',
    anotherVerse: '別の言葉を見る',
    deepInterpret: 'もう少し深く読む',
    createShareCard: 'カードにする',
    scriptureInterpretation: '聖書をいっしょに読む',
    scriptureInterpretationDesc: 'ふと耳にした言葉でも、少し難しく感じる箇所でも大丈夫。わかりやすい言葉でいっしょに味わってみましょう',
    inputPlaceholder: '読んでみたい箇所や言葉をどうぞ（例：ヨハネ 3:16、詩編 23編）',
    interpretBtn: 'いっしょに読む',
    interpreting: '心を込めて読み解いています...',
    interpretFocusNotice: 'ここは静かに聖書の言葉と向き合うための小さな場所です。ほんのひととき、心を休めていってください。',
    quickVersesLabel: '迷ったときは、まずこちらの言葉からどうぞ',
    scriptureCounsel: '心の声と温かな分かち合い',
    scriptureCounselDesc: 'つらい気持ちを打ち明けて聖書の慰めを受け取ることも、家族や友人へ温かく信仰を伝える相談もそのまま書けます',
    counselPlaceholder: '不安や疲れ、迷っていること、あるいは家族や友人に温かく信仰を分かち合うヒントなど、そのまま書いてみてください……',
    counselBtn: 'お返事を読んでみる',
    seekingCounsel: 'あなたの思いに寄り添いながら言葉を探しています...',
    counselFocusNotice: 'ここは聖書を読み、人生の悩みを話し、希望を分かち合うための静かなお部屋です。どうぞ深呼吸して過ごしてください。',
    quickTopicsLabel: '下の言葉をクリックして話し始めることもできます',
    divineGuidance: 'あなたへの温かな返事',
    yourQuestion: '書いてくださった思い',
    yourVerse: 'いっしょに読んでいる箇所',
    guardrailNoticeTitle: 'そっとお伝えしたいこと',
    demoModeNotice: '現在はオフラインの温かいサンプルを表示しています。GEMINI_API_KEY または OPENAI_API_KEY を設定すると、いつでもリアルタイムで対話できます。',
    loading: '少々お待ちください...',
    error: '少し接続が途切れたようです。もう一度試してみてくださいね。',
    tryAgain: 'もう一度試す',
    copyText: '文章をコピー',
    copySuccess: 'コピーしました',
    share: '共有',
    shareCardTitle: 'やさしいしおりカード',
    shareCardDesc: '心に残った言葉を美しいカードにして保存したり、大切な方へ送ったりできます',
    cardThemeMorning: '朝の和紙風',
    cardThemeSanctuary: '夜のともしび',
    downloadCard: 'カードを保存',
    downloadingCard: '作成しています...',
    shareCardBtn: 'カードを共有',
    savedToGallery: 'カードを端末の写真に保存しました',
    pressBackAgainToExit: 'もう一度戻るを押すと終了します',
    backBtn: '戻る',
    exploreHeading: '少し疲れた日、立ち寄れる場所',
    exploreSubheading: '聖書を初めて開く方も、長く歩んできた方も、そのままの心で静かな光に出会えますように',
    scriptureQuoteBannerLabel: 'あなたへ贈る言葉',
    footerText: 'どんな日にも、ここの一つの言葉があなたの心にそっと灯りをともせますように',
    footerVerse: '「あなたのみ言葉は、わたしの足のともしび、わたしの道の光です。」 — 詩編 119:105',
    footerColophon: 'あなたの歩みに平安と希望がありますように · 微光聖言',
    features: {
      daily: {
        title: '今日のことば',
        desc: '忙しい一日のはじまりに、心をそっとほぐしてくれる短い御言葉をお届けします。',
      },
      interpret: {
        title: '聖書をいっしょに読む',
        desc: '難しい専門用語を使わず、古い言葉に込められた優しさと意味をわかりやすく紐解きます。',
      },
      counsel: {
        title: '心を打ち明ける · 温もりを伝える',
        desc: '日々の苦しさを聖書の言葉で受け止めたり、大切な人へ自然に希望を伝えるお手伝いをします。',
      },
    },
  },
  ko: {
    siteName: '작은 빛의 말씀',
    siteTaglineShort: '당신에게 평안을',
    siteSubtitle: '지칠 때 잠시 쉬어가세요 · 오래된 말씀 속에서 따뜻한 빛과 위로를',
    home: '홈',
    verses: '말씀 서재',
    interpret: '말씀 읽기',
    counsel: '마음 나누기',
    versesTitle: '엄선된 성경 말씀 서재',
    versesDesc: '오랜 세월 마음을 어루만져 온 성경 구절과 따뜻한 해설 노트를 모았습니다. 기다림 없이 바로 읽어 보세요',
    versesSearchPlaceholder: '구절, 성경 책명 또는 주제 검색 (예: 평안, 시편, 위로)...',
    versesInstantNote: '엄선 해설 · 기다림 없이 바로 읽기',
    versesReadMore: '해설 보기',
    versesBackToList: '말씀 서재로 돌아가기',
    versesPrev: '이전 말씀',
    versesNext: '다음 말씀',
    versesAskDeeper: '내 상황에 맞춰 이 구절 더 깊이 읽기',
    versesEmptySearch: '일치하는 구절이 없어요. 다른 검색어를 입력하거나 「말씀 읽기」에서 직접 물어보세요.',
    versesAllCategory: '전체 보기',
    versesPrevPage: '이전',
    versesNextPage: '다음',
    versesPageInfo: '총 {total}편 · {page} / {pages} 페이지',
    language: '언어',
    themeLight: '아침의 온기',
    themeDark: '밤의 촛불',
    toggleTheme: '아침의 온기 테마와 밤의 촛불 테마 전환',
    supportNavBtn: '작은 빛 응원',
    supportInlinePrompt: '이 글이 작은 위로가 되었다면, 이 등불이 계속 켜지도록 힘을 보태 주세요',
    supportFooterTitle: '이 작은 등불을 함께 지켜 주세요',
    supportFooterDesc: '이곳은 늘 무료이고 광고가 없습니다. 전해 주신 마음 하나하나가 이 고요한 쉼터를 더 많은 이들에게 열어 두는 힘이 됩니다.',
    supportFooterBtn: '작은 빛 응원',
    supportDialogTitle: '「작은 빛의 말씀」을 함께 밝혀 주세요',
    supportDialogDesc: '지치거나 막막한 날, 혹은 그저 잠시 조용히 머물고 싶은 날 누구나 광고나 부담 없이 들어올 수 있는 작은 공간을 만들고 싶었습니다. 마음이 닿는 만큼의 응원이 이 동행을 더 멀리 이어가게 해 줍니다.',
    supportDialogVerse: '"각각 그 마음에 정한 대로 할 것이요 인색함으로나 억지로 하지 말지니 하나님은 즐겨 내는 자를 사랑하시느니라." — 고린도후서 9:7',
    supportDialogGraceNote: '위로가 필요한 친구에게 이곳을 조용히 건네주시거나, 문득 떠오를 때 짧게 기도해 주시는 마음 역시 큰 감동이 됩니다.',
    supportChannelBmcDesc: '해외 카드 / Apple Pay로 따뜻한 커피 한 잔 응원',
    supportChannelKofiDesc: '신용·체크카드 / Apple Pay / Google Pay 지원',
    supportChannelPaypalDesc: 'PayPal로 안전하게 응원하기',
    supportCryptoToggle: 'USDT로 응원하기',
    supportCryptoSub: 'TRC20 / ERC20 네트워크 지원',
    supportCryptoCopyBtn: '주소 복사',
    supportCryptoWarning: '반드시 {network} 네트워크로만 전송해 주세요. 다른 네트워크 전송 시 복구가 어렵습니다.',
    supportCryptoTrc20Hint: 'TRON 네트워크 (수수료가 낮음)',
    supportCryptoErc20Hint: 'Ethereum 메인넷',
    supportComingSoonTag: '준비 중',
    supportNotConfigured: '후원 링크를 정리 중이에요. 먼저 공유나 기도로 마음을 보태 주시면 감사하겠습니다.',
    supportCloseBtn: '말씀으로 돌아가기',
    dailyScripture: '오늘의 안부',
    dailyScriptureDesc: '하루를 다독여 주는 따뜻한 한 구절',
    todaysVerse: '오늘 당신께 전하는 말씀',
    interpretation: '따뜻한 동행 노트',
    refreshDaily: '매일 새로운 소망과 함께',
    anotherVerse: '다른 구절 보기',
    deepInterpret: '조금 더 깊이 읽기',
    createShareCard: '예쁜 카드 만들기',
    scriptureInterpretation: '성경 함께 천천히 읽기',
    scriptureInterpretationDesc: '우연히 들었던 구절이든 어렵게 느껴졌던 본문이든 괜찮아요. 쉽고 따뜻한 말로 함께 풀어 읽어 봐요',
    inputPlaceholder: '읽고 싶은 말씀이나 장절을 적어 주세요 (예: 요한복음 3:16, 시편 23편)',
    interpretBtn: '함께 읽어 보기',
    interpreting: '정성껏 말씀을 살피고 있어요...',
    interpretFocusNotice: '이곳은 조용히 성경 이야기를 나누는 작은 공간이에요. 잠시 바쁜 마음을 내려놓고 말씀과 머물러 보세요.',
    quickVersesLabel: '어디서부터 읽을지 망설여진다면, 이 말씀부터 열어 보세요',
    scriptureCounsel: '마음 털어놓기와 따뜻한 나눔',
    scriptureCounselDesc: '삶이 버거울 때 편히 속마음을 털어놓고 위로를 얻거나, 소중한 이에게 신앙의 평안을 자연스럽게 전할 방법도 함께 찾아보세요',
    counselPlaceholder: '요즘 속상하거나 막막한 일, 혹은 가족이나 친구에게 신앙의 평안을 따뜻하게 나누고 싶은 마음이 있다면 편히 적어 주세요……',
    counselBtn: '따뜻한 답장 받아보기',
    seekingCounsel: '당신의 마음을 가만히 들으며 빛을 찾고 있어요...',
    counselFocusNotice: '성경을 읽고, 삶의 고민을 나누고, 소망을 전하는 고요한 쉼터입니다. 여기서는 조금 천천히 숨을 골라도 괜찮아요.',
    quickTopicsLabel: '아래 문장을 눌러 가볍게 대화를 시작해 보세요',
    divineGuidance: '당신에게 보내는 따뜻한 답장',
    yourQuestion: '나누어 주신 이야기',
    yourVerse: '함께 읽는 말씀',
    guardrailNoticeTitle: '다정하게 안내해 드려요',
    demoModeNotice: '현재는 엄선된 오프라인 동행 예시를 보여드리고 있어요. GEMINI_API_KEY 또는 OPENAI_API_KEY를 연결하면 언제든 실시간으로 대화할 수 있습니다.',
    loading: '잠시만 기다려 주세요...',
    error: '연결이 잠시 흔들렸어요. 조금 뒤에 다시 시도해 주세요.',
    tryAgain: '다시 시도하기',
    copyText: '글 복사하기',
    copySuccess: '복사해 두었어요',
    share: '공유',
    shareCardTitle: '따뜻한 말씀 책갈피',
    shareCardDesc: '마음에 닿은 말씀을 고운 카드로 저장해 두거나, 생각나는 소중한 분께 전해 보세요',
    cardThemeMorning: '아침의 온기',
    cardThemeSanctuary: '밤의 촛불',
    downloadCard: '카드 이미지 저장',
    downloadingCard: '정성껏 그리는 중...',
    shareCardBtn: '카드 공유',
    savedToGallery: '카드가 갤러리에 저장되었습니다',
    pressBackAgainToExit: '뒤로 버튼을 한 번 더 누르면 종료됩니다',
    backBtn: '뒤로',
    exploreHeading: '마음이 무거운 날, 잠시 들어와 쉬어가세요',
    exploreSubheading: '성경을 처음 열어 보는 분도, 오래 걸어온 분도 편한 마음으로 고요한 위로를 만나시길 바랍니다',
    scriptureQuoteBannerLabel: '당신께 건네는 한 문장',
    footerText: '삶에 크고 작은 바람이 불 때마다, 이곳의 한 구절과 온기가 작은 등불이 되어 드리길 바랍니다',
    footerVerse: '"주의 말씀은 내 발에 등이요 내 길에 빛이니이다." — 시편 119:105',
    footerColophon: '평안과 소망이 늘 곁에 머물기를 · 작은 빛의 말씀',
    features: {
      daily: {
        title: '오늘의 안부',
        desc: '분주한 하루를 시작하기 전, 마음을 조용히 어루만져 주는 짧은 성경 구절을 전합니다.',
      },
      interpret: {
        title: '성경 함께 읽기',
        desc: '어려운 용어 대신 쉽고 다정한 언어로 오래된 말씀 속 이야기와 온기를 풀어 드립니다.',
      },
      counsel: {
        title: '마음 나누기 · 따뜻함 전하기',
        desc: '지친 마음을 말씀 앞에 편히 내려놓고, 주변 사람들과 복음의 기쁨을 나누는 법도 함께 고민해요.',
      },
    },
  },
};
