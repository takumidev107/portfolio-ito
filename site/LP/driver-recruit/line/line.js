// LINE公式アカウントのトークを再現する。入力した内容はどこにも送らず、保存もしない。
const $ = (s, el = document) => el.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const log = $('[data-log]');
const replies = $('[data-replies]');
const ICON = '../favicon.svg';
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
let run = 0; // メニューを押し直したら、前の流れを止めるための番号

function scrollDown() { log.scrollTop = log.scrollHeight; }

function bubble(side, build) {
  const row = document.createElement('div');
  row.className = `msg msg--${side}`;
  if (side === 'in') {
    const img = document.createElement('img');
    img.src = ICON; img.alt = ''; img.width = 28; img.height = 28;
    row.append(img);
  }
  const p = document.createElement('p');
  build(p);
  row.append(p);
  log.append(row);
  scrollDown();
  return row;
}

async function bot(text, { link, delay = 650 } = {}) {
  const id = run;
  const typing = document.createElement('div');
  typing.className = 'msg msg--in';
  typing.innerHTML = `<img src="${ICON}" alt="" width="28" height="28"><span class="typing" aria-label="入力中"><i></i><i></i><i></i></span>`;
  log.append(typing);
  scrollDown();
  await wait(delay);
  typing.remove();
  if (id !== run) return false;
  bubble('in', (p) => {
    p.textContent = text;
    if (link) {
      const a = document.createElement('a');
      a.className = 'msg__link'; a.href = link.href; a.textContent = link.label;
      p.append(document.createElement('br'), a);
    }
  });
  return true;
}

function me(text) { bubble('out', (p) => { p.textContent = text; }); }

function ask(options) {
  replies.innerHTML = '';
  return new Promise((resolve) => {
    options.forEach((label) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'reply'; b.textContent = label;
      b.addEventListener('click', () => { replies.innerHTML = ''; me(label); resolve(label); });
      replies.append(b);
    });
  });
}

function nextWeekdays(n) {
  const week = '日月火水木金土';
  const slots = ['14:00', '10:00', '15:00', '11:00'];
  const out = [];
  const d = new Date();
  d.setHours(12);
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(`${d.getMonth() + 1}/${d.getDate()}（${week[d.getDay()]}）${slots[out.length]}`);
  }
  return out;
}

const flows = {
  async apply() {
    if (!await bot('応募ありがとうございます！3つだけ質問させてください。')) return;
    if (!await bot('お持ちの運転免許は？')) return;
    const license = await ask(['普通', '準中型', '中型', '大型', 'これから取る']);
    if (!await bot('トラックの運転経験は？')) return;
    const exp = await ask(['なし', '1年未満', '1年以上']);
    if (!await bot('連絡のつきやすい時間帯は？')) return;
    const time = await ask(['午前', '午後', '夕方以降']);
    if (!await bot('ありがとうございます。面接の日時を選んでください。面接は本社営業所（厚木）で約40分です。')) return;
    const date = await ask([...nextWeekdays(3), 'ほかの日を相談したい']);
    if (date === 'ほかの日を相談したい') {
      await bot('承知しました。採用担当から、翌営業日までにこのトークでご連絡します。');
      return;
    }
    if (!await bot(`${date}で予約しました。前日の18時に、このトークでお知らせします。当日は運転免許証だけお持ちください。`)) return;
    const card = document.createElement('div');
    card.className = 'summary';
    card.innerHTML = '<b>ご応募の内容</b><dl></dl>';
    const dl = $('dl', card);
    [['免許', license], ['運転経験', exp], ['連絡の時間', time], ['面接', date]].forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.append(dt, dd); dl.append(row);
    });
    log.append(card);
    scrollDown();
    await bot('面接の日に、トラックの同乗体験もできます。希望する場合は、このトークで「同乗体験」と送ってください。', { delay: 900 });
  },
  async job() {
    if (!await bot('サンライズ運送の仕事は、夜間の定期便です。毎晩おなじルートで、物流センターへ荷物を届けます。')) return;
    const cards = document.createElement('div');
    cards.className = 'cards';
    [
      ['../images/truck-medium-700.webp', '中型ドライバー（4t）', '厚木 ⇄ 浜松の物流センター。片道約200kmの日帰り。行きは食品・日用品、帰りは自動車部品。手積みなし。'],
      ['../images/truck-large-700.webp', '大型ドライバー（10t）', '厚木 ⇄ 浜松の中継拠点。名古屋行きの幹線便を浜松で交替する中継輸送で、日帰り。'],
    ].forEach(([src, title, text]) => {
      const c = document.createElement('article');
      c.className = 'card';
      c.innerHTML = `<img src="${src}" alt="" width="700" height="525"><div><b></b><p></p><a href="../#job">くわしく見る</a></div>`;
      $('b', c).textContent = title;
      $('p', c).textContent = text;
      cards.append(c);
    });
    log.append(cards);
    scrollDown();
  },
  async pay() {
    if (!await bot('月収は、中型が35万〜42万円（基本給23万〜26万円）、大型が40万〜52万円（基本給26万〜30万円）です。深夜手当・運行手当・無事故手当・時間外の手当を合わせた、月21日勤務の場合の額で、固定残業代はありません。')) return;
    await bot('年間休日は110日、賞与は年2回。免許の取得費用は会社が負担します。', { link: { href: '../#pay', label: '給与・待遇をくわしく見る' } });
  },
  async night() {
    await bot('中型・浜松便の一晩の例です。19:00 点呼・点検 → 19:20 積み込み → 21:00 高速へ → 0:30 納品・仮眠 → 帰りの荷物を積んで出発 → 6:30 朝いちばんのお届け → 7:00 終業。', { link: { href: '../#night', label: 'ある夜の運行を見る' } });
  },
  async ask() {
    const answers = {
      '未経験でも大丈夫？': 'ドライバーの7割は未経験から入社しています。最初の1か月は先輩が助手席に同乗して教えます。',
      '普通免許しかない': '準中型・中型・大型の免許の教習費は、会社が負担します。取得までは助手として仕事を覚えられます。',
      '休みは？': '週休2日のシフト制で、年間休日は110日です。連休の相談もできます。',
      '手積みはある？': 'ありません。荷物はパレットで、積み込みも荷下ろしもフォークリフトです。',
      '女性も働ける？': '女性ドライバーも働いています。仮眠室・シャワー・更衣室は男女別です。',
    };
    if (!await bot('知りたいことを選んでください。担当者に直接聞くこともできます。')) return;
    for (;;) {
      const q = await ask([...Object.keys(answers), '担当と話したい']);
      if (q === '担当と話したい') {
        await bot('採用担当から、翌営業日までにこのトークでご連絡します。聞きたいことを、そのまま送ってください。');
        return;
      }
      if (!await bot(answers[q])) return;
      if (!await bot('ほかにも知りたいことはありますか？', { delay: 450 })) return;
    }
  },
  async visit() {
    if (!await bot('面接の日に、トラックの助手席に乗って、実際のルートの一部を走る同乗体験ができます（約30分）。')) return;
    const go = await ask(['応募する', 'あとで']);
    if (go === '応募する') flows.apply();
  },
};

function start(action) {
  run += 1;
  replies.innerHTML = '';
  const label = $(`[data-action="${action}"] b`)?.textContent;
  if (label) me(label);
  flows[action]();
}

document.querySelectorAll('[data-action]').forEach((b) => b.addEventListener('click', () => start(b.dataset.action)));

const today = new Date();
$('[data-today]').textContent = `今日 ${today.getMonth() + 1}/${today.getDate()}`;

async function greet() {
  run += 1;
  await bot('友だち追加ありがとうございます！サンライズ運送の採用担当です。', { delay: 500 });
  await bot('応募は、下のメニューの「応募する」から。3つの質問に答えるだけで、履歴書は要りません。質問だけでも、お気軽にどうぞ。', { delay: 700 });
  await bot('いただいた回答は、面接の日程のご連絡と選考のためだけに使います。', { delay: 600, link: { href: '../privacy/', label: 'プライバシーポリシー' } });
  if (location.hash === '#ask') start('ask');
}

$('[data-add]').addEventListener('click', () => {
  $('.talk').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  if (!log.querySelector('.msg')) greet();
});

greet();
