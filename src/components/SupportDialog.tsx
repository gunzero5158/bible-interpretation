'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import { getSupportChannels, type SupportChannelId } from '@/lib/support';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { GothicArchDivider } from '@/components/SacredOrnaments';
import { ArrowRight, Coffee, ExternalLink, Globe, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { isNativeApp, openExternalUrl } from '@/lib/native';

interface SupportDialogContextValue {
  openSupportDialog: () => void;
}

const SupportDialogContext = createContext<SupportDialogContextValue | null>(null);

export function useSupportDialog(): SupportDialogContextValue {
  const ctx = useContext(SupportDialogContext);
  if (!ctx) {
    throw new Error('useSupportDialog must be used within SupportDialogProvider');
  }
  return ctx;
}

function ChannelIcon({ id }: { id: SupportChannelId }) {
  if (id === 'buymeacoffee') {
    return <Coffee className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (id === 'kofi') {
    return <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  return <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

export function SupportDialogProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const openSupportDialog = useCallback(() => {
    setOpen(true);
  }, []);

  const allChannels = getSupportChannels();
  const configuredChannels = allChannels.filter((ch) => Boolean(ch.url));
  const channels = configuredChannels.length > 0 ? configuredChannels : allChannels;

  const channelSubtitles: Record<SupportChannelId, string> = {
    buymeacoffee: t('supportChannelBmcDesc'),
    kofi: t('supportChannelKofiDesc'),
    paypal: t('supportChannelPaypalDesc'),
  };

  const handleUnconfiguredClick = (channelName: string) => {
    toast.info(`${channelName}：${t('supportNotConfigured')}`);
  };

  return (
    <SupportDialogContext.Provider value={{ openSupportDialog }}>
      {children}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-md max-h-[90dvh] overflow-y-auto parchment-surface border-gold/45 rounded-2xl p-5 sm:p-6">
          <DialogHeader className="space-y-2 text-left">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-crimson/10 text-crimson">
              <Heart className="h-4 w-4" aria-hidden="true" />
            </div>
            <DialogTitle className="font-display text-2xl font-bold tracking-wide text-foreground">
              {t('supportDialogTitle')}
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              {t('supportDialogDesc')}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 pt-1">
            <blockquote className="rounded-xl border border-gold/30 bg-secondary/50 px-4 py-3 text-xs md:text-sm italic leading-relaxed text-foreground/85">
              {t('supportDialogVerse')}
            </blockquote>

            <div className="space-y-2.5">
              {channels.map((channel) => {
                const subtitle = channelSubtitles[channel.id];

                if (channel.url) {
                  return (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => {
                        if (isNativeApp()) {
                          event.preventDefault();
                          void openExternalUrl(channel.url!);
                        }
                      }}
                      className={cn(
                        'flex items-center justify-between gap-3 rounded-xl border border-gold/35 bg-card/85 px-4 py-3',
                        'transition-colors hover:border-primary hover:bg-secondary/60 group'
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <ChannelIcon id={channel.id} />
                        </span>
                        <div className="min-w-0">
                          <div className="font-ui text-sm font-semibold text-foreground">
                            {channel.name}
                          </div>
                          <div className="font-ui text-xs text-muted-foreground leading-relaxed">
                            {subtitle}
                          </div>
                        </div>
                      </div>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  );
                }

                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => handleUnconfiguredClick(channel.name)}
                    className={cn(
                      'w-full text-left flex items-center justify-between gap-3 rounded-xl border border-gold/30 bg-card/75 px-4 py-3',
                      'transition-colors hover:border-gold/60 hover:bg-secondary/50 cursor-pointer group'
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-ui text-sm font-semibold text-foreground">
                          {channel.name}
                        </div>
                        <div className="font-ui text-xs text-muted-foreground truncate">
                          {subtitle}
                        </div>
                      </div>
                    </div>
                    <span className="font-ui text-[11px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground shrink-0">
                      {t('supportComingSoonTag')}
                    </span>
                  </button>
                );
              })}
            </div>

            <GothicArchDivider className="max-w-44 mx-auto" />

            <p className="text-center font-ui text-xs leading-relaxed text-muted-foreground">
              {t('supportDialogGraceNote')}
            </p>

            <div className="flex justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setOpen(false)}
                className="font-ui text-xs border-gold/35"
              >
                {t('supportCloseBtn')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SupportDialogContext.Provider>
  );
}

/**
 * Quiet, non-intrusive inline link displayed at the bottom of completed reading or counsel cards.
 */
export function SupportInlinePrompt({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { openSupportDialog } = useSupportDialog();

  return (
    <div className={cn('pt-2 flex justify-end', className)}>
      <button
        type="button"
        onClick={openSupportDialog}
        className="inline-flex items-center gap-1.5 font-ui text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
      >
        <Heart className="h-3.5 w-3.5 text-crimson/80 group-hover:text-crimson" aria-hidden="true" />
        <span>{t('supportInlinePrompt')}</span>
        <ArrowRight
          className="h-3 w-3 opacity-70 group-hover:translate-x-0.5 transition-transform"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
