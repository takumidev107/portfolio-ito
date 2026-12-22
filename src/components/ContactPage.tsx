import { studio } from '../data/landing';
import { Logo } from './Logo';
import { LineIcon } from './landing/LineIcon';
import '../landing.css';

export function ContactPage() {
  const home = import.meta.env.DEV ? '/' : '/proworks/';
  return <div className="contact-page">
    <a className="skip-link" href="#contact-page-title">ご相談内容へ</a>
    <header className="contact-page-header">
      <a className="brand" href={home}><Logo /><span className="brand-type">{studio.name}<span>WEB DEVELOPMENT</span></span></a>
      <a href={home}>← トップへ戻る</a>
    </header>
    <main className="lp-container contact-page-main">
      <p className="lp-kicker">CONTACT / LET’S MAKE IT REAL.</p>
      <h1 id="contact-page-title">まずは、お話から。<br /><span>次のかたちを、一緒に。</span></h1>
      <p className="contact-page-lead">仕様がまとまっていなくても大丈夫です。<br />ご希望の窓口から、お気軽にお聞かせください。</p>
      <div className="contact-page-channels">
        <a href={`mailto:${studio.email}`}><LineIcon name="mail" /><span><small>EMAIL</small><strong>{studio.email}</strong></span><span aria-hidden="true">↗</span></a>
        <a href={studio.chatwork} target="_blank" rel="noopener noreferrer"><LineIcon name="message" /><span><small>CHATWORK ID</small><strong>{studio.chatworkId}</strong></span><span aria-hidden="true">↗</span></a>
      </div>
    </main>
    <footer className="lp-container contact-page-footer"><a href={home}>← {studio.name}へ戻る</a><span>© {new Date().getFullYear()} {studio.name}</span></footer>
  </div>;
}
