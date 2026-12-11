'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import type { LocalizedVerseEntry } from '@/lib/verses';
import { stripMarkdownToPlainText } from '@/lib/markdown';
import {
  GothicArchDivider,
  ManuscriptCorners,
  RoseWindowBackdrop,
} from '@/components/SacredOrnaments';
import { ScriptureMarkdown } from '@/components/ScriptureMarkdown';
import { ShareCardDialog } from '@/components/ShareCardDialog';
import { SupportInlinePrompt } from '@/components/SupportDialog';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  Copy,
  ImageIcon,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';

interface VerseDetailClientProps {
  entry: LocalizedVerseEntry;
  prev: { id: string; ref: Record<string, string> };
  next: { id: string; ref: Record<string, string> };
}

export function VerseDetailClient({ entry, prev, next }: VerseDetailClientProps) {
  const { t, language } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const ref = entry.ref[language] || entry.ref['zh-CN'];
  const text = entry.text[language] || entry.text['zh-CN'];
  const theme = entry.theme[language] || entry.theme['zh-CN'];
  const reflection = entry.reflection[language] || entry.reflection['zh-CN'];
  const prevRef = prev.ref[language] || prev.ref['zh-CN'];
  const nextRef = next.ref[language] || next.ref['zh-CN'];

  const handleCopy = async () => {
    const clean = stripMarkdownToPlainText(reflection);
    await navigator.clipboard.writeText(`“${text}”\n— ${ref}\n\n${clean}`);
    setCopied(true);
    toast.success(t('copySuccess'));
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1">
      <section className="relative overflow-hidden sanctuary-hero-bg text-sanctuary-foreground py-12 md:py-16 transition-colors duration-300">
        <RoseWindowBackdrop className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] text-sanctuary-accent/40 dark:text-gold/60 opacity-75 dark:opacity-45 transition-colors duration-300" />
        <div className="container relative mx-auto px-4 max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 dark:border-gold/40 bg-card/70 dark:bg-gold/10 px-4 py-1 text-xs font-ui tracking-wider text-sanctuary-accent dark:text-gold shadow-xs">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{theme}</span>
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-wide text-sanctuary-foreground">
            {ref}
          </h1>
          <p className="text-xs md:text-sm font-ui text-sanctuary-muted">
            {t('versesInstantNote')}
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12 max-w-3xl space-y-8">
        <div>
          <Link
            href="/verses"
            className="inline-flex items-center gap-1.5 text-sm font-ui text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('versesBackToList')}</span>
          </Link>
        </div>

        <Card className="relative overflow-hidden bg-card/95 parchment-surface manuscript-frame border-gold/40 rounded-2xl">
          <ManuscriptCorners />
          <CardContent className="p-6 md:p-10 space-y-8">
            <blockquote className="text-center space-y-4 py-2">
              <p className="font-display text-2xl md:text-3xl leading-relaxed text-foreground tracking-wide">
                “{text}”
              </p>
              <footer className="font-ui text-sm font-medium text-primary tracking-wider">
                — {ref}
              </footer>
            </blockquote>

            <GothicArchDivider className="max-w-xs mx-auto" />

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-ui font-medium uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('interpretation')}</span>
              </div>
              <ScriptureMarkdown content={reflection} />
            </div>

            <div className="pt-4 border-t border-gold/20 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="gap-1.5 font-ui text-xs border-gold/35"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('createShareCard')}</span>
                </Button>
              </div>

              <Button asChild size="sm" className="gap-1.5 font-ui text-xs">
                <Link href={`/interpret?verse=${encodeURIComponent(ref)}`}>
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('versesAskDeeper')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <SupportInlinePrompt />
          </CardContent>
        </Card>

        <nav
          aria-label="Verse navigation"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Link
            href={`/verses/${prev.id}`}
            className="group rounded-xl border border-gold/30 bg-card/85 px-5 py-4 hover:border-gold/65 transition-all flex items-center gap-3"
          >
            <ArrowLeft
              className="h-4 w-4 text-primary shrink-0 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-ui text-muted-foreground">{t('versesPrev')}</p>
              <p className="font-display text-base font-semibold text-foreground truncate">
                {prevRef}
              </p>
            </div>
          </Link>

          <Link
            href={`/verses/${next.id}`}
            className="group rounded-xl border border-gold/30 bg-card/85 px-5 py-4 hover:border-gold/65 transition-all flex items-center justify-end text-right gap-3"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-ui text-muted-foreground">{t('versesNext')}</p>
              <p className="font-display text-base font-semibold text-foreground truncate">
                {nextRef}
              </p>
            </div>
            <ArrowRight
              className="h-4 w-4 text-primary shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </section>

      <ShareCardDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        title={ref}
        bodyText={text}
        excerpt={reflection}
      />
    </div>
  );
}
