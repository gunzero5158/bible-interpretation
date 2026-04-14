'use client';

import { useState, useCallback } from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { BookOpen, Send, Sparkles, Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function InterpretPage() {
  const { t, language } = useTranslation();
  const [verse, setVerse] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleInterpret = useCallback(async () => {
    if (!verse.trim()) return;

    setIsLoading(true);
    setError(null);
    setContent('');

    try {
      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ verse: verse.trim(), lang: language }),
      });

      if (!response.ok) {
        throw new Error('Failed to interpret verse');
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
  }, [verse, language, t]);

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
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('scriptureInterpretation')}
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t('scriptureInterpretationDesc')}
            </p>
          </div>
        </section>

        {/* Form Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <Card className="border-primary/20">
              <CardContent className="p-6 md:p-8 space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="verse" className="text-base font-medium">
                    {t('scriptureInterpretation')}
                  </Label>
                  <Input
                    id="verse"
                    placeholder={t('inputPlaceholder')}
                    value={verse}
                    onChange={(e) => setVerse(e.target.value)}
                    className="text-base py-6"
                    disabled={isLoading}
                  />
                </div>

                <Button
                  onClick={handleInterpret}
                  disabled={isLoading || !verse.trim()}
                  className="w-full md:w-auto gap-2"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Spinner className="h-4 w-4" />
                      {t('interpreting')}
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      {t('interpretBtn')}
                    </>
                  )}
                </Button>

                {error && (
                  <div className="text-destructive text-sm text-center">
                    {error}
                    <Button
                      variant="link"
                      size="sm"
                      onClick={handleInterpret}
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
              <Card className="mt-8 border-primary/20">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold text-foreground">
                        {t('interpretation')}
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

                  {verse && (
                    <div className="bg-primary/5 rounded-lg p-4 mb-6 border border-primary/10">
                      <p className="text-sm text-muted-foreground mb-1">
                        {t('scriptureInterpretation')}
                      </p>
                      <p className="text-foreground/90 font-medium">{verse}</p>
                    </div>
                  )}

                  <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed">
                    {content}
                    {isLoading && <span className="animate-pulse">|</span>}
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
