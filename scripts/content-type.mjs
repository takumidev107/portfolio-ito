import fs from 'node:fs';

// The mirror also stores JSON API responses and RSS feeds as index.html.
export function contentType(file, fallback) {
  if (!file.endsWith('.html')) return fallback;
  const header = Buffer.alloc(512);
  const descriptor = fs.openSync(file, 'r');
  let size;
  try { size = fs.readSync(descriptor, header, 0, header.length, 0); }
  finally { fs.closeSync(descriptor); }
  const start = header.toString('utf8', 0, size).trimStart();
  if (start.startsWith('{') || start.startsWith('[')) return 'application/json; charset=utf-8';
  const root = start.replace(/^(?:(?:<\?[^>]*>|<!--[\s\S]*?-->)\s*)*/i, '');
  if (/^<(?:rss|feed|rdf:rdf)\b/i.test(root)) return 'application/xml; charset=utf-8';
  return fallback;
}
