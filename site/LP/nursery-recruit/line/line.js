// LINE公式アカウントのトークを再現する。入力した内容はどこにも送らず、保存もしない。
const $ = (s, el = document) => el.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const log = $('[data-log]');
const replies = $('[data-replies]');
const ICON = '../favicon.svg';
const week = '日月火水木金土';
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

function divider(text) {
  const d = document.createElement('p');
  d.className = 'talk__divider';
  d.textContent = text;
  log.append(d);
  scrollDown();
}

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

function cards(items) {
  const wrap = document.createElement('div');
  wrap.className = 'cards';
  items.forEach(({ src, title, text, href, label }) => {
    const c = document.createElement('article');
    c.className = 'card';
    const img = document.createElement('img');
    img.src = src; img.alt = ''; img.width = 560; img.height = 420;
    const body = document.createElement('div');
    const b = document.createElement('b'); b.textContent = title;
    const p = document.createElement('p'); p.textContent = text;
    body.append(b, p);
    if (href) {
      const a = document.createElement('a'); a.href = href; a.textContent = label;
      body.append(a);
    }
    c.append(img, body);
    wrap.append(c);
  });
  log.append(wrap);
  scrollDown();
}

function summary(title, rows) {
  const box = document.createElement('div');
  box.className = 'summary';
  const b = document.createElement('b'); b.textContent = title;
  const dl = document.createElement('dl');
  rows.forEach(([k, v]) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    row.append(dt, dd); dl.append(row);
  });
  box.append(b, dl);
  log.append(box);
  scrollDown();
}

const fmt = (d) => `${d.getMonth() + 1}/${d.getDate()}（${week[d.getDay()]}）`;

function nextWeekdays(n) {
  const out = [];
  const d = new Date();
  d.setHours(12);
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
  }
  return out;
}

function nextSecondSaturdays(n) {
  const out = [];
  const now = new Date();
  for (let m = 0; out.length < n; m += 1) {
    const first = new Date(now.getFullYear(), now.getMonth() + m, 1, 12);
    const sat = new Date(first);
    sat.setDate(1 + ((6 - first.getDay() + 7) % 7) + 7);
    if (sat > now) out.push(sat);
  }
  return out;
}

const DAY = [
  ['day-0830', '8:30 登園のお出迎え', 'ひとりずつ名前を呼んで、朝の様子をおうちの方と話します。'],
  ['day-1000', '10:00 お散歩', '近くの公園まで。季節の葉っぱや虫を、子どもといっしょに。'],
  ['day-1200', '12:00 給食', '園の調理室でつくる給食。食べる量は栄養士と共有します。'],
  ['day-1300', '13:00 お昼寝・記録', '子どもが眠るあいだに、連絡帳と日誌をタブレットで。'],
  ['day-1730', '17:30 おつかれさま', '引き継ぎをして退勤。持ち帰る仕事はありません。'],
];

const flows = {
  async visit() {
    if (!await bot('見学のご予約ですね。はじめに3つだけ教えてください。')) return;
    if (!await bot('いまの状況は？')) return;
    const now = await ask(['学生（卒業見込み）', '保育士として勤務中', 'ブランクあり']);
    if (!await bot('保育士資格は？')) return;
    const license = await ask(['あり', '取得見込み', 'なし']);
    if (!await bot('見学で、とくに知りたいことは？')) return;
    const want = await ask(['保育の様子', '働き方', '園庭と建物']);
    if (!await bot('見学の日を選んでください。平日10:00〜、約40分です。')) return;
    const days = nextWeekdays(3).map(fmt);
    const pick = await ask([...days, 'ほかの日を相談したい']);
    if (pick === 'ほかの日を相談したい') {
      await bot('承知しました。担当から、翌営業日までにこのトークでご連絡します。');
      return;
    }
    if (!await bot(`${pick} 10:00で見学を予約しました。当日は正門のインターホンを押してください。`)) return;
    summary('見学の予約', [['日時', `${pick} 10:00〜`], ['いまの状況', now], ['資格', license], ['知りたいこと', want], ['お知らせ', '2日前と前日の18時に、このトークで']]);
    await bot('見学のあとに、応募するかどうかを決めていただけます。履歴書は見学には要りません。', { delay: 900 });
  },
  async seminar() {
    if (!await bot('オンライン説明会は、毎月第2土曜の10:00〜（約30分）です。園長が、保育の考え方と働き方をお話しします。')) return;
    const sats = nextSecondSaturdays(2).map(fmt);
    const pick = await ask(sats);
    if (!await bot(`${pick} 10:00の説明会に申し込みました。参加のURLは前日にお送りします。カメラはオフで参加できます。`)) return;
  },
  async day() {
    if (!await bot('保育士の1日（中番 8:30〜17:30 の例）です。')) return;
    cards(DAY.map(([img, title, text]) => ({ src: `../images/${img}-560.webp`, title, text })));
    await bot('早番 7:00〜16:00、遅番 10:00〜19:00 もあります。', { delay: 700, link: { href: '../#day', label: '採用ページで見る' } });
  },
  async voices() {
    if (!await bot('くるみのこで働く先輩3人に聞きました。')) return;
    cards([
      { src: '../images/teacher-1-360.webp', title: '新卒2年目', text: '「子どもたちの成長を、すぐそばで感じられる毎日です。」', href: '../#voices', label: 'くわしく読む' },
      { src: '../images/teacher-2-360.webp', title: '中途入職4年目', text: '「書類はタブレットで。子どもと向き合う時間が増えました。」', href: '../#voices', label: 'くわしく読む' },
      { src: '../images/teacher-3-360.webp', title: '主任保育士・勤続12年', text: '「自分の子育てとも両立しながら、長く続けられています。」', href: '../#voices', label: 'くわしく読む' },
    ]);
  },
  async terms() {
    if (!await bot('月給は、新卒が25.6万円（基本給21.0万円＋処遇改善手当3.6万円＋資格手当1.0万円）、経験のある方が26.4万〜32.0万円です。固定残業代はありません。')) return;
    await bot('年間休日は125日、賞与は年2回（2025年度の実績：あわせて基本給の4.0か月分）。持ち帰り仕事はありません。', { link: { href: '../#faq', label: '募集要項をすべて見る' } });
  },
  async ask() {
    const answers = {
      '資格は取得見込み': '応募できます。卒業と資格の取得を条件に内定を出します。働きはじめる前に、保育士の登録が必要です。',
      'ブランクがある': '大丈夫です。最初の1か月は主任と同じクラスに入ります。時短勤務から始めることもできます。',
      '持ち帰り仕事は？': 'ありません。書類はお昼寝の時間にタブレットで作ります。',
      '土曜日の勤務は？': '月に1〜2回、交代で入ります。その週は平日にお休みをとります。',
      '配信を止めたい': 'トーク画面の右上のメニューから通知をオフにするか、ブロックすると届かなくなります。いつでも元に戻せます。',
    };
    if (!await bot('知りたいことを選んでください。担当者に直接聞くこともできます。')) return;
    for (;;) {
      const q = await ask([...Object.keys(answers), '担当と話したい']);
      if (q === '担当と話したい') {
        await bot('担当から、翌営業日までにこのトークでご連絡します。聞きたいことを、そのまま送ってください。');
        return;
      }
      if (!await bot(answers[q])) return;
      if (!await bot('ほかにも知りたいことはありますか？', { delay: 450 })) return;
    }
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
  const id = run;
  await bot('友だち追加ありがとうございます！くるみのこ保育園の採用担当です。', { delay: 500 });
  await bot('見学の予約は、下のメニューの「見学予約」から。気になることの質問だけでも、お気軽にどうぞ。', { delay: 700 });
  await bot('いただいた回答は、見学のご連絡と採用の選考のためだけに使います。', { delay: 600, link: { href: '../privacy/', label: 'プライバシーポリシー' } });
  if (id !== run) return;
  // ステップ配信の例：翌日の18時に届くメッセージ
  divider('あした 18:00 に届くメッセージの例');
  cards([{ src: '../images/day-1300-560.webp', title: '【先輩の1日】主任のある水曜日', text: 'お昼寝の時間に、連絡帳と日誌をタブレットで。木村さんの一日をのぞいてみませんか。', href: '../#day', label: '読んでみる' }]);
  const hash = location.hash.slice(1);
  if (flows[hash]) start(hash);
}

$('[data-add]').addEventListener('click', () => {
  $('.talk').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  if (!log.querySelector('.msg')) greet();
});

greet();
