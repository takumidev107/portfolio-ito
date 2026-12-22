import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { technologyRows } from '../../data/technology';
import '../../technology-stack.css';

export function TechnologyStack() {
  const section = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const base = import.meta.env.DEV ? '' : '/proworks';

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const motionChange = () => setReduced(media.matches);
    const visibilityChange = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '60px' });
    if (section.current) observer.observe(section.current);
    media.addEventListener('change', motionChange);
    document.addEventListener('visibilitychange', visibilityChange);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', motionChange);
      document.removeEventListener('visibilitychange', visibilityChange);
    };
  }, []);

  function readManually() { setManual(true); setPaused(true); }

  return <section ref={section} id="technology-stack" className="technology-stack" aria-labelledby="technology-title" data-landing-section="technology" data-paused={paused || reduced || !inView || !pageVisible} data-manual={manual || reduced}>
    <div className="lp-container technology-intro">
      <div><p className="technology-eyebrow"><span aria-hidden="true" />DESIGN. DEVELOP. CONNECT.</p><h2 id="technology-title">TECHNOLOGY STACK<span aria-hidden="true">_</span></h2><p>技術をつなぎ、<strong>想いが動くかたちへ。</strong></p></div>
      <div className="technology-controls"><span>FRONTEND · MOBILE · BACKEND · AI · CLOUD</span>{!reduced ? <button type="button" aria-pressed={paused} aria-label={paused ? '技術スタックの自動再生を再開する' : '技術スタックの自動再生を停止する'} onClick={() => { setPaused(value => !value); if (paused) setManual(false); }}><svg viewBox="0 0 20 20" fill="none" aria-hidden="true">{paused ? <path d="m7 4 9 6-9 6V4Z" fill="currentColor" /> : <path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="2" />}</svg>{paused ? '再生する' : '動きを止める'}</button> : <span className="technology-manual-note">左右にスクロールしてご覧いただけます</span>}</div>
    </div>
    <div className="technology-rows">{technologyRows.map((row, index) => <div className={`technology-viewport technology-viewport--${index + 1}`} key={index} tabIndex={0} role="region" aria-label={`技術スタック${index + 1}行目。左右キーでスクロールできます。`} onFocus={readManually} onPointerDown={event => { if (event.pointerType === 'touch') readManually(); }}>
      <div className="technology-track">{[false, true].map(copy => <ul className={`technology-group${copy ? ' technology-group--copy' : ''}`} aria-hidden={copy || undefined} data-stack-primary={!copy || undefined} key={String(copy)}>{row.map(tech => <li className="technology-block" key={tech.id} style={{ '--technology-accent': tech.color } as CSSProperties}><span className="technology-icon"><img src={`${base}/technology/${tech.id}.svg`} width="34" height="34" alt="" loading="lazy" decoding="async" /></span><span className="technology-label"><strong>{tech.name}</strong><small>{tech.category}</small></span><span className="technology-node" aria-hidden="true" /></li>)}</ul>)}</div>
    </div>)}</div>
    <div className="lp-container technology-outro"><span aria-hidden="true" />目的に合わせた技術で、設計から公開後の改善まで。<span aria-hidden="true" /></div>
    <svg className="technology-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100V65C380 90 760 0 1100 28c140 12 240 30 340 24v48H0Z" fill="#f1faff" /><path d="M0 100V82C360 108 800 30 1100 43c150 7 250 29 340 28v29H0Z" fill="white" /></svg>
  </section>;
}
