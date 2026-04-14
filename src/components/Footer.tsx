'use client';

import { useTranslation } from '@/hooks/I18nProvider';
import { Heart, BookOpen } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border/50 bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="text-lg font-medium">{t('siteName')}</span>
          </div>

          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            {t('footerText')}
          </p>

          <div className="bg-card/50 rounded-lg p-4 max-w-lg mx-auto border border-border/30">
            <p className="text-sm text-foreground/80 italic leading-relaxed">
              {t('footerVerse')}
            </p>
          </div>

          <div className="pt-6 border-t border-border/30">
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
              Made with <Heart className="h-3 w-3 text-primary/60" /> for believers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
