import { useEffect, useMemo, useState } from 'react';
import { Logo } from './Logo';
import { ProjectPreview } from './ProjectPreview';
import { workCategories } from '../data/categories';
import { getCategoryWorks, works } from '../data/registry';
import '../works.css';

const homeHref = import.meta.env.DEV ? '/#works' : '/proworks/#works';

function readSelectedCategory() {
  const category = new URLSearchParams(location.search).get('category');
  return workCategories.some(item => item.id === category) ? category! : 'all';
}

export function WorksGallery() {
  const [selected, setSelected] = useState(readSelectedCategory);
  const [search, setSearch] = useState('');
  const category = workCategories.find(item => item.id === selected);
  const title = category?.name ?? 'すべての制作実績';
  const matchingWorks = useMemo(() => {
    const keywords = search.trim().toLocaleLowerCase('ja');
    return getCategoryWorks(selected).filter(work => !keywords || `${work.title} ${work.description} ${work.label}`.toLocaleLowerCase('ja').includes(keywords));
  }, [selected, search]);

  useEffect(() => {
    const popstate = () => { setSelected(readSelectedCategory()); setSearch(''); };
    addEventListener('popstate', popstate);
    return () => removeEventListener('popstate', popstate);
  }, []);
  useEffect(() => { document.title = `${title} | proworks`; }, [title]);

  function selectCategory(id: string) {
    const url = new URL(location.href);
    if (id === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', id);
    if (url.href !== location.href) history.pushState(null, '', url);
    setSelected(id); setSearch('');
  }

  return (
    <div className="gallery-page">
      <a className="skip-link" href="#gallery-results">制作実績一覧へ</a>
      <header className="gallery-header">
        <a href={homeHref} className="brand" aria-label="proworks ヒーローへ戻る"><Logo /><span className="brand-type">proworks<span>WEB DEVELOPMENT</span></span></a>
        <a href={homeHref} className="gallery-back"><span aria-hidden="true">←</span> ヒーローへ戻る</a>
      </header>
      <main className="gallery-main">
        <div className="gallery-intro">
          <p className="gallery-eyebrow">SELECTED WORKS <span> / {String(works.length).padStart(2, '0')} PROJECTS</span></p>
          <h1>想いを、<br className="gallery-mobile-break" /><span className="gradient-text">かたちにした</span>実績。</h1>
          <p className="gallery-lead">Webサイトから、サービス、デザインまで。<br />カテゴリーから、それぞれの仕事をご覧いただけます。</p>
        </div>

        <nav className="gallery-filters" aria-label="制作実績をカテゴリーで絞り込む">
          <button type="button" aria-pressed={selected === 'all'} onClick={() => selectCategory('all')}>すべて<span>{works.length}</span></button>
          {workCategories.map(item => <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => selectCategory(item.id)}>{item.name}<span>{item.count}</span></button>)}
        </nav>

        <div className="gallery-results-header">
          <div><p className="gallery-result-kicker">{category?.english ?? 'ALL WORKS'}</p><h2 id="gallery-results" tabIndex={-1}>{title}<span>{String(matchingWorks.length).padStart(2, '0')}</span></h2></div>
          <label className="gallery-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="作品名・キーワードで探す" aria-label="制作実績を検索" /></label>
        </div>
        <p className="gallery-result-status" role="status" aria-live="polite">{title}：{matchingWorks.length}件{search && `（「${search}」の検索結果）`}</p>

        <div className="gallery-grid">
          {matchingWorks.map((work, index) => <article className="work-card" key={work.id} data-work-id={work.id}>
            <a href={work.href} aria-label={`${work.title}の紹介を見る`}>
              <div className="work-card-image"><ProjectPreview work={work} loading={index < 3 ? 'eager' : 'lazy'} /><span>VIEW PROJECT <i aria-hidden="true">↗</i></span></div>
              <div className="work-card-text"><p>{work.label}</p><div><h3>{work.title}</h3><span aria-hidden="true">↗</span></div><p className="work-card-description">{work.description}</p></div>
            </a>
          </article>)}
        </div>
        {!matchingWorks.length && <div className="gallery-empty"><p>該当する制作実績はありません。</p><button type="button" onClick={() => { setSearch(''); selectCategory('all'); }}>すべての実績を見る →</button></div>}
        <footer className="gallery-footer"><a href={homeHref}>← ヒーローへ戻る</a><span>© proworks</span></footer>
      </main>
    </div>
  );
}
