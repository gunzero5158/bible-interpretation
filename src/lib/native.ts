'use client';

import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

export interface NativeAppInfo {
  packageName: string;
  versionName: string;
  versionCode: number;
  canRequestPackageInstalls: boolean;
}

export interface ApkDownloadProgress {
  downloadedBytes: number;
  totalBytes: number;
  percent: number;
}

export interface ApkDownloadResult {
  downloaded: boolean;
  fileName: string;
  needsPermission: boolean;
  sizeBytes: number;
}

interface LampMediaPlugin {
  saveImageToGallery(options: {
    base64Data: string;
    fileName: string;
    albumName?: string;
  }): Promise<{ saved: boolean; uri?: string }>;
  setSystemBarsAppearance(options: {
    isDark: boolean;
    statusBarColor: string;
    navigationBarColor: string;
  }): Promise<void>;
  getAppInfo(): Promise<NativeAppInfo>;
  openInstallSettings(): Promise<void>;
  downloadAndInstallApk(options: {
    url: string;
    fileName: string;
  }): Promise<ApkDownloadResult>;
  installDownloadedApk(options?: {
    fileName?: string;
  }): Promise<{ installed: boolean; needsPermission: boolean }>;
  addListener(
    eventName: 'apkDownloadProgress',
    listenerFunc: (progress: ApkDownloadProgress) => void
  ): Promise<PluginListenerHandle>;
}

const LampMedia = registerPlugin<LampMediaPlugin>('LampMedia');

export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function isAndroidApp(): boolean {
  if (!isNativeApp()) return false;
  try {
    return Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

export async function triggerLightHaptic(): Promise<void> {
  if (!isNativeApp()) return;
  try {
    const { Haptics, ImpactStyle } = await import('@capacitor/haptics');
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Ignore unsupported haptic devices
  }
}

export async function copyTextSafe(text: string): Promise<boolean> {
  if (isNativeApp()) {
    try {
      const { Clipboard } = await import('@capacitor/clipboard');
      await Clipboard.write({ string: text });
      await triggerLightHaptic();
      return true;
    } catch {
      // Fall through to browser clipboard APIs
    }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function openExternalUrl(url: string): Promise<void> {
  if (isNativeApp()) {
    try {
      const { Browser } = await import('@capacitor/browser');
      await Browser.open({ url });
      return;
    } catch {
      // Fallback to window.open
    }
  }
  window.open(url, '_blank', 'noopener,noreferrer');
}

export async function syncAndroidSystemBars(isDark: boolean): Promise<void> {
  if (!isAndroidApp()) return;
  const bgColor = isDark ? '#0e131e' : '#f8f4eb';

  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar');
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setBackgroundColor({ color: bgColor });
    // In Capacitor StatusBar, Style.Dark = light icons on dark bar; Style.Light = dark icons on light bar
    await StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light });
  } catch {
    // Fallback to native LampMedia plugin below
  }

  try {
    await LampMedia.setSystemBarsAppearance({
      isDark,
      statusBarColor: bgColor,
      navigationBarColor: bgColor,
    });
  } catch {
    // Plugin only registered on Android build
  }
}

function extractBase64Payload(dataUrl: string): string {
  const commaIdx = dataUrl.indexOf(',');
  return commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
}

export async function shareCardImageNative(options: {
  dataUrl: string;
  title: string;
  text: string;
  fileName: string;
}): Promise<boolean> {
  if (!isNativeApp()) return false;
  try {
    const { Filesystem, Directory } = await import('@capacitor/filesystem');
    const { Share } = await import('@capacitor/share');
    const base64 = extractBase64Payload(options.dataUrl);

    const written = await Filesystem.writeFile({
      path: options.fileName,
      data: base64,
      directory: Directory.Cache,
    });

    await Share.share({
      title: options.title,
      text: options.text,
      url: written.uri,
      dialogTitle: options.title,
    });
    return true;
  } catch {
    return false;
  }
}

export async function saveCardImageNative(options: {
  dataUrl: string;
  fileName: string;
  albumName?: string;
}): Promise<boolean> {
  if (!isNativeApp()) return false;
  const base64Data = extractBase64Payload(options.dataUrl);

  if (isAndroidApp()) {
    try {
      const result = await LampMedia.saveImageToGallery({
        base64Data,
        fileName: options.fileName,
        albumName: options.albumName || 'LampOfWord',
      });
      if (result?.saved) {
        await triggerLightHaptic();
        return true;
      }
    } catch {
      // Fall back to Capacitor Filesystem Documents directory
    }
  }

  try {
    const { Filesystem, Directory } = await import('@capacitor/filesystem');
    await Filesystem.writeFile({
      path: `LampOfWord/${options.fileName}`,
      data: base64Data,
      directory: Directory.Documents,
      recursive: true,
    });
    await triggerLightHaptic();
    return true;
  } catch {
    return false;
  }
}

export async function shareTextNative(options: {
  title: string;
  text: string;
  url?: string;
}): Promise<boolean> {
  if (isNativeApp()) {
    try {
      const { Share } = await import('@capacitor/share');
      await Share.share({
        title: options.title,
        text: options.text,
        url: options.url,
        dialogTitle: options.title,
      });
      return true;
    } catch {
      return false;
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: options.title,
        text: options.text,
        url: options.url,
      });
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

export async function getNativeAppInfo(): Promise<NativeAppInfo | null> {
  if (!isAndroidApp()) return null;
  try {
    return await LampMedia.getAppInfo();
  } catch {
    return null;
  }
}

export async function downloadAndInstallApkNative(options: {
  url: string;
  fileName: string;
}): Promise<ApkDownloadResult> {
  return LampMedia.downloadAndInstallApk(options);
}

export async function installDownloadedApkNative(fileName?: string) {
  return LampMedia.installDownloadedApk(fileName ? { fileName } : {});
}

export async function openInstallSettingsNative(): Promise<void> {
  if (!isAndroidApp()) return;
  await LampMedia.openInstallSettings();
}

export async function addApkDownloadProgressListener(
  callback: (progress: ApkDownloadProgress) => void
): Promise<(() => Promise<void>) | null> {
  if (!isAndroidApp()) return null;
  try {
    const handle = await LampMedia.addListener('apkDownloadProgress', callback);
    return () => handle.remove();
  } catch {
    return null;
  }
}
