import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(workspace, 'site');
const publicRoot = path.join(workspace, 'public');
const output = path.join(workspace, 'artifacts', 'site-audit');
fs.mkdirSync(output, { recursive: true });

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(filename) : [filename];
  });
}
const files = walk(site);
const knownFiles = new Set([...files, ...walk(publicRoot)].map(file => path.normalize(file)));
const htmlFiles = files.filter(file => file.endsWith('.html'));
const pages = [];
const references = [];
const skipped = [];
const origin = 'http://localhost:5173';
const entities = value => value.replace(/&amp;|&#38;|&#x26;/gi, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");

function resource(raw, owner, kind, base = owner) {
  raw = entities(raw.trim());
  if (!raw || /^(?:data:|blob:|mailto:|tel:|javascript:|#)/i.test(raw) || /[{}]/.test(raw)) return;
  let url;
  try { url = new URL(raw, new URL(base, origin)); } catch { return; }
  if (kind === 'runtime-asset') {
    const prefix = ['/apps/fitstudion', '/web-apps/line-safety-check', '/web-services/moving-up'].find(prefix => owner.startsWith(prefix + '/'));
    // These clients pass project-relative root paths to their asset/base helpers.
    if (prefix && !url.pathname.startsWith(prefix + '/') && /^\/(?:brand\/|images\/|img\/|logo\.svg)/.test(url.pathname)) url.pathname = prefix + url.pathname;
  }
  const external = url.origin !== origin && url.hostname !== 'portfolio.asura-works.info';
  if (!external && /\/_next\/image\/?$/.test(url.pathname) && url.searchParams.has('url')) {
    resource(url.searchParams.get('url'), owner, kind, base); return;
  }
  let file = null;
  if (!external) {
    let pathname;
    try { pathname = decodeURIComponent(url.pathname); } catch { pathname = url.pathname; }
    for (const root of [site, publicRoot]) {
      const candidate = path.resolve(root, `.${pathname}`);
      if (!candidate.startsWith(root + path.sep) && candidate !== root) continue;
      const resolved = knownFiles.has(candidate) ? candidate : path.join(candidate, 'index.html');
      if (knownFiles.has(resolved)) { file = path.relative(workspace, resolved).replaceAll('\\', '/'); break; }
    }
  }
  references.push({ owner, kind, raw, url: external ? url.href : url.pathname + url.search + url.hash, external, file });
}

function cssReferences(text, owner, base = owner) {
  for (const match of text.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^\s)]+))\s*\)/gi)) resource(match[1] ?? match[2] ?? match[3], owner, 'css', base);
  for (const match of text.matchAll(/@import\s+["']([^"']+)["']/gi)) resource(match[1], owner, 'stylesheet', base);
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const owner = '/' + path.relative(site, file).replaceAll('\\', '/').replace(/index\.html$/, '');
  if (!/<(?:!doctype\s+html|html)\b/i.test(html)) { skipped.push(owner); continue; }
  pages.push(owner);
  const baseHref = html.match(/<base\b[^>]*href\s*=\s*["']([^"']+)/i)?.[1];
  const base = baseHref ? new URL(entities(baseHref), new URL(owner, origin)).href : owner;
  for (const match of html.matchAll(/<(img|source|script|link|a|iframe|video|audio|object|image|input|embed)\b([^>]+)>/gi)) {
    const [, name, body] = match;
    const tag = name.toLowerCase();
    const attributes = Object.fromEntries([...body.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(([, key, a, b, c]) => [key.toLowerCase(), a ?? b ?? c]));
    const kind = tag === 'a' ? 'link' : tag === 'link' ? attributes.rel ?? 'metadata' : tag === 'img' || tag === 'image' || tag === 'input' ? 'image' : tag;
    if (attributes.src) resource(attributes.src, owner, kind, base);
    if (attributes.href || attributes['xlink:href']) resource(attributes.href ?? attributes['xlink:href'], owner, kind, base);
    if (attributes.poster) resource(attributes.poster, owner, 'image', base);
    if (tag === 'object' && attributes.data) resource(attributes.data, owner, kind, base);
    for (const attribute of ['srcset', 'imagesrcset']) {
      if (attributes[attribute] && !attributes[attribute].startsWith('data:')) {
        for (const item of attributes[attribute].split(',')) resource(item.trim().split(/\s+/)[0], owner, 'image', base);
      }
    }
  }
  for (const match of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) cssReferences(match[1], owner, base);
  for (const match of html.matchAll(/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) cssReferences(entities(match[1] ?? match[2]), owner, base);
}
for (const file of files.filter(file => file.endsWith('.css'))) cssReferences(fs.readFileSync(file, 'utf8'), '/' + path.relative(site, file).replaceAll('\\', '/'));
for (const file of files.filter(file => file.endsWith('.svg'))) {
  const owner = '/' + path.relative(site, file).replaceAll('\\', '/');
  const svg = fs.readFileSync(file, 'utf8');
  for (const tag of svg.matchAll(/<(?:image|use)\b[^>]*>/gi)) {
    for (const attribute of tag[0].matchAll(/(?:\bxlink:href|\bhref)\s*=\s*["']([^"']+)["']/gi)) resource(attribute[1], owner, 'svg-asset');
  }
  cssReferences(svg, owner);
}
for (const file of files.filter(file => /\.(?:m?js|json)$/.test(file))) {
  const owner = '/' + path.relative(site, file).replaceAll('\\', '/');
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/["'`](\/[^"'`<>\s\\]+\.(?:png|jpe?g|webp|svg|gif|avif|ico|mp4|mp3|webm|ogg|glb|gltf|json|woff2?)(?:\?[^"'`\s\\]*)?)["'`]/gi)) resource(match[1], owner, 'runtime-asset');
  if (/\.m?js$/.test(file)) {
    for (const match of source.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)["']([^"']+)["']/g)) {
      if (/^[./][^\s(),]*\.[\w]+(?:[?#][^\s]*)?$/.test(match[1])) resource(match[1], owner, 'module');
    }
  }
}

const missing = references.filter(ref => !ref.external && !ref.file);
const external = references.filter(ref => ref.external);
const imageFiles = [...knownFiles].filter(file => /\.(?:png|jpe?g|webp|gif|svg|ico|avif)$/i.test(file));
const invalidImageFiles = [];
for (const file of imageFiles) {
  const descriptor = fs.openSync(file, 'r');
  const header = Buffer.alloc(1024);
  const size = fs.readSync(descriptor, header, 0, header.length, 0);
  fs.closeSync(descriptor);
  const extension = path.extname(file).toLowerCase();
  const valid = extension === '.png' ? header.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))
    : /^\.jpe?g$/.test(extension) ? header[0] === 0xff && header[1] === 0xd8
    : extension === '.webp' ? header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP'
    : extension === '.gif' ? /^GIF8[79]a/.test(header.toString('ascii', 0, 6))
    : extension === '.svg' ? /<svg\b/i.test(header.toString('utf8', 0, size))
    : extension === '.ico' ? header[0] === 0 && header[1] === 0 && header[2] === 1 && header[3] === 0
    : header.toString('ascii', 4, 8) === 'ftyp';
  if (!size || !valid) invalidImageFiles.push(path.relative(workspace, file).replaceAll('\\', '/'));
}
const grouped = new Map();
for (const ref of missing) {
  const key = ref.url.replace(/[?#].*$/, '');
  if (!grouped.has(key)) grouped.set(key, { url: key, kinds: [], owners: [] });
  const item = grouped.get(key);
  if (!item.kinds.includes(ref.kind)) item.kinds.push(ref.kind);
  if (!item.owners.includes(ref.owner)) item.owners.push(ref.owner);
}
const summary = {
  generatedAt: new Date().toISOString(), files: files.length, htmlFiles: htmlFiles.length,
  pages: pages.length, nonHtmlResponses: skipped.length, references: references.length,
  uniqueLocalResources: new Set(references.filter(ref => !ref.external).map(ref => ref.url.replace(/[?#].*$/, ''))).size,
  missingReferences: missing.length, missingResources: grouped.size,
  missingByKind: Object.fromEntries([...new Set(missing.map(ref => ref.kind))].map(kind => [kind, missing.filter(ref => ref.kind === kind).length])),
  externalResources: new Set(external.map(ref => ref.url)).size,
  imageFiles: imageFiles.length, invalidImageFiles: invalidImageFiles.length,
};
const images = imageFiles.map(file => ({
  file: path.relative(workspace, file).replaceAll('\\', '/'),
  url: '/' + path.relative(file.startsWith(publicRoot + path.sep) ? publicRoot : site, file).split(path.sep).map(encodeURIComponent).join('/'),
}));
fs.writeFileSync(path.join(output, 'static.json'), JSON.stringify({ summary, pages, skipped, images, invalidImageFiles, missing: [...grouped.values()], external, references }, null, 2));
console.log(JSON.stringify(summary, null, 2));
console.log('First missing resources:', JSON.stringify([...grouped.values()].slice(0, 25), null, 2));
if (invalidImageFiles.length) console.log('Invalid image signatures:', JSON.stringify(invalidImageFiles, null, 2));
if (missing.length || invalidImageFiles.length) process.exitCode = 1;
