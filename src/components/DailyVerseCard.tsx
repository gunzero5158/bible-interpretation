'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { BookOpen, RefreshCw, Quote, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DailyVerseData {
  ref: string;
  text: string;
}

export function DailyVerseCard() {
  const { t, language, mounted } = useTranslation();
  const [verse, setVerse] = useState<DailyVerseData | null>(null);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDailyVerse = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setContent('');

    try {
      const response = await fetch(`/api/daily-verse?lang=${language}`, {
        headers: {
          'Content-Type': 'text/event-stream',
        },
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
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.verse) {
                setVerse(data.verse);
              }
              if (data.content) {
                setContent((prev) => prev + data.content);
              }
              if (data.done) {
                setIsLoading(false);
              }
            } catch {
              // Ignore parse errors for incomplete data
            }
          }
        }
      }
    } catch (err) {
      setError(t('error'));
      setIsLoading(false);
    }
  }, [language, t]);

  useEffect(() => {
    if (mounted) {
      fetchDailyVerse();
    }
  }, [mounted, fetchDailyVerse]);

  const handleRefresh = () => {
    fetchDailyVerse();
  };

  return (
    <Card className="overflow-hidden bg-gradient-to-b from-card to-card/80 border-primary/20 shadow-lg">
      <div className="bg-primary/5 px-6 py-4 border-b border-border/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {t('todaysVerse')}
              </h2>
              <p className="text-xs text-muted-foreground">{t('refreshDaily')}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            disabled={isLoading}
            className="text-primary/70 hover:text-primary"
          >
            <RefreshCw className={cn('h-4 w-4', isLoading && 'animate-spin')} />
          </Button>
        </div>
      </div>

      <CardContent className="p-6 space-y-6">
        {error ? (
          <div className="text-center py-8">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={handleRefresh} variant="outline" size="sm">
              {t('tryAgain')}
            </Button>
          </div>
        ) : isLoading && !verse ? (
          <div className="flex items-center justify-center py-12">
            <Spinner size="lg" className="text-primary" />
          </div>
        ) : verse ? (
          <>
            <div className="relative">
              <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
              <blockquote className="pl-6 space-y-4">
                <p className="text-lg md:text-xl leading-relaxed text-foreground/90 font-medium">
                  {verse.text}
                </p>
                <footer className="text-sm text-primary font-medium not-italic">
                  {verse.ref}
                </footer>
              </blockquote>
            </div>

            <div className="border-t border-border/30 pt-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {t('interpretation')}
              </h3>
              {isLoading && !content ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="h-4 w-4 rounded-full bg-primary/30 animate-pulse" />
                  <div className="h-4 w-4 rounded-full bg-primary/20 animate-pulse delay-75" />
                  <div className="h-4 w-4 rounded-full bg-primary/10 animate-pulse delay-150" />
                </div>
              ) : (
                <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed">
                  {content}
                  {isLoading && <span className="animate-pulse">|</span>}
                </div>
              )}
            </div>
          </>
        ) : null}
      </CardContent>
    </Card>
  );
}
