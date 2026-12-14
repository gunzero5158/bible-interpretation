import type { Language } from '@/lib/i18n';

export type VerseCategory =
  | 'peace-anxiety'
  | 'comfort-healing'
  | 'strength-hope'
  | 'wisdom-work'
  | 'love-relationships'
  | 'faith-gratitude'
  | 'morning-evening'
  | 'family-parenting'
  | 'growth-character'
  | 'trials-renewal'
  | 'jesus-gospel'
  | 'psalms-proverbs';

export interface VerseCategoryMeta {
  id: VerseCategory;
  label: Record<Language, string>;
}

export const VERSE_CATEGORIES: VerseCategoryMeta[] = [
  {
    id: 'peace-anxiety',
    label: {
      'zh-CN': '平安与解压',
      'zh-TW': '平安與解壓',
      en: 'Peace & Calm',
      ja: '平安とやすらぎ',
      ko: '평안과 쉼',
    },
  },
  {
    id: 'comfort-healing',
    label: {
      'zh-CN': '安慰与疗愈',
      'zh-TW': '安慰與療癒',
      en: 'Comfort & Healing',
      ja: '慰めと癒やし',
      ko: '위로와 치유',
    },
  },
  {
    id: 'strength-hope',
    label: {
      'zh-CN': '力量与盼望',
      'zh-TW': '力量與盼望',
      en: 'Strength & Hope',
      ja: '力と希望',
      ko: '힘과 소망',
    },
  },
  {
    id: 'wisdom-work',
    label: {
      'zh-CN': '智慧与抉择',
      'zh-TW': '智慧與抉擇',
      en: 'Wisdom & Work',
      ja: '知恵と歩み',
      ko: '지혜와 선택',
    },
  },
  {
    id: 'love-relationships',
    label: {
      'zh-CN': '爱与关系',
      'zh-TW': '愛與關係',
      en: 'Love & Grace',
      ja: '愛とゆるし',
      ko: '사랑과 용서',
    },
  },
  {
    id: 'faith-gratitude',
    label: {
      'zh-CN': '信心与感恩',
      'zh-TW': '信心與感恩',
      en: 'Faith & Gratitude',
      ja: '信仰と感謝',
      ko: '믿음과 감사',
    },
  },
  {
    id: 'morning-evening',
    label: {
      'zh-CN': '晨祷与晚安',
      'zh-TW': '晨禱與晚安',
      en: 'Morning & Night',
      ja: '朝と夜の祈り',
      ko: '아침과 밤의 기도',
    },
  },
  {
    id: 'family-parenting',
    label: {
      'zh-CN': '婚姻与亲子',
      'zh-TW': '婚姻與親子',
      en: 'Family & Home',
      ja: '家庭と親子',
      ko: '가정과 자녀',
    },
  },
  {
    id: 'growth-character',
    label: {
      'zh-CN': '成长与品格',
      'zh-TW': '成長與品格',
      en: 'Growth & Character',
      ja: '成長と品性',
      ko: '성장과 성품',
    },
  },
  {
    id: 'trials-renewal',
    label: {
      'zh-CN': '低谷与更新',
      'zh-TW': '低谷與更新',
      en: 'Trials & Renewal',
      ja: '試練と刷新',
      ko: '시련과 회복',
    },
  },
  {
    id: 'jesus-gospel',
    label: {
      'zh-CN': '认识耶稣与福音',
      'zh-TW': '認識耶穌與福音',
      en: 'Jesus & Gospel',
      ja: 'イエスと福音',
      ko: '예수님과 복음',
    },
  },
  {
    id: 'psalms-proverbs',
    label: {
      'zh-CN': '诗篇与箴言精华',
      'zh-TW': '詩篇與箴言精華',
      en: 'Psalms & Proverbs',
      ja: '詩編と箴言',
      ko: '시편과 잠언',
    },
  },
];

export interface LocalizedVerseEntry {
  id: string;
  category?: VerseCategory;
  ref: Record<Language, string>;
  text: Record<Language, string>;
  theme: Record<Language, string>;
  reflection: Record<Language, string>;
}

export interface LocalizedVerseView {
  id: string;
  category: VerseCategory;
  ref: string;
  text: string;
  theme: string;
  reflection: string;
}

export interface LocalizedVerseSummary {
  id: string;
  category: VerseCategory;
  ref: Record<Language, string>;
  text: Record<Language, string>;
  theme: Record<Language, string>;
}

export const FEATURED_CATEGORY_MAP: Record<string, VerseCategory> = {
  'john-3-16': 'love-relationships',
  'psalm-23-1': 'peace-anxiety',
  'philippians-4-13': 'strength-hope',
  'isaiah-40-31': 'strength-hope',
  'matthew-11-28': 'comfort-healing',
  'proverbs-3-5-6': 'wisdom-work',
  'romans-8-28': 'strength-hope',
  'jeremiah-29-11': 'strength-hope',
  'john-14-6': 'faith-gratitude',
  '1-corinthians-13-4-5': 'love-relationships',
  'ephesians-2-8-9': 'faith-gratitude',
  'psalm-46-10': 'peace-anxiety',
  'hebrews-11-1': 'faith-gratitude',
  'matthew-6-33': 'wisdom-work',
  'proverbs-16-3': 'wisdom-work',
  'psalm-37-4': 'faith-gratitude',
  'romans-12-2': 'wisdom-work',
  'joshua-1-9': 'strength-hope',
  'psalm-91-1-2': 'peace-anxiety',
  '1-john-4-19': 'love-relationships',
  'matthew-5-14-16': 'faith-gratitude',
  '2-corinthians-5-17': 'comfort-healing',
  'psalm-34-18': 'comfort-healing',
  'ephesians-3-20': 'faith-gratitude',
  'philippians-4-6-7': 'peace-anxiety',
  'psalm-27-4': 'peace-anxiety',
  'colossians-3-23': 'wisdom-work',
  'psalm-55-22': 'peace-anxiety',
  'hebrews-12-1-2': 'strength-hope',
  'psalm-118-24': 'faith-gratitude',
  'mark-11-24': 'faith-gratitude',
  'isaiah-41-10': 'strength-hope',
  'psalm-119-105': 'wisdom-work',
  '2-corinthians-12-9': 'comfort-healing',
};
