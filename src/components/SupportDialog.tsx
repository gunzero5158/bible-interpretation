'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import {
  getCryptoSupportChannels,
  getSupportChannels,
  type CryptoNetworkId,
  type CryptoSupportChannel,
  type SupportChannelId,
} from '@/lib/support';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { GothicArchDivider } from '@/components/SacredOrnaments';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  Coffee,
  Copy,
  ExternalLink,
  Globe,
  Heart,
  QrCode,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import {
  copyTextSafe,
  isNativeApp,
  openExternalUrl,
  triggerLightHaptic,
} from '@/lib/native';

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

function UsdtSupportSection({
  channels,
}: {
  channels: CryptoSupportChannel[];
}) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState<CryptoNetworkId>(channels[0].id);
  const [qrMap, setQrMap] = useState<Partial<Record<CryptoNetworkId, string>>>({});
  const [copiedId, setCopiedId] = useState<CryptoNetworkId | null>(null);

  const activeChannel =
    channels.find((ch) => ch.id === activeId) || channels[0];

  // Generate QR code locally on the client (works offline in Android APK without external API calls)
  useEffect(() => {
    if (!expanded || qrMap[activeChannel.id]) return;
    let cancelled = false;

    import('qrcode')
      .then((QRCode) =>
        QRCode.toDataURL(activeChannel.address, {
          width: 240,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: {
            dark: '#181410',
            light: '#FFFFFF',
          },
        })
      )
      .then((url) => {
        if (!cancelled) {
          setQrMap((prev) => ({ ...prev, [activeChannel.id]: url }));
        }
      })
      .catch(() => {
        // Silently keep copyable address usable if QR generation fails
      });

    return () => {
      cancelled = true;
    };
  }, [expanded, activeChannel.address, activeChannel.id, qrMap]);

  const handleCopyAddress = async () => {
    const ok = await copyTextSafe(activeChannel.address);
    if (ok) {
      void triggerLightHaptic();
      setCopiedId(activeChannel.id);
      toast.success(t('copySuccess'));
      setTimeout(() => {
        setCopiedId((prev) => (prev === activeChannel.id ? null : prev));
      }, 2000);
    }
  };

  const hintText =
    activeChannel.id === 'trc20'
      ? t('supportCryptoTrc20Hint')
      : t('supportCryptoErc20Hint');
  const warningText = t('supportCryptoWarning').replace(
    '{network}',
    activeChannel.networkName
  );
  const qrDataUrl = qrMap[activeChannel.id];

  return (
    <div className="rounded-xl border border-gold/30 bg-card/70 overflow-hidden transition-colors">
      <button
        type="button"
        onClick={() => {
          void triggerLightHaptic();
          setExpanded((prev) => !prev);
        }}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-secondary/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <QrCode className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="font-ui text-sm font-semibold text-foreground">
              {t('supportCryptoToggle')}
            </div>
            <div className="font-ui text-xs text-muted-foreground leading-relaxed">
              {t('supportCryptoSub')}
            </div>
          </div>
        </div>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
            expanded && 'rotate-180 text-primary'
          )}
          aria-hidden="true"
        />
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-3 border-t border-gold/20 space-y-3.5 bg-background/50">
          {/* Network selector tabs */}
          {channels.length > 1 && (
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-secondary/70 border border-gold/20">
              {channels.map((ch) => {
                const isActive = ch.id === activeChannel.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      setActiveId(ch.id);
                    }}
                    className={cn(
                      'font-ui text-xs font-medium py-2 rounded-md transition-all cursor-pointer',
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-xs'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    USDT · {ch.label}
                  </button>
                );
              })}
            </div>
          )}

          <p className="text-center font-ui text-xs text-muted-foreground">
            {activeChannel.networkName} · {hintText}
          </p>

          {/* Local offline QR code on pure white surface for reliable scanning in dark mode */}
          {qrDataUrl && (
            <div className="flex justify-center">
              <div className="rounded-xl bg-white p-2.5 border border-gold/30 shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrDataUrl}
                  alt={`USDT ${activeChannel.label} QR Code`}
                  className="h-36 w-36 sm:h-40 sm:w-40 block"
                />
              </div>
            </div>
          )}

          {/* Wallet address + one-tap copy */}
          <div className="space-y-2">
            <div className="rounded-lg border border-gold/30 bg-card px-3 py-2.5 font-mono text-[11px] sm:text-xs text-foreground break-all select-all text-center leading-relaxed">
              {activeChannel.address}
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyAddress}
              className="w-full h-10 gap-1.5 font-ui text-xs border-gold/40 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {copiedId === activeChannel.id ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{t('copySuccess')}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('supportCryptoCopyBtn')}</span>
                </>
              )}
            </Button>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] font-ui text-foreground/85 leading-relaxed">
            <AlertTriangle
              className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{warningText}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function SupportDialogProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const openSupportDialog = useCallback(() => {
    setOpen(true);
  }, []);

  const allChannels = getSupportChannels();
  const configuredChannels = allChannels.filter((ch) => Boolean(ch.url));
  const cryptoChannels = getCryptoSupportChannels();
  const hasAnyConfigured =
    configuredChannels.length > 0 || cryptoChannels.length > 0;
  const channels = hasAnyConfigured ? configuredChannels : allChannels;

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

          <div className="space-y-4 pt-1">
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
                        <div className="font-ui text-xs text-muted-foreground leading-relaxed">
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

              {cryptoChannels.length > 0 && (
                <UsdtSupportSection channels={cryptoChannels} />
              )}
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
