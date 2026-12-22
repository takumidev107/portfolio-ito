import{h as p,t as l,a as e}from"./main-BK7eJSPi.js";import{w as i,p as n}from"./properties-DMnvgXqW.js";import{w as o,C as r,r as c,m}from"./area-map-BhIeMxFF.js";import{B as d,e as u}from"./card-RM7QKCzw.js";const t=document.querySelector("[data-area-app]"),s=o(n);t.innerHTML=p(`<div class="area-top">
  <div class="map-box"><div class="map-info" data-map-info aria-live="polite"><span class="map-info-name">区を選んでください</span><span class="map-info-stat">色の濃い12の区に掲載物件があります。</span></div></div>
  <p class="map-credit">${r}</p>
  <nav class="ward-jump" aria-label="区の紹介へ移動"><h2>12の区</h2><ul>${i.map(a=>`<li><a href="#${a.slug}"><span>${a.name}</span><span class="num">${l("{0}件",s[a.slug].count)}</span></a></li>`).join("")}</ul></nav>
</div>
<ul class="ward-list">${i.map(a=>`<li class="ward" id="${a.slug}">
  <img src="${e}images/${a.photo}.webp" width="1200" height="800" alt="" loading="lazy">
  <div class="ward-body"><h2>${a.name}</h2><p>${u(a.lede)}</p>
  <p class="ward-stat">${l("掲載{0}件・賃料{1}",s[a.slug].count,c(s[a.slug]))}</p>
  <a class="text-link" href="${d}search/?wards=${a.slug}">${l("{0}の部屋を見る",a.name)}</a></div>
</li>`).join("")}</ul>`);m(t.querySelector(".map-box"),i,s).select(location.hash.slice(1)in s?location.hash.slice(1):"shibuya");
