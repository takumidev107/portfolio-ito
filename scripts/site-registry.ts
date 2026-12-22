import fs from 'node:fs';
import path from 'node:path';

export interface RegistryWork {
  id: string;
  type: string;
  title: string;
  description: string;
  label: string;
  href: string;
  image: string;
  imageAlt: string;
  scrollImage: string | null;
}

function text(value = '') {
  const entities: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
  return value.replace(/<[^>]*>/g, '').replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, entity: string) => {
    if (entity.startsWith('#x')) return String.fromCodePoint(parseInt(entity.slice(2), 16));
    if (entity.startsWith('#')) return String.fromCodePoint(Number(entity.slice(1)));
    return entities[entity] ?? match;
  }).trim();
}

// Projects whose live site is hosted on an asura-works domain (Wix / Shopify).
// They stay in site/ but are left out of every project list.
export const excludedWorkIds: ReadonlySet<string> = new Set(['steel-recruit', 'bosai-association', 'auto-parts']);

/** The existing portfolio is the source of truth, not a second hand-written list. */
export function readSiteRegistry(workspaceRoot: string): RegistryWork[] {
  const siteRoot = path.join(workspaceRoot, 'site');
  const html = fs.readFileSync(path.join(siteRoot, 'index.html'), 'utf8');
  const works = [...html.matchAll(/<article\b([^>]*\bclass="project"[^>]*)>([\s\S]*?)<\/article>/g)].map(([, attributes, body]) => {
    const id = attributes.match(/data-project-id="([^"]+)"/)?.[1];
    const href = body.match(/class="project-link"[^>]*href="([^"]+)"/)?.[1];
    const imageTag = body.match(/<img\b[^>]*>/)?.[0] ?? '';
    const image = imageTag.match(/src="([^"]+)"/)?.[1]?.replace(/^\.\//, '/');
    const title = text(body.match(/<h3>([\s\S]*?)<\/h3>/)?.[1]);
    if (!id || !href || !image || !title) throw new Error(`Incomplete site registry entry: ${id ?? 'unknown'}`);
    for (const [url, isDirectory] of [[href, true], [image, false]] as const) {
      if (!url.startsWith('/')) throw new Error(`Expected a local registry URL: ${url}`);
      const pathname = decodeURIComponent(new URL(url, 'http://localhost').pathname);
      const file = path.join(siteRoot, pathname, ...(isDirectory ? ['index.html'] : []));
      if (!fs.existsSync(file)) throw new Error(`Missing registered work resource: ${file}`);
    }
    return {
      id, href, image, title,
      scrollImage: fs.existsSync(path.join(siteRoot, 'assets', `${id}-scroll.png`)) ? `/assets/${id}-scroll.png` : null,
      type: attributes.match(/data-category="([^"]+)"/)?.[1] ?? 'other',
      label: text(body.match(/class="project-category">([\s\S]*?)<\/p>/)?.[1]),
      description: text(body.match(/class="project-description">([\s\S]*?)<\/p>/)?.[1]),
      imageAlt: text(imageTag.match(/alt="([^"]*)"/)?.[1]) || title,
    };
  });
  const listed = works.filter(work => !excludedWorkIds.has(work.id));
  if (!listed.length || new Set(listed.map(work => work.id)).size !== listed.length) {
    throw new Error('Site registry must contain unique project entries.');
  }
  return listed;
}
