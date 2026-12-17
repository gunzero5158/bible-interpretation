import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const resDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'res');

if (!fs.existsSync(resDir)) {
  console.error('[android-assets] android res directory not found:', resDir);
  process.exit(1);
}

// High-resolution full icon (Scheme 1: Sanctuary Navy & Morning Gold Cross)
const fullIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1b2b4a"/>
      <stop offset="100%" stop-color="#0d1629"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="44%">
      <stop offset="0%" stop-color="#ffe7a3" stop-opacity="0.58"/>
      <stop offset="55%" stop-color="#d6ab56" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#d6ab56" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fae4a6"/>
      <stop offset="50%" stop-color="#dfb258"/>
      <stop offset="100%" stop-color="#b4802a"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="512" height="512" fill="url(#bg)"/>
  <circle cx="256" cy="212" r="196" fill="url(#glow)"/>
  <circle cx="256" cy="212" r="118" fill="none" stroke="#e6c06c" stroke-opacity="0.38" stroke-width="11"/>
  <path d="M256 102V412M146 212H366" stroke="url(#gold)" stroke-width="44" stroke-linecap="round"/>
  <path d="M256 158L270 198L310 212L270 226L256 266L242 226L202 212L242 198Z" fill="#fff9e8"/>
</svg>`;

// Adaptive icon foreground (centered inside the 66% safe zone on transparent canvas)
const adaptiveForegroundSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 432" width="432" height="432">
  <defs>
    <radialGradient id="fg-glow" cx="50%" cy="45%" r="36%">
      <stop offset="0%" stop-color="#ffe7a3" stop-opacity="0.55"/>
      <stop offset="55%" stop-color="#d6ab56" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#d6ab56" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fg-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fae4a6"/>
      <stop offset="50%" stop-color="#dfb258"/>
      <stop offset="100%" stop-color="#b4802a"/>
    </linearGradient>
  </defs>
  <circle cx="216" cy="196" r="136" fill="url(#fg-glow)"/>
  <circle cx="216" cy="196" r="72" fill="none" stroke="#e6c06c" stroke-opacity="0.42" stroke-width="7.5"/>
  <path d="M216 126V312M148 196H284" stroke="url(#fg-gold)" stroke-width="28" stroke-linecap="round"/>
  <path d="M216 162L225 187L250 196L225 205L216 230L207 205L182 196L207 187Z" fill="#fff9e8"/>
</svg>`;

// Branded splash screen (Sanctuary Navy with subtle rose window halo and golden cross)
function buildSplashSvg(width, height) {
  const cx = width / 2;
  const cy = height * 0.44;
  const unit = Math.min(width, height);
  const glowR = unit * 0.34;
  const ringR1 = unit * 0.24;
  const ringR2 = unit * 0.145;
  const crossTop = cy - unit * 0.135;
  const crossBottom = cy + unit * 0.235;
  const crossHalfW = unit * 0.135;
  const strokeW = Math.max(12, unit * 0.044);
  const starR = unit * 0.068;
  const starIn = unit * 0.018;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="sp-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#172540"/>
        <stop offset="55%" stop-color="#101829"/>
        <stop offset="100%" stop-color="#0b111e"/>
      </linearGradient>
      <radialGradient id="sp-glow" cx="50%" cy="44%" r="40%">
        <stop offset="0%" stop-color="#ffe7a3" stop-opacity="0.34"/>
        <stop offset="55%" stop-color="#d6ab56" stop-opacity="0.10"/>
        <stop offset="100%" stop-color="#d6ab56" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="sp-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fae4a6"/>
        <stop offset="50%" stop-color="#dfb258"/>
        <stop offset="100%" stop-color="#b4802a"/>
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#sp-bg)"/>
    <circle cx="${cx}" cy="${cy}" r="${glowR}" fill="url(#sp-glow)"/>
    <circle cx="${cx}" cy="${cy}" r="${ringR1}" fill="none" stroke="#e6c06c" stroke-opacity="0.14" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="${ringR2}" fill="none" stroke="#e6c06c" stroke-opacity="0.34" stroke-width="${Math.max(4, unit * 0.011)}"/>
    <path d="M${cx} ${crossTop}V${crossBottom}M${cx - crossHalfW} ${cy}H${cx + crossHalfW}" stroke="url(#sp-gold)" stroke-width="${strokeW}" stroke-linecap="round"/>
    <path d="M${cx} ${cy - starR}L${cx + starIn} ${cy - starIn}L${cx + starR} ${cy}L${cx + starIn} ${cy + starIn}L${cx} ${cy + starR}L${cx - starIn} ${cy + starIn}L${cx - starR} ${cy}L${cx - starIn} ${cy - starIn}Z" fill="#fff9e8"/>
  </svg>`;
}

const mipmapDensities = [
  { dir: 'mipmap-mdpi', legacy: 48, foreground: 108 },
  { dir: 'mipmap-hdpi', legacy: 72, foreground: 162 },
  { dir: 'mipmap-xhdpi', legacy: 96, foreground: 216 },
  { dir: 'mipmap-xxhdpi', legacy: 144, foreground: 324 },
  { dir: 'mipmap-xxxhdpi', legacy: 192, foreground: 432 },
];

const splashSpecs = [
  { dir: 'drawable', width: 1080, height: 1920 },
  { dir: 'drawable-port-mdpi', width: 320, height: 480 },
  { dir: 'drawable-port-hdpi', width: 480, height: 800 },
  { dir: 'drawable-port-xhdpi', width: 720, height: 1280 },
  { dir: 'drawable-port-xxhdpi', width: 960, height: 1600 },
  { dir: 'drawable-port-xxxhdpi', width: 1280, height: 1920 },
  { dir: 'drawable-land-mdpi', width: 480, height: 320 },
  { dir: 'drawable-land-hdpi', width: 800, height: 480 },
  { dir: 'drawable-land-xhdpi', width: 1280, height: 720 },
  { dir: 'drawable-land-xxhdpi', width: 1600, height: 960 },
  { dir: 'drawable-land-xxxhdpi', width: 1920, height: 1280 },
];

async function renderCircleIcon(size) {
  const circleMask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`
  );
  const base = await sharp(Buffer.from(fullIconSvg))
    .resize(size, size)
    .png()
    .toBuffer();
  return sharp(base)
    .composite([{ input: circleMask, blend: 'dest-in' }])
    .png()
    .toBuffer();
}

async function main() {
  // 1. Launcher icons across all Android densities
  for (const spec of mipmapDensities) {
    const targetDir = path.join(resDir, spec.dir);
    fs.mkdirSync(targetDir, { recursive: true });

    await sharp(Buffer.from(fullIconSvg))
      .resize(spec.legacy, spec.legacy)
      .png()
      .toFile(path.join(targetDir, 'ic_launcher.png'));

    const roundBuf = await renderCircleIcon(spec.legacy);
    fs.writeFileSync(path.join(targetDir, 'ic_launcher_round.png'), roundBuf);

    await sharp(Buffer.from(adaptiveForegroundSvg))
      .resize(spec.foreground, spec.foreground)
      .png()
      .toFile(path.join(targetDir, 'ic_launcher_foreground.png'));
  }

  // 2. Adaptive icon background color XML
  const valuesDir = path.join(resDir, 'values');
  fs.mkdirSync(valuesDir, { recursive: true });
  fs.writeFileSync(
    path.join(valuesDir, 'ic_launcher_background.xml'),
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#101829</color>\n</resources>\n`,
    'utf8'
  );

  // 3. Adaptive icon descriptors for Android 8.0+ (API 26+)
  const anydpiDir = path.join(resDir, 'mipmap-anydpi-v26');
  fs.mkdirSync(anydpiDir, { recursive: true });
  const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`;
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher.xml'), adaptiveXml, 'utf8');
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher_round.xml'), adaptiveXml, 'utf8');

  // 4. Branded Splash Screens
  for (const sp of splashSpecs) {
    const targetDir = path.join(resDir, sp.dir);
    fs.mkdirSync(targetDir, { recursive: true });
    const svg = buildSplashSvg(sp.width, sp.height);
    await sharp(Buffer.from(svg))
      .png({ compressionLevel: 9 })
      .toFile(path.join(targetDir, 'splash.png'));
  }

  console.log('[android-assets] Generated all launcher icons, adaptive icons, and splash screens.');
}

main().catch((err) => {
  console.error('[android-assets] Failed:', err);
  process.exit(1);
});
