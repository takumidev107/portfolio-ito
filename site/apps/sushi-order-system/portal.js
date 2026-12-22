const base = new URL('./', window.location.href);
const english = /\/en\/$/.test(base.pathname);
const apiBase = new URL(english ? '../' : './', base);
const languageHeaders = english ? { 'X-Asura-Lang': 'en' } : {};
const start = document.querySelector('#start');
const state = document.querySelector('#state');
const error = document.querySelector('#error');
const language = document.createElement('a');
language.className = 'portal-language';
language.textContent = english ? '日本語' : 'English';
language.lang = english ? 'ja' : 'en';
language.href = new URL(english ? '../' : 'en/', base).pathname + window.location.search + window.location.hash;
language.addEventListener('click', () => {
  document.cookie = `asura_lang=${english ? 'ja' : 'en'}; Path=/; Max-Age=31536000; SameSite=Lax`;
});
document.body.append(language);

fetch(new URL('api/v1/demo/state', apiBase), { credentials: 'same-origin', cache: 'no-store', headers: languageHeaders })
  .then(async (response) => {
    if (!response.ok) return;
    const { data } = await response.json();
    start.textContent = english ? 'Resume demo' : 'デモを再開する';
    state.textContent = english
      ? `Your virtual restaurant is ready to resume. Expires: ${new Date(data.expiresAt).toLocaleString('en-US', { timeZone: 'Asia/Tokyo' })} JST`
      : `このブラウザの仮想店舗を再開できます。有効期限: ${new Date(data.expiresAt).toLocaleString('ja-JP')}`;
  })
  .catch(() => {});

start.addEventListener('click', async () => {
  start.disabled = true;
  error.textContent = '';
  try {
    const response = await fetch(new URL('api/v1/demo/start', apiBase), {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', ...languageHeaders },
    });
    const body = await response.json();
    if (!response.ok)
      throw new Error(
        body.error?.message ||
          body.message ||
          (english ? 'Unable to start the demo. Please wait a moment and try again.' : 'デモを開始できません。少し待って再試行してください。'),
      );
    window.location.href = new URL('guest/', base).href;
  } catch (e) {
    error.textContent = e instanceof Error ? e.message : english ? 'Unable to connect. Please try again.' : '通信に失敗しました。再試行してください。';
    start.disabled = false;
  }
});
