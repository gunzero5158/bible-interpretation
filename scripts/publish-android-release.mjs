import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const pkg = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')
);
const versionName = pkg.version;
const gradleText = fs.readFileSync(
  path.join(rootDir, 'android', 'app', 'build.gradle'),
  'utf8'
);
const codeMatch = gradleText.match(/versionCode\s+(\d+)/);
const versionCode = codeMatch ? Number.parseInt(codeMatch[1], 10) : 1000;

const apkFileName = `LightOfTheWord-v${versionName}-android.apk`;
const apkPath = path.join(rootDir, 'releases', apkFileName);

if (!process.argv.includes('--skip-build')) {
  console.log(`[publish-apk] Building ${apkFileName}...`);
  execSync('npm run android:apk', { cwd: rootDir, stdio: 'inherit' });
}

if (!fs.existsSync(apkPath)) {
  console.error(`[publish-apk] APK not found at ${apkPath}`);
  process.exit(1);
}

const apkBuffer = fs.readFileSync(apkPath);
const sha256 = crypto.createHash('sha256').update(apkBuffer).digest('hex').toUpperCase();
const sizeBytes = apkBuffer.length;

const metadata = {
  platform: 'android',
  versionName,
  versionCode,
  minSupportedVersionCode: 800,
  apkFileName,
  apkSizeBytes: sizeBytes,
  sha256,
  publishedAt: new Date().toISOString().slice(0, 10),
  releaseNotes: {
    'zh-CN':
      process.env.RELEASE_NOTES_ZH_CN ||
      `微光圣言 v${versionName}：新增应用内手动检查更新与自动下载安装，并持续打磨阅读与倾诉体验。`,
    'zh-TW':
      process.env.RELEASE_NOTES_ZH_TW ||
      `微光聖言 v${versionName}：新增應用程式內手動檢查更新與自動下載安裝，並持續打磨閱讀與傾訴體驗。`,
    en:
      process.env.RELEASE_NOTES_EN ||
      `Light of the Word v${versionName}: Added in-app manual update checks with direct download & install, plus UX refinements.`,
    ja:
      process.env.RELEASE_NOTES_JA ||
      `微光聖言 v${versionName}：アプリ内の手動アップデート確認と自動ダウンロード・インストールに対応しました。`,
    ko:
      process.env.RELEASE_NOTES_KO ||
      `작은 빛의 말씀 v${versionName}: 앱 내 수동 업데이트 확인 및 자동 다운로드·설치 기능을 추가했습니다.`,
  },
};

const metaPath = path.join(rootDir, 'releases', 'latest.json');
fs.writeFileSync(metaPath, JSON.stringify(metadata, null, 2), 'utf8');
console.log(
  `[publish-apk] Generated ${metaPath} (${(sizeBytes / (1024 * 1024)).toFixed(2)} MB, SHA-256: ${sha256})`
);

if (!process.argv.includes('--no-upload')) {
  const sshKey = path.join(
    process.env.USERPROFILE || process.env.HOME || '',
    '.ssh',
    'id_ed25519_racknerd'
  );
  const host = process.env.VPS_HOST || 'root@107.175.69.60';
  const remoteDir = '/opt/bible-interpretation-releases';
  const sshFlag = fs.existsSync(sshKey) ? `-i "${sshKey}" -o BatchMode=yes` : '';

  console.log(`[publish-apk] Uploading to ${host}:${remoteDir} ...`);
  execSync(
    `ssh ${sshFlag} ${host} "mkdir -p ${remoteDir}"`,
    { stdio: 'inherit' }
  );
  execSync(
    `scp ${sshFlag} "${apkPath}" "${host}:${remoteDir}/latest.apk"`,
    { stdio: 'inherit' }
  );
  execSync(
    `scp ${sshFlag} "${metaPath}" "${host}:${remoteDir}/latest.json"`,
    { stdio: 'inherit' }
  );
  execSync(
    `ssh ${sshFlag} ${host} "chown -R www-data:www-data ${remoteDir} && ls -lh ${remoteDir}"`,
    { stdio: 'inherit' }
  );
  console.log('[publish-apk] Published successfully to https://lampofword.uk/api/android/download');
}
