'use client';

import { useState, useCallback } from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { MessageCircle, Send, Heart, Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CounselPage() {
  const { t, language } = useTranslation();
  const [question, setQuestion] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCounsel = useCallback(async () => {
    if (!question.trim()) return;

    setIsLoading(true);
    setError(null);
    setContent('');

    try {
      const response = await fetch('/api/counsel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: question.trim(), lang: language }),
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
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.content) {
                setContent((prev) => prev + data.content);
              }
              if (data.done) {
                setIsLoading(false);
              }
            } catch {
              // Ignore parse errors
            }
          }
        }
      }
    } catch (err) {
      setError(t('error'));
      setIsLoading(false);
    }
  }, [question, language, t]);

  const handleCopy = async () => {
    if (content) {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-b from-primary/5 via-background to-background py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-6">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('scriptureCounsel')}
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t('scriptureCounselDesc')}
            </p>
          </div>
        </section>

        {/* Form Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <Card className="border-primary/20">
              <CardContent className="p-6 md:p-8 space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="question" className="text-base font-medium flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-primary" />
                    {t('scriptureCounsel')}
                  </Label>
                  <Textarea
                    id="question"
                    placeholder={t('counselPlaceholder')}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="min-h-[150px] text-base resize-none"
                    disabled={isLoading}
                  />
                </div>

                <Button
                  onClick={handleCounsel}
                  disabled={isLoading || !question.trim()}
                  className="w-full md:w-auto gap-2"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Spinner className="h-4 w-4" />
                      {t('seekingCounsel')}
                    </>
                  ) : (
                    <>
                      <Heart className="h-4 w-4" />
                      {t('counselBtn')}
                    </>
                  )}
                </Button>

                {error && (
                  <div className="text-destructive text-sm text-center">
                    {error}
                    <Button
                      variant="link"
                      size="sm"
                      onClick={handleCounsel}
                      className="ml-2"
                    >
                      {t('tryAgain')}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Result Section */}
            {content && (
              <Card className="mt-8 border-primary/20 bg-gradient-to-b from-primary/5 to-transparent">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold text-foreground">
                        Divine Guidance
                      </h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopy}
                      className="gap-1"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-green-500" />
                          {t('copySuccess')}
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          {t('share')}
                        </>
                      )}
                    </Button>
                  </div>

                  {question && (
                    <div className="bg-card/50 rounded-lg p-4 mb-6 border border-border/30">
                      <p className="text-sm text-muted-foreground mb-1">
                        Your Question
                      </p>
                      <p className="text-foreground/90 italic">"{question}"</p>
                    </div>
                  )}

                  <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed space-y-4">
                    {content.split('\n').map((paragraph, index) => {
                      if (!paragraph.trim()) return null;
                      
                      // Check if it's a heading
                      if (paragraph.match(/^[1-4]\.|^#{1,4}\s/)) {
                        return (
                          <h4 key={index} className="text-base font-semibold text-foreground mt-4 mb-2">
                            {paragraph.replace(/^[1-4]\.\s|^#{1,4}\s/, '')}
                          </h4>
                        );
                      }
                      
                      // Check if it's a quoted scripture
                      if (paragraph.match(/[""]|[""']|「.*」/)) {
                        return (
                          <blockquote
                            key={index}
                            className="border-l-4 border-primary/50 pl-4 italic text-primary/90 my-4"
                          >
                            {paragraph}
                          </blockquote>
                        );
                      }
                      
                      return <p key={index}>{paragraph}</p>;
                    })}
                    {isLoading && <span className="animate-pulse">|</span>}
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/30">
                    <div className="bg-primary/5 rounded-lg p-4 text-center">
                      <p className="text-sm text-muted-foreground italic">
                        {t('footerVerse')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
