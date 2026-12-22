'use client';

import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from '@/hooks/I18nProvider';
import { getApiUrl } from '@/lib/api';
import {
  addApkDownloadProgressListener,
  downloadAndInstallApkNative,
  getNativeAppInfo,
  installDownloadedApkNative,
  openExternalUrl,
  openInstallSettingsNative,
  type ApkDownloadProgress,
} from '@/lib/native';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

interface RemoteReleasePayload {
  versionName: string;
  versionCode: number;
  apkFileName: string;
  apkSizeBytes: number;
  downloadUrl: string;
  releaseNotes?: Record<string, string>;
  publishedAt?: string;
  available?: boolean;
}

type UpdateState =
  | 'idle'
  | 'checking'
  | 'up_to_date'
  | 'update_available'
  | 'downloading'
  | 'needs_permission'
  | 'ready_to_install'
  | 'error';

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface AppUpdateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onVersionLoaded?: (versionName: string) => void;
}

export function AppUpdateDialog({
  open,
  onOpenChange,
  onVersionLoaded,
}: AppUpdateDialogProps) {
  const { t, language } = useTranslation();
  const [state, setState] = useState<UpdateState>('idle');
  const [currentVersion, setCurrentVersion] = useState<string>('');
  const [currentCode, setCurrentCode] = useState<number>(0);
  const [remote, setRemote] = useState<RemoteReleasePayload | null>(null);
  const [progress, setProgress] = useState<ApkDownloadProgress>({
    downloadedBytes: 0,
    totalBytes: 0,
    percent: 0,
  });
  const [errorMsg, setErrorMsg] = useState<string>('');

  const runCheck = useCallback(async () => {
    setState('checking');
    setErrorMsg('');

    try {
      const [appInfo, res] = await Promise.all([
        getNativeAppInfo(),
        fetch(getApiUrl('/api/android/version'), { cache: 'no-store' }),
      ]);

      const localName = appInfo?.versionName || '0.0.0';
      const localCode = appInfo?.versionCode || 0;
      setCurrentVersion(localName);
      setCurrentCode(localCode);
      if (appInfo?.versionName && onVersionLoaded) {
        onVersionLoaded(appInfo.versionName);
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = (await res.json()) as RemoteReleasePayload;
      setRemote(data);

      if (data.available !== false && data.versionCode > localCode) {
        setState('update_available');
      } else {
        setState('up_to_date');
      }
    } catch {
      setErrorMsg(t('updateCheckFailed'));
      setState('error');
    }
  }, [onVersionLoaded, t]);

  useEffect(() => {
    if (!open) return;
    void runCheck();
  }, [open, runCheck]);

  useEffect(() => {
    if (!open) return;
    let cleanup: (() => Promise<void>) | null = null;
    void addApkDownloadProgressListener((evt) => {
      setProgress(evt);
    }).then((fn) => {
      cleanup = fn;
    });
    return () => {
      if (cleanup) {
        void cleanup();
      }
    };
  }, [open]);

  const handleStartDownload = async () => {
    if (!remote) return;
    setState('downloading');
    setProgress({ downloadedBytes: 0, totalBytes: remote.apkSizeBytes || 0, percent: 0 });
    setErrorMsg('');

    try {
      const result = await downloadAndInstallApkNative({
        url: remote.downloadUrl || getApiUrl('/api/android/download'),
        fileName: remote.apkFileName || `LightOfTheWord-v${remote.versionName}-android.apk`,
      });
      if (result.needsPermission) {
        setState('needs_permission');
      } else {
        setState('ready_to_install');
      }
    } catch {
      setErrorMsg(t('updateDownloadFailed'));
      setState('error');
    }
  };

  const handleGrantAndInstall = async () => {
    await openInstallSettingsNative();
    setState('ready_to_install');
  };

  const handleRetryInstall = async () => {
    if (!remote) return;
    try {
      const res = await installDownloadedApkNative(remote.apkFileName);
      if (res.needsPermission) {
        setState('needs_permission');
      }
    } catch {
      setErrorMsg(t('updateDownloadFailed'));
      setState('error');
    }
  };

  const notes =
    remote?.releaseNotes?.[language] || remote?.releaseNotes?.['zh-CN'] || '';
  const sizeLabel = remote?.apkSizeBytes ? formatBytes(remote.apkSizeBytes) : '';
  const percentDisplay = progress.percent >= 0 ? Math.min(100, progress.percent) : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-w-md max-h-[90dvh] overflow-y-auto parchment-surface border-gold/45 rounded-2xl p-5 sm:p-6">
        <DialogHeader className="space-y-2 text-left">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-primary/10 text-primary">
            <Smartphone className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <DialogTitle className="font-display text-2xl font-bold tracking-wide text-foreground">
            {t('updateDialogTitle')}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
            {currentVersion
              ? `${t('updateCurrentVersion')} v${currentVersion}`
              : t('updateChecking')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-1">
          {state === 'checking' && (
            <div className="flex flex-col items-center justify-center gap-3 py-8 text-muted-foreground font-ui text-sm">
              <Spinner size="md" className="text-primary" />
              <span>{t('updateChecking')}</span>
            </div>
          )}

          {state === 'up_to_date' && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <div className="font-ui text-sm text-foreground">
                <p className="font-medium">{t('updateUpToDate')}</p>
                {currentVersion && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    v{currentVersion} ({currentCode})
                  </p>
                )}
              </div>
            </div>
          )}

          {state === 'update_available' && remote && (
            <div className="space-y-3.5">
              <div className="rounded-xl border border-gold/35 bg-secondary/50 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-semibold text-foreground">
                    v{remote.versionName}
                  </span>
                  {sizeLabel && (
                    <span className="font-ui text-[11px] px-2 py-0.5 rounded-full bg-card border border-gold/30 text-muted-foreground">
                      {sizeLabel}
                    </span>
                  )}
                </div>
                {notes && (
                  <p className="font-ui text-xs text-foreground/85 leading-relaxed whitespace-pre-line">
                    {notes}
                  </p>
                )}
              </div>

              <Button
                type="button"
                onClick={handleStartDownload}
                className="w-full h-11 gap-2 font-ui text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t('updateDownloadNow')}</span>
              </Button>

              <button
                type="button"
                onClick={() => void openExternalUrl(remote.downloadUrl)}
                className="w-full inline-flex items-center justify-center gap-1.5 font-ui text-xs text-muted-foreground hover:text-primary py-1"
              >
                <span>{t('updateOpenBrowser')}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          )}

          {state === 'downloading' && (
            <div className="space-y-3 py-2">
              <div className="flex items-center justify-between font-ui text-xs text-muted-foreground">
                <span>{t('updateDownloading')}</span>
                <span className="tabular-nums font-medium text-foreground">
                  {progress.percent >= 0 ? `${percentDisplay}%` : formatBytes(progress.downloadedBytes)}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary border border-gold/25">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-150"
                  style={{ width: `${progress.percent >= 0 ? percentDisplay : 35}%` }}
                />
              </div>
              <p className="text-center font-ui text-[11px] text-muted-foreground">
                {formatBytes(progress.downloadedBytes)}
                {progress.totalBytes > 0 ? ` / ${formatBytes(progress.totalBytes)}` : ''}
              </p>
            </div>
          )}

          {state === 'needs_permission' && (
            <div className="space-y-3.5">
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-ui text-xs leading-relaxed text-foreground/90">
                  {t('updatePermissionHint')}
                </p>
              </div>
              <Button
                type="button"
                onClick={handleGrantAndInstall}
                className="w-full h-11 gap-2 font-ui text-sm"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t('updateOpenSettings')}</span>
              </Button>
            </div>
          )}

          {state === 'ready_to_install' && (
            <div className="space-y-3.5">
              <div className="rounded-xl border border-gold/35 bg-secondary/45 p-4 text-center space-y-1">
                <p className="font-ui text-sm font-medium text-foreground">
                  {t('updateReadyToInstall')}
                </p>
                <p className="font-ui text-xs text-muted-foreground">
                  {t('updateTapToInstallHint')}
                </p>
              </div>
              <Button
                type="button"
                onClick={handleRetryInstall}
                className="w-full h-11 gap-2 font-ui text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t('updateInstallNow')}</span>
              </Button>
            </div>
          )}

          {state === 'error' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-ui text-xs text-foreground/90 leading-relaxed">
                  {errorMsg || t('updateCheckFailed')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={runCheck}
                  className="flex-1 h-10 gap-1.5 font-ui text-xs border-gold/35"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('tryAgain')}</span>
                </Button>
                {remote?.downloadUrl && (
                  <Button
                    type="button"
                    onClick={() => void openExternalUrl(remote.downloadUrl)}
                    className="flex-1 h-10 gap-1.5 font-ui text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('updateOpenBrowser')}</span>
                  </Button>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="font-ui text-xs border-gold/35"
            >
              {t('supportCloseBtn')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
