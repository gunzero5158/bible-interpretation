'use client';

import { useState, useEffect, useCallback } from 'react';
import { translations, type Language } from '@/lib/i18n';

const languageNames: Record<Language, string> = {
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  'en': 'English',
  'ja': '日本語',
  'ko': '한국어',
};

function detectLanguage(): Language {
  if (typeof window === 'undefined') return 'zh-CN';

  const browserLang = navigator.language;

  if (browserLang.startsWith('zh')) {
    return browserLang === 'zh-TW' || browserLang === 'zh-HK' ? 'zh-TW' : 'zh-CN';
  }
  if (browserLang.startsWith('ja')) return 'ja';
  if (browserLang.startsWith('ko')) return 'ko';
  return 'en';
}

export function useI18n() {
  const [language, setLanguage] = useState<Language>('zh-CN');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLang = localStorage.getItem('bible-app-language') as Language | null;
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang);
      document.documentElement.lang = savedLang;
    } else {
      const detected = detectLanguage();
      setLanguage(detected);
      localStorage.setItem('bible-app-language', detected);
      document.documentElement.lang = detected;
    }
  }, []);

  const changeLanguage = useCallback((lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('bible-app-language', lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, []);

  const t = useCallback(
    (key: string): string => {
      const trans = translations[language];
      const keys = key.split('.');
      let value: unknown = trans;

      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = (value as Record<string, unknown>)[k];
        } else {
          return key;
        }
      }

      return typeof value === 'string' ? value : key;
    },
    [language]
  );

  return {
    language,
    setLanguage: changeLanguage,
    t,
    mounted,
    languages: Object.entries(languageNames) as [Language, string][],
  };
}
