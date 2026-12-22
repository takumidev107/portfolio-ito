import { useState } from 'react';
import { developmentAreas } from '../../data/landing';
import '../../concerns.css';

function WarningMark() {
  return <svg viewBox="0 0 34 34" fill="none" aria-hidden="true"><path d="M15.7 4.8a1.5 1.5 0 0 1 2.6 0l12 22a1.5 1.5 0 0 1-1.3 2.2H5a1.5 1.5 0 0 1-1.3-2.2l12-22Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M17 11v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><circle cx="17" cy="24.2" r="1.45" fill="currentColor" /></svg>;
}

function Gear({ x, y, radius, color }: { x: number; y: number; radius: number; color: string }) {
  const points = Array.from({ length: 48 }, (_, i) => {
    const a = i / 48 * Math.PI * 2, r = radius * (i % 6 < 3 ? 1 : .77);
    return `${Math.cos(a) * r},${Math.sin(a) * r}`;
  }).join(' ');
  return <g transform={`translate(${x} ${y})`} fill={color}><polygon points={points} /><circle r={radius * .43} fill="white" /></g>;
}

function DevelopmentIllustration() {
  return <svg className="concern-illustration" viewBox="0 0 340 340" aria-hidden="true">
    <defs>
      <linearGradient id="concern-aqua" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a1e9f2" /><stop offset=".55" stopColor="#53d4d3" /><stop offset="1" stopColor="#3dd3b6" /></linearGradient>
      <linearGradient id="concern-frame" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a7f2ec" /><stop offset="1" stopColor="#53c9e5" /></linearGradient>
      <linearGradient id="concern-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3f4b92" /><stop offset="1" stopColor="#5050ab" /></linearGradient>
      <linearGradient id="concern-phone" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8d79f5" /><stop offset=".6" stopColor="#6b62f0" /><stop offset="1" stopColor="#6f9cff" /></linearGradient>
      <linearGradient id="concern-phone-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6ae2ec" /><stop offset="1" stopColor="#43bfe4" /></linearGradient>
      <filter id="concern-tile-shadow" x="-45%" y="-35%" width="190%" height="200%"><feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#6a90c5" floodOpacity=".22" /></filter>
    </defs>
    <Gear x={215} y={72} radius={43} color="#ececf3" /><Gear x={73} y={251} radius={36} color="#ececf3" /><Gear x={286} y={175} radius={33} color="#ececf3" />
    <g filter="url(#concern-tile-shadow)">
      <rect x="237" y="64" width="74" height="76" rx="12" fill="url(#concern-aqua)" />
      <path d="M248 96a9 9 0 0 1 8-10 13 13 0 0 1 23-2 10 10 0 0 1 17 12h-48Z" fill="white" />
      <path d="M275 101v17m-7-6 7 8 7-8" stroke="white" strokeWidth="5" strokeLinejoin="round" />
    </g>
    <g filter="url(#concern-tile-shadow)">
      <rect x="24" y="73" width="53" height="55" rx="10" fill="url(#concern-frame)" />
      <rect x="31" y="80" width="39" height="41" rx="2" fill="url(#concern-screen)" />
      <g strokeLinecap="round" strokeWidth="1.5"><path d="M36 89h5m4 0h18m-27 6h13m-8 6h17m-22 6h12m-6 6h19" stroke="#8ddce9" /><path d="M44 89h6m-14 12h3m12 6h8" stroke="#fbcc4e" /></g>
      <rect x="21" y="137" width="56" height="57" rx="12" fill="url(#concern-aqua)" />
      <Gear x={49} y={165} radius={19} color="white" /><circle cx="49" cy="165" r="8" fill="#58cbda" />
    </g>
    <g filter="url(#concern-tile-shadow)">
      <rect x="81" y="96" width="155" height="114" rx="12" fill="url(#concern-frame)" />
      <rect x="90" y="105" width="137" height="95" rx="3" fill="url(#concern-screen)" />
      <g strokeLinecap="round" strokeWidth="2"><path d="M103 118h23m6 0h19m-42 8h10m7 0h37m-55 9h22m-15 8h16m6 0h45m-74 9h22m-14 8h50m-57 9h34m-27 8h52m-59 9h16m7 0h58" stroke="#fdcf43" /><path d="M154 118h33m-15 8h29m-66 9h57m-7 8h23m-73 9h25m6 0h42m-37 8h36m-60 9h57m-31 8h32m-23 9h25" stroke="#a4d9ec" /><path d="M100 126h2m-2 9h2m-2 8h2m-2 9h2m-2 8h2m-2 9h2m-2 8h2m-2 9h2" stroke="#9ab4e4" /></g>
    </g>
    <g filter="url(#concern-tile-shadow)">
      <rect x="65" y="204" width="73" height="51" rx="11" fill="url(#concern-aqua)" />
      <path d="m87 218-12 11 12 10m29-21 12 11-12 10m-11-25-9 30" fill="none" stroke="white" strokeWidth="5" strokeLinecap="square" strokeLinejoin="round" />
    </g>
    <ellipse cx="268" cy="324" rx="55" ry="7" fill="#ededf3" />
    <g filter="url(#concern-tile-shadow)">
      <rect x="232" y="190" width="72" height="130" rx="15" fill="#7569b2" />
      <rect x="232" y="199" width="72" height="111" rx="9" fill="url(#concern-phone)" />
      <rect x="257" y="196" width="22" height="4" rx="2" fill="#a095ce" />
      <rect x="242" y="226" width="52" height="56" rx="13" fill="url(#concern-phone-screen)" />
      <circle cx="268" cy="253" r="19" fill="none" stroke="white" strokeWidth="4" />
      <path d="m260 253 6 7 12-14" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>;
}

export function DevelopmentConcerns() {
  const [selected, setSelected] = useState<string>('ai');
  const current = developmentAreas.find(area => area.id === selected)!;
  return <section id="concerns" className="lp-section lp-concerns" aria-labelledby="concerns-title" data-landing-section="concerns">
    <div className="concern-orbit" aria-hidden="true"><i /><i /><b className="concern-orbit-top" /><b className="concern-orbit-node concern-orbit-node--outer" /><b className="concern-orbit-node concern-orbit-node--inner" /></div>
    <div className="lp-container">
      <header className="concern-heading"><p className="concern-heading-english"><span className="concern-visually-hidden">01 / </span>WHAT’S YOUR CONCERN</p><h2 id="concerns-title">その「つくりたい」に、技術で応える。</h2></header>
      <div className="concern-map">
        <div className="concern-column concern-column--left">{developmentAreas.slice(0, 5).map((area, i) => <button className={`concern-item ${selected === area.id ? 'is-active' : ''}`} key={area.id} aria-pressed={selected === area.id} aria-controls="concern-detail" title={`${String(i + 1).padStart(2, '0')} / ${area.english}`} onClick={() => setSelected(area.id)}><span className="concern-copy"><small className="concern-visually-hidden">{String(i + 1).padStart(2, '0')} / {area.english}</small><strong>{area.title}</strong></span><span className="concern-icon"><WarningMark /></span></button>)}</div>
        <div className="concern-center"><DevelopmentIllustration /></div>
        <div className="concern-column concern-column--right">{developmentAreas.slice(5).map((area, i) => <button className={`concern-item ${selected === area.id ? 'is-active' : ''}`} key={area.id} aria-pressed={selected === area.id} aria-controls="concern-detail" title={`${String(i + 6).padStart(2, '0')} / ${area.english}`} onClick={() => setSelected(area.id)}><span className="concern-icon"><WarningMark /></span><span className="concern-copy"><small className="concern-visually-hidden">{String(i + 6).padStart(2, '0')} / {area.english}</small><strong>{area.title}</strong></span></button>)}</div>
      </div>
      <div className="concern-selection"><p className="concern-introduction">いま企業が必要とする、10の開発領域。<br />まだ言葉にならない課題から、お聞かせください。</p><span className="concern-center-label">IDEAS INTO REALITY</span><div id="concern-detail" className="concern-detail" aria-live="polite" aria-atomic="true"><span>{current.role}</span><p>{current.detail}</p></div><a className="lp-text-link" href={`/contact?area=${current.id}`}>この分野について相談する <span aria-hidden="true">↗</span></a></div>
      <p className="lp-market-note">領域選定の参考：<a href="https://www.ipa.go.jp/digital/chousa/dx-trend/dx-trend-2026.html" target="_blank" rel="noopener noreferrer">IPA「DX動向2026」↗</a><span>・</span><a href="https://levtech.co.jp/research/6223976/" target="_blank" rel="noopener noreferrer">レバテック調査 ↗</a></p>
    </div>
  </section>;
}
