import { useEffect, useRef, useState } from 'react';
import type { RegisteredWork } from '../data/registry';
import '../project-preview.css';

// The existing scroll PNGs are animated PNGs, not tall still images.
// Keep a small cache and create a fresh URL for each hover to restart at frame one.
const previews = new Map<string, Blob>();
function rememberPreview(source: string, blob: Blob) {
  previews.delete(source);
  previews.set(source, blob);
  while (previews.size > 4) previews.delete(previews.keys().next().value!);
}

export function ProjectPreview({ work, loading = 'lazy' }: { work: RegisteredWork; loading?: 'eager' | 'lazy' }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!work.scrollImage) return;
    const link = root.current?.closest('a');
    if (!link) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let hovered = false, focused = false, visible = true;
    const update = () => setActive((hovered || focused) && visible && !document.hidden && !reduced.matches);
    const enter = (event: PointerEvent) => { if (event.pointerType === 'mouse' || event.pointerType === 'pen') { hovered = true; update(); } };
    const leave = () => { hovered = false; update(); };
    const focus = () => { focused = link.matches(':focus-visible'); update(); };
    const blur = (event: FocusEvent) => { if (!(event.relatedTarget instanceof Node) || !link.contains(event.relatedTarget)) { focused = false; update(); } };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(link);
    link.addEventListener('pointerenter', enter);
    link.addEventListener('pointerleave', leave);
    link.addEventListener('focusin', focus);
    link.addEventListener('focusout', blur);
    reduced.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      link.removeEventListener('pointerenter', enter);
      link.removeEventListener('pointerleave', leave);
      link.removeEventListener('focusin', focus);
      link.removeEventListener('focusout', blur);
      reduced.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [work.scrollImage]);

  useEffect(() => {
    setSource(null); setReady(false); setFailed(false);
    if (!active || !work.scrollImage) return;
    const controller = new AbortController();
    let alive = true, objectUrl: string | undefined;
    const imageSource = work.scrollImage;
    const timer = window.setTimeout(async () => {
      try {
        let blob = previews.get(imageSource);
        if (!blob) {
          const response = await fetch(imageSource, { signal: controller.signal, cache: 'force-cache' });
          if (!response.ok) throw new Error(`Preview HTTP ${response.status}`);
          blob = await response.blob();
        }
        if (!alive) return;
        rememberPreview(imageSource, blob);
        objectUrl = URL.createObjectURL(blob);
        setSource(objectUrl);
      } catch { if (alive) setFailed(true); }
    }, 150);
    return () => {
      alive = false;
      clearTimeout(timer);
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [active, work.scrollImage]);

  const playing = active && source && ready;
  const pending = active && !ready && !failed;
  return <div ref={root} className="project-preview" data-preview-state={playing ? 'playing' : pending ? 'loading' : 'idle'}>
    <img className="project-preview-cover" src={work.image} alt={work.imageAlt} width="1440" height="792" loading={loading} decoding="async" />
    {active && source && <img className="project-preview-scroll" src={source} alt="" aria-hidden="true" width="540" height="297" onLoad={() => setReady(true)} onError={() => { setSource(null); setReady(false); setFailed(true); }} />}
    {pending && <span className="project-preview-loading" aria-hidden="true" />}
  </div>;
}
