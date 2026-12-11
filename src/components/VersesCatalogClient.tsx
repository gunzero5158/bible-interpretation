'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import { DAILY_VERSES } from '@/lib/verses';
import {
  GothicArchDivider,
  RoseWindowBackdrop,
} from '@/components/SacredOrnaments';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowRight, BookMarked, Search, Sparkles } from 'lucide-react';

export function VersesCatalogClient() {
  const { t, language } = useTranslation();
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DAILY_VERSES.map((entry) => ({
      id: entry.id,
      ref: entry.ref[language] || entry.ref['zh-CN'],
      text: entry.text[language] || entry.text['zh-CN'],
      theme: entry.theme[language] || entry.theme['zh-CN'],
    })).filter((item) => {
      if (!q) return true;
      return (
        item.ref.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q) ||
        item.theme.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [language, query]);

  return (
    <div className="flex-1">
      <section className="relative overflow-hidden sanctuary-hero-bg text-sanctuary-foreground py-12 md:py-16 transition-colors duration-300">
        <RoseWindowBackdrop className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] text-sanctuary-accent/40 dark:text-gold/60 opacity-75 dark:opacity-45 transition-colors duration-300" />
        <div className="container relative mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 dark:border-gold/40 bg-card/70 dark:bg-gold/10 px-4 py-1 text-xs font-ui tracking-wider text-sanctuary-accent dark:text-gold shadow-xs">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('versesInstantNote')}</span>
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-wide text-sanctuary-foreground">
            {t('versesTitle')}
          </h1>
          <p className="text-sm md:text-base text-sanctuary-muted max-w-2xl mx-auto leading-relaxed">
            {t('versesDesc')}
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12 max-w-5xl space-y-8">
        <div className="max-w-xl mx-auto relative">
          <Search
            className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('versesSearchPlaceholder')}
            className="pl-10 h-11 bg-card border-gold/35 focus-visible:ring-primary/40"
          />
        </div>

        <GothicArchDivider className="max-w-sm mx-auto" />

        {items.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <p className="text-sm text-muted-foreground">{t('versesEmptySearch')}</p>
            <Link
              href="/interpret"
              className="inline-flex items-center gap-1.5 text-sm font-ui font-medium text-primary hover:underline"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{t('interpret')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => (
              <Link key={item.id} href={`/verses/${item.id}`} className="group block h-full">
                <Card className="h-full bg-card/95 parchment-surface border-gold/30 hover:border-gold/70 hover:shadow-md transition-all rounded-2xl">
                  <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {item.ref}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-ui font-medium text-primary shrink-0">
                          {item.theme}
                        </span>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed line-clamp-3">
                        “{item.text}”
                      </p>
                    </div>
                    <div className="pt-2 border-t border-gold/15 flex items-center justify-between text-xs font-ui text-primary">
                      <span>{t('versesReadMore')}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
