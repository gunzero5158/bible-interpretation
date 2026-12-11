'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { ManuscriptCorners } from '@/components/SacredOrnaments';
import { ScriptureMarkdown } from '@/components/ScriptureMarkdown';
import { ShareCardDialog } from '@/components/ShareCardDialog';
import { SupportInlinePrompt } from '@/components/SupportDialog';
import {
  BookOpen,
  Check,
  Copy,
  ImageIcon,
  Info,
  RefreshCw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { stripMarkdownToPlainText } from '@/lib/markdown';

interface DailyVerseData {
  id: string;
  ref: string;
  text: string;
  theme?: string;
}

export function DailyVerseCard() {
  const { t, language, mounted } = useTranslation();
  const [verse, setVerse] = useState<DailyVerseData | null>(null);
  const [verseIndex, setVerseIndex] = useState<number | null>(null);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const fetchDailyVerse = useCallback(
    async (options?: { random?: boolean; index?: number | null }) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError(null);
      setContent('');
      setIsDemoMode(false);

      const params = new URLSearchParams({ lang: language });
      if (options?.random) {
        params.set('random', '1');
        if (options.index !== null && options.index !== undefined) {
          params.set('exclude', String(options.index));
        }
      } else if (options?.index !== null && options?.index !== undefined) {
        params.set('index', String(options.index));
      }

      try {
        const response = await fetch(`/api/daily-verse?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Failed to fetch daily verse');
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error('No reader available');

        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            try {
              const data = JSON.parse(line.slice(6));
              if (data.verse) {
                setVerse(data.verse);
              }
              if (typeof data.index === 'number') {
                setVerseIndex(data.index);
              }
              if (data.content) {
                setContent((prev) => prev + data.content);
              }
              if (data.mode === 'demo') {
                setIsDemoMode(true);
              }
              if (data.error) {
                setError(t('error'));
              }
              if (data.done) {
                setIsLoading(false);
              }
            } catch {
              // Ignore incomplete SSE chunks
            }
          }
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(t('error'));
        setIsLoading(false);
      }
    },
    [language, t]
  );

  useEffect(() => {
    if (mounted) {
      fetchDailyVerse({ index: verseIndex });
    }
    return () => {
      abortRef.current?.abort();
    };
    // Intentionally re-fetch in the new language while keeping current verse index if chosen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, language]);

  const handleRefresh = () => {
    fetchDailyVerse({ index: verseIndex });
  };

  const handleAnotherVerse = () => {
    fetchDailyVerse({ random: true, index: verseIndex });
  };

  const handleCopy = async () => {
    if (!verse) return;
    const cleanReflection = stripMarkdownToPlainText(content);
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
                  {verse?.theme && (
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
                disabled={isLoading}
                className="gap-1.5 font-ui text-xs border-gold/35 bg-card/70 hover:bg-accent"
              >
                <Shuffle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{t('anotherVerse')}</span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleRefresh}
                disabled={isLoading}
                aria-label={t('tryAgain')}
                className="text-primary/80 hover:text-primary"
              >
                <RefreshCw className={cn('h-4 w-4', isLoading && 'animate-spin')} />
              </Button>
            </div>
          </div>
        </div>

        <CardContent className="p-6 md:p-10 space-y-8">
          {error ? (
            <div className="text-center py-8">
              <p className="text-destructive mb-4 font-ui text-sm">{error}</p>
              <Button onClick={handleRefresh} variant="outline" size="sm" className="font-ui">
                {t('tryAgain')}
              </Button>
            </div>
          ) : isLoading && !verse ? (
            <div className="flex items-center justify-center py-14">
              <Spinner size="lg" className="text-primary" />
            </div>
          ) : verse ? (
            <>
              {/* Illuminated Scripture Quote */}
              <blockquote className="relative px-2 md:px-6 py-2">
                <p className="scripture-dropcap text-xl md:text-2xl leading-[1.75] text-foreground font-medium tracking-wide">
                  {verse.text}
                </p>
                <footer className="mt-5 flex items-center justify-between flex-wrap gap-3 pt-2">
                  <cite className="not-italic inline-flex items-center gap-2 text-sm md:text-base font-semibold text-primary tracking-wide">
                    <span className="h-px w-6 bg-gold/70" aria-hidden="true" />
                    <span>{verse.ref}</span>
                  </cite>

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
                      <Button
                        type="button"
                        size="sm"
                        className="gap-1.5 font-ui text-xs"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('deepInterpret')}</span>
                      </Button>
                    </Link>
                  </div>
                </footer>
              </blockquote>

              {/* Reflection Section */}
              <div className="border-t border-gold/25 pt-6">
                <h3 className="font-ui text-xs uppercase tracking-[0.14em] text-muted-foreground mb-3 flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{t('interpretation')}</span>
                </h3>

                {isLoading && !content ? (
                  <div className="flex items-center gap-2 py-2 text-muted-foreground">
                    <Spinner size="sm" className="text-primary" />
                    <span className="font-ui text-xs">{t('loading')}</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <ScriptureMarkdown content={content} />
                    {isLoading && (
                      <span
                        aria-hidden="true"
                        className="inline-block h-4 w-0.5 bg-primary animate-pulse align-middle"
                      />
                    )}
                  </div>
                )}

                {isDemoMode && !isLoading && (
                  <div className="mt-5 flex items-start gap-2 rounded-lg border border-gold/25 bg-secondary/40 px-3.5 py-2.5 text-xs font-ui text-muted-foreground">
                    <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t('demoModeNotice')}</span>
                  </div>
                )}

                {!isLoading && content && (
                  <SupportInlinePrompt className="mt-4 border-t border-gold/20 pt-3" />
                )}
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>

      {verse && (
        <ShareCardDialog
          open={shareOpen}
          onOpenChange={setShareOpen}
          title={verse.ref}
          bodyText={verse.text}
          excerpt={content}
        />
      )}
    </>
  );
}
