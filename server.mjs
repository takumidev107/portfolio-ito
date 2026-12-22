// Local static server for the mirrored site.
// Usage: node server.mjs [port]   ->  http://localhost:8080/
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { contentType } from './scripts/content-type.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'site');
const PORT = Number(process.argv[2] || process.env.PORT || 8080);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.wasm': 'application/wasm', '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};

function resolveFile(pathname) {
  const full = path.resolve(ROOT, `.${pathname}`);
  const relative = path.relative(ROOT, full);
  if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) return null;
  try {
    const st = fs.statSync(full);
    if (st.isFile()) return { file: full };
    if (st.isDirectory()) {
      const json = path.join(full, 'index.json');
      if (fs.existsSync(json)) return { file: json };
      if (!pathname.endsWith('/')) return { redirect: pathname + '/' };
      const idx = path.join(full, 'index.html');
      if (fs.existsSync(idx)) return { file: idx };
    }
  } catch {}
  return null;
}

function send(res, req, file, status = 200) {
  const st = fs.statSync(file);
  const type = contentType(file, TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream');
  const range = req.headers.range;
  if (range) {                                  // needed for video scrubbing
    const match = range.match(/^bytes=(\d*)-(\d*)$/);
    if (!match || (!match[1] && !match[2])) {
      res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end();
    }
    const [, s, e] = match;
    const start = s ? Number(s) : Math.max(0, st.size - Number(e));
    const end = s && e ? Math.min(Number(e), st.size - 1) : st.size - 1;
    if (start >= st.size || start > end) {
      res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end();
    }
    res.writeHead(206, { 'Content-Type': type, 'Content-Length': end - start + 1,
      'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes' });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(status, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

http.createServer((req, res) => {
  let url, pathname;
  try {
    url = new URL(req.url, 'http://localhost');
    const original = /\/_next\/image\/?$/.test(url.pathname) ? url.searchParams.get('url') : null;
    if (original && (!original.startsWith('/') || original.startsWith('//'))) throw new URIError('Expected a local image URL');
    pathname = decodeURIComponent(new URL(original || url.pathname, 'http://localhost').pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Invalid URL');
  }

  const r = resolveFile(pathname);
  if (r?.redirect) { res.writeHead(301, { Location: r.redirect + url.search }); return res.end(); }
  if (r?.file) return send(res, req, r.file);
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
}).listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}/`));
