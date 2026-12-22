(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const c of a)if(c.type==="childList")for(const n of c.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function s(a){const c={};return a.integrity&&(c.integrity=a.integrity),a.referrerPolicy&&(c.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?c.credentials="include":a.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(a){if(a.ep)return;a.ep=!0;const c=s(a);fetch(a.href,c)}})();const I=/^\/web-apps\/mitsumate\/en\/(?:$|contact\/?$|status\/?$)/.test(location.pathname)?"en":"ja",X={"ページを開いています…":"Opening the page…","このページは見つかりませんでした。":"This page could not be found.",ご相談受付:"Start an inquiry",ミツメイト:"MITSUMATE",'<span class="phrase">ページを</span><span class="phrase">開けませんでした</span>':"Unable to open this page.",もう一度開く:"Try again",受付ページへ:"Back to inquiries","通信に失敗しました。":"Unable to connect. Please try again.","通信を確認して、もう一度お試しください。":"Check your connection and try again.",通知を閉じる:"Dismiss notification",メイン:"Main navigation",ご相談の流れ:"How it works",よくあるご質問:"FAQ",依頼の確認:"Check your inquiry","ひとつの相談から、次のかたちへ。":"Your next step starts with a conversation.",Webサイト制作:"Websites","業務・Webシステム":"Business & web systems",アプリ開発:"App development",既存サービスの改修:"Service improvements","木の机で、白い紙に万年筆を向ける手":"A hand holding a fountain pen over a blank sheet on a wooden desk",そのアイデアに:"Your next idea. ",はじまりの一枚を:"Its first page.","つくりたいもの、変えたいこと。":"Something to build. Something to improve. ","まだまとまっていなくても、お聞かせください。":"Tell us about it, even if it is still taking shape.",相談をはじめる:"Start an inquiry","よいものは、よく話すことからはじまる。":"Good work starts with a good conversation.",想いを聞く:"We listen","やりたいこと、課題、イメージを整理します。":"Together, we clarify your goals, challenges and ideas.",制作の道筋を考える:"We plan the way forward","内容を確認し、実現に向けた進め方を考えます。":"We review your needs and work out how to bring them to life.",お見積りを届ける:"You receive an estimate","担当者が確認した回答と見積書をお届けします。":"We send you a response and estimate reviewed by a member of our team.",まずは:"First, ",お話を:"tell us ",聞かせてください:"about your idea.","どんな小さなことでも構いません。":"No idea is too small. ","あなたの言葉から、最適なかたちを一緒に見つけていきます。":"We will work with you to find the right approach.","少し先のことも、まだ曖昧なことも。":"For future plans and ideas still taking shape.","Webサイト・業務システム・アプリ・既存サービスの改修についてご相談いただけます。":"Talk to us about websites, business systems, apps or improvements to an existing service.",ご相談の前に:"Before you get in touch","内容がまとまっていなくても相談できますか？":"Can I get in touch before my idea is fully formed?","はい。実現したいことや、今お困りのことを分かる範囲でお聞かせください。予算や時期は未定でも構いません。":"Yes. Tell us what you hope to achieve or what is causing difficulties. Your budget and timeline can still be undecided.","相談後はどのように進みますか？":"What happens after I send an inquiry?","受付メールの専用リンクでメールアドレスをご確認ください。担当者が内容を確認し、回答と見積書の準備ができたらメールでお知らせします。回答目安は":"Use the private link in your confirmation email to verify your email address. Our team will review your inquiry and email you when your response and estimate are ready. We aim to reply within ","営業日です。":" business days.","入力した情報はどのように使われますか？":"How will you use my information?","ご相談への対応と見積作成に使います。相談内容などをAIによる下書き作成に利用する場合があります。回答や金額は担当者が確認してからお届けします。":"We use your information to respond to your inquiry and prepare an estimate. We may use AI to help draft a response based on your project details. Our team reviews the response and pricing before sending them to you.",依頼内容:"Project","予算・時期":"Budget & timing",連絡先:"Contact","どのようなご相談ですか？":"What would you like help with?","企業・店舗・サービスのサイトなど":"Sites for businesses, shops and services","業務の効率化・予約・管理など":"Workflows, bookings and administration",新しい体験を届けるアプリなど:"Apps that bring new experiences to life",使いやすさや機能の改善など:"Better usability and new features","件名 · 必須":"Subject · Required","例：店舗の予約サイトをつくりたい":"e.g. A booking website for my shop","ご相談内容 · 必須":"Project details · Required","実現したいことや、今お困りのことをお聞かせください。":"Tell us what you want to achieve or what you need help with.","参考資料（任意）":"Supporting file (optional)","PDF・PNG・JPEG・TXT、1ファイル / 2MiBまで。新しいファイルを選ぶと差し替えます。ページを閉じると添付の選択は解除されます。":"One PDF, PNG, JPEG or TXT file, up to 2 MiB. Selecting another file replaces it. Closing the page clears the attachment.",添付を外す:"Remove attachment",'<span class="phrase">予算とご希望の時期を</span><span class="phrase">教えてください</span>':"Tell us about your budget and timeline.","まだ決まっていない項目は、空欄で大丈夫です。":"Leave anything undecided blank.","予算の下限（円）":"Minimum budget (JPY)","予算の上限（円）":"Maximum budget (JPY)",ご希望の納期:"Preferred completion date",'<span class="phrase">お返事の宛先を</span><span class="phrase">教えてください</span>':"How can we reach you?","お名前 · 必須":"Name · Required","会社・屋号（任意）":"Company or business name (optional)","メールアドレス · 必須":"Email address · Required","電話番号（任意）":"Phone number (optional)","入力情報はご相談への対応と見積作成に使用します。相談内容などをAIで下書き作成する場合があります。担当者が回答と金額を確認してからお届けします。":"We use your information to respond to your inquiry and prepare an estimate. We may use AI to draft a response based on your project details. Our team reviews the response and pricing before sending them.","上記の情報の取り扱いに同意する · 必須":"I agree to the use of my information described above · Required",この内容でお届けします:"Review your inquiry",ご相談の種類:"Project type",ご相談内容:"Project details",件名:"Subject",予算:"Budget",未定:"Undecided",希望納期:"Preferred completion date",お名前:"Name","会社・屋号":"Company or business name",メールアドレス:"Email address",電話番号:"Phone number",参考資料:"Supporting file",なし:"None","送信後、メールの専用リンクからメールアドレスの確認をお願いします。":"After submitting, please verify your email address using the private link we send you.",戻る:"Back",必須項目をご入力ください:"Please fill in all required fields",この内容で相談を送る:"Send inquiry",入力内容を確認する:"Review inquiry",次へ:"Next",必須:"Required","現在、受付の準備中です。時間をおいて再度お越しください。":"We are getting ready to accept inquiries. Please check back later.","選択済み：":"Selected: ","添付は2MiB以下のファイルを選んでください。":"Choose a file no larger than 2 MiB.","資料を読み込めませんでした。":"Unable to read the file.","予算の上限は下限以上で入力してください。":"The maximum budget must be at least the minimum budget.",'<span class="phrase">ご相談を</span><span class="phrase">受け付けました</span>':"Your inquiry has been received.",受付番号:"Inquiry ID","受付メールを送信しました。メール内の専用リンクを開き、メールアドレスをご確認ください。":"We have sent you a confirmation email. Open its private link to verify your email address.","ご相談は保存されていますが、受付メールの送信を確認できませんでした。再度相談を送らず、担当者からのご連絡をお待ちください。":"Your inquiry has been saved, but we could not confirm that the email was sent. Please do not submit it again. Wait for our team to contact you.",回答の目安は:"We aim to reply within ","受付番号だけで相談内容を表示することはできません。":" Your inquiry ID alone cannot be used to view your details.",ご相談の状況:"Your inquiry","確認しています…":"Checking…",'<span class="phrase">メールの</span><span class="phrase">専用リンクから</span><span class="phrase">お進みください</span>':"Open the private link <br>in your email.","受付時または回答時に届いたメールのリンクから、ご自身の相談を確認できます。受付番号のみでは表示できません。":"Use the link in your confirmation or response email to view your inquiry. An inquiry ID alone is not enough to access it.","メールが見当たらない場合は、迷惑メールフォルダーもご確認ください。この画面からリンクの再送はできません。":"If you cannot find the email, check your spam folder. This page cannot resend the link.",担当者への追加のご質問:"Ask a follow-up question",ご質問:"Your question",質問を送る:"Send question",回答をお届けしました:"Your response is ready",追加のご相談を確認中:"Reviewing your follow-up",内容を確認しています:"Reviewing your inquiry",受付日時:"Received",回答目安:"Expected response within",営業日:" business days",担当者からのお返事:"Our response",公開済みの見積書PDFを開く:"Open your estimate PDF",'<span class="phrase">お話を</span><span class="phrase">受け取りました</span>':"Thank you for telling us about your project.","担当者が内容を確認しています。回答の準備ができましたらメールでお知らせします。":"Our team is reviewing your inquiry. We will email you when your response is ready.","送信しました。":"Your question has been sent.","最新の状況を確認できません。表示は前回取得した内容です。接続が戻ると再確認します。":"Unable to check for updates. The last available information is shown. We will check again when the connection returns.",'<span class="phrase">専用ページを</span><span class="phrase">開けませんでした</span>':"Unable to open your private page.","リンクの有効期限やメールアドレスの確認が必要です。受付時または回答時のメールから、専用リンクを開き直してください。":"Your link may have expired or your email address may need verification. Please reopen the private link in your confirmation or response email.",確認方法を見る:"How to access your inquiry"," 〜 ":" – "},te=new RegExp(Object.keys(X).sort((e,i)=>i.length-e.length).map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g"),t=e=>I==="en"?e.replace(te,i=>X[i]):e,ae=e=>I==="en"&&e?new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"Asia/Tokyo"}).format(new Date(e+"T00:00:00+09:00")):e,se=e=>I==="en"&&/^0\d[\d -]+$/.test(e)?e.replace(/^0/,"+81 "):e,Y="/web-apps/mitsumate/",k=(e="")=>Y+(I==="en"&&!/^(api|admin)(\/|$)/.test(e)?"en/":"")+e,M='<svg class="arrow-icon" width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>',p=e=>String(e??"").replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]),D=e=>new Intl.NumberFormat(I==="en"?"en-US":"ja-JP",{style:"currency",currency:"JPY"}).format(e),U=e=>I==="en"?new Date(e).toLocaleString("en-US",{timeZone:"Asia/Tokyo",month:"long",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"})+" JST":new Date(e).toLocaleString("ja-JP"),O={website:t("Webサイト制作"),web_system:t("業務・Webシステム"),app:t("アプリ開発"),improvement:t("既存サービスの改修")},Z={received:t("受付済み"),queued:t("生成待ち"),generating:t("案を作成中"),generation_failed:t("生成失敗"),review_required:t("確認が必要"),draft:t("下書き"),sent:t("送付済み"),reopened:t("改訂中")};let B={authenticated:!1};function G(e){B=e}class ne extends Error{constructor(i,s){super(i),this.status=s}status}async function b(e,i,s=!1,r){const a={};if(I==="en"&&(a["X-Asura-Lang"]="en"),i!==void 0){a["Content-Type"]="application/json";const u=s?B.customer?.csrfToken:B.csrfToken;u&&(a["X-CSRF-Token"]=u),r&&(a["Idempotency-Key"]=r)}const c=await fetch(k("api"+e),{method:i===void 0?"GET":"POST",headers:a,body:i===void 0?void 0:JSON.stringify(i),credentials:"same-origin"}),n=await c.json();if(!c.ok)throw new ne(n.error||t("通信に失敗しました。"),c.status);return n}const W=(e,i,s="")=>`<a class="${s}" href="${k(e)}">${p(i)}</a>`,F=e=>`<span class="badge">${p(Z[e]||e)}</span>`,V=()=>`<a class="brand" href="${k()}">
      <span class="brand-mark" aria-hidden="true">
      <i>
      </i>
      <i>
      </i>
      </span>
      <span>${t("ミツメイト")}<small>MITSUMATE</small>
      </span>
      </a>`;function K(){return`<header class="public-header">${V()}<nav aria-label="${t("メイン")}">
      <a href="${k("#flow")}">${t("ご相談の流れ")}</a>
      <a href="${k("#faq")}">${t("よくあるご質問")}</a>${W("status/",t("依頼の確認"))}</nav>
      ${location.pathname.startsWith(Y+"admin/")?"":`<a class="language-switch" data-language-switch href="${Y+(I==="ja"?"en/":"")+location.pathname.replace(/^\/web-apps\/mitsumate\/?/,"").replace(/^en\//,"")+location.search+location.hash}" lang="${I==="ja"?"en":"ja"}" aria-label="${I==="ja"?"Switch to English":"日本語に切り替え"}">${I==="ja"?"EN":"日本語"}</a>`}</header>`}const Q=()=>`<footer class="public-footer">${V()}<p>${t("ひとつの相談から、次のかたちへ。")}</p>
      <small>© MITSUMATE</small>
      </footer>`;function j(e,i=!1){const s=document.querySelector("#toast");s.innerHTML=`<span>${p(e)}</span><button type="button" aria-label="${t("通知を閉じる")}">×</button>`,s.className=i?"visible error":"visible",s.setAttribute("role",i?"alert":"status"),s.querySelector("button").addEventListener("click",()=>{s.className=""})}const ie={received:t("ご相談を受け付けました"),generate:t("AI見積案の作成を依頼しました"),generation_failed:t("AI見積案の作成に失敗しました"),ai_completed:t("AI見積案を作成しました"),ai_stale:t("更新前の情報によるAI案を参考履歴に保存しました"),reply:t("回答を保存しました"),note:t("社内メモを保存しました"),quote:t("見積書を保存しました"),reopen:t("再対応を開始しました"),customer_question:t("依頼者から追加の質問が届きました"),sent:t("回答・見積書を公開し、メールをSMTPが受理しました")};function A(e){return e instanceof Error?e.message:t("通信を確認して、もう一度お試しください。")}function q(e,i,s="",r=""){return`<label class="field">
      <span>${p(e)}</span>
      <input name="${p(i)}" value="${p(s)}" ${r}>
      </label>`}function N(e,i,s="",r=""){return`<label class="field">
      <span>${p(e)}</span>
      <textarea name="${p(i)}" ${r}>${p(s)}</textarea>
      </label>`}const x=(e,i)=>String(new FormData(e).get(i)||"");function L(e,i){e.disabled=i,e.setAttribute("aria-busy",String(i))}const J="mitsumate-live-intake";async function re(e){const i=await b("/public-settings");let s={};try{s=JSON.parse(sessionStorage.getItem(J)||"{}")}catch{}let r=0,a,c,n="",u=!1;e.innerHTML=`${K()}<main id="main">
    <section class="hero">
      <img class="hero-photo" src="${Y}images/consultation-hero-v3.png" alt="${t("木の机で、白い紙に万年筆を向ける手")}">
      <div class="hero-shade">
      </div>
      <div class="hero-content">
      <p class="eyebrow">TELL US WHAT YOU IMAGINE</p>
      <h1>${t("そのアイデアに")}<br>${t("はじまりの一枚を")}</h1>
      <p class="hero-copy">${t("つくりたいもの、変えたいこと。")}<br>${t("まだまとまっていなくても、お聞かせください。")}</p>
      <a class="button ivory" href="#consultation">${t("相談をはじめる")} <span>${M}</span>
      </a>
      <p class="hero-foot">${t("よいものは、よく話すことからはじまる。")}</p>
      </div>
      <span class="scroll-note" aria-hidden="true">SCROLL ─</span>
      </section>
    <section class="process" id="flow" aria-label="${t("ご相談の流れ")}">
      <article>
      <span>01</span>
      <div>
      <h2>${t("想いを聞く")}</h2>
      <p>${t("やりたいこと、課題、イメージを整理します。")}</p>
      </div>
      </article>
      <article>
      <span>02</span>
      <div>
      <h2>${t("制作の道筋を考える")}</h2>
      <p>${t("内容を確認し、実現に向けた進め方を考えます。")}</p>
      </div>
      </article>
      <article>
      <span>03</span>
      <div>
      <h2>${t("お見積りを届ける")}</h2>
      <p>${t("担当者が確認した回答と見積書をお届けします。")}</p>
      </div>
      </article>
      </section>
    <section class="consultation section" id="consultation">
      <div class="section-intro">
      <p class="eyebrow">INQUIRY</p>
      <h2>${t("まずは")}<br><span class="phrase">${t("お話を")}</span><span class="phrase">${t("聞かせてください")}</span></h2>
      <p>${t("どんな小さなことでも構いません。")}<br>${t("あなたの言葉から、最適なかたちを一緒に見つけていきます。")}</p>
      <div class="margin-note">
      <span>${t("少し先のことも、まだ曖昧なことも。")}</span>
      <p>${t("Webサイト・業務システム・アプリ・既存サービスの改修についてご相談いただけます。")}</p>
      </div>
      </div>
      <div id="intake-card" class="form-paper">
      </div>
      </section>
    <section class="faq section" id="faq">
      <div>
      <p class="eyebrow">QUESTIONS</p>
      <h2>${t("ご相談の前に")}</h2>
      </div>
      <div>
      <details>
      <summary>${t("内容がまとまっていなくても相談できますか？")}</summary>
      <p>${t("はい。実現したいことや、今お困りのことを分かる範囲でお聞かせください。予算や時期は未定でも構いません。")}</p>
      </details>
      <details>
      <summary>${t("相談後はどのように進みますか？")}</summary>
      <p>${t("受付メールの専用リンクでメールアドレスをご確認ください。担当者が内容を確認し、回答と見積書の準備ができたらメールでお知らせします。回答目安は")}${i.replyDays}${t("営業日です。")}</p>
      </details>
      <details>
      <summary>${t("入力した情報はどのように使われますか？")}</summary>
      <p>${t("ご相談への対応と見積作成に使います。相談内容などをAIによる下書き作成に利用する場合があります。回答や金額は担当者が確認してからお届けします。")}</p>
      </details>
      </div>
      </section>
  </main>${Q()}`;const h=document.querySelector("#intake-card");function v(T){for(const[o,m]of new FormData(T))typeof m=="string"&&(s[o]=m);const S=T.elements.namedItem("consent");S&&(s.consent=S.checked?"on":""),sessionStorage.setItem(J,JSON.stringify(s))}function y(){const T=`<ol class="steps">${[t("依頼内容"),t("予算・時期"),t("連絡先")].map(($,g)=>`<li class="${r>=g?"current":""}" ${r===g?'aria-current="step"':""}>
      <span>${g+1}</span>${$}</li>`).join("")}</ol>`;let S="";r===0&&(S=`<fieldset>
      <legend>${t("どのようなご相談ですか？")} <small>${t("必須")}</small>
      </legend>
      <div class="category-grid">${Object.entries(O).map(([$,g],P)=>`<label class="category">
      <input type="radio" name="category" value="${$}" ${s.category===$?"checked":""} required>
      <span class="category-number">0${P+1}</span>
      <strong>${g}</strong>
      <small>${[t("企業・店舗・サービスのサイトなど"),t("業務の効率化・予約・管理など"),t("新しい体験を届けるアプリなど"),t("使いやすさや機能の改善など")][P]}</small>
      </label>`).join("")}</div>
      </fieldset>${q(t("件名 · 必須"),"subject",s.subject,t('required maxlength="200" placeholder="例：店舗の予約サイトをつくりたい"'))}${N(t("ご相談内容 · 必須"),"body",s.body,t('required maxlength="20000" rows="6" placeholder="実現したいことや、今お困りのことをお聞かせください。"'))}<label class="field">
      <span>${t("参考資料（任意）")}</span>
      ${I==="en"?'<button type="button" class="button outline" id="choose-attachment" aria-label="Choose file">Choose file</button>':""}<input type="file" name="attachment" accept=".pdf,.png,.jpg,.jpeg,.txt"${I==="en"?" hidden":""}>
      <small>${t("PDF・PNG・JPEG・TXT、1ファイル / 2MiBまで。新しいファイルを選ぶと差し替えます。ページを閉じると添付の選択は解除されます。")}</small>
      </label><div class="attachment-selection" id="attachment-selection" hidden>
      <p id="attachment-name" class="muted" role="status"></p>
      <button type="button" class="button outline" id="remove-attachment">${t("添付を外す")}</button>
      </div>`),r===1&&(S=`<p class="form-lead">${t('<span class="phrase">予算とご希望の時期を</span><span class="phrase">教えてください</span>')}</p>
      <p class="muted">${t("まだ決まっていない項目は、空欄で大丈夫です。")}</p>
      <div class="two-fields">${q(t("予算の下限（円）"),"budgetMin",s.budgetMin,'type="number" min="0" max="100000000" step="1"')}${q(t("予算の上限（円）"),"budgetMax",s.budgetMax,'type="number" min="0" max="100000000" step="1"')}</div>${q(t("ご希望の納期"),"dueDate",s.dueDate,'type="date"')}`),r===2&&(S=`<p class="form-lead">${t('<span class="phrase">お返事の宛先を</span><span class="phrase">教えてください</span>')}</p>${q(t("お名前 · 必須"),"name",s.name,'required maxlength="100" autocomplete="name"')}${q(t("会社・屋号（任意）"),"company",s.company,'maxlength="200" autocomplete="organization"')}${q(t("メールアドレス · 必須"),"email",s.email,'type="email" required maxlength="254" autocomplete="email"')}${q(t("電話番号（任意）"),"phone",s.phone,'type="tel" maxlength="40" autocomplete="tel"')}<p class="privacy">${t("入力情報はご相談への対応と見積作成に使用します。相談内容などをAIで下書き作成する場合があります。担当者が回答と金額を確認してからお届けします。")}</p>
      <label class="check">
      <input name="consent" type="checkbox" required ${s.consent?"checked":""}>${t("上記の情報の取り扱いに同意する · 必須")}</label>`),r===3&&(S=`<p class="eyebrow">BEFORE SENDING</p>
      <h3>${t("この内容でお届けします")}</h3>
      <dl class="review-list">${[[t("ご相談の種類"),O[s.category]],[t("件名"),s.subject],[t("ご相談内容"),s.body],[t("予算"),`${s.budgetMin?D(Number(s.budgetMin)):t("未定")}${t(" 〜 ")}${s.budgetMax?D(Number(s.budgetMax)):t("未定")}`],[t("希望納期"),ae(s.dueDate)||t("未定")],[t("お名前"),s.name],[t("会社・屋号"),s.company||"—"],[t("メールアドレス"),s.email],[t("電話番号"),se(s.phone)||"—"],[t("参考資料"),a?.name||t("なし")]].map(([$,g])=>`<div>
      <dt>${$}</dt>
      <dd>${p(g)}</dd>
      </div>`).join("")}</dl>
      <p class="privacy">${t("送信後、メールの専用リンクからメールアドレスの確認をお願いします。")}</p>`),h.innerHTML=`${T}<form id="intake-form">${S}<p id="intake-error" class="inline-error" role="alert">
      </p>
      <div class="form-actions">${r>0?`<button type="button" class="button outline" id="previous">${t("戻る")}</button>`:`<span class="muted">${t("必須項目をご入力ください")}</span>`}<button class="button primary" ${i.acceptingInquiries?"":"disabled"}>${t(r===3?"この内容で相談を送る":r===2?"入力内容を確認する":"次へ")} <span>→</span>
      </button>
      </div>${i.acceptingInquiries?"":`<p class="inline-error">${t("現在、受付の準備中です。時間をおいて再度お越しください。")}</p>`}</form>`;const o=h.querySelector("form");o.addEventListener("input",()=>v(o));const m=o.elements.namedItem("attachment");if(m){let $=function(){const g=m.files?.[0]?.name||a?.name;o.querySelector("#attachment-selection").hidden=!g,o.querySelector("#attachment-name").textContent=g?`${t("選択済み：")}${g}`:""};o.querySelector("#choose-attachment")?.addEventListener("click",()=>m.click()),$(),m.addEventListener("change",$),o.querySelector("#remove-attachment").addEventListener("click",()=>{a=void 0,m.value="",delete s.attachment,delete s.attachmentName,v(o),$(),m.focus()})}o.querySelector("#previous")?.addEventListener("click",()=>{v(o),r--,y()}),o.addEventListener("submit",async $=>{if($.preventDefault(),u)return;u=!0,o.inert=!0;const g=o.querySelector('button:not([type="button"])'),P=o.querySelector("#intake-error");P.textContent="",v(o);try{if(r===0){const l=o.elements.namedItem("attachment").files?.[0];if(l){if(l.size>2*1024*1024)throw new Error(t("添付は2MiB以下のファイルを選んでください。"));const w=await new Promise((f,E)=>{const H=new FileReader;H.onload=()=>f(String(H.result).split(",")[1]),H.onerror=()=>E(new Error(t("資料を読み込めませんでした。"))),H.readAsDataURL(l)});a={name:l.name,type:l.type||"text/plain",data:w}}}if(r===1&&s.budgetMin&&s.budgetMax&&Number(s.budgetMin)>Number(s.budgetMax))throw new Error(t("予算の上限は下限以上で入力してください。"));if(r<3){r++,y(),h.scrollIntoView({block:"start"});return}L(g,!0);const C={...s,budgetMin:s.budgetMin?Number(s.budgetMin):null,budgetMax:s.budgetMax?Number(s.budgetMax):null,consent:!0,attachment:a};JSON.stringify(C)!==JSON.stringify(c)&&(c=C,n=crypto.randomUUID());const d=await b("/inquiries",C,!1,n);sessionStorage.removeItem(J),h.innerHTML=`<div class="receipt">
      <span class="seal">✓</span>
      <p class="eyebrow">THANK YOU</p>
      <h2>${t('<span class="phrase">ご相談を</span><span class="phrase">受け付けました</span>')}</h2>
      <p>${t("受付番号")} <strong>${p(d.id)}</strong>
      </p>
      <p>${d.mailDelivery==="sent"?t("受付メールを送信しました。メール内の専用リンクを開き、メールアドレスをご確認ください。"):t("ご相談は保存されていますが、受付メールの送信を確認できませんでした。再度相談を送らず、担当者からのご連絡をお待ちください。")}</p>
      <p>${t("回答の目安は")}${i.replyDays}${t("営業日です。")}${t("受付番号だけで相談内容を表示することはできません。")}</p>
      </div>`,h.scrollIntoView({block:"start"})}catch(C){P.textContent=A(C),L(g,!1)}finally{u=!1,o.inert=!1}})}y(),location.hash==="#consultation"&&h.scrollIntoView()}const oe={式:"lot",時間:"hr",人日:"person-day",件:"item",ページ:"page",画面:"screen",回:"session",月:"month",人月:"person-month",日:"day",個:"unit",本:"unit"},z=(e,i)=>i==="en"&&oe[e]||e,le=e=>new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Tokyo",month:"long",day:"numeric",year:"numeric"}).format(new Date(typeof e=="string"?e+"T00:00:00+09:00":e));function ee(e,i,s,r=!1,a=!1,c=I){const n=c==="en",u=n?h=>`¥${h.toLocaleString("en-US")}`:D;return`<article class="quote-paper${n?" english-quote":""}">
      <div class="paper-meta">${n?r?"Unsaved preview ":`Saved version ${e.version} `:r?"未保存のプレビュー":`保存済み 第${e.version}版`}<br>${n?"Valid until":"有効期限"} ${p(n&&e.validUntil?le(e.validUntil):e.validUntil)}</div>
      <h2>${n?"ESTIMATE":"御 見 積 書"}</h2>
      <div class="paper-rule">
      </div>
      <p class="recipient">${p(i)} ${n?"":a?"御中":"様"}</p>
      <p class="muted">${p(s)}</p>
      <div class="paper-total">
      <span>${n?e.kind==="rough"?"Preliminary estimate":"Detailed estimate":(e.kind==="rough"?"概算":"詳細")+"見積金額"}</span>
      <strong>${u(e.total)}</strong>
      <small>${n?"Including tax":"消費税込"}</small>
      </div>
      <div class="paper-table-wrap">
      <table class="paper-table">
      <thead>
      <tr>
      <th>${n?"Item":"品目"}</th>
      <th>${n?"Qty":"数量"}</th>
      <th>${n?"Unit price <br>(excl. tax)":"単価（税抜）"}</th>
      <th>${n?"Amount":"金額"}</th>
      </tr>
      </thead>
      <tbody>${e.items.map(h=>`<tr>
      <td>${p(h.name)}</td>
      <td>${h.quantity} ${p(z(h.unit,c))}</td>
      <td>${u(h.unitPrice)}</td>
      <td>${u(h.amount)}</td>
      </tr>`).join("")}</tbody>
      </table>
      </div>
      <dl class="paper-sums">
      <div>
      <dt>${n?"Subtotal":"小計"}</dt>
      <dd>${u(e.subtotal)}</dd>
      </div>
      <div>
      <dt>${n?`Consumption tax (${e.taxRate??10}%)`:`消費税（${e.taxRate??10}%）`}</dt>
      <dd>${u(e.tax)}</dd>
      </div>
      <div>
      <dt>${n?"Total":"合計"}</dt>
      <dd>${u(e.total)}</dd>
      </div>
      </dl>
      <section class="paper-note">
      <h3>${n?"Notes and assumptions":"備考・前提条件"}</h3>
      <p>${p(e.note||(n?"None":"記載なし"))}</p>
      </section>
      <section class="issuer">
      <strong>${p(n?e.issuer.businessNameEn||"Issuer name has not been set":e.issuer.businessName||"発行者名が未設定です")}</strong>
      <p>${p(n?e.issuer.issuerDetailsEn||"Issuer contact details have not been set":e.issuer.issuerDetails||"発行者の連絡先が未設定です")}</p>
      </section>
      </article>`}async function ce(e){const i=new URLSearchParams(location.search).get("id"),s=new URLSearchParams(location.hash.slice(1)).get("access");location.hash&&history.replaceState(null,"",location.pathname+location.search),e.innerHTML=`${K()}<main class="customer-page section" id="main">
      <p class="eyebrow">YOUR CONSULTATION</p>
      <h1>${t("ご相談の状況")}</h1>
      <div id="customer-body">
      <p>${t("確認しています…")}</p>
      </div>
      </main>${Q()}`;const r=document.querySelector("#customer-body");if(!i){r.innerHTML=`<div class="empty-paper"><h2>${t('<span class="phrase">メールの</span><span class="phrase">専用リンクから</span><span class="phrase">お進みください</span>')}</h2><p>${t("受付時または回答時に届いたメールのリンクから、ご自身の相談を確認できます。受付番号のみでは表示できません。")}</p><p>${t("メールが見当たらない場合は、迷惑メールフォルダーもご確認ください。この画面からリンクの再送はできません。")}</p></div>`;return}try{let a=function(){document.querySelector("#status-summary").innerHTML=`<div class="status-heading">
      <div>
      <small>${t("受付番号")} ${p(n.id)}</small>
      <h2>${p(n.subject)}</h2>
      </div>
      <span class="badge">${n.status==="sent"?t("回答をお届けしました"):n.published?t("追加のご相談を確認中"):t("内容を確認しています")}</span>
      </div>
      <p>${t("受付日時")} ${U(n.createdAt)} · ${t("回答目安")} ${n.receipt.replyDays}${t("営業日")}</p>`,document.querySelector("#publication").innerHTML=n.published?`<div class="reply-paper">
      <p class="eyebrow">OUR REPLY</p>
      <h2>${t("担当者からのお返事")}</h2>
      <p class="pre-wrap">${p(n.published.reply)}</p>
      <a class="button outline" href="${k("api"+c+"/quote.pdf")}" target="_blank" rel="noopener"><span>${t("公開済みの見積書PDFを開く")} ${M}</span></a>
      </div>${ee(n.published.quote,n.published.inquiry.company||n.published.inquiry.name,n.published.inquiry.subject,!1,!!n.published.inquiry.company,n.published.inquiry.lang||"ja")}`:`<div class="empty-paper"><h2>${t('<span class="phrase">お話を</span><span class="phrase">受け取りました</span>')}</h2><p>${t("担当者が内容を確認しています。回答の準備ができましたらメールでお知らせします。")}</p></div>`,document.querySelector("#questions").innerHTML=n.questions.map(v=>`<article class="question">
      <small>${U(v.createdAt)}</small>
      <p>${p(v.body)}</p>
      </article>`).join("")};if(s){const v=await b("/customer/access",{id:i,token:s});G({...B,customer:{id:i,csrfToken:v.csrfToken}})}else G(await b("/session"));const c="/status/"+encodeURIComponent(i);let n=await b(c);r.innerHTML=`<p id="customer-connection" class="muted" role="status"></p><div id="status-summary">
      </div>
      <section id="publication">
      </section>
      <section class="question-area">
      <h2>${t("担当者への追加のご質問")}</h2>
      <div id="questions">
      </div>
      <form>${N(t("ご質問"),"body","",'required maxlength="10000" rows="5"')}<p class="inline-error" role="alert">
      </p>
      <button class="button primary">${t("質問を送る")} →</button>
      </form>
      </section>`,a();const u=r.querySelector("form");u.addEventListener("submit",async v=>{if(v.preventDefault(),u.inert)return;u.inert=!0;const y=u.querySelector("button");L(y,!0);try{n=await b(c+"/questions",{body:x(u,"body")},!0),u.reset(),a(),u.querySelector(".inline-error").textContent=t("送信しました。")}catch(T){u.querySelector(".inline-error").textContent=A(T)}finally{u.inert=!1,L(y,!1)}});const h=window.setInterval(async()=>{if(!document.hidden)try{const v=await b(c);document.querySelector("#customer-connection").textContent="",JSON.stringify(v)!==JSON.stringify(n)&&(n=v,a())}catch{document.querySelector("#customer-connection").textContent=t("最新の状況を確認できません。表示は前回取得した内容です。接続が戻ると再確認します。")}},2e4);window.addEventListener("pagehide",()=>clearInterval(h),{once:!0})}catch(a){r.innerHTML=`<div class="empty-paper">
      <h2>${t('<span class="phrase">専用ページを</span><span class="phrase">開けませんでした</span>')}</h2>
      <p>${p(A(a))}</p>
      <p>${t("リンクの有効期限やメールアドレスの確認が必要です。受付時または回答時のメールから、専用リンクを開き直してください。")}</p>
      <a class="button outline" href="${k("status/")}">${t("確認方法を見る")}</a>
      </div>`}}function de(e){e.innerHTML=`${K()}<main class="login-page" id="main">
      <div class="login-intro">
      <p class="eyebrow">OWNER'S DESK</p>
      <h1><span class="phrase">一通の相談を</span><span class="phrase">次の一歩へ</span></h1>
      <p>ミツメイト 管理ログイン</p>
      </div>
      <div class="login-paper">
      <h2>メールでログイン</h2>
      <p>登録済みの管理メールアドレスへ、ワンタイムコードをお送りします。</p>
      <form>${q("メールアドレス","email","",'type="email" required autocomplete="email"')}<div id="code-field" hidden>${q("確認コード","code","",'inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="6桁のコード" disabled')}</div>
      <p class="inline-error" role="alert">
      </p>
      <button class="button primary">確認コードを送る →</button>
      <button type="button" class="text-button" id="reset-login" hidden>メールアドレスを変更・再送する</button>
      </form>
      </div>
      </main>${Q()}`;let i=!1;const s=e.querySelector("form"),r=s.querySelector("button");s.querySelector("#reset-login").addEventListener("click",()=>{i=!1,s.elements.namedItem("email").readOnly=!1,s.querySelector("#code-field").hidden=!0;const a=s.elements.namedItem("code");a.value="",a.required=!1,a.disabled=!0,r.textContent="確認コードを送る →"}),s.addEventListener("submit",async a=>{a.preventDefault(),L(r,!0);const c=s.querySelector(".inline-error");try{if(i)await b("/auth/verify",{email:x(s,"email"),code:x(s,"code")}),location.assign(k("admin/"));else{await b("/auth/request",{email:x(s,"email")}),i=!0,s.querySelector("#code-field").hidden=!1,s.querySelector("#reset-login").hidden=!1;const n=s.elements.namedItem("code");n.disabled=!1,n.required=!0,n.focus(),s.elements.namedItem("email").readOnly=!0,c.textContent="登録済みのアドレスの場合、コードを送信しました。再送は60秒後にお試しください。",r.textContent="ログインする →"}}catch(n){c.textContent=A(n)}finally{L(r,!1)}})}function ue(e,i){const s=[["admin/","概要"],["admin/inquiries/","相談一覧"],["admin/price-master/","料金設定"],["admin/cases/","過去案件"],["admin/settings/","設定"]];e.innerHTML=`<div class="owner-shell">
      <aside class="owner-sidebar">${V()}<p class="sidebar-label">OWNER'S DESK</p>
      <nav aria-label="管理メニュー">${s.map(([c,n])=>`<a class="${i===c||c==="admin/inquiries/"&&i.startsWith(c)?"active":""}" href="${k(c)}">${n}<span>${M}</span>
      </a>`).join("")}</nav>
      <div class="sidebar-bottom">
      <p id="bridge-status">PC接続を確認中…</p>
      <button id="logout" class="sidebar-logout">ログアウト</button>
      </div>
      </aside>
      <main class="owner-main" id="main">
      <div class="owner-topline">
      <span>CONSULTATION & ESTIMATE</span><a class="" href="${k("")}">受付ページを見る ${M}</a></div>
      <div id="owner-content">
      </div>
      </main>
      </div>`,e.querySelector("#logout").addEventListener("click",async()=>{try{await b("/auth/logout",{}),location.assign(k("admin/login/"))}catch(c){j(A(c),!0)}});async function r(){try{const c=await b("/bridge/status");document.querySelector("#bridge-status").textContent=`${c.connected?"● PC接続中":"○ PC未接続"} · Codex ${c.providers?.codex?"利用可":"未確認"} / Claude ${c.providers?.claude?"利用可":"未確認"}`}catch{document.querySelector("#bridge-status").textContent="接続状態を取得できません"}}r();const a=setInterval(r,2e4);return window.addEventListener("pagehide",()=>clearInterval(a),{once:!0}),e.querySelector("#owner-content")}async function pe(e,i){const[s,r,a]=await Promise.all([b("/inquiries"),b("/settings"),b("/prices")]),c={waiting:s.filter(u=>u.status!=="sent").length,sent:s.filter(u=>u.status==="sent").length};e.innerHTML=`<p class="eyebrow">${i?"OVERVIEW":"INQUIRIES"}</p>
      <div class="page-heading">
      <h1>${i?"今日の相談机":"届いたご相談"}</h1>
      <button class="button outline" id="refresh">最新に更新 ↻</button>
      </div>${!r.businessName||!r.issuerDetails||!a.length?`<div class="setup-note">
      <h2><span class="phrase">まずあなたの</span><span class="phrase">仕事の基準を</span></h2>
      <p>見積書の発行者情報と、実際に使う料金を登録してください。初期の料金・過去案件は空です。</p>
      <div class="actions">${W("admin/settings/","発行者を設定","button outline")}${W("admin/price-master/","料金を登録","button outline")}</div>
      </div>`:""}${i?`<div class="overview-counts">
      <div>
      <span>対応中のご相談</span>
      <strong>${c.waiting}<small>件</small>
      </strong>
      </div>
      <div>
      <span>送付済み</span>
      <strong>${c.sent}<small>件</small>
      </strong>
      </div>
      <p>一件ずつ、確かな回答に。<br>見積案は内容を確認してからお届けします。</p>
      </div>`:""}<div class="list-toolbar">
      <label class="search">相談を検索<input id="search" type="search" placeholder="件名・お名前・受付番号">
      </label>
      <label>状態<select id="filter">
      <option value="">すべて</option>${Object.entries(Z).map(([u,h])=>`<option value="${u}">${h}</option>`).join("")}</select>
      </label>
      </div>
      <div id="inquiry-list">
      </div>`;function n(){const u=e.querySelector("#search").value.toLowerCase(),h=e.querySelector("#filter").value,v=s.filter(y=>(!h||y.status===h)&&`${y.subject} ${y.name} ${y.id}`.toLowerCase().includes(u));e.querySelector("#inquiry-list").innerHTML=v.length?`<div class="inquiry-list">${v.map(y=>`<a class="inquiry-row" href="${k("admin/inquiries/"+encodeURIComponent(y.id)+"/")}">
      <div class="inquiry-date">
      <small>${new Date(y.createdAt).toLocaleDateString("ja-JP")}</small>${F(y.status)}</div>
      <div>
      <h2>${p(y.subject)}</h2>
      <p>${p(y.company||y.name)} <span>· ${y.emailVerified?"メール確認済み":"メール未確認"}</span>
      </p>
      <small>${p(y.id)} · ${y.lang==="en"?"英語":"日本語"}</small>
      </div>
      <span class="row-arrow">${M}</span>
      </a>`).join("")}</div>`:'<div class="empty-paper"><h2><span class="phrase">まだご相談は</span><span class="phrase">ありません</span></h2><p>届いた相談はここに並びます。検索中の場合は条件を変更してください。</p></div>'}n(),e.querySelector("#search").addEventListener("input",n),e.querySelector("#filter").addEventListener("change",n),e.querySelector("#refresh").addEventListener("click",()=>location.reload())}async function me(e,i){if(i==="settings"){const n=await b("/settings");e.innerHTML=`<p class="eyebrow">SETTINGS</p>
      <h1><span class="phrase">見積書に</span><span class="phrase">あなたの名前を</span></h1>
      <p class="page-description">発行者の正式名称と連絡先を登録します。変更後は見積書を再保存すると新しい版に反映されます。</p>
      <form class="settings-paper">${q("発行者名 · 必須","businessName",n.businessName,'required maxlength="200"')}${N("住所・メール・電話などの連絡先 · 必須","issuerDetails",n.issuerDetails,'required maxlength="2000" rows="6"')}${q("英語の発行者名（任意）","businessNameEn",n.businessNameEn,'maxlength="200"')}${N("英語の連絡先（任意）","issuerDetailsEn",n.issuerDetailsEn,'maxlength="2000" rows="6"')}${q("回答の目安（営業日）","replyDays",n.replyDays,'type="number" min="1" max="60" required')}<p class="form-result" role="status">
      </p>
      <button class="button primary">設定を保存する →</button>
      </form>`,_(e,async u=>b("/settings",{businessName:x(u,"businessName"),issuerDetails:x(u,"issuerDetails"),businessNameEn:x(u,"businessNameEn"),issuerDetailsEn:x(u,"issuerDetailsEn"),replyDays:Number(x(u,"replyDays"))}));return}if(i==="price-master"){let n=function(){e.querySelector("#master-list").innerHTML=u.length?u.map(y=>`<button type="button" class="master-row" data-code="${p(y.code)}">
      <span>
      <strong>${p(y.name)}</strong>
      <small>${p(y.unit)} · ${y.active?"有効":"停止中"}</small>
      </span>
      <span>${D(y.unitPrice)} <small>編集 ${M}</small>
      </span>
      </button>`).join(""):'<p class="empty-paper">料金はまだ登録されていません。</p>',e.querySelectorAll("[data-code]").forEach(y=>y.addEventListener("click",()=>{const T=u.find(S=>S.code===y.dataset.code);h=T.code;for(const S of["name","unit","unitPrice"])v.elements.namedItem(S).value=String(T[S]);v.elements.namedItem("active").checked=T.active,e.querySelector("#edit-title").textContent="料金を編集"}))},u=await b("/prices");e.innerHTML=`<p class="eyebrow">PRICE MASTER</p>
      <h1><span class="phrase">仕事の基準を</span><span class="phrase">整える</span></h1>
      <p class="page-description">実際に使う品目と税抜単価を登録してください。AIは有効な料金を根拠に見積案を積算します。</p>
      <div class="master-layout">
      <section>
      <h2>登録済みの料金</h2>
      <div id="master-list">
      </div>
      </section>
      <section class="settings-paper">
      <h2 id="edit-title">料金を追加</h2>
      <form>${q("品目名","name","",'required maxlength="200"')}${q("単位","unit","",'required maxlength="20" placeholder="時間・ページ・式など"')}${q("単価（円・税抜）","unitPrice","",'type="number" required min="0" max="100000000" step="1"')}<label class="check">
      <input name="active" type="checkbox" checked>見積案に使用する</label>
      <p class="form-result" role="status">
      </p>
      <div class="actions">
      <button class="button primary">料金を保存</button>
      <button type="button" class="button outline" id="new-price">新しく追加</button>
      </div>
      </form>
      </section>
      </div>`;let h="";const v=e.querySelector("form");n(),e.querySelector("#new-price").addEventListener("click",()=>{h="",v.reset(),e.querySelector("#edit-title").textContent="料金を追加"}),_(e,async y=>{await b("/prices",{code:h||"P_"+crypto.randomUUID().replaceAll("-",""),name:x(y,"name"),unit:x(y,"unit"),unitPrice:Number(x(y,"unitPrice")),active:y.elements.namedItem("active").checked}),u=await b("/prices"),n(),h="",y.reset(),e.querySelector("#edit-title").textContent="料金を追加"});return}let s=await b("/cases"),r="";e.innerHTML=`<p class="eyebrow">PAST WORK</p>
      <h1><span class="phrase">経験を</span><span class="phrase">次の見積りへ</span></h1>
      <p class="page-description">参照を許可した案件だけを、案件ごとに選んでAIへ渡せます。顧客の連絡先や機密情報は入力しないでください。</p>
      <div class="master-layout">
      <section>
      <h2>過去案件</h2>
      <div id="master-list">
      </div>
      </section>
      <section class="settings-paper">
      <h2 id="edit-title">過去案件を追加</h2>
      <form>${q("案件名","name","",'required maxlength="200"')}<label class="field">
      <span>種類</span>
      <select name="category">${Object.entries(O).map(([n,u])=>`<option value="${n}">${u}</option>`).join("")}</select>
      </label>${N("概要","summary","",'required maxlength="10000" rows="4"')}<div class="two-fields">${q("工数（時間）","effortHours","",'type="number" required min="0" max="10000" step="0.01"')}${q("最終金額（円）","finalAmount","",'type="number" required min="0" max="100000000" step="1"')}</div>${N("学び・見積り時の注意","lessons","",'maxlength="10000" rows="4"')}<label class="check">
      <input type="checkbox" name="referenceAllowed">AIへの参照を許可する（公開可能な情報のみ）</label>
      <p class="form-result" role="status">
      </p>
      <div class="actions">
      <button class="button primary">案件を保存</button>
      <button type="button" class="button outline" id="new-case">新しく追加</button>
      </div>
      </form>
      </section>
      </div>`;const a=e.querySelector("form");function c(){e.querySelector("#master-list").innerHTML=s.length?s.map(n=>`<button class="master-row" data-id="${p(n.id)}">
      <span>
      <strong>${p(n.name)}</strong>
      <small>${p(O[n.category])} · ${n.referenceAllowed?"AI参照可":"AI参照不可"}</small>
      </span>
      <span>編集 ${M}</span>
      </button>`).join(""):'<p class="empty-paper">過去案件はまだ登録されていません。</p>',e.querySelectorAll("[data-id]").forEach(n=>n.addEventListener("click",()=>{const u=s.find(h=>h.id===n.dataset.id);r=u.id;for(const h of["name","category","summary","effortHours","finalAmount","lessons"])a.elements.namedItem(h).value=String(u[h]);a.elements.namedItem("referenceAllowed").checked=u.referenceAllowed,e.querySelector("#edit-title").textContent="過去案件を編集"}))}c(),e.querySelector("#new-case").addEventListener("click",()=>{r="",a.reset(),e.querySelector("#edit-title").textContent="過去案件を追加"}),_(e,async n=>{await b("/cases",{id:r||void 0,name:x(n,"name"),category:x(n,"category"),summary:x(n,"summary"),effortHours:Number(x(n,"effortHours")),finalAmount:Number(x(n,"finalAmount")),lessons:x(n,"lessons"),referenceAllowed:n.elements.namedItem("referenceAllowed").checked}),s=await b("/cases"),c(),r="",n.reset(),e.querySelector("#edit-title").textContent="過去案件を追加"})}function _(e,i){const s=e.querySelector("form");s.addEventListener("submit",async r=>{r.preventDefault();const a=s.querySelector("button");L(a,!0),s.inert=!0;const c=s.querySelector(".form-result");try{await i(s),c.textContent="保存しました。"}catch(n){c.textContent=A(n)}finally{s.inert=!1,L(a,!1)}})}function ye(e,i=10){if(i!==10&&i!==0)throw new Error("税率は10%または0%です");if(!Array.isArray(e)||e.length<1||e.length>40)throw new Error("明細は1〜40件です");let s=0;const r=e.map(n=>{if(!n||typeof n!="object"||typeof n.code!="string"||!/^[A-Za-z0-9_-]{1,40}$/.test(n.code))throw new Error("料金コードが不正です");if(typeof n.name!="string"||!n.name.trim()||n.name.length>500||typeof n.unit!="string"||!n.unit.trim()||n.unit.length>20)throw new Error("明細の名称・単位が不正です");const{quantity:u,unitPrice:h}=n;if(typeof u!="number"||!Number.isFinite(u)||u<.01||u>1e4||u!==Math.round(u*100)/100)throw new Error("数量は0.01〜10000、小数2桁までです");if(!Number.isSafeInteger(h)||h<0||h>1e8)throw new Error("単価が不正です");const v=Number((BigInt(Math.round(u*100))*BigInt(h)+50n)/100n);return s+=v,{code:n.code,name:n.name.trim(),quantity:u,unit:n.unit.trim(),unitPrice:h,amount:v}}),a=i===0?0:Math.floor(s/10),c=s+a;if(c>1e8)throw new Error("税込合計は100,000,000円以下です");return{items:r,subtotal:s,tax:a,total:c}}function he(e,i,s,r,a){let c=i.quote?.items.map(({code:o,name:m,quantity:$,unit:g,unitPrice:P})=>({code:o,name:m,quantity:$,unit:g,unitPrice:P}))||[],n=!i.quote;const u=i.quote?.validUntil||new Date(Date.now()+30*864e5).toISOString().slice(0,10);e.innerHTML=`<div class="mobile-tabs" role="group" aria-label="見積書の表示">
      <button type="button" class="active" data-pane="edit">編集</button>
      <button type="button" data-pane="preview">プレビュー</button>
      </div>
      <div class="quote-workbench" data-visible="edit">
      <section class="quote-editor">
      <div class="section-heading">
      <h2>見積項目</h2>
      <span>単価は税抜です</span>
      </div>
      <p class="muted">依頼内容に基づいて、作業内容と金額を調整してください。</p>
      <div id="quote-rows">
      </div>
      <div class="add-items">
      <button type="button" class="button outline" id="add-item">＋ 項目を追加</button>
      <label>料金表から追加<select id="add-price">
      <option value="">料金を選択</option>${s.filter(o=>o.active).map(o=>`<option value="${p(o.code)}">${p(o.name)} / ${D(o.unitPrice)}</option>`).join("")}</select>
      </label>
      </div>
      <div class="two-fields">
      <label class="field">
      <span>見積の種類</span>
      <select name="kind">
      <option value="rough" ${i.quote?.kind!=="detailed"?"selected":""}>概算見積</option>
      <option value="detailed" ${i.quote?.kind==="detailed"?"selected":""}>詳細見積</option>
      </select>
      </label>${q("見積有効期限","validUntil",u,'type="date" required')}</div>
      <label class="field"><span>消費税</span><select name="taxRate"><option value="10" ${i.quote?.taxRate!==0?"selected":""}>10%</option><option value="0" ${i.quote?.taxRate===0?"selected":""}>0%（免税）</option></select></label>
      ${N("備考・前提条件","quoteNote",i.quote?.note||"",'rows="5" maxlength="10000"')}<p class="muted">数量は小数2桁まで。明細金額は1円未満四捨五入、消費税10%は小計から切り捨てます。</p>
      </section>
      <section class="quote-preview">
      <div class="section-heading">
      <h2>見積書プレビュー</h2>
      <span id="preview-label">保存済み</span>
      </div>
      <div id="paper-preview">
      </div>
      </section>
      </div>`;function h(){return{items:c,taxRate:Number(e.querySelector("[name=taxRate]").value),kind:e.querySelector("[name=kind]").value,note:e.querySelector("[name=quoteNote]").value,validUntil:e.querySelector("[name=validUntil]").value}}function v(){e.querySelector("#preview-label").textContent=n?"未保存 · PDFは保存後に更新":"保存済み";try{const o=h(),m={...ye(c,o.taxRate),taxRate:o.taxRate,version:i.quote?.version||1,createdAt:Date.now(),kind:o.kind,note:o.note,validUntil:o.validUntil,issuer:n?r:i.quote?.issuer||r};e.querySelector("#paper-preview").innerHTML=ee(m,i.company||i.name,i.subject,n,!!i.company,i.lang||"ja")}catch(o){e.querySelector("#paper-preview").innerHTML=`<div class="empty-paper">
      <h3>見積項目を整えてください</h3>
      <p>${p(A(o))}</p>
      </div>`}}function y(){n=!0,a(),v()}function T(){e.querySelector("#quote-rows").innerHTML=c.map((o,m)=>`<fieldset class="quote-row" data-index="${m}">
      <legend>明細 ${m+1}</legend>${q("品目名","name",o.name,'required maxlength="500"')}${q("数量","quantity",o.quantity,'type="number" min="0.01" max="10000" step="0.01" required')}${q("単位","unit",o.unit,'required maxlength="20"')}${q("単価（円）","unitPrice",o.unitPrice,'type="number" min="0" max="100000000" step="1" required')}<button type="button" class="remove-item" data-remove="${m}" aria-label="明細${m+1}を削除">×</button>
      </fieldset>`).join(""),e.querySelectorAll(".quote-row").forEach(o=>o.addEventListener("input",()=>{const m=c[Number(o.dataset.index)];m.name=o.querySelector("[name=name]").value,m.unit=o.querySelector("[name=unit]").value,m.quantity=Number(o.querySelector("[name=quantity]").value),m.unitPrice=Number(o.querySelector("[name=unitPrice]").value),y()})),e.querySelectorAll("[data-remove]").forEach(o=>o.addEventListener("click",()=>{c.splice(Number(o.dataset.remove),1),T(),y()}))}function S(o){if(c.length>=40){j("明細は40件までです。",!0);return}c.push(o),T(),y()}e.querySelector("#add-item").addEventListener("click",()=>S({code:"MANUAL_"+crypto.randomUUID().slice(0,8),name:"",quantity:1,unit:i.lang==="en"?"lot":"式",unitPrice:0})),e.querySelector("#add-price").addEventListener("change",o=>{const m=o.target,$=s.find(g=>g.code===m.value);$&&S({code:$.code,name:$.name,unit:$.unit,unitPrice:$.unitPrice,quantity:1}),m.value=""});for(const o of["kind","validUntil","quoteNote","taxRate"])e.querySelector(`[name=${o}]`).addEventListener("input",y);return e.querySelectorAll("[data-pane]").forEach(o=>o.addEventListener("click",()=>{e.querySelector(".quote-workbench").dataset.visible=o.dataset.pane,e.querySelectorAll("[data-pane]").forEach(m=>m.classList.toggle("active",m===o))})),T(),v(),{value:h,markSaved(o){i=o,n=!1,v()}}}async function ve(e,i,s){const r="/inquiries/"+encodeURIComponent(i);let[a,c,n,u,h]=await Promise.all([b(r),b("/prices"),b("/cases"),b("/settings"),b("/bridge/status")]),v=!1,y=!1;const T="admin/inquiries/"+encodeURIComponent(i)+"/",S=()=>a.status==="sent"||a.mailHistory.some(d=>d.kind==="publication"&&["sending","uncertain"].includes(d.state)),o=()=>{v=!0;const d=e.querySelector("#save-state");d&&(d.textContent="未保存の変更があります")};window.addEventListener("beforeunload",d=>{v&&(d.preventDefault(),d.returnValue="")}),e.innerHTML=`<div class="breadcrumbs">${W("admin/inquiries/","相談一覧")}<span>/</span>
      <span>${p(a.subject)}</span>
      </div>
      <div class="page-heading">
      <div>
      <h1>${s==="quote"?"見積書を整える":s==="ai"?"見積りの道筋を考える":s==="reply"?'<span class="phrase">言葉を整えて</span><span class="phrase">届ける</span>':"ご相談をひらく"}</h1>
      <p>${p(a.id)} · ${a.lang==="en"?"英語":"日本語"} · <span id="revision">改訂 ${a.revision}</span>
      </p>
      </div><span id="inquiry-status">${F(a.status)}</span></div>
      <nav class="detail-tabs" aria-label="案件の画面">${[["","依頼内容"],["ai/","AI見積案"],["quote/","見積書"],["reply/","回答・送付"]].map(([d,l])=>`<a class="${s==d.replace("/","")?"active":""}" href="${k(T+d)}">${l}</a>`).join("")}</nav>
      <div id="detail-alert" role="status">
      </div>
      <div id="detail-body">
      </div>
      <div id="send-dialog-host">
      </div>`;const m=e.querySelector("#detail-body");function $(){e.querySelector("#revision").textContent=`改訂 ${a.revision}`,e.querySelector("#inquiry-status").innerHTML=F(a.status)}function g(d){j(A(d)+" 更新競合の場合は、編集内容を控えて最新の内容を読み直してください。",!0);const l=e.querySelector("#detail-alert");l.innerHTML=`<div class="setup-note">
      <p>${p(A(d))}</p>
      <p>変更は自動で上書きしません。必要な編集内容を控えてから、最新の内容を読み直してください。</p>
      <button type="button" class="button outline" id="reload-conflict">最新の内容を読み直す</button>
      </div>`,l.querySelector("#reload-conflict").addEventListener("click",()=>location.reload())}if(S()&&(e.querySelector("#detail-alert").innerHTML=`<div class="setup-note">
      <p>${a.status==="sent"?"送付済みの内容を表示しています。改訂する場合は再対応を開始してください。公開済みの見積書は引き続き依頼者から確認できます。":"メール送信中、または送信結果を確定できません。編集・再送は止まっています。担当者がSMTPログと実メールを確認する必要があります。"}</p>${a.status==="sent"?'<button class="button outline" id="reopen">再対応を開始する</button>':""}</div>`),e.querySelector("#reopen")?.addEventListener("click",async()=>{try{await b(r+"/reopen",{expectedRevision:a.revision}),location.reload()}catch(d){g(d)}}),s==="quote"){let d=function(){m.querySelector("#quote-versions").innerHTML=`<section class="version-list">
      <h2>保存済みのPDF</h2>
      <p>編集中のプレビューとは異なります。PDFには保存時の発行者・単価を使用します。</p>${a.quoteHistory.map(f=>`<a href="${k("api"+r+"/quote.pdf?version="+f.version)}" target="_blank" rel="noopener">第${f.version}版 · ${U(f.createdAt)} · ${D(f.total)} ${a.published?.quote.version===f.version?"· 公開中":""} ${M}</a>`).join("")||"<p>見積書を保存すると、PDFを開けます。</p>"}</section>`};m.innerHTML='<form id="quote-form"><div id="quote-editor-host"></div><div class="save-bar"><span id="save-state">保存済みの版を表示</span><div class="actions"><button class="button outline" id="save-quote">下書きを保存</button><button type="button" class="button primary" id="review-send">送付内容を確認 →</button></div></div></form><div id="quote-versions"></div>';const l=he(m.querySelector("#quote-editor-host"),a,c,u,o);a.quote||(m.querySelector("#save-state").textContent="見積書はまだ保存されていません");const w=m.querySelector("form");S()&&w.querySelectorAll("input,textarea,select,button:not([data-pane])").forEach(f=>f.disabled=!0),w.addEventListener("submit",async f=>{f.preventDefault();const E=w.querySelector("#save-quote");L(E,!0),w.inert=!0;try{a=await b(r+"/quote",{...l.value(),expectedRevision:a.revision}),v=!1,l.markSaved(a),$(),m.querySelector("#save-state").textContent=`保存済み · 第${a.quote?.version}版`,d()}catch(H){g(H)}finally{w.inert=!1,L(E,!1)}}),d(),m.querySelector("#review-send").addEventListener("click",C)}else if(s==="reply"){m.innerHTML=`<form class="reply-editor">${N("依頼者への回答","body",a.reply,'required maxlength="15000" rows="14"')}<p class="muted">AIの案を使う場合も、前提条件・不足情報・伝え方をご確認ください。</p>
      <div class="save-bar">
      <span id="save-state">保存済み</span>
      <div class="actions">
      <button class="button outline">回答を保存</button>
      <button type="button" class="button primary" id="review-send">送付内容を確認 →</button>
      </div>
      </div>
      </form>
      <section class="version-list">
      <h2>送付履歴</h2>${a.mailHistory.filter(l=>l.kind==="publication").map(l=>`<p>${U(l.at)} · 第${l.quoteVersion}版 · ${p({sent:"SMTP受理済み",failed:"送信失敗",sending:"送信中",uncertain:"送信結果の確認が必要"}[l.state]||l.state)}${l.error?" · "+p(l.error):""}</p>`).join("")||"<p>まだ送付していません。</p>"}${a.published?`<a href="${k("api"+r+"/quote.pdf?version="+a.published.quote.version)}" target="_blank" rel="noopener">公開中の見積書 第${a.published.quote.version}版 ${M}</a>`:""}</section>`;const d=m.querySelector("form");d.addEventListener("input",o),S()&&d.querySelectorAll("textarea,button").forEach(l=>l.disabled=!0),d.addEventListener("submit",async l=>{l.preventDefault();const w=d.querySelector("button");L(w,!0),d.inert=!0;try{a=await b(r+"/reply",{body:x(d,"body"),expectedRevision:a.revision}),v=!1,$(),m.querySelector("#save-state").textContent="回答を保存しました"}catch(f){g(f)}finally{d.inert=!1,L(w,!1)}}),m.querySelector("#review-send").addEventListener("click",C)}else if(s==="ai"){m.innerHTML=`<div class="ai-layout">
      <section class="settings-paper">
      <h2>下書きをつくる</h2>
      <p>${h.connected?"PCに接続しています。":"PCは未接続です。依頼した生成はPCが接続するまで待機します。"}</p>
      <form>
      <fieldset>
      <legend>使用するAI</legend>
      <div class="provider-options">
      <label>
      <input type="radio" name="provider" value="codex" checked>Codex <small>${h.providers?.codex?"利用可":"接続時に確認"}</small>
      </label>
      <label>
      <input type="radio" name="provider" value="claude">Claude <small>${h.providers?.claude?"利用可":"接続時に確認"}</small>
      </label>
      </div>
      </fieldset>
      <fieldset>
      <legend>参考にする過去案件</legend>${n.filter(l=>l.referenceAllowed).map(l=>`<label class="check">
      <input type="checkbox" name="caseIds" value="${p(l.id)}">${p(l.name)}</label>`).join("")||'<p class="muted">参照可能な過去案件は未登録です。</p>'}</fieldset>
      <div class="privacy">
      <p>相談内容・追加質問・有効な料金・選択した過去案件を参照します。連絡先の専用項目は渡しませんが、本文に書かれた連絡先は含まれます。</p>
      <p>${a.attachment?.type==="text/plain"?"TXTの内容は参照されます。":a.attachment?"PDF・画像はAIへ渡しません。担当者が添付内容をご確認ください。":"添付資料はありません。"}</p>
      </div>${c.some(l=>l.active)?"":`<p class="inline-error">有効な料金が必要です。${W("admin/price-master/","料金を登録する")}</p>`}<button class="button primary" ${S()||!c.some(l=>l.active)||a.runs.some(l=>["running","queued"].includes(l.status))?"disabled":""}>見積案の作成を依頼 →</button>
      <p class="muted">作成だけでは依頼者へ送信されません。</p>
      </form>
      </section>
      <section>
      <div class="section-heading">
      <h2>生成の状況と根拠</h2>
      <button class="button outline" id="refresh-run">最新に更新 ↻</button>
      </div>
      <div id="run-state">
      </div>
      </section>
      </div>`,P();const d=m.querySelector("form");d.addEventListener("submit",async l=>{l.preventDefault();const w=d.querySelector("button");L(w,!0);try{a=(await b(r+"/generate",{provider:x(d,"provider"),caseIds:new FormData(d).getAll("caseIds"),expectedRevision:a.revision})).inquiry,$(),P(),j("作成を依頼しました。完了後「最新に更新」で確認してください。")}catch(f){g(f),L(w,!1)}}),m.querySelector("#refresh-run").addEventListener("click",()=>location.reload())}else{m.innerHTML=`<div class="detail-columns">
      <section class="request-paper">
      <p class="eyebrow">REQUEST</p>
      <h2>${p(a.subject)}</h2>
      <span class="badge">${p(O[a.category])}</span>
      <p class="request-body">${p(a.body)}</p>
      <dl class="review-list">${[["ご依頼者",a.name],["会社・屋号",a.company||"—"],["メール",a.email+(a.emailVerified?"（確認済み）":"（未確認）")],["電話",a.phone||"—"],["希望納期",a.dueDate||"未定"],["予算",`${a.budgetMin===null?"未定":D(a.budgetMin)} 〜 ${a.budgetMax===null?"未定":D(a.budgetMax)}`]].map(([l,w])=>`<div>
      <dt>${l}</dt>
      <dd>${p(w)}</dd>
      </div>`).join("")}</dl>${a.attachment?`<a class="button outline" href="${k("api"+r+"/attachment")}"><span>添付をダウンロード · ${p(a.attachment.name)} ${M}</span></a>`:""}<h3>追加のご質問</h3>${a.questions.map(l=>`<article class="question">
      <small>${U(l.createdAt)}</small>
      <p>${p(l.body)}</p>
      </article>`).join("")||'<p class="muted">追加の質問はありません。</p>'}</section>
      <aside>
      <form class="settings-paper">
      <h2>社内メモ</h2>
      <p class="muted">依頼者やAIには公開されません。</p>${N("メモ","note",a.note,'maxlength="10000" rows="8"')}<p id="save-state">保存済み</p>
      <button class="button outline" ${S()?"disabled":""}>メモを保存</button>
      </form>
      <section class="history">
      <h2>対応履歴</h2>${a.history.slice().reverse().map(l=>`<div>
      <small>${U(l.at)}</small>
      <p>${p(ie[l.action]||l.action)}</p>
      </div>`).join("")}</section>
      </aside>
      </div>`;const d=m.querySelector("form");d.addEventListener("input",o),d.addEventListener("submit",async l=>{l.preventDefault();const w=d.querySelector("button");L(w,!0);try{d.inert=!0,a=await b(r+"/note",{note:x(d,"note"),expectedRevision:a.revision}),v=!1,$(),m.querySelector("#save-state").textContent="保存しました"}catch(f){g(f)}finally{d.inert=!1,L(w,!1)}})}function P(){m.querySelector("#run-state").innerHTML=a.runs.slice().reverse().map(d=>`<article class="run-paper">
      <div class="section-heading">
      <strong>${p(d.provider)}</strong>${F({queued:"待機中",running:"作成中",completed:"完了",failed:"失敗"}[d.status]||d.status)}</div>
      <small>${U(d.createdAt)}</small>${d.stale?'<p class="inline-error">生成中に相談が更新されました。この結果は過去の参考案です。現在の見積書や回答には反映していません。</p>':""}${d.error?`<p class="inline-error">${p(d.error)}</p>`:""}${d.result?`<h3>要件の要約</h3>
      <p class="pre-wrap">${p(d.result.summary)}</p>${[["必要な作業",d.result.requirements],["不足している情報",d.result.missingInformation],["構成案",d.result.recommendedArchitecture],["リスク",d.result.risks],["参照した根拠",d.result.rationale]].map(([l,w])=>`<h3>${l}</h3>
      <ul>${w.map(f=>`<li>${p(f)}</li>`).join("")}</ul>`).join("")}<h3>提案項目と工数の根拠</h3>${d.result.items.map(l=>`<p>
      <strong>${p(l.name)} · ${l.quantity}</strong>
      <br>${p(l.reason)}</p>`).join("")}<p>想定工数 ${d.result.effortHours}時間</p>`:"<p>PCでの作成状況は「最新に更新」で確認できます。</p>"}</article>`).join("")||'<div class="empty-paper"><h3>まだ案を作成していません</h3><p>料金と参照する案件を確認して、作成を依頼してください。</p></div>'}async function C(){if(v){j("未保存の変更があります。先に保存してください。",!0);return}try{const d=await b(r);if(d.revision!==a.revision){j("別の更新があります。最新の内容を読み直してから確認してください。",!0);return}if(!a.quote||!a.reply.trim()){j("見積書と回答の両方を保存してください。",!0);return}if(a.lang==="en"?!a.quote.issuer.businessNameEn||!a.quote.issuer.issuerDetailsEn:!a.quote.issuer.businessName||!a.quote.issuer.issuerDetails){j(a.lang==="en"?"英語の発行者情報を設定してから見積書を再保存してください。":"発行者情報を設定してから見積書を再保存してください。",!0);return}const l=e.querySelector("#send-dialog-host");l.innerHTML=`<dialog class="send-dialog">
      <form method="dialog">
      <button class="dialog-close" aria-label="閉じる">×</button>
      </form>
      <p class="eyebrow">FINAL CHECK</p>
      <h2><span class="phrase">この内容を</span><span class="phrase">お届けします</span></h2>
      ${a.lang==="en"&&/[\u3040-\u30ff\u3400-\u9fff]/.test([a.reply,a.quote.note,...a.quote.items.flatMap(E=>[E.name,z(E.unit,"en")])].join(`
`))?'<p class="setup-note">明細・前提条件・回答に日本語が残っています。相手に届く内容を確認してください。</p>':""}
      <p>送付先 <strong>${p(a.email)}</strong>
      </p>
      ${d.emailVerified?"":'<p class="setup-note">このメールアドレスは、依頼者による確認がまだ完了していません。宛先を十分に確認してください。送付メールには、専用ページを開くための新しい確認リンクが含まれます。</p>'}
      <p>保存済み 第${a.quote.version}版 · 改訂 ${a.revision}</p>
      <strong class="send-total">${D(a.quote.total)}<small>（税込・税率${a.quote.taxRate??10}%）</small>
      </strong>
      <a href="${k("api"+r+"/quote.pdf?version="+a.quote.version)}" target="_blank" rel="noopener">送付する保存済みPDFを確認 ${M}</a>
      <div class="send-reply">${p(a.reply)}</div>
      <p>回答と見積書を専用ページで公開し、メールでお知らせします。SMTP受理は受信箱への到達を保証するものではありません。</p>
      <label class="check">
      <input type="checkbox" id="send-consent">宛先・回答・見積金額を確認しました</label>
      <p id="send-result" role="alert">
      </p>
      <button class="button primary" id="confirm-send" disabled>確認した内容を送付する →</button>
      </dialog>`;const w=l.querySelector("dialog");w.showModal();const f=l.querySelector("#confirm-send");l.querySelector("#send-consent").addEventListener("change",E=>f.disabled=!E.target.checked||y),f.addEventListener("click",async()=>{if(!y){y=!0,L(f,!0),w.addEventListener("cancel",E=>E.preventDefault()),l.querySelector(".dialog-close").disabled=!0,l.querySelector("#send-consent").disabled=!0;try{const E=await b(r+"/send",{expectedRevision:a.revision});a=E.inquiry,$(),l.querySelector("#send-result").textContent=E.mailDelivery==="sent"?"メールをSMTPが受理しました。回答と見積書を公開しました。":E.mailDelivery==="failed"?"送信に失敗しました。公開は更新されていません。画面を読み直し、履歴を確認して再試行してください。":"送信結果を確定できません。再送せず、運用者がSMTPログと実メールを確認してください。",f.textContent="内容を読み直す",f.disabled=!1,f.onclick=()=>location.reload()}catch(E){l.querySelector("#send-result").textContent=A(E)+" 通信が途切れた場合も再送せず、画面を読み直して送付履歴を確認してください。",f.textContent="内容を読み直す",f.disabled=!1,f.onclick=()=>location.reload()}}})}catch(d){g(d)}}}const R=document.querySelector("#app");document.addEventListener("click",e=>{e.target.closest("[data-language-switch]")&&(document.cookie=`asura_lang=${I==="ja"?"en":"ja"}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol==="https:"?"; Secure":""}`)});async function be(){const e=location.pathname.replace(/^\/web-apps\/mitsumate\/?/,"").replace(I==="en"?/^en\//:/$^/,"").replace(/^\//,"").replace(/\/?$/,"/");if(R.innerHTML=`<main class="loading" id="main"><p class="eyebrow">MITSUMATE</p><p>${t("ページを開いています…")}</p></main>`,e.startsWith("admin/")&&e!=="admin/login/"){const i=await b("/session");if(G(i),!i.authenticated){location.replace(k("admin/login/"));return}const s=ue(R,e);if(e==="admin/"||e==="admin/inquiries/")await pe(s,e==="admin/");else if(/^admin\/inquiries\/[^/]+\/(?:ai\/|quote\/|reply\/)?$/.test(e)){const r=e.split("/");await ve(s,decodeURIComponent(r[2]),r[3]||"")}else if(["admin/price-master/","admin/cases/","admin/settings/"].includes(e))await me(s,e.split("/")[1]);else throw new Error(t("このページは見つかりませんでした。"))}else if(e==="admin/login/")de(R);else if(e==="status/")await ce(R);else if(e==="/"||e==="contact/")await re(R);else throw new Error(t("このページは見つかりませんでした。"));document.title=(document.querySelector("h1")?.textContent||t("ご相談受付"))+t(" | ミツメイト")}be().catch(e=>{R.innerHTML=`<main id="main" class="load-error"><p class="eyebrow">MITSUMATE</p><h1>${t('<span class="phrase">ページを</span><span class="phrase">開けませんでした</span>')}</h1><p>${p(A(e))}</p><div class="actions"><button class="button primary" id="retry">${t("もう一度開く")}</button><a class="button outline" href="${k()}">${t("受付ページへ")}</a></div></main>`,R.querySelector("#retry").addEventListener("click",()=>location.reload())});
