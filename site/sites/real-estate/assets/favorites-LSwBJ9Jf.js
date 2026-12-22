import{s as l,h as b,t as e,i}from"./main-BK7eJSPi.js";import{p as $}from"./properties-DMnvgXqW.js";import{p as u,B as y,d as f,a as v,e as o,c as g,m as w,y as M,b as j}from"./card-RM7QKCzw.js";const k=document.querySelector("[data-favorites-app]"),r=new Date,c=Object.fromEntries($.map(a=>[a.id,a]));function d(){const a=l.favorites().map(t=>c[t]).filter(Boolean),s=l.recent().map(t=>c[t]).filter(Boolean),p=[["賃料",t=>`<b class="num">${w(t.rent)}</b>${i?"":"万円"}`],["管理費",t=>M(t.fee)],["敷金／礼金",t=>`${t.depositMonths?e("{0}ヶ月",t.depositMonths):e("なし")}${i?" / ":"／"}${t.keyMoneyMonths?e("{0}ヶ月",t.keyMoneyMonths):e("なし")}`],["間取り",t=>t.layout],["面積",t=>`${t.area.toFixed(2)}㎡`],["駅徒歩",t=>e("{0} 徒歩{1}分",o(t.access[0].station),t.access[0].walk)],["築年数",t=>j(t.builtMonthsAgo,r).replace(i?/ \(.*\)/:/（.*）/,"")],["エリア",t=>t.ward]],h=u(s);k.innerHTML=b(`<section class="fav-section" aria-labelledby="fav-title">
    <h2 id="fav-title">お気に入り<span class="num">${a.length}</span>件</h2>
    ${a.length?`<div class="compare-scroll" tabindex="0" role="region" aria-label="お気に入りの比較表"><table class="compare">
      <thead><tr><td></td>${a.map(t=>`<th scope="col"><a href="${f(t)}"><img src="${v(t.photos[0])}" width="1200" height="900" alt="" loading="lazy"><span>${o(t.name)}</span></a></th>`).join("")}</tr></thead>
      <tbody>${p.map(([t,n])=>`<tr><th scope="row">${t}</th>${a.map(m=>`<td>${n(m)}</td>`).join("")}</tr>`).join("")}
      <tr><th scope="row"><span class="visually-hidden">操作</span></th>${a.map(t=>`<td><button type="button" class="button button-quiet" data-fav="${o(t.id)}" aria-pressed="true" aria-label="${o(e("{0}をお気に入りに入れています",t.name))}">外す</button></td>`).join("")}</tr></tbody>
    </table></div>`:`<div class="empty"><p>まだお気に入りはありません。物件の写真の右上にあるハートを押すと、ここに並んで比べられます。</p><a class="button button-ink" href="${y}search/">物件を探す</a></div>`}
  </section>
  <section class="fav-section" id="recent" aria-labelledby="recent-title">
    <h2 id="recent-title">最近見た物件<span class="num">${s.length}</span>件</h2>
    ${s.length?`<ul class="card-row">${s.map((t,n)=>`<li>${g(t,r,{photoKey:h[n]})}</li>`).join("")}</ul>`:'<p class="empty">物件の詳細ページを開くと、ここに新しい順で10件まで残ります。</p>'}
  </section>`)}document.addEventListener("tsf:favorites",d);d();
