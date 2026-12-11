import type { Language } from '@/lib/i18n';
import {
  VERSE_CATEGORIES,
  type LocalizedVerseEntry,
  type LocalizedVerseSummary,
  type LocalizedVerseView,
  type VerseCategory,
  type VerseCategoryMeta,
} from './verses/types';
import { FEATURED_VERSES } from './verses/featured';
import { PEACE_ANXIETY_VERSES } from './verses/peace-anxiety';
import { COMFORT_HEALING_VERSES } from './verses/comfort-healing';
import { STRENGTH_HOPE_VERSES } from './verses/strength-hope';
import { WISDOM_WORK_VERSES } from './verses/wisdom-work';
import { LOVE_RELATIONSHIPS_VERSES } from './verses/love-relationships';
import { FAITH_GRATITUDE_VERSES } from './verses/faith-gratitude';

export {
  VERSE_CATEGORIES,
  FEATURED_VERSES,
  type LocalizedVerseEntry,
  type LocalizedVerseSummary,
  type LocalizedVerseView,
  type VerseCategory,
  type VerseCategoryMeta,
};

/**
 * Complete 214-passage Scripture treasury using public-domain classic translations
 * (Chinese Union Version, KJV, Japanese Kogoyaku 1955, Korean Revised Version).
 */
export const DAILY_VERSES: LocalizedVerseEntry[] = [
  ...FEATURED_VERSES,
  ...PEACE_ANXIETY_VERSES,
  ...COMFORT_HEALING_VERSES,
  ...STRENGTH_HOPE_VERSES,
  ...WISDOM_WORK_VERSES,
  ...LOVE_RELATIONSHIPS_VERSES,
  ...FAITH_GRATITUDE_VERSES,
];

export const DAILY_VERSE_COUNT = DAILY_VERSES.length;

export function getAllVerseIds(): string[] {
  return DAILY_VERSES.map((entry) => entry.id);
}

export function getVerseEntryById(
  id: string
): { index: number; entry: LocalizedVerseEntry } | null {
  const index = DAILY_VERSES.findIndex((entry) => entry.id === id);
  if (index === -1) return null;
  return { index, entry: DAILY_VERSES[index] };
}

/**
 * Lightweight metadata summaries (excluding long multi-language reflections)
 * for fast client-side category filtering and pagination on /verses.
 */
export function getVerseSummaries(): LocalizedVerseSummary[] {
  return DAILY_VERSES.map((entry) => ({
    id: entry.id,
    category: entry.category ?? 'faith-gratitude',
    ref: entry.ref,
    text: entry.text,
    theme: entry.theme,
  }));
}

export function getVerseByIndex(
  index: number,
  lang: Language
): { index: number; verse: LocalizedVerseView } {
  const safeLang: Language = DAILY_VERSES[0].ref[lang] ? lang : 'zh-CN';
  const normalizedIndex =
    ((index % DAILY_VERSES.length) + DAILY_VERSES.length) % DAILY_VERSES.length;
  const entry = DAILY_VERSES[normalizedIndex];

  return {
    index: normalizedIndex,
    verse: {
      id: entry.id,
      category: entry.category ?? 'faith-gratitude',
      ref: entry.ref[safeLang],
      text: entry.text[safeLang],
      theme: entry.theme[safeLang],
      reflection: entry.reflection[safeLang],
    },
  };
}

export function getDailyVerseIndexByUTCDate(): number {
  const now = new Date();
  const startOfUtcYear = Date.UTC(now.getUTCFullYear(), 0, 0);
  const todayUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );
  const dayOfYear = Math.floor((todayUtc - startOfUtcYear) / 86400000);
  return ((dayOfYear % DAILY_VERSES.length) + DAILY_VERSES.length) % DAILY_VERSES.length;
}

export function getDailyVerseByDate(
  lang: Language
): { index: number; verse: LocalizedVerseView } {
  return getVerseByIndex(getDailyVerseIndexByUTCDate(), lang);
}

export function getRandomVerseIndex(excludeIndex?: number): number {
  if (DAILY_VERSES.length <= 1) return 0;
  let candidate = Math.floor(Math.random() * DAILY_VERSES.length);
  if (excludeIndex !== undefined && candidate === excludeIndex) {
    candidate = (candidate + 1) % DAILY_VERSES.length;
  }
  return candidate;
}
