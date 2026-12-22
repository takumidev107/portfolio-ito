// 応援購入の申し込み：リターンと数量 → お届け先 → お支払い方法 → ご確認 → 完了。どこにも送信しない。
const RETURNS = [
  { id: 'r1', tag: '超早割 30%OFF', name: 'ブリーズピロー 1個', price: 13090, list: 18700, limit: 100, left: 23, img: 'product-hero', unit: '個' },
  { id: 'r6', tag: 'ふたり分・超早割 32%OFF', name: 'ブリーズピロー 2個セット', price: 25432, list: 37400, limit: 80, left: 39, img: 'pack-two', unit: 'セット' },
  { id: 'r2', tag: '早割 25%OFF', name: 'ブリーズピロー 1個', price: 14025, list: 18700, limit: 200, left: 200, img: 'product-hero', unit: '個' },
  { id: 'r7', tag: 'ふたり分・早割 25%OFF', name: 'ブリーズピロー 2個セット', price: 28050, list: 37400, limit: 150, left: 150, img: 'pack-two', unit: 'セット' },
  { id: 'r8', tag: '替えカバー付き・早割 20%OFF', name: 'ブリーズピロー＋替えガーゼカバー（空色）', price: 17600, list: 22000, limit: 200, left: 182, img: 'cover-set', unit: 'セット' },
  { id: 'r3', tag: '早割 20%OFF', name: 'ブリーズピロー 1個', price: 14960, list: 18700, limit: 300, left: 300, img: 'product-hero', unit: '個' },
  { id: 'r4', tag: '15%OFF', name: 'ブリーズピロー 1個', price: 15895, list: 18700, limit: 500, left: 500, img: 'product-hero', unit: '個' },
  { id: 'r5', tag: '10%OFF', name: 'ブリーズピロー 1個', price: 16830, list: 18700, limit: null, left: null, img: 'product-hero', unit: '個' },
];
const PAYMENTS = [
  { id: 'card', name: 'クレジットカード', note: 'Visa・Mastercard・JCB・American Express' },
  { id: 'cvs', name: 'コンビニ払い', note: 'お支払いの番号をメールでお送りします（期限は3日）' },
  { id: 'bank', name: '銀行振込', note: '振込先をメールでお送りします（期限は5日）' },
];
const PREFS = '北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県'.split(' ');
const FIELDS = [
  { id: 'name', label: 'お名前', ac: 'name', ph: '山田 花子', test: (v) => v.length > 0, msg: 'お名前を入れてください' },
  { id: 'kana', label: 'ふりがな', ph: 'やまだ はなこ', test: (v) => /^[ぁ-んー\s　]+$/.test(v), msg: 'ひらがなで入れてください' },
  { id: 'zip', label: '郵便番号', ac: 'postal-code', ph: '111-0051', mode: 'numeric', test: (v) => /^\d{3}-?\d{4}$/.test(v), msg: '7桁の数字で入れてください' },
  { id: 'pref', label: '都道府県', ac: 'address-level1', select: true, test: (v) => PREFS.includes(v), msg: '都道府県を選んでください' },
  { id: 'addr', label: '市区町村・番地', ac: 'address-line1', ph: '台東区蔵前1-2-3', test: (v) => v.length > 0, msg: '市区町村と番地を入れてください' },
  { id: 'bldg', label: '建物名・部屋番号', ac: 'address-line2', ph: '', optional: true, test: () => true },
  { id: 'tel', label: '電話番号', ac: 'tel', type: 'tel', ph: '03-0000-0000', test: (v) => /^0\d{9,10}$/.test(v.replace(/-/g, '')), msg: '0から始まる10〜11桁で入れてください' },
  { id: 'mail', label: 'メールアドレス', ac: 'email', type: 'email', ph: 'you@example.jp', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'メールアドレスの形を確かめてください' },
];

const state = { qty: Object.fromEntries(RETURNS.map((r) => [r.id, 0])), addr: {}, pay: '', no: '' };
const want = new URLSearchParams(location.search).get('r');
if (want in state.qty) state.qty[want] = 1;

const view = document.querySelector('[data-view]');
const bar = document.querySelector('[data-bar]');
const yen = (n) => n.toLocaleString('ja-JP') + '円';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const picked = () => RETURNS.filter((r) => state.qty[r.id] > 0);
const total = () => picked().reduce((s, r) => s + r.price * state.qty[r.id], 0);
const maxQty = (r) => Math.min(5, r.left ?? 5);
const go = (step) => { location.hash = step; };

function setBar(label, next) {
  bar.hidden = !label;
  if (!label) return;
  const n = picked().reduce((s, r) => s + state.qty[r.id], 0);
  bar.querySelector('[data-bar-count]').textContent = n ? `${n}点・合計（税込・送料込み）` : 'リターンを選んでください';
  bar.querySelector('[data-bar-total]').textContent = n ? yen(total()) : '';
  const btn = bar.querySelector('[data-bar-next]');
  btn.textContent = label;
  btn.disabled = !n;
  btn.onclick = next;
}

const steps = {
  returns() {
    view.innerHTML = `<h1 class="order__title">リターンを選ぶ</h1>
      <p class="order__lead">数量を決めてください。すべて送料込み・30日間返金保証つきです。限定数に達した段は選べません。</p>
      <ul class="pick">${RETURNS.map((r) => `
        <li class="pick__item${state.qty[r.id] ? ' is-on' : ''}" data-id="${r.id}">
          <img src="../images/${r.img}-800.webp" alt="" width="800" height="600">
          <div class="pick__body">
            <p class="pick__tag">${r.tag}</p>
            <h2 class="pick__name">${r.name}</h2>
            <p class="pick__price"><b>${r.price.toLocaleString('ja-JP')}</b>円 <s>${yen(r.list)}</s></p>
            <p class="pick__left">${r.limit ? `限定${r.limit}${r.unit}　残り<b>${r.left}</b>${r.unit}` : '数量の上限なし'}　2027年3月末までにお届け予定</p>
          </div>
          <div class="qty" role="group" aria-label="${r.tag} ${r.name}の数量">
            <button type="button" data-d="-1" aria-label="1つ減らす">−</button>
            <output aria-live="polite">${state.qty[r.id]}</output>
            <button type="button" data-d="1" aria-label="1つ増やす">＋</button>
          </div>
        </li>`).join('')}</ul>`;
    view.querySelector('.pick').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-d]');
      if (!b) return;
      const li = b.closest('[data-id]'), r = RETURNS.find((x) => x.id === li.dataset.id);
      state.qty[r.id] = Math.max(0, Math.min(maxQty(r), state.qty[r.id] + Number(b.dataset.d)));
      li.querySelector('output').textContent = state.qty[r.id];
      li.classList.toggle('is-on', state.qty[r.id] > 0);
      setBar('お届け先へ進む', () => go('address'));
    });
    setBar('お届け先へ進む', () => go('address'));
  },

  address() {
    view.innerHTML = `<h1 class="order__title">お届け先</h1>
      <p class="order__lead">お届けは2027年3月末までの予定です。</p>
      <form class="form" novalidate>${FIELDS.map((f) => `
        <div class="field">
          <label for="f-${f.id}">${f.label}${f.optional ? '<span class="opt">任意</span>' : '<span class="req">必須</span>'}</label>
          ${f.select
            ? `<select id="f-${f.id}" autocomplete="${f.ac}"><option value="">選んでください</option>${PREFS.map((p) => `<option${state.addr[f.id] === p ? ' selected' : ''}>${p}</option>`).join('')}</select>`
            : `<input id="f-${f.id}" type="${f.type || 'text'}" ${f.ac ? `autocomplete="${f.ac}"` : ''} ${f.mode ? `inputmode="${f.mode}"` : ''} placeholder="${f.ph}" value="${esc(state.addr[f.id] || '')}">`}
          <p class="field__err" id="e-${f.id}" hidden></p>
        </div>`).join('')}
        <button class="btn btn--cta form__next" type="submit">お支払い方法へ進む</button>
        <button class="form__back" type="button" data-back>リターンに戻る</button>
      </form>`;
    const form = view.querySelector('form');
    form.querySelector('[data-back]').onclick = () => go('returns');
    form.onsubmit = (e) => {
      e.preventDefault();
      let first = null;
      for (const f of FIELDS) {
        const el = form.querySelector(`#f-${f.id}`), err = form.querySelector(`#e-${f.id}`);
        const v = el.value.trim();
        state.addr[f.id] = v;
        const ok = f.test(v);
        err.hidden = ok;
        err.textContent = ok ? '' : f.msg;
        el.setAttribute('aria-invalid', String(!ok));
        if (ok) el.removeAttribute('aria-describedby'); else el.setAttribute('aria-describedby', err.id);
        if (!ok && !first) first = el;
      }
      if (first) first.focus(); else go('payment');
    };
    setBar(null);
  },

  payment() {
    view.innerHTML = `<h1 class="order__title">お支払い方法</h1>
      <form class="form" novalidate>
        <fieldset class="paylist"><legend class="sr-only">お支払い方法</legend>${PAYMENTS.map((p) => `
          <label class="pay"><input type="radio" name="pay" value="${p.id}"${state.pay === p.id ? ' checked' : ''}><span><b>${p.name}</b><small>${p.note}</small></span></label>`).join('')}
        </fieldset>
        <p class="field__err" id="e-pay" hidden>お支払い方法を選んでください</p>
        <button class="btn btn--cta form__next" type="submit">確認へ進む</button>
        <button class="form__back" type="button" data-back>お届け先に戻る</button>
      </form>`;
    const form = view.querySelector('form');
    form.querySelector('[data-back]').onclick = () => go('address');
    form.onsubmit = (e) => {
      e.preventDefault();
      const v = form.pay.value;
      form.querySelector('#e-pay').hidden = !!v;
      if (v) { state.pay = v; go('confirm'); }
    };
    setBar(null);
  },

  confirm() {
    const a = state.addr, pay = PAYMENTS.find((p) => p.id === state.pay);
    view.innerHTML = `<h1 class="order__title">ご確認</h1>
      <section class="sum"><h2>リターン</h2><ul>${picked().map((r) => `<li><span>${r.tag}<br>${r.name} × ${state.qty[r.id]}</span><b>${yen(r.price * state.qty[r.id])}</b></li>`).join('')}</ul>
        <p class="sum__total">合計（税込・送料込み）<b>${yen(total())}</b></p></section>
      <section class="sum"><h2>お届け先</h2><p>${esc(a.name)}（${esc(a.kana)}）<br>〒${esc(a.zip)} ${esc(a.pref)}${esc(a.addr)} ${esc(a.bldg)}<br>${esc(a.tel)}<br>${esc(a.mail)}</p></section>
      <section class="sum"><h2>お支払い方法</h2><p>${pay.name}</p></section>
      <section class="sum"><h2>お届けの時期</h2><p>2027年3月末までの予定。製造の進み具合は月に1回メールでお知らせします。</p></section>
      <section class="sum sum--guarantee"><h2>30日間返金保証</h2><p>しっくりこなければ、お届けから30日以内のご連絡で代金を全額お返しします（返送料はそよね負担）。</p></section>
      <div class="form">
        <button class="btn btn--cta form__next" type="button" data-ok>応援購入を確定する</button>
        <button class="form__back" type="button" data-back>お支払い方法に戻る</button>
      </div>`;
    view.querySelector('[data-back]').onclick = () => go('payment');
    view.querySelector('[data-ok]').onclick = () => {
      const d = new Date();
      state.no = `SY${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
      go('done');
    };
    setBar(null);
  },

  done() {
    view.innerHTML = `<div class="done">
      <svg class="done__mark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="M19 33l9 9 17-19"/></svg>
      <h1 class="order__title">応援購入<br>ありがとうございます</h1>
      <p class="done__no">応援購入の番号<b>${state.no}</b></p>
      <p>番号はお控えください。${esc(state.addr.mail)} に確認のメールをお送りします。</p>
      <ol class="flow">
        <li><b>今日</b>確認のメール</li>
        <li><b>毎月1回</b>製造の進み具合のお知らせ</li>
        <li><b>2027年3月末まで</b>発送のお知らせとお届け</li>
      </ol>
      <a class="btn btn--cta" href="../">プロジェクトのページへ戻る</a>
    </div>`;
    setBar(null);
  },
};

// 前の段が済んでいないときは、済んでいる段まで戻す
function guard(step) {
  if (step === 'done' && !state.no) return 'returns';
  if (step !== 'returns' && !picked().length) return 'returns';
  if (['payment', 'confirm'].includes(step) && !FIELDS.every((f) => f.test(state.addr[f.id] || ''))) return 'address';
  if (step === 'confirm' && !state.pay) return 'payment';
  return step;
}

function render() {
  const asked = location.hash.slice(1) || 'returns';
  const step = guard(asked in steps ? asked : 'returns');
  if (step !== asked) { history.replaceState(null, '', '#' + step); }
  steps[step]();
  const order = Object.keys(steps);
  for (const li of document.querySelectorAll('.progress li')) {
    const i = order.indexOf(li.dataset.step), now = order.indexOf(step);
    li.classList.toggle('is-done', i < now);
    li.toggleAttribute('aria-current', i === now);
    if (i === now) li.setAttribute('aria-current', 'step');
  }
  document.title = `${view.querySelector('h1').textContent}｜ブリーズピロー（株式会社そよね）`;
  scrollTo({ top: 0, behavior: 'instant' });
  if (asked !== 'returns' || location.hash) view.focus({ preventScroll: true });
}
addEventListener('hashchange', render);
render();
