'use client';

import { useCallback, useState } from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import { quickCounselPrompts } from '@/lib/i18n';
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
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import {
  Check,
  Copy,
  Feather,
  Heart,
  ImageIcon,
  Info,
  MessageCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { stripMarkdownToPlainText } from '@/lib/markdown';

export default function CounselPage() {
  const { t, language } = useTranslation();
  const [question, setQuestion] = useState('');
  const [submittedQuestion, setSubmittedQuestion] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefused, setIsRefused] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const runCounsel = useCallback(
    async (targetQuestion: string) => {
      const trimmed = targetQuestion.trim();
      if (!trimmed) return;

      setSubmittedQuestion(trimmed);
      setIsLoading(true);
      setError(null);
      setContent('');
      setIsRefused(false);
      setIsDemoMode(false);

      try {
        const response = await fetch('/api/counsel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: trimmed,
            lang: language,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to get counsel');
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
              if (data.refused) {
                setIsRefused(true);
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
              // Ignore incomplete SSE lines
            }
          }
        }
      } catch {
        setError(t('error'));
        setIsLoading(false);
      }
    },
    [language, t]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCounsel(question);
  };

  const handleQuickPrompt = (sample: string) => {
    setQuestion(sample);
    runCounsel(sample);
  };

  const handleCopy = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(
      `${submittedQuestion}\n\n${stripMarkdownToPlainText(content)}`
    );
    setCopied(true);
    toast.success(t('copySuccess'));
    setTimeout(() => setCopied(false), 2000);
  };

  const samples = quickCounselPrompts[language] || quickCounselPrompts['zh-CN'];

  return (
    <div className="flex-1">
      {/* Sanctuary Header */}
      <section className="relative overflow-hidden sanctuary-hero-bg text-sanctuary-foreground py-12 md:py-16 transition-colors duration-300">
        <RoseWindowBackdrop className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] text-sanctuary-accent/40 dark:text-gold/60 opacity-75 dark:opacity-45 transition-colors duration-300" />
        <div className="container relative mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-full border border-sanctuary-accent/40 bg-sanctuary-accent/10 text-sanctuary-accent">
            <Heart className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-wide">
            {t('scriptureCounsel')}
          </h1>
          <p className="text-sanctuary-muted max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            {t('scriptureCounselDesc')}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-10 max-w-3xl">
        <Card className="relative overflow-hidden bg-card/95 parchment-surface manuscript-frame border-gold/40">
          <ManuscriptCorners />
          <CardContent className="p-6 md:p-8 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2.5">
                <Label htmlFor="question" className="text-base font-semibold flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{t('scriptureCounsel')}</span>
                </Label>
                <Textarea
                  id="question"
                  placeholder={t('counselPlaceholder')}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="min-h-[150px] text-base resize-none bg-background/70 border-gold/35 focus-visible:ring-primary"
                  disabled={isLoading}
                />
              </div>

              {/* Mixed Quick Topics (Life Counsel + Warm Sharing) */}
              <div className="space-y-2">
                <p className="font-ui text-xs text-muted-foreground">{t('quickTopicsLabel')}</p>
                <div className="flex flex-col gap-2">
                  {samples.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleQuickPrompt(sample)}
                      className={cn(
                        'text-left font-ui text-xs px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer',
                        question === sample
                          ? 'bg-primary/12 border-primary text-foreground font-medium'
                          : 'bg-secondary/50 border-gold/25 text-foreground/85 hover:bg-accent/70'
                      )}
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading || !question.trim()}
                className="w-full sm:w-auto gap-2 font-ui"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Spinner size="sm" />
                    <span>{t('seekingCounsel')}</span>
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    <span>{t('counselBtn')}</span>
                  </>
                )}
              </Button>
            </form>

            <p className="font-ui text-xs text-muted-foreground border-t border-border/60 pt-4 leading-relaxed">
              {t('counselFocusNotice')}
            </p>

            {error && (
              <div className="text-destructive text-sm text-center font-ui">
                {error}
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={() => runCounsel(question)}
                  className="ml-2"
                >
                  {t('tryAgain')}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Response Card */}
        {(content || isLoading) && (
          <Card
            className={cn(
              'mt-8 relative overflow-hidden bg-card/95 parchment-surface manuscript-frame',
              isRefused ? 'border-gold/55' : 'border-gold/40'
            )}
          >
            <ManuscriptCorners />
            <CardContent className="p-6 md:p-9 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {isRefused ? (
                    <Feather className="h-5 w-5 text-primary" aria-hidden="true" />
                  ) : (
                    <Heart className="h-5 w-5 text-primary" aria-hidden="true" />
                  )}
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {isRefused ? t('guardrailNoticeTitle') : t('divineGuidance')}
                  </h3>
                </div>

                {content && !isRefused && (
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleCopy}
                      className="gap-1.5 font-ui text-xs"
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
                  </div>
                )}
              </div>

              <GothicArchDivider />

              {submittedQuestion && (
                <div className="rounded-xl bg-secondary/55 dark:bg-secondary/35 p-4 border border-gold/25">
                  <p className="font-ui text-xs text-muted-foreground mb-1">
                    {t('yourQuestion')}
                  </p>
                  <p className="text-foreground/90 italic">“{submittedQuestion}”</p>
                </div>
              )}

              {content ? (
                <div className="space-y-3">
                  <ScriptureMarkdown content={content} />
                  {isLoading && (
                    <span
                      aria-hidden="true"
                      className="inline-block h-4 w-0.5 bg-primary animate-pulse align-middle"
                    />
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2.5 py-4 text-muted-foreground font-ui text-sm">
                  <Spinner size="sm" className="text-primary" />
                  <span>{t('seekingCounsel')}</span>
                </div>
              )}

              {isDemoMode && !isLoading && !isRefused && (
                <div className="flex items-start gap-2 rounded-lg border border-gold/25 bg-secondary/40 px-3.5 py-2.5 text-xs font-ui text-muted-foreground">
                  <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t('demoModeNotice')}</span>
                </div>
              )}

              {!isLoading && content && !isRefused && (
                <SupportInlinePrompt className="border-t border-gold/20 pt-3" />
              )}

              <div className="pt-4 border-t border-gold/20">
                <div className="bg-secondary/45 rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground italic">{t('footerVerse')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      {submittedQuestion && content && !isRefused && (
        <ShareCardDialog
          open={shareOpen}
          onOpenChange={setShareOpen}
          title={t('divineGuidance')}
          bodyText={submittedQuestion}
          excerpt={content}
        />
      )}
    </div>
  );
}
