import fs from 'node:fs'; import path from 'node:path';
const OUT = process.argv[2];
const urls = fs.readFileSync(process.argv[3], 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
let ok = 0; const miss = [];
for (const p of urls) {
  const lp = path.join(OUT, ...decodeURIComponent(p).split('/').filter(Boolean));
  if (fs.existsSync(lp)) { ok++; continue; }
  const r = await fetch('https://portfolio.asura-works.info' + p).catch(() => null);
  if (r?.ok && !/text\/html/.test(r.headers.get('content-type') || '')) {
    fs.mkdirSync(path.dirname(lp), { recursive: true }); fs.writeFileSync(lp, Buffer.from(await r.arrayBuffer())); ok++;
  } else miss.push(`${r?.status ?? 'ERR'} ${p}`);
}
console.log('ok', ok, 'miss', miss.length, miss.join('\n'));
