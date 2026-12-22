'use client';

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Logo } from './Logo';
import { JapaneseClock } from './JapaneseClock';
import { LandingSections } from './landing/LandingSections';
import { FloatingContact, LandingFooter } from './landing/LandingFooter';
import { SHAPES } from '../three/settings';
import { workCategories, type WorkCategory } from '../data/categories';
import type { SceneController } from '../three/scene';
import { createLivingLandscape } from '../three/landscape';

interface HeroProps {
  categories?: WorkCategory[];
  acceptingInquiries?: boolean;
  isNavigating?: boolean;
}

function addRipple(event: MouseEvent<HTMLElement>) {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  const ripple = document.createElement('span');
  const diameter = Math.max(rect.width, rect.height) * 2;
  ripple.className = 'click-ripple';
  ripple.style.width = ripple.style.height = `${diameter}px`;
  ripple.style.left = `${(event.detail === 0 ? rect.width / 2 : event.clientX - rect.left) - diameter / 2}px`;
  ripple.style.top = `${(event.detail === 0 ? rect.height / 2 : event.clientY - rect.top) - diameter / 2}px`;
  element.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
}

function Status({ compact = false }: { compact?: boolean }) {
  return <span className={`availability ${compact ? 'availability--compact' : ''}`}><span className="status-light" /><span>{compact ? 'ご相談受付中' : 'ただいま新規のご相談を受け付けています'}</span></span>;
}

export function Hero({ categories = workCategories, acceptingInquiries = true, isNavigating = false }: HeroProps) {
  const assetBase = import.meta.env.DEV ? '' : '/proworks';
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const landscapeRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const controller = useRef<SceneController | null>(null);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('準備しています');
  const [ready, setReady] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const [activeShape, setActiveShape] = useState(0);
  const [pendingShape, setPendingShape] = useState<number | null>(null);
  const [fallback, setFallback] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightHeader, setLightHeader] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let revealTimer = 0, removeTimer = 0;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const complete = () => {
      if (cancelled) return;
      setProgress(100); setStage('まもなく始まります');
      revealTimer = window.setTimeout(() => {
        if (cancelled) return;
        setReady(true); document.body.style.overflow = previousOverflow;
        removeTimer = window.setTimeout(() => { if (!cancelled) setLoaderGone(true); }, 900);
      }, 280);
    };
    async function initialize() {
      try {
        // Avoid building seven sculptures when the browser cannot render them.
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) { setFallback(true); return; }
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        setProgress(20); setStage('色を整えています');
        // A blocked font host must not trap the visitor in the loader.
        // Fonts and the scene module can load independently.
        const [sceneModule] = await Promise.all([import('../three/scene'), Promise.race([Promise.all([
          document.fonts.load('800 60px "Shippori Mincho B1"', 'ご要望を、時間でかたちに。桜蝶薔薇馬扇心富士'),
          document.fonts.load('400 14px "Zen Kaku Gothic New"', 'ただいま新規のご相談を受け付けています'),
          document.fonts.load('800 18px "Nunito"'),
        ]), new Promise(resolve => setTimeout(resolve, 3500))])]);
        if (cancelled) return;
        setProgress(50); setStage('かたちを描いています');
        const shapes = await sceneModule.generateShapes(sceneModule.particleBudget(innerWidth, innerHeight), fraction => {
          if (!cancelled) setProgress(Math.round(50 + fraction * 40));
        });
        if (cancelled) return;
        setStage('まもなく始まります');
        controller.current = sceneModule.createParticleScene(canvasRef.current!, heroRef.current!, shapes, index => {
          if (!cancelled) { setActiveShape(index); setPendingShape(null); }
        }, () => { if (!cancelled) setFallback(true); });
      } catch (error) {
        console.warn('Particle scene unavailable; the accessible hero remains available.', error);
        if (!cancelled) setFallback(true);
      } finally { complete(); }
    }
    void initialize();
    return () => {
      cancelled = true; clearTimeout(revealTimer); clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
      controller.current?.dispose(); controller.current = null;
    };
  }, []);

  useEffect(() => {
    // Start after the loader so the particle build does not compete for the GPU.
    const canvas = landscapeRef.current, photo = photoRef.current, hero = heroRef.current;
    if (!ready || !canvas || !photo || !hero) return;
    const landscape = createLivingLandscape(canvas, photo, hero);
    return () => landscape?.dispose();
  }, [ready]);
  useEffect(() => { controller.current?.setNavigating(isNavigating); }, [isNavigating, ready]);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const darkRegions = [hero, document.getElementById('technology-stack')].filter((element): element is HTMLElement => element !== null);
    const visible = new Map<Element, boolean>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) visible.set(entry.target, entry.isIntersecting);
      setLightHeader(![...visible.values()].some(Boolean));
    }, { rootMargin: '-72px 0px 0px', threshold: 0 });
    darkRegions.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [menuOpen]);

  const shape = SHAPES[activeShape];
  const goToShape = (index: number) => {
    if (fallback) { setActiveShape(index); setPendingShape(null); return; }
    if (index === activeShape && pendingShape === null) return;
    setPendingShape(index); controller.current?.select(index);
  };
  const trackNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = event.currentTarget.getAttribute('href');
    if (href && !href.startsWith('#')) controller.current?.setNavigating(true);
    setMenuOpen(false);
  };

  return (
    <>
      <a className="skip-link" href="#hero-title">メインコンテンツへ</a>
      <header className={`site-header ${ready ? 'is-ready' : ''} ${lightHeader ? 'is-light' : ''}`} inert={!ready}>
        <div className="header-inner">
          <a href="#hero" className="brand" aria-label="proworks トップ"><Logo /><span className="brand-type">proworks<span>WEB DEVELOPMENT</span></span></a>
          <nav className={`desktop-nav ${menuOpen ? 'is-open' : ''}`} id="main-navigation" aria-label="メインナビゲーション">
            <a href="#works" onClick={trackNavigation}>Works<span>制作実績</span></a>
            <a href="#services" onClick={trackNavigation}>Services<span>サービス</span></a>
            <a href="#pricing" onClick={trackNavigation}>Pricing<span>料金</span></a>
            <a href="#concept" onClick={trackNavigation}>Concept<span>制作について</span></a>
            <a href="/contact" className="nav-contact" onClick={trackNavigation}>Contact<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M3 3h10v10" /></svg></a>
          </nav>
          {acceptingInquiries && <div className="header-status"><Status compact /></div>}
          <button type="button" className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'} aria-controls="main-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span /><span /></button>
        </div>
      </header>

      <main inert={!ready}>
        <section ref={heroRef} id="hero" className={`hero ${ready ? 'is-ready' : ''} ${fallback ? 'has-fallback' : ''}`} aria-labelledby="hero-title">
          <div className="hero-landscape" aria-hidden="true"><picture>
            <source media="(max-width: 980px) and (orientation: portrait)" srcSet={`${assetBase}/landing/hero-dream-lake-960.webp`} />
            <img src={`${assetBase}/landing/hero-dream-lake.webp`} alt="" width="1672" height="941" fetchPriority="high" decoding="async" ref={photoRef} />
          </picture><canvas ref={landscapeRef} className="hero-living" /></div>
          <div className="canvas-layer"><canvas ref={canvasRef} aria-hidden="true" />{fallback && <div className="fallback-art" aria-hidden="true"><div className="fallback-flower">{Array.from({ length: 5 }, (_, i) => <i key={i} style={{ '--petal': i } as CSSProperties} />)}<b /></div></div>}</div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-ornaments" aria-hidden="true"><span className="orbit orbit--one" /><span className="orbit orbit--two" /><span className="orbit-axis" /><span className="coordinate coordinate--top">35°40′ N&nbsp; 139°45′ E</span><span className="coordinate coordinate--left">CRAFTED WITH PRECISION, MADE WITH HEART.</span></div>

          <div className="hero-stage content-width">
            <div className="hero-copy">
              <p className="eyebrow"><span />WEB DESIGN &amp; DEVELOPMENT</p>
              <h1 id="hero-title" tabIndex={-1}>ご要望を、<br /><span className="gradient-text">24時間</span>で<br />かたちに。</h1>
              <div className="studio-signature"><span className="signature-line" /><div><p>proworks</p><span>WEB DEVELOPMENT</span></div></div>
              <p className="hero-description">Webサイト・LP制作から、WordPress構築・Webシステム開発まで。設計・デザイン・実装をひとつの窓口でお引き受けします。</p>
              {acceptingInquiries && <Status />}
              <div className="hero-actions">
                <a href="/contact" className="button button--primary" onClick={event => { addRipple(event); trackNavigation(event); }}><span>ご要望を送る</span><span className="button-arrow" aria-hidden="true">→</span></a>
                <a href="#concept" className="button button--secondary" onClick={trackNavigation}>制作の流れを見る<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5 4 4 4-4 4" /></svg></a>
              </div>
              <p className="copy-footnote"><span>ひとつの想いから、次の可能性へ。</span><i /></p>
            </div>

            <div className="scene-touch-area" data-scene-interaction aria-hidden="true" />
            <aside className="hero-information" aria-label="日本時間と粒子アート">
              <JapaneseClock />
              <div className="shape-information">
                <div className="shape-index"><span>PARTICLE ART</span><span>{String(activeShape + 1).padStart(2, '0')}<i> / 07</i></span></div>
                <div className="shape-name" key={activeShape}>
                  <span className="shape-number">{shape.number}<i /></span>
                  <div><p>{shape.name}</p><span className="shape-english">{shape.english}</span></div>
                </div>
                <p className="shape-caption">光が集まり、かたちになる。</p>
                <div className="shape-dots" role="group" aria-label="粒子アートの形状を選択">
                  {SHAPES.map((item, index) => <button type="button" key={item.name} aria-label={`${item.name}（${item.english}）を表示`} aria-pressed={index === activeShape} className={`${index === activeShape ? 'is-active' : ''} ${pendingShape === index ? 'is-pending' : ''}`} onClick={() => goToShape(index)}><span /></button>)}
                </div>
                <span className="scene-hint"><svg viewBox="0 0 12 16" aria-hidden="true"><rect x="2" y="1" width="8" height="13" rx="4" /><path d="M6 4v3" /></svg>CLICK TO TRANSFORM</span>
              </div>
            </aside>
            <div className="art-caption" aria-hidden="true"><span className="art-caption-line" /><span>想いは、<em>自由に</em>かたちを変える。</span><span className="art-caption-code">FORM {String(activeShape + 1).padStart(2, '0')}<i> / INFINITE POSSIBILITIES</i></span></div>
          </div>

          <div className="works-section" id="works">
            <div className="works-heading"><span className="works-rule" /><div><h2>WORKS</h2><p>カテゴリーから制作実績を見る</p></div><span className="works-rule" /></div>
            <div className="category-grid">
              {categories.map(category => <a key={category.id} className="category-card" href={category.href} style={{ '--category-color': category.color } as CSSProperties} onClick={event => { addRipple(event); trackNavigation(event); }} aria-label={`${category.name}の制作実績${category.count !== undefined ? ` ${category.count}件` : ''}を見る`}>
                <span className="category-interior" aria-hidden="true" /><span className="category-shine" aria-hidden="true" />
                <span className="category-mark" aria-hidden="true">{category.mark}</span>
                <span className="category-name"><strong>{category.name}</strong><span>{category.english}</span></span>
                <span className="category-count">{category.count !== undefined ? String(category.count).padStart(2, '0') : '—'}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M3 3h6v6" /></svg></span>
              </a>)}
              <a href="/works/" className="all-works" onClick={trackNavigation}><span>すべての制作実績</span><span>VIEW ALL WORKS <b aria-hidden="true">↗</b></span></a>
            </div>
            <div className="hero-bottom-note"><span>DESIGN THE VISION. BUILD THE FUTURE.</span><a href="#technology-stack">DISCOVER MY EXPERTISE ↓</a></div>
          </div>
          <a className="scroll-indicator" href="#works" aria-label="制作実績カテゴリーへスクロール"><span>SCROLL</span><i /></a>
        </section>
        <LandingSections />
      </main>
      <div inert={!ready}><LandingFooter /></div>
      <FloatingContact ready={ready} />

      {!loaderGone && <div className={`page-loader ${ready ? 'is-leaving' : ''}`} role="progressbar" aria-label="ヒーローの読み込み" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-valuetext={`${progress}% ${stage}`} aria-busy={!ready}>
        <div className="loader-content"><div className="loader-logo"><Logo /><span /></div><p className="loader-brand">proworks</p><span className="loader-subtitle">IDEAS INTO FORM</span><div className="loader-progress"><i style={{ transform: `scaleX(${progress / 100})` }} /></div><div className="loader-status"><span>{stage}</span><span>{String(progress).padStart(2, '0')}<i>%</i></span></div></div><span className="loader-coordinate">proworks · CREATIVE DEVELOPMENT STUDIO</span>
      </div>}
    </>
  );
}
