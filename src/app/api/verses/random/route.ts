import { NextRequest, NextResponse } from 'next/server';
import type { Language } from '@/lib/i18n';
import { DAILY_VERSES, getVerseEntryById } from '@/lib/verses';
import { getCorsHeaders, handleCorsPreflight } from '@/lib/cors';

export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight(request);
}

function normalizeLanguage(raw: unknown): Language {
  if (raw === 'zh-TW' || raw === 'en' || raw === 'ja' || raw === 'ko') {
    return raw;
  }
  return 'zh-CN';
}

function serializeEntry(entry: (typeof DAILY_VERSES)[number], lang: Language) {
  return {
    id: entry.id,
    category: entry.category ?? 'faith-gratitude',
    ref: entry.ref[lang] || entry.ref['zh-CN'],
    text: entry.text[lang] || entry.text['zh-CN'],
    theme: entry.theme[lang] || entry.theme['zh-CN'],
    reflection: entry.reflection[lang] || entry.reflection['zh-CN'],
  };
}

/**
 * Pure local zero-token endpoint for drawing an unseen random passage
 * across the entire Scripture treasury without bloating the client bundle.
 */
export async function POST(request: NextRequest) {
  const corsHeaders = getCorsHeaders(request);
  try {
    const body = await request.json().catch(() => ({}));
    const lang = normalizeLanguage(body?.lang);
    const requestedId = typeof body?.id === 'string' ? body.id.trim() : '';

    // Language switch on an already-displayed verse: return that exact verse in the new language.
    if (requestedId) {
      const found = getVerseEntryById(requestedId);
      if (found) {
        return NextResponse.json(
          {
            verse: serializeEntry(found.entry, lang),
            total: DAILY_VERSES.length,
            cycleReset: false,
          },
          { headers: { ...corsHeaders, 'Cache-Control': 'no-store' } }
        );
      }
    }

    const excludeList: string[] = Array.isArray(body?.excludeIds)
      ? body.excludeIds.filter((x: unknown): x is string => typeof x === 'string')
      : [];
    const currentId = typeof body?.currentId === 'string' ? body.currentId : '';

    const excluded = new Set(excludeList);
    if (currentId) excluded.add(currentId);

    let pool = DAILY_VERSES.filter((entry) => !excluded.has(entry.id));
    let cycleReset = false;

    // Once the reader has enjoyed every passage in the treasury, start a fresh cycle.
    if (pool.length === 0) {
      cycleReset = true;
      pool = DAILY_VERSES.filter((entry) => entry.id !== currentId);
      if (pool.length === 0) pool = DAILY_VERSES;
    }

    const chosen = pool[Math.floor(Math.random() * pool.length)];

    return NextResponse.json(
      {
        verse: serializeEntry(chosen, lang),
        total: DAILY_VERSES.length,
        remainingUnseen: Math.max(0, pool.length - 1),
        cycleReset,
      },
      { headers: { ...corsHeaders, 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Random verse API error:', error);
    return NextResponse.json(
      { error: 'Failed to load verse' },
      { status: 500, headers: corsHeaders }
    );
  }
}
