import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const appDir = path.join(rootDir, 'src', 'app');
const stashDir = path.join(rootDir, '.mobile-export-stash');
const offlineJsonPath = path.join(rootDir, 'public', 'data', 'verses-full.json');

// Server-only or SEO-duplicated App Router entries temporarily stashed during static mobile export.
// In APK builds, all 754 verses load instantly from /data/verses-full.json via /verses/detail?id=...
const SERVER_ONLY_ENTRIES = ['api', 'sitemap.ts', 'robots.ts', 'verses/[id]'];

function run(cmd, extraEnv = {}) {
  console.log(`\n[build-mobile] > ${cmd}`);
  execSync(cmd, {
    cwd: rootDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      ...extraEnv,
    },
  });
}

function stashServerOnlyRoutes() {
  fs.rmSync(stashDir, { recursive: true, force: true });
  fs.mkdirSync(stashDir, { recursive: true });

  for (const rel of SERVER_ONLY_ENTRIES) {
    const src = path.join(appDir, rel);
    const dst = path.join(stashDir, rel);
    if (fs.existsSync(src)) {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.renameSync(src, dst);
      console.log(`[build-mobile] Stashed src/app/${rel}`);
    }
  }
}

function restoreServerOnlyRoutes() {
  if (!fs.existsSync(stashDir)) return;
  for (const rel of SERVER_ONLY_ENTRIES) {
    const dst = path.join(appDir, rel);
    const src = path.join(stashDir, rel);
    if (fs.existsSync(src)) {
      if (fs.existsSync(dst)) {
        fs.rmSync(dst, { recursive: true, force: true });
      }
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.renameSync(src, dst);
      console.log(`[build-mobile] Restored src/app/${rel}`);
    }
  }
  fs.rmSync(stashDir, { recursive: true, force: true });
}

function cleanupGeneratedPublicJson() {
  if (fs.existsSync(offlineJsonPath)) {
    fs.rmSync(offlineJsonPath, { force: true });
  }
  const dataDir = path.dirname(offlineJsonPath);
  if (fs.existsSync(dataDir) && fs.readdirSync(dataDir).length === 0) {
    fs.rmdirSync(dataDir);
  }
}

function flattenRscSegmentAliases(dir) {
  let created = 0;
  const walk = (currentDir) => {
    for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith('__next.')) {
          const baseName = entry.name;
          const collectTxt = (subDir, relParts) => {
            for (const sub of fs.readdirSync(subDir, { withFileTypes: true })) {
              const subFull = path.join(subDir, sub.name);
              if (sub.isDirectory()) {
                collectTxt(subFull, [...relParts, sub.name]);
              } else if (sub.name.endsWith('.txt')) {
                const flatName = [baseName, ...relParts, sub.name].join('.');
                const flatTarget = path.join(currentDir, flatName);
                if (!fs.existsSync(flatTarget)) {
                  fs.copyFileSync(subFull, flatTarget);
                  created += 1;
                }
              }
            }
          };
          collectTxt(fullPath, []);
        } else {
          walk(fullPath);
        }
      }
    }
  };
  walk(dir);
  if (created > 0) {
    console.log(`[build-mobile] Created ${created} flattened Next.js RSC route aliases.`);
  }
}

async function main() {
  const apiBase =
    process.env.NEXT_PUBLIC_API_BASE_URL || 'https://lampofword.uk';
  const skipCapSync = process.argv.includes('--no-sync');

  try {
    // 1. Generate offline 754-verse JSON for zero-network random draw in APK
    run('npx tsx scripts/export-verses-json.ts');

    // 2. Clean stale build outputs and stash server-only routes
    fs.rmSync(path.join(rootDir, '.next'), { recursive: true, force: true });
    fs.rmSync(path.join(rootDir, 'out'), { recursive: true, force: true });
    stashServerOnlyRoutes();

    // 3. Static export Next.js app for Capacitor WebView
    run('npx next build', {
      NEXT_MOBILE_EXPORT: '1',
      NEXT_PUBLIC_APP_MODE: 'mobile',
      NEXT_PUBLIC_API_BASE_URL: apiBase,
    });

    // 3.5 Flatten Next.js 16 nested __next.*/*.txt RSC files to eliminate 404 prefetch warnings
    flattenRscSegmentAliases(path.join(rootDir, 'out'));

    // 4. Verify critical exported files
    const requiredFiles = [
      'out/index.html',
      'out/verses/index.html',
      'out/verses/detail/index.html',
      'out/interpret/index.html',
      'out/counsel/index.html',
      'out/data/verses-full.json',
    ];
    for (const rel of requiredFiles) {
      const full = path.join(rootDir, rel);
      if (!fs.existsSync(full)) {
        throw new Error(`Missing expected static export artifact: ${rel}`);
      }
    }
    console.log('[build-mobile] Verified all critical static export artifacts.');

    // 5. Sync assets into android project if initialized
    if (!skipCapSync && fs.existsSync(path.join(rootDir, 'android'))) {
      run('npx cap sync android');
    }
  } finally {
    restoreServerOnlyRoutes();
    cleanupGeneratedPublicJson();
  }
}

main().catch((err) => {
  console.error('[build-mobile] Failed:', err);
  process.exit(1);
});
