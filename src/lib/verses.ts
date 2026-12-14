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
import { PEACE_ANXIETY_VERSES_2 } from './verses/peace-anxiety-2';
import { COMFORT_HEALING_VERSES } from './verses/comfort-healing';
import { COMFORT_HEALING_VERSES_2 } from './verses/comfort-healing-2';
import { STRENGTH_HOPE_VERSES } from './verses/strength-hope';
import { STRENGTH_HOPE_VERSES_2 } from './verses/strength-hope-2';
import { WISDOM_WORK_VERSES } from './verses/wisdom-work';
import { WISDOM_WORK_VERSES_2 } from './verses/wisdom-work-2';
import { LOVE_RELATIONSHIPS_VERSES } from './verses/love-relationships';
import { LOVE_RELATIONSHIPS_VERSES_2 } from './verses/love-relationships-2';
import { FAITH_GRATITUDE_VERSES } from './verses/faith-gratitude';
import { FAITH_GRATITUDE_VERSES_2 } from './verses/faith-gratitude-2';
import { MORNING_EVENING_VERSES } from './verses/morning-evening';
import { MORNING_EVENING_VERSES_2 } from './verses/morning-evening-2';
import { FAMILY_PARENTING_VERSES } from './verses/family-parenting';
import { FAMILY_PARENTING_VERSES_2 } from './verses/family-parenting-2';
import { GROWTH_CHARACTER_VERSES } from './verses/growth-character';
import { GROWTH_CHARACTER_VERSES_2 } from './verses/growth-character-2';
import { TRIALS_RENEWAL_VERSES } from './verses/trials-renewal';
import { TRIALS_RENEWAL_VERSES_2 } from './verses/trials-renewal-2';
import { JESUS_GOSPEL_VERSES } from './verses/jesus-gospel';
import { JESUS_GOSPEL_VERSES_2 } from './verses/jesus-gospel-2';
import { PSALMS_PROVERBS_VERSES } from './verses/psalms-proverbs';
import { PSALMS_PROVERBS_VERSES_2 } from './verses/psalms-proverbs-2';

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
 * Complete 754-passage Scripture treasury across 12 life & devotional themes
 * using public-domain classic translations (CUV, KJV, Kogoyaku 1955, Korean Revised).
 */
export const DAILY_VERSES: LocalizedVerseEntry[] = [
  ...FEATURED_VERSES,
  ...PEACE_ANXIETY_VERSES,
  ...COMFORT_HEALING_VERSES,
  ...STRENGTH_HOPE_VERSES,
  ...WISDOM_WORK_VERSES,
  ...LOVE_RELATIONSHIPS_VERSES,
  ...FAITH_GRATITUDE_VERSES,
  ...MORNING_EVENING_VERSES,
  ...FAMILY_PARENTING_VERSES,
  ...GROWTH_CHARACTER_VERSES,
  ...TRIALS_RENEWAL_VERSES,
  ...JESUS_GOSPEL_VERSES,
  ...PSALMS_PROVERBS_VERSES,
  ...PEACE_ANXIETY_VERSES_2,
  ...COMFORT_HEALING_VERSES_2,
  ...STRENGTH_HOPE_VERSES_2,
  ...WISDOM_WORK_VERSES_2,
  ...LOVE_RELATIONSHIPS_VERSES_2,
  ...FAITH_GRATITUDE_VERSES_2,
  ...MORNING_EVENING_VERSES_2,
  ...FAMILY_PARENTING_VERSES_2,
  ...GROWTH_CHARACTER_VERSES_2,
  ...TRIALS_RENEWAL_VERSES_2,
  ...JESUS_GOSPEL_VERSES_2,
  ...PSALMS_PROVERBS_VERSES_2,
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
