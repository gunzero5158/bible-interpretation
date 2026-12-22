import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '@/lib/site';

export interface AndroidReleaseInfo {
  platform: 'android';
  versionName: string;
  versionCode: number;
  minSupportedVersionCode: number;
  apkFileName: string;
  apkSizeBytes: number;
  sha256: string | null;
  downloadUrl: string;
  releaseNotes: Record<string, string>;
  publishedAt: string;
  available: boolean;
}

const DEFAULT_RELEASES_DIR = '/opt/bible-interpretation-releases';

export function getAndroidReleasesDir(): string {
  const custom = (process.env.ANDROID_RELEASES_DIR || '').trim();
  if (custom) return custom;
  if (fs.existsSync(DEFAULT_RELEASES_DIR)) return DEFAULT_RELEASES_DIR;
  return path.join(process.cwd(), 'releases');
}

const FALLBACK_META: Omit<AndroidReleaseInfo, 'apkSizeBytes' | 'downloadUrl' | 'available'> = {
  platform: 'android',
  versionName: '0.10.0',
  versionCode: 1000,
  minSupportedVersionCode: 800,
  apkFileName: 'LightOfTheWord-v0.10.0-android.apk',
  sha256: null,
  releaseNotes: {
    'zh-CN': '新增应用内手动检查更新与自动下载安装，优化倾诉页输入体验，完善支持渠道与文案。',
    'zh-TW': '新增應用程式內手動檢查更新與自動下載安裝，優化傾訴頁輸入體驗，完善支持管道與文案。',
    en: 'Added in-app manual update check with direct download & install, improved mobile counsel form layout, and refined support options.',
    ja: 'アプリ内の手動アップデート確認と自動ダウンロード・インストールを追加し、相談ページの操作性とサポート案内を改善しました。',
    ko: '앱 내 수동 업데이트 확인 및 자동 다운로드·설치 기능을 추가하고, 마음 나누기 화면과 후원 안내를 개선했습니다.',
  },
  publishedAt: '2026-12-22',
};

export function resolveAndroidApkPath(meta?: Partial<AndroidReleaseInfo>): {
  filePath: string;
  fileName: string;
  sizeBytes: number;
} | null {
  const dir = getAndroidReleasesDir();
  const candidates = [
    meta?.apkFileName,
    'latest.apk',
    FALLBACK_META.apkFileName,
  ].filter((x): x is string => Boolean(x && !x.includes('..') && !x.includes('/') && !x.includes('\\')));

  for (const name of candidates) {
    const full = path.join(dir, name);
    try {
      const stat = fs.statSync(full);
      if (stat.isFile() && stat.size > 0) {
        return {
          filePath: full,
          fileName: meta?.apkFileName || name,
          sizeBytes: stat.size,
        };
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

export function getLatestAndroidRelease(): AndroidReleaseInfo {
  const dir = getAndroidReleasesDir();
  let fileMeta: Partial<AndroidReleaseInfo> = {};

  try {
    const metaPath = path.join(dir, 'latest.json');
    if (fs.existsSync(metaPath)) {
      const raw = fs.readFileSync(metaPath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<AndroidReleaseInfo>;
      if (parsed && typeof parsed === 'object') {
        fileMeta = parsed;
      }
    }
  } catch {
    // Fallback to built-in metadata when external metadata file is unavailable
  }

  const apk = resolveAndroidApkPath(fileMeta);
  const versionName =
    typeof fileMeta.versionName === 'string' && fileMeta.versionName.trim()
      ? fileMeta.versionName.trim()
      : FALLBACK_META.versionName;
  const versionCode =
    typeof fileMeta.versionCode === 'number' && Number.isFinite(fileMeta.versionCode)
      ? Math.floor(fileMeta.versionCode)
      : FALLBACK_META.versionCode;
  const minSupportedVersionCode =
    typeof fileMeta.minSupportedVersionCode === 'number' &&
    Number.isFinite(fileMeta.minSupportedVersionCode)
      ? Math.floor(fileMeta.minSupportedVersionCode)
      : FALLBACK_META.minSupportedVersionCode;
  const apkFileName =
    typeof fileMeta.apkFileName === 'string' && fileMeta.apkFileName.trim()
      ? path.basename(fileMeta.apkFileName.trim())
      : `LightOfTheWord-v${versionName}-android.apk`;
  const apkSizeBytes =
    apk?.sizeBytes ??
    (typeof fileMeta.apkSizeBytes === 'number' ? fileMeta.apkSizeBytes : 0);

  return {
    platform: 'android',
    versionName,
    versionCode,
    minSupportedVersionCode,
    apkFileName,
    apkSizeBytes,
    sha256: typeof fileMeta.sha256 === 'string' ? fileMeta.sha256 : FALLBACK_META.sha256,
    downloadUrl: `${SITE_URL}/api/android/download`,
    releaseNotes:
      fileMeta.releaseNotes && typeof fileMeta.releaseNotes === 'object'
        ? fileMeta.releaseNotes
        : FALLBACK_META.releaseNotes,
    publishedAt:
      typeof fileMeta.publishedAt === 'string' && fileMeta.publishedAt.trim()
        ? fileMeta.publishedAt.trim()
        : FALLBACK_META.publishedAt,
    available: Boolean(apk),
  };
}
