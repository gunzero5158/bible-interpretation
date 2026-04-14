export type Language = 'zh-CN' | 'zh-TW' | 'en' | 'ja' | 'ko';

export interface TranslationStrings {
  siteName: string;
  home: string;
  interpret: string;
  counsel: string;
  language: string;
  dailyScripture: string;
  dailyScriptureDesc: string;
  todaysVerse: string;
  interpretation: string;
  refreshDaily: string;
  scriptureInterpretation: string;
  scriptureInterpretationDesc: string;
  inputPlaceholder: string;
  interpretBtn: string;
  interpreting: string;
  scriptureCounsel: string;
  scriptureCounselDesc: string;
  counselPlaceholder: string;
  counselBtn: string;
  seekingCounsel: string;
  loading: string;
  error: string;
  tryAgain: string;
  copySuccess: string;
  share: string;
  footerText: string;
  footerVerse: string;
  features: {
    daily: { title: string; desc: string };
    interpret: { title: string; desc: string };
    counsel: { title: string; desc: string };
  };
}

export const translations: Record<Language, TranslationStrings> = {
  'zh-CN': {
    siteName: '圣经解读',
    home: '首页',
    interpret: '经文解读',
    counsel: '经文解惑',
    language: '语言',
    dailyScripture: '每日经文',
    dailyScriptureDesc: '每日更新，品味神的话语',
    todaysVerse: '今日经文',
    interpretation: '经文解读',
    refreshDaily: '每日自动更新',
    scriptureInterpretation: '经文解读',
    scriptureInterpretationDesc: '输入圣经经文，获取深入解读',
    inputPlaceholder: '请输入圣经经文，如：约翰福音 3:16',
    interpretBtn: '解读经文',
    interpreting: '解读中...',
    scriptureCounsel: '经文解惑',
    scriptureCounselDesc: '分享您的困惑，神的话语将指引您',
    counselPlaceholder: '请描述您的烦恼或疑问，如：最近工作压力很大，不知道如何面对',
    counselBtn: '寻求解答',
    seekingCounsel: '寻求解答中...',
    loading: '加载中...',
    error: '出错了',
    tryAgain: '重试',
    copySuccess: '复制成功',
    share: '分享',
    footerText: '愿神的话语照亮您的道路',
    footerVerse: '"你的话是我脚前的灯，是我路上的光" — 诗篇 119:105',
    features: {
      daily: {
        title: '每日经文',
        desc: '每天为您精选一段圣经经文，配合深度解读，帮助您灵命成长。'
      },
      interpret: {
        title: '经文解读',
        desc: '无论您想深入理解哪段经文，AI都能为您提供详尽的属灵洞见。'
      },
      counsel: {
        title: '经文解惑',
        desc: '将您的困惑带到神面前，让祂的话语成为您生活的指引。'
      }
    }
  },
  'zh-TW': {
    siteName: '聖經解讀',
    home: '首頁',
    interpret: '經文解讀',
    counsel: '經文解惑',
    language: '語言',
    dailyScripture: '每日經文',
    dailyScriptureDesc: '每日更新，品味神的話語',
    todaysVerse: '今日經文',
    interpretation: '經文解讀',
    refreshDaily: '每日自動更新',
    scriptureInterpretation: '經文解讀',
    scriptureInterpretationDesc: '輸入聖經經文，獲取深入解讀',
    inputPlaceholder: '請輸入聖經經文，如：約翰福音 3:16',
    interpretBtn: '解讀經文',
    interpreting: '解讀中...',
    scriptureCounsel: '經文解惑',
    scriptureCounselDesc: '分享您的困惑，神的話語將指引您',
    counselPlaceholder: '請描述您的煩惱或疑問，如：最近工作壓力很大，不知道如何面對',
    counselBtn: '尋求解答',
    seekingCounsel: '尋求解答中...',
    loading: '載入中...',
    error: '出錯了',
    tryAgain: '重試',
    copySuccess: '複製成功',
    share: '分享',
    footerText: '願神的話語照亮您的道路',
    footerVerse: '"你的話是我腳前的燈，是我路上的光" — 詩篇 119:105',
    features: {
      daily: {
        title: '每日經文',
        desc: '每天為您精選一段聖經經文，配合深度解讀，幫助您靈命成長。'
      },
      interpret: {
        title: '經文解讀',
        desc: '無論您想深入理解哪段經文，AI都能為您提供詳盡的屬靈洞見。'
      },
      counsel: {
        title: '經文解惑',
        desc: '將您的困惑帶到神面前，讓祂的話語成為您生活的指引。'
      }
    }
  },
  en: {
    siteName: 'Bible Interpretation',
    home: 'Home',
    interpret: 'Interpretation',
    counsel: 'Counsel',
    language: 'Language',
    dailyScripture: 'Daily Scripture',
    dailyScriptureDesc: 'Fresh verses every day, savor the word of God',
    todaysVerse: "Today's Verse",
    interpretation: 'Interpretation',
    refreshDaily: 'Updates daily',
    scriptureInterpretation: 'Scripture Interpretation',
    scriptureInterpretationDesc: 'Enter Bible verses for deep interpretation',
    inputPlaceholder: 'Enter Bible verse, e.g., John 3:16',
    interpretBtn: 'Interpret',
    interpreting: 'Interpreting...',
    scriptureCounsel: 'Scripture Counsel',
    scriptureCounselDesc: "Share your troubles, God's word will guide you",
    counselPlaceholder: 'Describe your worries, e.g., Work pressure is overwhelming...',
    counselBtn: 'Seek Answer',
    seekingCounsel: 'Seeking...',
    loading: 'Loading...',
    error: 'Error occurred',
    tryAgain: 'Try Again',
    copySuccess: 'Copied',
    share: 'Share',
    footerText: 'May the word of God light your path',
    footerVerse: '"Your word is a lamp for my feet, a light on my path" — Psalm 119:105',
    features: {
      daily: {
        title: 'Daily Scripture',
        desc: 'Carefully selected Bible verses with deep interpretation to grow your spirit daily.'
      },
      interpret: {
        title: 'Scripture Interpretation',
        desc: 'Whatever verse you want to understand, AI provides detailed spiritual insights.'
      },
      counsel: {
        title: 'Scripture Counsel',
        desc: 'Bring your troubles to God and let His word guide your life.'
      }
    }
  },
  ja: {
    siteName: '聖書解説',
    home: 'ホーム',
    interpret: '解釈',
    counsel: '相談',
    language: '言語',
    dailyScripture: '今日の聖句',
    dailyScriptureDesc: '毎日更新、神の言葉をお楽しみください',
    todaysVerse: '今日の御言葉',
    interpretation: '解釈',
    refreshDaily: '毎日更新',
    scriptureInterpretation: '聖書解釈',
    scriptureInterpretationDesc: '聖書の箇所を入力して詳しい解釈を受けます',
    inputPlaceholder: '聖書の箇所を入力、例：ヨハネによる福音書 3:16',
    interpretBtn: '解釈する',
    interpreting: '解釈中...',
    scriptureCounsel: '聖書による相談',
    scriptureCounselDesc: 'お困りのことをお聞かせください、神の言葉が導くでしょう',
    counselPlaceholder: 'お困りのことをお聞かせください、例：仕事のストレスが大きい...',
    counselBtn: '答えを求める',
    seekingCounsel: '答えを検索中...',
    loading: '読み込み中...',
    error: 'エラーが発生しました',
    tryAgain: '再試行',
    copySuccess: 'コピーしました',
    share: '共有',
    footerText: '神の言葉があなたの道，照らされますように',
    footerVerse: '"あなたの言葉は私の足の灯、野照らす光です" — 詩編 119:105',
    features: {
      daily: {
        title: '今日の聖句',
        desc: '毎日厳選された聖書の箇所と深い解釈で、あなたの霊的な成長を助けます。'
      },
      interpret: {
        title: '聖書解釈',
        desc: 'どんな聖書の箇所でも、AIが詳細な霊的な洞察を提供します。'
      },
      counsel: {
        title: '聖書による相談',
        desc: 'お困りのことを神様に届け、その言葉が人生の導きとなりますように。'
      }
    }
  },
  ko: {
    siteName: '성경 해석',
    home: '홈',
    interpret: '해석',
    counsel: '상담',
    language: '언어',
    dailyScripture: '오늘의 성경',
    dailyScriptureDesc: '매일 갱신, 하나님의 말씀을 맛보세요',
    todaysVerse: '오늘의 말씀',
    interpretation: '해석',
    refreshDaily: '매일 갱신',
    scriptureInterpretation: '성경 해석',
    scriptureInterpretationDesc: '성경 구절을 입력하시면 자세한 해석을 드립니다',
    inputPlaceholder: '성경 구절을 입력하세요, 예: 요한복음 3:16',
    interpretBtn: '해석하기',
    interpreting: '해석 중...',
    scriptureCounsel: '성경 상담',
    scriptureCounselDesc: '당신의 어려움을 나누면 하나님의 말씀이 인도해 주실 것입니다',
    counselPlaceholder: '어려움이나 질문을 입력하세요, 예: 직장에서的压力이 커서...',
    counselBtn: '답변 구하기',
    seekingCounsel: '답변 찾는 중...',
    loading: '로딩 중...',
    error: '오류가 발생했습니다',
    tryAgain: '다시 시도',
    copySuccess: '복사됨',
    share: '공유',
    footerText: '하나님의 말씀이 당신의 길을 비추시길',
    footerVerse: '"주의 말씀은 내 발의 등이요 내 길의 빛이니이다" — 시편 119:105',
    features: {
      daily: {
        title: '오늘의 성경',
        desc: '매일 엄선된 성경 구절과 깊은 해석으로 당신의 영적 성장을 돕습니다.'
      },
      interpret: {
        title: '성경 해석',
        desc: '어떤 구절이든 AI가 상세한 영적 통찰을 제공합니다.'
      },
      counsel: {
        title: '성경 상담',
        desc: '당신의 어려움을 하나님 앞에 가져가고 그분의 말씀으로 인생을 인도받으세요.'
      }
    }
  }
};
