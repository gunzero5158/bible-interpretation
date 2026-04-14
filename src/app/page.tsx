'use client';

import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import { DailyVerseCard } from '@/components/DailyVerseCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              {t('dailyScriptureDesc')}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              {t('siteName')}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t('footerText')}
            </p>
          </div>
        </div>
      </section>

      {/* Daily Verse Section */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <DailyVerseCard />
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Explore His Word
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover the depth of Scripture through our guided features
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="group hover:shadow-lg transition-all duration-300 border-primary/10 hover:border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/15 transition-colors">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {t('scriptureInterpretation')}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t('scriptureInterpretationDesc')}
                  </p>
                  <Link href="/interpret">
                    <Button variant="link" className="p-0 h-auto text-primary">
                      {t('interpretBtn')}
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-primary/10 hover:border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/15 transition-colors">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {t('scriptureCounsel')}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t('scriptureCounselDesc')}
                  </p>
                  <Link href="/counsel">
                    <Button variant="link" className="p-0 h-auto text-primary">
                      {t('counselBtn')}
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Scripture Quote */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <Quote className="h-8 w-8 text-primary/40 mx-auto" />
            <blockquote className="text-xl md:text-2xl font-medium text-foreground/90 italic leading-relaxed">
              {t('footerVerse').split('—')[0]}
            </blockquote>
            <cite className="text-sm text-muted-foreground not-italic">
              {t('footerVerse').split('—')[1]}
            </cite>
          </div>
        </div>
      </section>
    </div>
  );
}

function Quote({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
    </svg>
  );
}
