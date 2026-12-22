'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/I18nProvider';
import { useSupportDialog } from '@/components/SupportDialog';
import { AppUpdateDialog } from '@/components/AppUpdateDialog';
import { isMobileExportBuild } from '@/lib/api';
import { getNativeAppInfo } from '@/lib/native';
import { Button } from '@/components/ui/button';
import {
  GothicArchDivider,
  IchthysMark,
  SacredCrossEmblem,
} from '@/components/SacredOrnaments';
import { Download, Heart, RefreshCw } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();
  const { openSupportDialog } = useSupportDialog();
  const [updateOpen, setUpdateOpen] = useState(false);
  const [appVersion, setAppVersion] = useState<string>('');
  const isMobile = isMobileExportBuild();

  useEffect(() => {
    if (!isMobile) return;
    void getNativeAppInfo().then((info) => {
      if (info?.versionName) {
        setAppVersion(info.versionName);
      }
    });
  }, [isMobile]);

  if (isMobile) {
    return (
      <>
        <footer className="border-t border-gold/20 bg-secondary/30 dark:bg-card/35 pb-[calc(6rem+env(safe-area-inset-bottom,0px))] pt-5 px-4">
          <div className="max-w-md mx-auto text-center space-y-2.5">
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <button
                type="button"
                onClick={openSupportDialog}
                className="inline-flex items-center gap-1.5 font-ui text-xs text-muted-foreground hover:text-primary transition-colors py-1.5 px-2.5 cursor-pointer"
              >
                <Heart className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>{t('supportNavBtn')}</span>
              </button>

              <span className="h-3 w-px bg-border" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setUpdateOpen(true)}
                className="inline-flex items-center gap-1.5 font-ui text-xs text-muted-foreground hover:text-primary transition-colors py-1.5 px-2.5 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5 text-primary/80" aria-hidden="true" />
                <span>
                  {t('updateCheckBtn')}
                  {appVersion ? ` · v${appVersion}` : ''}
                </span>
              </button>
            </div>
            <p className="font-ui text-[11px] text-muted-foreground tracking-wide">
              {t('footerColophon')}
            </p>
          </div>
        </footer>

        <AppUpdateDialog
          open={updateOpen}
          onOpenChange={setUpdateOpen}
          onVersionLoaded={setAppVersion}
        />
      </>
    );
  }

  return (
    <footer className="border-t border-gold/25 bg-secondary/45 dark:bg-card/50 mt-auto pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:pb-0">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <GothicArchDivider className="max-w-xs mx-auto" />

          <div className="flex items-center justify-center gap-2.5 text-primary">
            <SacredCrossEmblem className="h-5 w-5" />
            <span className="font-display text-xl font-semibold text-foreground tracking-wide">
              {t('siteName')}
            </span>
          </div>

          <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
            {t('footerText')}
          </p>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-ui text-muted-foreground"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              {t('home')}
            </Link>
            <Link href="/verses" className="hover:text-primary transition-colors">
              {t('verses')}
            </Link>
            <Link href="/interpret" className="hover:text-primary transition-colors">
              {t('interpret')}
            </Link>
            <Link href="/counsel" className="hover:text-primary transition-colors">
              {t('counsel')}
            </Link>
            <a
              href="/api/android/download"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('androidFooterLink')}</span>
            </a>
          </nav>

          <div className="rounded-xl border border-gold/30 bg-card/75 px-6 py-4 shadow-xs">
            <p className="text-sm md:text-base text-foreground/85 italic leading-relaxed">
              {t('footerVerse')}
            </p>
          </div>

          <div className="rounded-xl border border-gold/35 bg-card/85 px-6 py-5 shadow-xs space-y-3">
            <div className="flex items-center justify-center gap-2 text-crimson">
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span className="font-display text-lg font-semibold text-foreground">
                {t('supportFooterTitle')}
              </span>
            </div>
            <p className="font-ui text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
              {t('supportFooterDesc')}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={openSupportDialog}
              className="gap-1.5 font-ui text-xs border-gold/40 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Heart className="h-3.5 w-3.5 text-crimson group-hover:text-current" aria-hidden="true" />
              <span>{t('supportFooterBtn')}</span>
            </Button>
          </div>

          <div className="pt-4 flex flex-col items-center gap-2 text-xs text-muted-foreground font-ui">
            <IchthysMark className="text-gold/75" />
            <p className="tracking-wider uppercase text-[11px]">{t('footerColophon')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
