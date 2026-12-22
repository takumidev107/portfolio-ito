import { useEffect, useRef, useState } from 'react';
import { customerVoices, type CustomerVoice } from '../../data/customer-voices';
import '../../customer-voices.css';

function AnonymousIcon({ company }: { company: boolean }) {
  return <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{company ? <path d="M6 31V7h18v24M24 16h6v15M3 31h30M12 12h2m4 0h2m-8 6h2m4 0h2m-8 6h2m4 0h2M13 31v-4h6v4" /> : <><circle cx="18" cy="12" r="6" /><path d="M7 31v-3c0-7 5-10 11-10s11 3 11 10v3M10 31h16" /></>}</svg>;
}

function VoiceCard({ voice, index, copy }: { voice: CustomerVoice; index: number; copy: boolean }) {
  const company = voice.audience === 'business';
  const published = voice.status === 'published';
  return <article className={`feedback-panel${copy ? '' : ' feedback-card'}`} data-audience={voice.audience} data-status={voice.status}>
    <header><span className="feedback-avatar">{voice.portrait ? <img src={voice.portrait.src} alt={copy ? '' : voice.portrait.alt} width="72" height="72" loading="lazy" decoding="async" style={{ width: `${voice.portrait.frame[0]}%`, transform: `translate(-${voice.portrait.frame[1]}%, -${voice.portrait.frame[2]}%)` }} /> : <AnonymousIcon company={company} />}</span><div><p>{voice.label}</p><small>{company ? '企業' : '個人'} / {published ? '匿名のご感想' : '想定ケース'}</small></div><span className="feedback-number">{String(index + 1).padStart(2, '0')}</span></header>
    <div className="feedback-evaluation">{published && <span>ご感想</span>}<strong>{voice.evaluation}</strong></div>
    <div className="feedback-comment">
      <svg className="feedback-quote" viewBox="0 0 32 26" aria-hidden="true"><path d="M2 16C2 7 5 3 13 2v5c-4 1-5 3-5 6h6v11H2V16Zm17 0c0-9 3-13 11-14v5c-4 1-5 3-5 6h6v11H19V16Z" fill="currentColor" /></svg>
      <h4>{voice.title}</h4>
      {published ? <blockquote className="feedback-body">{voice.text}</blockquote> : <p className="feedback-body">{voice.text}</p>}
    </div>
    <footer>{published && <span className="feedback-status feedback-status--published"><i aria-hidden="true" />匿名のご感想</span>}<span className="feedback-footer-label">{published ? 'CUSTOMER VOICE' : '写真はイメージ・コメントはサンプル'}</span></footer>
  </article>;
}

type RowProps = { paused: boolean; reduced: boolean; restart: number; onManual: () => void };

function VoiceRow({ paused, reduced, restart, onManual }: RowProps) {
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const playback = useRef<Animation | null>(null);
  const pendingScroll = useRef<number | null>(null);
  const manualRef = useRef(false);
  const [manual, setManual] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const voices = customerVoices;
  const orderedVoices = voices.map((_, index) => voices[(index + startIndex) % voices.length]);
  const heading = '企業・個人の声';
  const id = 'feedback-all';
  const readManually = manual || reduced;

  useEffect(() => {
    const movingTrack = track.current;
    const group = movingTrack?.firstElementChild;
    if (!movingTrack || !group || readManually) return;

    const animation = movingTrack.animate([
      { transform: 'translate3d(0, 0, 0)' },
      { transform: 'translate3d(-50%, 0, 0)' },
    ], { duration: 1, iterations: Infinity, easing: 'linear', direction: 'normal' });
    animation.pause();
    playback.current = animation;
    let duration = 0;
    const resize = () => {
      const progress = duration ? Number(animation.currentTime ?? 0) / duration : 0;
      const speed = parseFloat(getComputedStyle(movingTrack).getPropertyValue('--feedback-flow-speed')) || 45;
      duration = group.getBoundingClientRect().width / speed * 1000;
      animation.effect!.updateTiming({ duration });
      animation.currentTime = progress * duration;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(group);
    resize();
    return () => {
      observer.disconnect();
      animation.cancel();
      playback.current = null;
    };
  }, [readManually]);

  useEffect(() => {
    if (paused) playback.current?.pause();
    else playback.current?.play();
  }, [paused, readManually]);

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      setAtStart(element.scrollLeft < 4);
      setAtEnd(element.scrollLeft + element.clientWidth >= element.scrollWidth - 4);
    };
    const resize = new ResizeObserver(update);
    resize.observe(element);
    if (track.current) resize.observe(track.current);
    element.addEventListener('scroll', update, { passive: true });
    update();
    return () => { resize.disconnect(); element.removeEventListener('scroll', update); };
  }, []);

  useEffect(() => {
    if (!restart) return;
    if (pendingScroll.current !== null) cancelAnimationFrame(pendingScroll.current);
    manualRef.current = false;
    if (rail.current) rail.current.scrollLeft = 0;
    setManual(false);
    setStartIndex(0);
  }, [restart]);

  useEffect(() => () => { if (pendingScroll.current !== null) cancelAnimationFrame(pendingScroll.current); }, []);

  function read(direction = 0) {
    if (!direction && (manualRef.current || reduced)) return;
    const element = rail.current;
    const movingTrack = track.current;
    if (!element || !movingTrack) return;
    const group = movingTrack.firstElementChild as HTMLElement | null;
    const card = group?.firstElementChild;
    if (!group || !card) return;
    const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(group).columnGap);
    let offset = element.scrollLeft;
    const switching = !manualRef.current && !reduced;
    if (switching) {
      const width = group.getBoundingClientRect().width;
      const translation = new DOMMatrix(getComputedStyle(movingTrack).transform).m41;
      offset = ((-translation % width) + width) % width;
      let first = Math.floor(offset / distance);
      offset -= first * distance;
      if (direction < 0) { first = (first + voices.length - 1) % voices.length; offset += distance; }
      setStartIndex(first);
    }
    if (!manualRef.current) {
      manualRef.current = true;
      setManual(true);
      onManual();
    }
    if (pendingScroll.current !== null) cancelAnimationFrame(pendingScroll.current);
    pendingScroll.current = requestAnimationFrame(() => {
      const maximum = element.scrollWidth - element.clientWidth;
      const target = offset + direction * distance;
      // Preserve the visible comment when switching to native scrolling.
      element.scrollTo({ left: Math.min(maximum, Math.max(0, offset)), behavior: 'instant' });
      if (direction) element.scrollTo({ left: Math.min(maximum, Math.max(0, target)), behavior: reduced ? 'instant' : 'smooth' });
      pendingScroll.current = null;
    });
  }

  return <div className="feedback-row" data-feedback-group="all" data-manual={readManually} data-paused={paused}>
    <div className="feedback-row-heading"><div><h3 id={`${id}-title`}>{heading}</h3><span>BUSINESSES & INDIVIDUALS<i aria-hidden="true" />{String(voices.length).padStart(2, '0')}</span></div><div className="feedback-navigation"><button type="button" disabled={readManually && atStart} aria-label={`${heading}の前の感想を見る`} aria-controls={id} onClick={() => read(-1)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4m5-5-5 5 5 5" /></svg></button><button type="button" disabled={readManually && atEnd} aria-label={`${heading}の次の感想を見る`} aria-controls={id} onClick={() => read(1)}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg></button></div></div>
    <div ref={rail} className="feedback-rail" id={id} role="region" aria-labelledby={`${id}-title`} aria-describedby="feedback-reading-hint" tabIndex={0} onFocus={event => { if (event.currentTarget.matches(':focus-visible')) read(); }} onKeyDown={event => { if (!readManually && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); read(event.key === 'ArrowLeft' ? -1 : 1); } }} onPointerDown={event => { if (event.pointerType === 'touch' || event.pointerType === 'pen') read(); }} onWheel={event => { if (event.deltaX || event.shiftKey) read(); }}>
      <div ref={track} className="feedback-track">{[false, true].map(copy => <div className={`feedback-group${copy ? ' feedback-group--copy' : ''}`} aria-hidden={copy || undefined} inert={copy || undefined} key={String(copy)}>{orderedVoices.map(voice => <VoiceCard voice={voice} index={voices.indexOf(voice)} copy={copy} key={voice.id} />)}</div>)}</div>
    </div>
  </div>;
}

export function CustomerVoices() {
  const section = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [restart, setRestart] = useState(0);
  const [inView, setInView] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const hasSamples = customerVoices.some(voice => voice.status === 'sample');

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const motionChange = () => setReduced(media.matches);
    const visibilityChange = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setRevealed(true);
    }, { rootMargin: '100px', threshold: 0 });
    if (section.current) observer.observe(section.current);
    media.addEventListener('change', motionChange);
    document.addEventListener('visibilitychange', visibilityChange);
    return () => { observer.disconnect(); media.removeEventListener('change', motionChange); document.removeEventListener('visibilitychange', visibilityChange); };
  }, []);

  function togglePlayback() {
    if (paused) { setRestart(value => value + 1); setPaused(false); }
    else setPaused(true);
  }

  return <div ref={section} className="feedback-content lp-container" data-revealed={revealed || reduced} data-paused={paused || reduced || !inView || !pageVisible}>
    <div className="feedback-toolbar"><p id="feedback-reading-hint">{reduced ? '左右にスクロールしてご覧いただけます。' : '右から左へ、自動で流れます。動きを止めてゆっくりご覧いただけます。'}</p>{!reduced && <button className="feedback-playback" type="button" aria-pressed={paused} aria-label={paused ? 'お客様の声の自動再生を再開する' : 'お客様の声の自動再生を停止する'} onClick={togglePlayback}><svg viewBox="0 0 20 20" aria-hidden="true">{paused ? <path d="m7 4 9 6-9 6V4Z" fill="currentColor" /> : <path d="M7 4v12M13 4v12" fill="none" stroke="currentColor" strokeWidth="2" />}</svg>{paused ? '再生する' : '動きを止める'}</button>}</div>
    {hasSamples && <p className="feedback-notice"><span aria-hidden="true" />掲載イメージ：コメントは架空のサンプルです。写真はイメージであり、写っている方の発言や利用実績を示すものではありません。</p>}
    <VoiceRow paused={paused || !inView || !pageVisible} reduced={reduced} restart={restart} onManual={() => setPaused(true)} />
    {hasSamples && <p className="feedback-photo-credit">写真素材：<a href="https://www.pakutaso.com/" target="_blank" rel="noopener noreferrer">ぱくたそ</a></p>}
  </div>;
}
