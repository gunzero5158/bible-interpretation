'use client';

import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import { DailyVerseCard } from '@/components/DailyVerseCard';
import { isMobileExportBuild } from '@/lib/api';
import {
  GothicArchDivider,
  ManuscriptCorners,
  RoseWindowBackdrop,
  SacredCrossEmblem,
} from '@/components/SacredOrnaments';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, BookOpen, Download, MessageCircle, Smartphone, Sparkles } from 'lucide-react';

export default function HomePage() {
  const { t } = useTranslation();

  const quoteParts = t('footerVerse').split('—');
  const quoteBody = quoteParts[0]?.trim() || t('footerVerse');
  const quoteCite = quoteParts[1]?.trim() || '';

  return (
    <div className="flex-1">
      {/* Sanctuary Stained-Glass Hero Section */}
      <section className="relative overflow-hidden sanctuary-hero-bg text-sanctuary-foreground pb-16 pt-7 md:pt-20 md:pb-28 transition-colors duration-300">
        <RoseWindowBackdrop className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] md:h-[580px] md:w-[580px] text-sanctuary-accent/45 dark:text-gold/65 opacity-80 dark:opacity-55 transition-colors duration-300" />

        <div className="container relative mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-3.5 md:space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 md:px-4 md:py-1.5 rounded-full border border-sanctuary-accent/35 bg-sanctuary-accent/10 text-sanctuary-accent text-xs md:text-sm font-ui tracking-wide">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('dailyScriptureDesc')}</span>
            </div>

            <div className="flex justify-center">
              <div className="flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-full border border-sanctuary-accent/40 bg-sanctuary-accent/10 text-sanctuary-accent shadow-xs">
                <SacredCrossEmblem className="h-5.5 w-5.5 md:h-7 md:w-7" />
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold tracking-wide text-sanctuary-foreground leading-tight">
              {t('siteName')}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-sanctuary-muted max-w-2xl mx-auto leading-relaxed">
              {t('footerText')}
            </p>
          </div>
        </div>
      </section>

      {/* Daily Verse Manuscript Card */}
      <section className="container mx-auto px-3 sm:px-4 -mt-10 md:-mt-16 relative z-10 max-w-4xl">
        <DailyVerseCard />
      </section>

      {/* Core Ministry & Study Features */}
      <section className="container mx-auto px-4 py-10 md:py-24 max-w-5xl">
        <div className="text-center mb-8 md:mb-12 space-y-2.5 md:space-y-3">
          <GothicArchDivider className="max-w-xs mx-auto mb-3 md:mb-4" />
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-wide">
            {t('exploreHeading')}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            {t('exploreSubheading')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          <Card className="group relative overflow-hidden bg-card/95 parchment-surface manuscript-frame border-gold/35 hover:border-gold/65 transition-all duration-300">
            <ManuscriptCorners className="opacity-65 group-hover:opacity-100 transition-opacity" />
            <CardContent className="p-5 sm:p-7 md:p-8 flex flex-col justify-between h-full space-y-5 md:space-y-6">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-primary/10 text-primary group-hover:bg-primary/15 transition-colors">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    {t('features.interpret.title')}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t('features.interpret.desc')}
                  </p>
                </div>
              </div>
              <div className="pt-1">
                <Link href="/interpret">
                  <Button variant="outline" className="h-10 sm:h-9 gap-2 font-ui text-xs border-gold/40 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <span>{t('interpretBtn')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="group relative overflow-hidden bg-card/95 parchment-surface manuscript-frame border-gold/35 hover:border-gold/65 transition-all duration-300">
            <ManuscriptCorners className="opacity-65 group-hover:opacity-100 transition-opacity" />
            <CardContent className="p-5 sm:p-7 md:p-8 flex flex-col justify-between h-full space-y-5 md:space-y-6">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-crimson/10 text-crimson group-hover:bg-crimson/15 transition-colors">
                  <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    {t('features.counsel.title')}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t('features.counsel.desc')}
                  </p>
                </div>
              </div>
              <div className="pt-1">
                <Link href="/counsel">
                  <Button variant="outline" className="h-10 sm:h-9 gap-2 font-ui text-xs border-gold/40 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <span>{t('counselBtn')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Web-only Android APK Download Banner */}
        {!isMobileExportBuild() && (
          <div className="mt-6 md:mt-8 rounded-2xl border border-gold/35 bg-card/85 parchment-surface px-5 py-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-primary/10 text-primary">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1 min-w-0">
                <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                  {t('androidDownloadTitle')}
                </h3>
                <p className="font-ui text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {t('androidDownloadDesc')}
                </p>
              </div>
            </div>
            <a href="/api/android/download" className="shrink-0 w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto h-10 gap-2 font-ui text-xs border-gold/45 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t('androidDownloadBtn')}</span>
              </Button>
            </a>
          </div>
        )}
      </section>

      {/* Quiet Scripture Meditation Banner */}
      <section className="border-t border-gold/20 bg-secondary/45 dark:bg-card/35 py-10 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <span className="font-ui text-[11px] uppercase tracking-[0.2em] text-crimson font-semibold">
              {t('scriptureQuoteBannerLabel')}
            </span>
            <blockquote className="font-display text-2xl md:text-3xl font-semibold text-foreground/95 italic leading-relaxed">
              {quoteBody}
            </blockquote>
            {quoteCite && (
              <cite className="block text-sm text-primary font-medium not-italic tracking-wide">
                — {quoteCite}
              </cite>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
