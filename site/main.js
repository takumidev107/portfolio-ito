const isEnglish = document.documentElement.lang === 'en';
const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('.project')];
const projectList = document.querySelector('#project-list');
const emptyState = document.querySelector('.empty-state');
const groups = [
  { key: 'websites', label: isEnglish ? 'Websites' : 'ウェブサイト' },
  { key: 'lp', label: isEnglish ? 'Landing Pages' : 'LP' },
  { key: 'wordpress', label: 'WordPress' },
  { key: 'figma', label: 'Figma' },
  { key: 'wix', label: 'Wix' },
  { key: 'studio', label: 'Studio' },
  { key: 'shopify', label: 'Shopify' },
  { key: 'services', label: isEnglish ? 'Web Services' : 'ウェブサービス' },
  { key: 'webapps', label: isEnglish ? 'Web Apps' : 'ウェブアプリ' },
  { key: 'apps', label: isEnglish ? 'Apps' : 'アプリ' },
  { key: 'arts', label: isEnglish ? 'Art' : 'アート' },
  { key: 'games', label: isEnglish ? 'Games' : 'ゲーム' },
  { key: 'other', label: isEnglish ? 'Other' : 'その他' },
];
const labels = { all: isEnglish ? 'All' : 'すべて', ...Object.fromEntries(groups.map(group => [group.key, group.label])) };
const lpSlugs = new Set(['kankindo', 'lalala-q4', 'miranage']);
const serviceSlugs = new Set(['cafe-mog', 'staffy', 'animaly', 'remote-workers', 'furimanbo', 'oshibit', 'write-hub', 'agrimatch', 'tsugutte', 'corsage']);
const webAppSlugs = new Set(['salons-up', 'mitsumate', 'ez-crane', 'oripa-gacha', 'scratch-up', 'clinic-reserve']);

function projectGroup(project) {
  const aliases = { web_site: 'websites', web_service: 'services', web_app: 'webapps', app: 'apps', art: 'arts', game: 'games' };
  if (project.dataset.category !== 'sites') return aliases[project.dataset.category] ?? project.dataset.category;
  const slug = project.querySelector('.project-link').pathname.split('/').filter(Boolean).at(-1);
  if (lpSlugs.has(slug)) return 'lp';
  if (serviceSlugs.has(slug)) return 'services';
  if (webAppSlugs.has(slug)) return 'webapps';
  return 'websites';
}

for (const project of projects) project.dataset.group = projectGroup(project);
for (const group of groups) {
  const groupProjects = projects.filter(project => project.dataset.group === group.key);
  if (!groupProjects.length) continue;
  // Shuffle once per page load, keeping category switches in the same order.
  for (let i = groupProjects.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [groupProjects[i], groupProjects[j]] = [groupProjects[j], groupProjects[i]];
  }
  const heading = document.createElement('h3');
  heading.className = 'project-group-title';
  heading.dataset.groupTitle = group.key;
  const count = groupProjects.length;
  heading.innerHTML = `${group.label}<small>${String(count).padStart(2, '0')}</small>`;
  projectList.append(heading, ...groupProjects);
}
const groupTitles = [...projectList.querySelectorAll('[data-group-title]')];

for (const counter of filters.querySelectorAll('[data-count]')) {
  const count = projects.filter(project => counter.dataset.count === 'all' || project.dataset.group === counter.dataset.count).length;
  counter.textContent = String(count).padStart(2, '0');
}

let currentCategory;

function showCategory(category, updateUrl = false) {
  const selected = Object.hasOwn(labels, category) ? category : 'all';
  if (!updateUrl && selected === currentCategory) return;
  currentCategory = selected;
  let count = 0;
  for (const project of projects) {
    project.hidden = selected !== 'all' && project.dataset.group !== selected;
    if (!project.hidden) count++;
  }
  for (const title of groupTitles) title.hidden = selected !== 'all' && title.dataset.groupTitle !== selected;
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
  emptyState.hidden = count !== 0;
  document.querySelector('#empty-category').textContent = labels[selected];
  document.querySelector('#filter-status').textContent = isEnglish ? `${labels[selected]}: ${count} ${count === 1 ? 'project' : 'projects'}` : `${labels[selected]}：${count}件の作品`;
  document.dispatchEvent(new Event('portfolio:filter'));
  if (updateUrl) {
    const url = new URL(location.href);
    if (selected === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', selected);
    history.pushState(null, '', url);
  }
}

filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (button) showCategory(button.dataset.filter, true);
});
document.querySelector('#show-all').addEventListener('click', () => {
  showCategory('all', true);
  buttons[0].focus({ preventScroll: true });
});
window.addEventListener('popstate', () => showCategory(new URLSearchParams(location.search).get('category')));
showCategory(new URLSearchParams(location.search).get('category'));

import('./assets/lang-switch.js?v=20261028-en').then(({ mountLangSwitch }) => {
  const nav = document.querySelector('.site-header nav');
  if (nav) mountLangSwitch(nav);
}).catch(() => {});
import('./assets/category-carousels.js?v=20261110b').catch(() => {});
import('./assets/site-scroll-previews.js?v=20261028-en').catch(() => {});

import('./motion.js').catch(() => { document.documentElement.dataset.motion = 'off'; });
import('./hero-scroll.js?v=20261028-en').catch(() => {
  const hero = document.querySelector('#hero');
  if (hero) hero.dataset.scrollVideo = 'off';
});
