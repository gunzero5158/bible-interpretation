import fs from 'node:fs';
import path from 'node:path';
import { DAILY_VERSES } from '../src/lib/verses';

const outDir = path.join(process.cwd(), 'public', 'data');
fs.mkdirSync(outDir, { recursive: true });

const outFile = path.join(outDir, 'verses-full.json');
const json = JSON.stringify(DAILY_VERSES);
fs.writeFileSync(outFile, json, 'utf8');

const sizeKb = (Buffer.byteLength(json, 'utf8') / 1024).toFixed(1);
console.log(
  `[mobile-export] Exported ${DAILY_VERSES.length} verses to ${outFile} (${sizeKb} KB)`
);
