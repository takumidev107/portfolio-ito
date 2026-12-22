import { useRef, useState, type ReactNode } from 'react';
import { faqs, featuredWorkIds, reasons, services, studio } from '../../data/landing';
import { works, type RegisteredWork } from '../../data/registry';
import { DevelopmentConcerns } from './DevelopmentConcerns';
import { LineIcon } from './LineIcon';
import { StudioVisual } from './StudioVisual';
import { ReasonIcon } from './ReasonIcon';
import { ProjectPreview } from '../ProjectPreview';
import { TechnologyStack } from './TechnologyStack';
import { CustomerVoices } from './CustomerVoices';
import '../../landing.css';
import '../../landing-reference.css';
import '../../landing-unified.css';
import '../../services.css';

export function SectionHeading({ number, english, title, children, align = 'center' }: { number: string; english: string; title: ReactNode; children?: ReactNode; align?: 'center' | 'left' }) {
  return <header className={`lp-heading lp-heading--${align}`}><span className="lp-section-dot" aria-hidden="true" /><p className="lp-kicker"><span className="lp-heading-number">{number} / </span>{english}</p><h2>{title}</h2>{children && <div className="lp-lead">{children}</div>}</header>;
}

const serviceImages = ['web-design', 'cms', 'commerce', 'ai-automation', 'system-integration', 'cloud-maintenance'] as const;

export function ServiceIllustration({ index }: { index: number }) {
  const base = import.meta.env.DEV ? '' : '/proworks';
  return <div className={`service-art service-art--${index}`} aria-hidden="true"><img src={`${base}/landing/${serviceImages[index]}.webp`} alt="" width="1536" height="1024" loading="lazy" decoding="async" /></div>;
}

function ReasonsSection() {
  return <section id="reasons" className="lp-section lp-reasons" aria-labelledby="reasons-title" data-landing-section="reasons"><div className="lp-container">
    <SectionHeading number="02" english="REASONS TO BE CHOSEN" title={<span id="reasons-title">つくる、その先まで。<br />頼れるパートナーに。</span>} />
    <div className="lp-ribbon"><span aria-hidden="true">〈</span> 想いを受け取り、必要なかたちへ。<span aria-hidden="true">〉</span></div>
    <ol className="reason-grid">{reasons.map((reason, i) => <li className="reason-card" key={reason.title}><div className="reason-orbit"><span className="reason-number">{String(i + 1).padStart(2, '0')}</span><span className="reason-medallion"><ReasonIcon index={i} /></span></div><h3>{reason.title}</h3><p>{reason.text}</p></li>)}</ol>
    <p className="lp-supporting-copy">速さも、美しさも、使い続けられることも。<br />ひとつずつ、丁寧に積み重ねます。</p>
    <div id="concept" className="lp-process" aria-labelledby="process-title"><div><p className="lp-kicker">MY PROCESS</p><h3 id="process-title">一歩ずつ、<br />確かなかたちに。</h3></div><ol>{['ご相談', '目的の整理・お見積り', '設計・デザイン', '実装・検証', '公開・改善'].map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol></div>
  </div></section>;
}

function ServicesSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  function openService(index: number) { setSelected(index); dialog.current?.showModal(); }
  const service = services[selected];
  return <section id="services" className="lp-section lp-services" aria-labelledby="services-title" data-landing-section="services"><div className="lp-container">
    <div className="services-intro">
      <SectionHeading number="03" english="SERVICES" align="left" title={<span id="services-title">伝わるサイトも、<br /><em>仕事が進む仕組みも。</em></span>}>
        <p>事業の魅力を届けたい。毎日の手間を減らしたい。<br />その想いを、デザインと開発でかたちにするフリーランスです。</p>
      </SectionHeading>
      <aside className="services-partner" aria-label="ご依頼いただく際の特徴">
        <span className="services-partner-label">YOUR CREATIVE PARTNER</span>
        <p>相談する人と、<br />つくる人が同じ。</p>
        <span className="services-partner-copy">ご相談・設計・デザイン・実装まで、<br />私が一貫して担当します。</span>
        <ul><li>小さな改修・部分的なご依頼も</li><li>作業範囲と費用は、着手前にご提案</li></ul>
      </aside>
    </div>
    <div className="services-menu-heading"><p>あなたの「こうしたい」から、選べます。</p><span>06 SERVICES / ONE PARTNER</span></div>
    <div className="service-grid">{services.map((item, i) => <article className="service-card" key={item.id}>
      <button type="button" onClick={() => openService(i)} aria-label={`${item.title}の詳細を見る`} aria-haspopup="dialog" aria-controls="service-details">
        <div className="service-card-bar"><i /><i /><i /><span>{String(i + 1).padStart(2, '0')} / {item.english}</span></div>
        <ServiceIllustration index={i} />
        <div className="service-card-copy"><span className="service-card-category">{item.title}</span><h3>{item.headline}</h3><p>{item.text}</p>
          <div className="service-card-topics">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="service-card-bottom"><small>できること・ご相談例を見る</small><span aria-hidden="true">↗</span></div>
        </div>
      </button>
    </article>)}</div>
    <div className="services-consultation"><div><p className="lp-kicker">LET’S START WITH A CONVERSATION</p><h3>「これ、頼める？」から<br />はじめましょう。</h3><p>仕様書がなくても、サービスを選びきれなくても大丈夫。<br />やりたいことを伺い、必要なところからご提案します。</p></div><a className="lp-pill" href="/contact">やりたいことを相談する <LineIcon name="arrow" /></a></div>
    <dialog id="service-details" className="lp-dialog service-dialog" ref={dialog} aria-labelledby="service-dialog-title" aria-describedby="service-dialog-description" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <button className="lp-dialog-close" type="button" aria-label="サービス詳細を閉じる" onClick={() => dialog.current?.close()}>×</button>
      <p className="lp-kicker">{service.title}</p><h2 id="service-dialog-title">{service.headline}</h2><p id="service-dialog-description">{service.text}</p><ServiceIllustration index={selected} />
      <div className="service-dialog-section"><h3>こんな方に</h3><p>{service.audience}</p></div>
      <div className="service-dialog-section"><h3>ご相談いただけること</h3><ul>{service.deliverables.map(item => <li key={item}><LineIcon name="check" />{item}</li>)}</ul></div>
      <div className="service-dialog-consultation"><h3>最初に、お聞かせください。</h3><p>{service.consultation}</p></div>
      <a className="lp-pill" href={`/contact?area=${service.area}`}>このサービスについて相談する <LineIcon name="arrow" /></a>
    </dialog>
  </div></section>;
}

function PricingSection() {
  const [sampleOpen, setSampleOpen] = useState(false);
  return <section id="pricing" className="lp-section lp-pricing" aria-labelledby="pricing-title" data-landing-section="pricing"><div className="lp-container">
    <SectionHeading number="04" english="BASIC CHARGE" title={<span id="pricing-title">必要な範囲を、<br className="lp-small-break" />わかりやすいお見積りに。</span>}><p>ご要望・規模・スケジュールに合わせて、<br />着手前に作業範囲と費用をご提案します。</p></SectionHeading>
    <div className="pricing-grid"><article className="price-card"><span className="price-label">制作・開発費</span><p className="price-english">DESIGN & DEVELOPMENT</p><h3>プロジェクトごとに<br /><em>個別お見積り</em></h3><p>必要なページ数・機能・制作範囲に応じて。<br />小さな改修から新規開発までご相談ください。</p><span className="price-corner" /></article><article className="price-card"><span className="price-label">保守・継続支援</span><p className="price-english">MAINTENANCE & SUPPORT</p><h3>公開した、その先も<br /><em>必要な範囲から</em></h3><p>更新・機能追加・運用改善など、<br />継続の期間と内容を整理してご提案します。</p><span className="price-corner" /></article></div>
    <p className="price-note">費用は案件ごとにお見積りします。作業範囲や公開後の支援も、事前に内容をご案内します。</p>
    <div className="pricing-actions"><a className="lp-pill" href="/contact">お見積り・ご相談はこちら <LineIcon name="arrow" /></a><button type="button" className="lp-text-link" aria-expanded={sampleOpen} aria-controls="estimate-sample" onClick={() => setSampleOpen(value => !value)}>お見積りの構成例を見る <span aria-hidden="true">{sampleOpen ? '−' : '+'}</span></button></div>
    {sampleOpen && <div className="estimate-sample" id="estimate-sample"><p className="lp-kicker">ESTIMATE SAMPLE / 構成例</p><dl>{[['要件整理・設計', '目的・必要な機能・サイト構成の整理'], ['デザイン・実装', 'ページ・コンポーネント・機能ごとの制作'], ['検証・公開', '表示・操作・レスポンシブの確認と公開準備'], ['任意の継続支援', '更新作業・保守・機能追加などを別途整理']].map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl><p>金額と納期は、仕様を確認したうえで個別にご案内します。追加のご依頼は着手前にご相談します。</p></div>}
  </div></section>;
}

function CasesSection() {
  const selected = featuredWorkIds.map(id => works.find(work => work.id === id)).filter((work): work is RegisteredWork => Boolean(work));
  const featured = [...selected, ...works.filter(work => !selected.some(item => item.id === work.id))].slice(0, 6);
  return <section id="development-cases" className="lp-section lp-cases" aria-labelledby="cases-title" data-landing-section="cases"><div className="lp-container">
    <SectionHeading number="05" english="DEVELOPMENT CASES" title={<span id="cases-title">想いが、動きはじめる。</span>} />
    <div className="lp-case-grid">{featured.map(work => <article className="lp-case" key={work.id} data-work-id={work.id}><a href={work.href} aria-label={`${work.title}の制作例を見る`}><div className="lp-case-image"><ProjectPreview work={work} /><span aria-hidden="true">↗</span></div><div className="lp-case-meta"><span>{work.label}</span><h3>{work.title}</h3><p>{work.description}</p></div></a></article>)}</div>
    <p className="lp-supporting-copy">デザインから、Webサイト、動くサービスまで。<br />公開中の制作例を、一部ご紹介します。</p>
    <p className="lp-section-more"><a className="lp-pill" href="/works/">制作実績をすべて見る <LineIcon name="arrow" /></a><span className="lp-work-count">{works.length} PROJECTS IN THE ARCHIVE</span></p>
  </div></section>;
}

function VoiceSection() {
  return <section id="voice" className="lp-section lp-voice" aria-labelledby="voice-title" data-landing-section="voice"><div className="lp-container">
    <SectionHeading number="06" english="USER VOICE" title={<span id="voice-title">信頼を、一緒に<br className="lp-small-break" />積み重ねていく。</span>} />
    <CustomerVoices />
    <p className="lp-supporting-copy">ひとつのご相談から、長く頼れる関係へ。</p>
  </div></section>;
}

function FAQSection() {
  return <section id="faq" className="lp-section lp-faq" aria-labelledby="faq-title" data-landing-section="faq"><div className="lp-container faq-layout"><div className="faq-intro"><SectionHeading number="07" english="FAQ" align="left" title={<span id="faq-title">はじめの疑問に、<br />お答えします。</span>}><p>ここにないことも、お気軽に。<br />わかる言葉で、丁寧にお伝えします。</p></SectionHeading><a className="lp-pill" href="/contact">相談してみる <LineIcon name="arrow" /></a></div><div className="faq-list">{faqs.map((faq, i) => <details className="faq-item" key={faq.question} open={i === 0}><summary><span className="faq-number">Q.{String(i + 1).padStart(2, '0')}</span><h3>{faq.question}</h3><span className="faq-toggle" aria-hidden="true" /></summary><div className="faq-answer"><span>A.</span><p>{faq.answer}</p></div></details>)}</div></div></section>;
}

function AboutSection() {
  return <section id="about" className="lp-section lp-about" aria-labelledby="about-title" data-landing-section="about"><div className="lp-container">
    <SectionHeading number="08" english="ABOUT ME" title={<span id="about-title">技術の向こうに、<br />人の想いを。</span>}><p>Shuu Ito / proworks</p></SectionHeading>
    <div className="about-layout"><div className="about-studio-card about-studio-card--code" aria-hidden="true"><StudioVisual variant="code" /></div><div className="about-studio-card about-studio-card--network" aria-hidden="true"><StudioVisual variant="network" /></div><div className="about-portrait"><img src={studio.portrait} alt="ノートパソコンに向かう、proworksのオリジナル男性キャラクター" width="1024" height="1024" loading="lazy" /><span className="about-photo-note">A PERSON BEHIND THE CODE.</span><span className="about-seal" aria-hidden="true">想いを<br />かたちに</span></div><div className="about-story"><div className="about-story-chrome" aria-hidden="true"><i /><i /><i /></div><p className="lp-kicker">INDEPENDENT ENGINEER & CREATIVE PARTNER</p><h3>何をつくるか、よりも。<br /><em>何のために、つくるのか。</em></h3><p>はじめまして、Shuu Itoです。proworksは、個人で活動するエンジニアである私の制作ブランドです。Webサイト・LP制作から、WordPress構築、業務システムやAIの開発まで。ご相談・設計・デザイン・実装を、私が一貫して担当します。</p><p>大切にしているのは、最初のかたちをお見せする「速さ」と、完成まで向き合う「丁寧さ」。技術だけで答えを決めず、事業や現場にとって使いやすい選択を、一緒に考えていきます。</p><div className="about-signature">Shuu Ito<span>proworks · WEB DEVELOPMENT</span></div><a className="lp-text-link" href="/contact">こんなことはできる？から、お聞かせください ↗</a></div></div>
    <div className="about-values">{[['01', 'Design with intention.', '伝わる設計', '美しさだけでなく、届けたい相手と目的から、情報と導線を組み立てます。'], ['02', 'Build with precision.', '確かな実装', '触れてわかる心地よさと、見えない部分の読みやすさ・保守性を大切に。'], ['03', 'Grow through dialogue.', '対話で育てる', '途中経過を共有しながら、小さな違和感を解消し、完成度を高めます。']].map(([number, english, title, text], i) => <article key={number}><div className="about-value-image"><StudioVisual variant={(['code', 'network', 'blueprint'] as const)[i]} /></div><span>{number}</span><p>{english}</p><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>;
}

export function ContactSection() {
  return <section id="contact" className="lp-section lp-contact" aria-labelledby="contact-title" data-landing-section="contact"><div className="lp-container"><div className="contact-banner"><div><p className="lp-kicker">09 / CONSULTATION & QUOTATION</p><h2 id="contact-title">そのアイデアを、<br />最初の一歩に。</h2><p>ご相談・お見積りから、お気軽に。<br />ご要望がまとまっていなくても大丈夫です。</p><a className="contact-email" href={`mailto:${studio.email}`}><LineIcon name="mail" />{studio.email}</a></div><div className="contact-banner-actions"><a href="/contact"><LineIcon name="mail" /><span>ご相談・お見積り</span><span aria-hidden="true">↗</span></a><a href={studio.chatwork} target="_blank" rel="noopener noreferrer"><LineIcon name="message" /><span>Chatworkで相談する</span><span aria-hidden="true">↗</span></a><span>YOUR NEXT CHAPTER STARTS HERE.</span></div></div></div></section>;
}

export function LandingSections() {
  return <div className="landing-content"><TechnologyStack /><DevelopmentConcerns /><ReasonsSection /><ServicesSection /><PricingSection /><CasesSection /><VoiceSection /><FAQSection /><AboutSection /><ContactSection /></div>;
}
