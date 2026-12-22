import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin, PreviewServer, ViteDevServer } from 'vite';
import { readSiteRegistry } from './site-registry.ts';
import { contentType } from './content-type.mjs';

const moduleName = 'virtual:site-registry';
const resolvedName = `\0${moduleName}`;
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.avif': 'image/avif',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.wasm': 'application/wasm', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.xml': 'text/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};

function sendFile(request: IncomingMessage, response: ServerResponse, file: string) {
  const stat = fs.statSync(file);
  const headers = { 'Content-Type': contentType(file, types[path.extname(file).toLowerCase()] ?? 'application/octet-stream'), 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
  const range = request.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
  if (range) {
    const start = range[1] ? Number(range[1]) : Math.max(0, stat.size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), stat.size - 1) : stat.size - 1;
    if (start >= stat.size || start > end) { response.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }); response.end(); return; }
    response.writeHead(206, { ...headers, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${stat.size}` });
    if (request.method === 'HEAD') response.end();
    else fs.createReadStream(file, { start, end }).pipe(response);
  } else {
    response.writeHead(200, { ...headers, 'Content-Length': stat.size });
    if (request.method === 'HEAD') response.end();
    else fs.createReadStream(file).pipe(response);
  }
}

function configureSiteServer(server: ViteDevServer | PreviewServer, workspaceRoot: string, preview = false) {
  server.middlewares.use((request, response, next) => {
    if (!request.url || !['GET', 'HEAD'].includes(request.method ?? '')) { next(); return; }
    let pathname: string;
    try {
      const url = new URL(request.url, 'http://localhost');
      const original = /\/_next\/image\/?$/.test(url.pathname) ? url.searchParams.get('url') : null;
      if (original && (!original.startsWith('/') || original.startsWith('//'))) { response.writeHead(400); response.end('Expected a local image URL'); return; }
      pathname = decodeURIComponent(new URL(original || url.pathname, 'http://localhost').pathname);
    }
    catch { response.writeHead(400); response.end('Invalid URL'); return; }
    if (!preview && /^\/(works|contact)\/?$/.test(pathname)) {
      // The gallery is part of React, while /works/<slug>/ remains the
      // existing project detail page, served below on the same origin.
      request.url = '/index.html'; next(); return;
    }
    if (pathname === '/' || pathname === '/index.html' || (!preview && (pathname.startsWith('/src/') || pathname.startsWith('/@') || pathname.startsWith('/node_modules/')))) { next(); return; }
    const root = path.join(workspaceRoot, 'site');
    let file = path.resolve(root, `.${pathname}`);
    const relative = path.relative(root, file);
    if (relative.startsWith('..') || path.isAbsolute(relative)) { response.writeHead(403); response.end(); return; }
    try {
      if (fs.statSync(file).isDirectory()) {
        const json = path.join(file, 'index.json');
        if (fs.existsSync(json)) file = json;
        else {
          if (!pathname.endsWith('/')) { response.writeHead(302, { Location: `${pathname}/${new URL(request.url, 'http://localhost').search}` }); response.end(); return; }
          file = path.join(file, 'index.html');
        }
      }
      if (fs.statSync(file).isFile()) { sendFile(request, response, file); return; }
    } catch { /* Check public and built assets next. */ }
    const publicFile = path.resolve(workspaceRoot, 'public', `.${pathname}`);
    const publicRelative = path.relative(path.join(workspaceRoot, 'public'), publicFile);
    if (!publicRelative.startsWith('..') && !path.isAbsolute(publicRelative) && fs.existsSync(publicFile) && fs.statSync(publicFile).isFile()) { sendFile(request, response, publicFile); return; }
    if (preview && pathname.startsWith('/assets/')) {
      const bundleRoot = path.join(root, 'proworks');
      const bundled = path.resolve(bundleRoot, `.${pathname}`);
      const bundledRelative = path.relative(bundleRoot, bundled);
      if (!bundledRelative.startsWith('..') && !path.isAbsolute(bundledRelative) && fs.existsSync(bundled) && fs.statSync(bundled).isFile()) { sendFile(request, response, bundled); return; }
    }
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('404 Not Found');
  });
}

export function siteRegistryPlugin(): Plugin {
  let workspaceRoot = '';
  return {
    name: 'proworks-site-registry',
    configResolved(config) { workspaceRoot = config.root; },
    resolveId(id) { if (id === moduleName) return resolvedName; },
    load(id) {
      if (id !== resolvedName) return;
      this.addWatchFile(path.join(workspaceRoot, 'site/index.html'));
      return `export default ${JSON.stringify(readSiteRegistry(workspaceRoot))};`;
    },
    handleHotUpdate({ file, server }) {
      if (path.resolve(file) !== path.join(workspaceRoot, 'site/index.html')) return;
      const registry = server.moduleGraph.getModuleById(resolvedName);
      if (registry) server.moduleGraph.invalidateModule(registry);
      server.ws.send({ type: 'full-reload' });
      return [];
    },
    configureServer(server) { configureSiteServer(server, workspaceRoot); },
    configurePreviewServer(server) { configureSiteServer(server, workspaceRoot, true); },
    closeBundle() {
      const builtEntry = path.join(workspaceRoot, 'site/proworks/index.html');
      if (!fs.existsSync(builtEntry)) return;
      const galleryEntry = path.join(workspaceRoot, 'site/works/index.html');
      const marker = '<meta name="proworks-entry" content="works">';
      if (fs.existsSync(galleryEntry) && !fs.readFileSync(galleryEntry, 'utf8').includes(marker)) {
        throw new Error('Refusing to overwrite an existing, unmanaged /works/index.html.');
      }
      const html = fs.readFileSync(builtEntry, 'utf8')
        .replace(/(href|src)="\.\//g, '$1="../proworks/')
        .replace(/<title>[^<]*<\/title>/, '<title>制作実績 | proworks</title>')
        .replace('</head>', `${marker}\n  </head>`);
      fs.mkdirSync(path.dirname(galleryEntry), { recursive: true });
      fs.writeFileSync(galleryEntry, html);
      const contactEntry = path.join(workspaceRoot, 'site/contact/index.html');
      const contactMarker = '<meta name="proworks-entry" content="contact">';
      if (fs.existsSync(contactEntry) && !fs.readFileSync(contactEntry, 'utf8').includes(contactMarker)) {
        throw new Error('Refusing to overwrite an existing, unmanaged /contact/index.html.');
      }
      const contactHtml = html.replace(marker, contactMarker).replace(/<title>[^<]*<\/title>/, '<title>ご相談・お見積り | proworks</title>');
      fs.mkdirSync(path.dirname(contactEntry), { recursive: true });
      fs.writeFileSync(contactEntry, contactHtml);
    },
  };
}
