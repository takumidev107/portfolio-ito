import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { readSiteRegistry } from './site-registry.ts';

// Self-host the exact glyphs used by this section, avoiding runtime font requests.
const clientFiles = (await fs.readdir('src', { recursive: true })).filter(file => /\.(ts|tsx)$/.test(file));
const sources = await Promise.all(clientFiles.map(file => fs.readFile(`src/${file}`, 'utf8')));
sources.push(JSON.stringify(readSiteRegistry(process.cwd())));
const glyphs = [...new Set(('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 !&.,:;/?%©°′—→↗’（）「」' + sources.join('')).match(/[\u3000-\u9fff\uff00-\uffef]|[\x20-\x7e©°′—→↗’]/g))].sort().join('');
const families = [
  ['Shippori Mincho B1', 'shippori', [500, 600, 700, 800]],
  ['Zen Kaku Gothic New', 'zen-kaku', [400, 500, 700]],
  ['Nunito', 'nunito', [400, 500, 600, 700, 800, 900]],
  ['Oswald', 'oswald', [500]],
];
await fs.mkdir('public/fonts', { recursive: true });
const rules = [];
const retainedFiles = new Set();
const facesToPrepare = families.flatMap(([family, slug, weights]) => weights.map(weight => [family, slug, weight]));
async function prepareFace(family, slug, weight) {
  const fontText = ['nunito', 'oswald'].includes(slug) ? glyphs.replace(/[^\x20-\x7e©°′—→↗’]/g, '') : glyphs;
  // Keep text requests short: long Google Fonts requests can silently return
  // the entire Japanese font, split across more than a hundred files.
  const chunks = Array.from({ length: Math.ceil([...fontText].length / 180) }, (_, i) => [...fontText].slice(i * 180, (i + 1) * 180).join(''));
    let totalBytes = 0;
    for (const [index, chunk] of chunks.entries()) {
      const hash = createHash('sha256').update(chunk).digest('hex').slice(0, 10);
      const path = `${slug}-${weight}-${index}-${hash}.woff2`;
      const range = [...chunk].map(character => `U+${character.codePointAt(0).toString(16)}`).join(',');
      const rule = `@font-face { font-family: '${family}'; font-style: normal; font-weight: ${weight}; font-display: swap; src: url('/fonts/${path}') format('woff2'); unicode-range: ${range}; }`;
      try {
        const cached = await fs.readFile(`public/fonts/${path}`);
        if (cached.subarray(0, 4).toString() === 'wOF2') { retainedFiles.add(path); totalBytes += cached.length; rules.push(rule); continue; }
      } catch { /* Generate the missing subset. */ }
      const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap&text=${encodeURIComponent(chunk)}`;
      const cssResponse = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' } });
      if (!cssResponse.ok) throw new Error(`${family}: ${cssResponse.status}`);
      const faces = [...(await cssResponse.text()).matchAll(/@font-face\s*\{([\s\S]*?)\}/g)];
      if (faces.length !== 1) throw new Error(`Expected one character subset for ${family}, received ${faces.length}.`);
      const face = faces[0][1];
      const fontUrl = face.match(/src:\s*url\(([^)]+)\)/)?.[1];
      if (!fontUrl) throw new Error(`No font URL returned for ${family}`);
      const response = await fetch(fontUrl);
      if (!response.ok) throw new Error(`Font download failed: ${response.status}`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (new TextDecoder().decode(bytes.slice(0, 4)) !== 'wOF2') throw new Error(`Invalid WOFF2 for ${family}`);
      await fs.writeFile(`public/fonts/${path}`, bytes);
      retainedFiles.add(path); totalBytes += bytes.length;
      rules.push(rule);
    }
    console.log(`${slug}-${weight}: ${chunks.length} subsets, ${totalBytes} bytes`);
}
await Promise.all(Array.from({ length: 3 }, async () => {
  while (facesToPrepare.length) await prepareFace(...facesToPrepare.shift());
}));
await fs.writeFile('src/fonts.css', rules.sort().join('\n') + '\n');
// Keep earlier versions available for open tabs and previously built pages.
console.log(`Prepared ${retainedFiles.size} immutable font subsets.`);
