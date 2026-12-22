import { useEffect, useState } from 'react';
import { studio } from '../../data/landing';
import { works } from '../../data/registry';
import { Logo } from '../Logo';
import { LineIcon } from './LineIcon';

const footerLinks = [
  ['#concerns', '開発領域'], ['#reasons', '選ばれる理由'], ['#services', 'サービス'], ['#pricing', '料金・お見積り'],
  ['/works/', '制作実績'], ['#voice', 'お客様の声'], ['#faq', 'よくあるご質問'], ['#about', 'プロフィール'], ['#contact', 'ご相談・お問い合わせ'],
];

export function LandingFooter() {
  const preview = works.find(work => work.id === 'aonagi') ?? works[0];
  return <footer className="landing-footer" data-landing-section="explore"><div className="lp-explore"><a href="#services" className="explore-panel explore-panel--services" style={{ backgroundImage: `url(${import.meta.env.DEV ? '' : '/proworks'}/landing/web-design.webp)` }}><span className="explore-code" aria-hidden="true">&lt; ideas<br />&nbsp;&nbsp;become="real" /&gt;</span><div><span>10 / KEEP EXPLORING</span><h2>SERVICES</h2><p>できることから、次の可能性へ。</p></div><span className="explore-arrow" aria-hidden="true">↗</span></a><a href="/works/" className="explore-panel explore-panel--works" style={{ backgroundImage: `url(${preview.image})` }}><div><span>MY WORK, IN ACTION.</span><h2>WORKS</h2><p>想いを、かたちにした制作例。</p></div><span className="explore-arrow" aria-hidden="true">↗</span></a></div><div className="lp-container footer-main"><div className="footer-brand"><a className="brand" href="#hero" aria-label="proworks トップへ戻る"><Logo /><span className="brand-type">proworks<span>WEB DEVELOPMENT</span></span></a><p>想いを受け取り、<br />その先の可能性をつくる。</p><a href={`mailto:${studio.email}`}>{studio.email}</a></div><nav className="footer-nav" aria-label="フッターナビゲーション">{footerLinks.map(([href, label]) => <a key={href} href={href}><span aria-hidden="true">›</span>{label}</a>)}</nav><a className="footer-top" href="#hero" aria-label="ページの先頭へ戻る">↑<span>BACK TO TOP</span></a></div><div className="lp-container footer-bottom"><span>© {new Date().getFullYear()} proworks</span><span>DESIGN THE VISION. BUILD THE FUTURE.</span></div></footer>;
}

export function FloatingContact({ ready }: { ready: boolean }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(() => { try { return sessionStorage.getItem('proworks-contact-dismissed') === '1'; } catch { return false; } });
  useEffect(() => {
    if (!ready || dismissed) return;
    const concerns = document.getElementById('concerns'), contact = document.getElementById('contact');
    if (!concerns || !contact) return;
    const update = () => { const top = concerns.getBoundingClientRect().top, bottom = contact.getBoundingClientRect(); setVisible(top < 0 && !(bottom.top < innerHeight && bottom.bottom > 0)); };
    const observer = new IntersectionObserver(update); observer.observe(concerns); observer.observe(contact);
    addEventListener('scroll', update, { passive: true }); update();
    return () => { observer.disconnect(); removeEventListener('scroll', update); };
  }, [ready, dismissed]);
  if (!visible || dismissed) return null;
  return <aside className="floating-contact" aria-label="ご相談窓口"><button type="button" className="floating-contact-close" aria-label="ご相談案内を閉じる" onClick={() => { setDismissed(true); try { sessionStorage.setItem('proworks-contact-dismissed', '1'); } catch { /* Dismissal still works without storage. */ } }}>×</button><a href="/contact"><img src={studio.portrait} alt="" width="80" height="92" /><span><small>LET’S TALK</small><strong>ご相談・ご質問から<br />お気軽にどうぞ。</strong></span><LineIcon name="arrow" /></a></aside>;
}
