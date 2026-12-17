import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const androidDir = path.join(rootDir, 'android');
const pkg = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')
);

const javaHome =
  process.env.JAVA_HOME ||
  (fs.existsSync('D:\\tools\\jdk-21') ? 'D:\\tools\\jdk-21' : '');
const androidHome =
  process.env.ANDROID_HOME ||
  process.env.ANDROID_SDK_ROOT ||
  (fs.existsSync('D:\\tools\\android-sdk') ? 'D:\\tools\\android-sdk' : '');

function run(cmd, cwd = rootDir, extraEnv = {}) {
  console.log(`\n[build-apk] > ${cmd}`);
  execSync(cmd, {
    cwd,
    stdio: 'inherit',
    env: {
      ...process.env,
      ...(javaHome ? { JAVA_HOME: javaHome } : {}),
      ...(androidHome
        ? { ANDROID_HOME: androidHome, ANDROID_SDK_ROOT: androidHome }
        : {}),
      ...extraEnv,
    },
  });
}

function main() {
  // 1. Export static Next.js bundle and sync Capacitor Android project
  run('node scripts/build-mobile.mjs');

  // 2. Refresh branded launcher icons and splash screens
  run('node scripts/generate-android-assets.mjs');

  // 3. Build Release APK via Gradle
  const gradlew = process.platform === 'win32' ? '.\\gradlew.bat' : './gradlew';
  run(`${gradlew} assembleRelease --no-daemon --max-workers=2`, androidDir);

  // 4. Copy signed APK to releases/
  const builtApk = path.join(
    androidDir,
    'app',
    'build',
    'outputs',
    'apk',
    'release',
    'app-release.apk'
  );
  if (!fs.existsSync(builtApk)) {
    throw new Error(`Expected APK not found at ${builtApk}`);
  }

  const releasesDir = path.join(rootDir, 'releases');
  fs.mkdirSync(releasesDir, { recursive: true });
  const targetApk = path.join(
    releasesDir,
    `LightOfTheWord-v${pkg.version}-android.apk`
  );
  fs.copyFileSync(builtApk, targetApk);
  const sizeMb = (fs.statSync(targetApk).size / (1024 * 1024)).toFixed(2);
  console.log(`\n[build-apk] Ready: ${targetApk} (${sizeMb} MB)`);
}

main();
