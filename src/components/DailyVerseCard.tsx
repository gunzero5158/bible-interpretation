'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import type { LocalizedVerseView } from '@/lib/verses/types';
import {
  getFeaturedDailyIndexByUTCDate,
  getFeaturedVerseByIndex,
} from '@/lib/verses/featured';
import { stripMarkdownToPlainText } from '@/lib/markdown';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ManuscriptCorners } from '@/components/SacredOrnaments';
import { ScriptureMarkdown } from '@/components/ScriptureMarkdown';
import { ShareCardDialog } from '@/components/ShareCardDialog';
import { SupportInlinePrompt } from '@/components/SupportDialog';
import {
  BookOpen,
  Check,
  Copy,
  ImageIcon,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const SEEN_STORAGE_KEY = 'lampofword_seen_verse_ids_v1';

function readSeenIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

function writeSeenIds(ids: string[]) {
  if (typeof window === 'undefined') return;
  try {
    // Keep a generous cap well above treasury size
    window.localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(ids.slice(-1000)));
  } catch {
    // Ignore storage quota errors
  }
}

export function DailyVerseCard() {
  const { t, language } = useTranslation();
  const [initialIndex] = useState<number>(() => getFeaturedDailyIndexByUTCDate());
  const [verse, setVerse] = useState<LocalizedVerseView>(
    () => getFeaturedVerseByIndex(initialIndex, 'zh-CN').verse
  );
  const [isCustomDrawn, setIsCustomDrawn] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const lastLangRef = useRef(language);
  const verseIdRef = useRef(verse.id);

  // Keep verseIdRef in sync and record shown verses so "Another Verse" will not repeat them.
  useEffect(() => {
    verseIdRef.current = verse.id;
    const seen = readSeenIds();
    if (!seen.includes(verse.id)) {
      writeSeenIds([...seen, verse.id]);
    }
  }, [verse.id]);

  // Keep the currently displayed verse localized when the user switches languages.
  useEffect(() => {
    if (lastLangRef.current === language) return;
    lastLangRef.current = language;

    if (!isCustomDrawn) {
      setVerse(getFeaturedVerseByIndex(initialIndex, language).verse);
      return;
    }

    const controller = new AbortController();
    fetch('/api/verses/random', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: verseIdRef.current, lang: language }),
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.verse) {
          setVerse(data.verse);
        }
      })
      .catch(() => {
        // Ignore abort or transient error
      });

    return () => controller.abort();
  }, [language, isCustomDrawn, initialIndex]);

  // On initial client hydration, align with stored language preference if non-zh-CN.
  useEffect(() => {
    if (!isCustomDrawn && language !== 'zh-CN') {
      setVerse(getFeaturedVerseByIndex(initialIndex, language).verse);
    }
  }, [initialIndex, isCustomDrawn, language]);

  const handleAnotherVerse = useCallback(async () => {
    if (isDrawing) return;
    setIsDrawing(true);
    try {
      const seen = readSeenIds();
      const response = await fetch('/api/verses/random', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang: language,
          excludeIds: seen,
          currentId: verse.id,
        }),
      });
      if (!response.ok) throw new Error('Failed to draw verse');
      const data = await response.json();
      if (data?.verse) {
        setVerse(data.verse);
        setIsCustomDrawn(true);
        if (data.cycleReset) {
          writeSeenIds([data.verse.id]);
        } else {
          const nextSeen = seen.includes(data.verse.id)
            ? seen
            : [...seen, data.verse.id];
          writeSeenIds(nextSeen);
        }
      }
    } catch {
      toast.error(t('error'));
    } finally {
      setIsDrawing(false);
    }
  }, [isDrawing, language, verse.id, t]);

  const handleCopy = async () => {
    const cleanReflection = stripMarkdownToPlainText(verse.reflection);
    const text = `“${verse.text}”\n— ${verse.ref}\n\n${cleanReflection}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success(t('copySuccess'));
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Card className="relative overflow-hidden bg-card/95 parchment-surface manuscript-frame border-gold/40 rounded-2xl">
        <ManuscriptCorners />

        {/* Liturgical Header Strip */}
        <div className="bg-secondary/65 dark:bg-secondary/45 px-6 md:px-8 py-4 border-b border-gold/25">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-primary/12 text-primary">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="font-display text-xl font-bold text-foreground tracking-wide">
                    {t('todaysVerse')}
                  </h2>
                  {verse.theme && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-ui font-medium bg-crimson/12 text-crimson border border-crimson/25">
                      {verse.theme}
                    </span>
                  )}
                </div>
                <p className="font-ui text-xs text-muted-foreground">{t('refreshDaily')}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAnotherVerse}
                disabled={isDrawing}
                className="gap-1.5 font-ui text-xs border-gold/35 bg-card/70 hover:bg-accent"
              >
                <Shuffle
                  className={cn('h-3.5 w-3.5 text-primary', isDrawing && 'animate-spin')}
                  aria-hidden="true"
                />
                <span>{t('anotherVerse')}</span>
              </Button>
            </div>
          </div>
        </div>

        <CardContent className="p-6 md:p-10 space-y-8">
          {/* Illuminated Scripture Quote */}
          <blockquote className="relative px-2 md:px-6 py-2">
            <p className="scripture-dropcap text-xl md:text-2xl leading-[1.75] text-foreground font-medium tracking-wide">
              {verse.text}
            </p>
            <footer className="mt-5 flex items-center justify-between flex-wrap gap-3 pt-2">
              <Link
                href={`/verses/${verse.id}`}
                className="not-italic inline-flex items-center gap-2 text-sm md:text-base font-semibold text-primary hover:underline underline-offset-4 tracking-wide"
              >
                <span className="h-px w-6 bg-gold/70" aria-hidden="true" />
                <cite className="not-italic">{verse.ref}</cite>
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="gap-1.5 font-ui text-xs text-muted-foreground hover:text-foreground"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? t('copySuccess') : t('copyText')}</span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShareOpen(true)}
                  className="gap-1.5 font-ui text-xs border-gold/35"
                >
                  <ImageIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{t('createShareCard')}</span>
                </Button>

                <Link href={`/interpret?verse=${encodeURIComponent(verse.ref)}`}>
                  <Button type="button" size="sm" className="gap-1.5 font-ui text-xs">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('deepInterpret')}</span>
                  </Button>
                </Link>
              </div>
            </footer>
          </blockquote>

          {/* Instant Curated Reflection Section (Zero AI Tokens) */}
          <div className="border-t border-gold/25 pt-6">
            <h3 className="font-ui text-xs uppercase tracking-[0.14em] text-muted-foreground mb-3 flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{t('interpretation')}</span>
            </h3>

            <ScriptureMarkdown content={verse.reflection} />

            <SupportInlinePrompt className="mt-4 border-t border-gold/20 pt-3" />
          </div>
        </CardContent>
      </Card>

      <ShareCardDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        title={verse.ref}
        bodyText={verse.text}
        excerpt={verse.reflection}
      />
    </>
  );
}
