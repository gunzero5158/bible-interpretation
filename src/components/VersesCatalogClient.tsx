'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import {
  VERSE_CATEGORIES,
  type LocalizedVerseSummary,
  type VerseCategory,
} from '@/lib/verses/types';
import {
  GothicArchDivider,
  RoseWindowBackdrop,
} from '@/components/SacredOrnaments';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ArrowRight,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getVerseDetailHref } from '@/lib/api';
import { triggerLightHaptic } from '@/lib/native';

const PAGE_SIZE = 18;

interface VersesCatalogClientProps {
  summaries: LocalizedVerseSummary[];
}

function buildPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  if (current > 3) pages.push('ellipsis');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (current < total - 2) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function VersesCatalogClient({ summaries }: VersesCatalogClientProps) {
  const { t, language } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<'all' | VerseCategory>('all');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const listTopRef = useRef<HTMLDivElement | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: summaries.length };
    for (const item of summaries) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [summaries]);

  const categoryLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of VERSE_CATEGORIES) {
      map[cat.id] = cat.label[language] || cat.label['zh-CN'];
    }
    return map;
  }, [language]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return summaries
      .filter((entry) => selectedCategory === 'all' || entry.category === selectedCategory)
      .map((entry) => ({
        id: entry.id,
        category: entry.category,
        categoryLabel: categoryLabelMap[entry.category] || '',
        ref: entry.ref[language] || entry.ref['zh-CN'],
        text: entry.text[language] || entry.text['zh-CN'],
        theme: entry.theme[language] || entry.theme['zh-CN'],
      }))
      .filter((item) => {
        if (!q) return true;
        return (
          item.ref.toLowerCase().includes(q) ||
          item.text.toLowerCase().includes(q) ||
          item.theme.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q)
        );
      });
  }, [summaries, selectedCategory, language, query, categoryLabelMap]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, safePage]);

  const handleCategoryChange = (cat: 'all' | VerseCategory) => {
    void triggerLightHaptic();
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    void triggerLightHaptic();
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(next);
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const pageSummaryText = t('versesPageInfo')
    .replace('{total}', String(filteredItems.length))
    .replace('{page}', String(safePage))
    .replace('{pages}', String(totalPages));

  const pageNumbers = buildPageNumbers(safePage, totalPages);

  return (
    <div className="flex-1">
      <section className="relative overflow-hidden sanctuary-hero-bg text-sanctuary-foreground py-7 md:py-16 transition-colors duration-300">
        <RoseWindowBackdrop className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[320px] md:h-[380px] md:w-[380px] text-sanctuary-accent/40 dark:text-gold/60 opacity-75 dark:opacity-45 transition-colors duration-300" />
        <div className="container relative mx-auto px-4 text-center space-y-2.5 md:space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 dark:border-gold/40 bg-card/70 dark:bg-gold/10 px-3.5 py-1 text-xs font-ui tracking-wider text-sanctuary-accent dark:text-gold shadow-xs">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('versesInstantNote')}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold tracking-wide text-sanctuary-foreground">
            {t('versesTitle')}
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-sanctuary-muted max-w-2xl mx-auto leading-relaxed">
            {t('versesDesc')}
          </p>
        </div>
      </section>

      <section
        ref={listTopRef}
        className="container mx-auto px-4 py-6 md:py-12 max-w-5xl space-y-5 md:space-y-6 scroll-mt-16 md:scroll-mt-20"
      >
        {/* Search Input */}
        <div className="max-w-xl mx-auto relative">
          <Search
            className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={t('versesSearchPlaceholder')}
            className="pl-10 h-11 text-base sm:text-sm bg-card border-gold/35 focus-visible:ring-primary/40 rounded-xl"
          />
        </div>

        {/* Category Filter Tabs (Horizontal scrollable strip with soft right fade on phones) */}
        <div
          className="flex flex-nowrap sm:flex-wrap items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pr-10 pb-1 sm:mx-0 sm:px-0 sm:pr-0 sm:pb-0 [mask-image:linear-gradient(to_right,black_88%,transparent)] sm:[mask-image:none]"
          role="tablist"
          aria-label="Scripture categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={cn(
              'shrink-0 inline-flex items-center gap-1.5 rounded-full h-9 px-3.5 text-xs font-ui font-medium border transition-all cursor-pointer active:scale-95',
              selectedCategory === 'all'
                ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                : 'bg-card/80 text-muted-foreground border-gold/30 hover:border-gold/65 hover:text-foreground'
            )}
          >
            <span>{t('versesAllCategory')}</span>
            <span className="opacity-80 tabular-nums">{categoryCounts.all || 0}</span>
          </button>

          {VERSE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const label = cat.label[language] || cat.label['zh-CN'];
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                  'shrink-0 inline-flex items-center gap-1.5 rounded-full h-9 px-3.5 text-xs font-ui font-medium border transition-all cursor-pointer active:scale-95',
                  active
                    ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                    : 'bg-card/80 text-muted-foreground border-gold/30 hover:border-gold/65 hover:text-foreground'
                )}
              >
                <span>{label}</span>
                <span className="opacity-80 tabular-nums">{categoryCounts[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>

        <GothicArchDivider className="max-w-sm mx-auto" />

        {/* Summary Count Bar */}
        {filteredItems.length > 0 && (
          <div className="flex items-center justify-between text-xs font-ui text-muted-foreground px-1">
            <span>{pageSummaryText}</span>
            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  className="h-7 px-2.5 text-xs border-gold/35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline ml-0.5">{t('versesPrevPage')}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  className="h-7 px-2.5 text-xs border-gold/35"
                >
                  <span className="hidden sm:inline mr-0.5">{t('versesNextPage')}</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            )}
          </div>
        )}

        {filteredItems.length === 0 ? (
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
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {paginatedItems.map((item) => (
                <Link key={item.id} href={getVerseDetailHref(item.id)} className="group block h-full">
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
                      <div className="pt-2 border-t border-gold/15 flex items-center justify-between text-xs font-ui">
                        <span className="text-muted-foreground text-[11px]">
                          {item.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-primary">
                          <span>{t('versesReadMore')}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Bottom Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="pt-4 flex flex-wrap items-center justify-center gap-1.5"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  className="gap-1 font-ui text-xs border-gold/35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('versesPrevPage')}</span>
                </Button>

                {pageNumbers.map((p, idx) =>
                  p === 'ellipsis' ? (
                    <span
                      key={`el-${idx}`}
                      className="px-2 text-xs text-muted-foreground select-none"
                    >
                      …
                    </span>
                  ) : (
                    <Button
                      key={p}
                      type="button"
                      variant={p === safePage ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handlePageChange(p)}
                      aria-current={p === safePage ? 'page' : undefined}
                      className={cn(
                        'min-w-8 px-2.5 font-ui text-xs tabular-nums',
                        p !== safePage && 'border-gold/35'
                      )}
                    >
                      {p}
                    </Button>
                  )
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  className="gap-1 font-ui text-xs border-gold/35"
                >
                  <span>{t('versesNextPage')}</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
}
