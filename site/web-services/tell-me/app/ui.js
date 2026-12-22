import {t} from '../shared/i18n.js';
import {assetBase,isEnglish,englishDate} from '../shared/locale.js';
export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const yen = n => t`${new Intl.NumberFormat('ja-JP').format(Number(n) || 0)}円`;
export const netAdvisorAmount = p => p.advisor_amount - (p.refunded_amount || 0) + (p.amount > 0 ? Math.floor((p.refunded_amount || 0) * p.fee / p.amount) : 0);
export const date = value => value ? isEnglish()?englishDate(value):new Intl.DateTimeFormat('ja-JP', {month:'short',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tokyo'}).format(new Date(value)) : t('未定');
export const labels = {WAITING:t('入室待ち'),REQUESTED:t('承諾待ち'),ACCEPTED:t('予約成立'),READY:t('入室準備中'),IN_PROGRESS:t('鑑定中'),COMPLETED:t('鑑定完了'),CANCELLED:t('取消済み'),DECLINED:t('見送り'),EXPIRED:t('期限切れ'),APPROVED:t('承認済み'),PENDING:t('審査中'),REJECTED:t('見送り'),SUSPENDED:t('受付停止'),OPEN:t('募集中'),CLOSED:t('募集終了'),SENT:t('提案中'),WITHDRAWN:t('撤回済み'),PUBLISHED:t('公開中'),DRAFT:t('下書き'),HIDDEN:t('非表示'),CAPTURED:t('精算済み'),SETTLED:t('精算済み'),AUTHORIZED:t('上限承認済み'),REFUNDED:t('返金済み'),PARTIALLY_REFUNDED:t('一部返金'),RESOLVED:t('対応済み'),DISMISSED:t('確認済み'),PAUSED:t('一時停止'),ENDED:t('終了')};
export const badge = status => `<span class="badge status-${esc(status)}">${esc(labels[status] || status)}</span>`;
export const link = (path, label, cls='button') => `<a class="${cls}" href="#/${esc(path)}">${esc(label)}</a>`;
export const action = (label,type,fields={},cls='button secondary') => `<button type="button" class="${cls}" data-command="${esc(JSON.stringify({type,...fields}))}">${esc(label)}</button>`;
export const empty = (title, text, path, label) => `<div class="empty"><span aria-hidden="true">✧</span><h2>${esc(title)}</h2><p>${esc(text)}</p>${path ? link(path,label):''}</div>`;
export const heading = (eyebrow,title,text='') => `<div class="page-heading"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title).replace(/&lt;(\/?nb|wbr)&gt;/g,'<$1>')}</h1>${text?`<p>${esc(text)}</p>`:''}</div>`;
export const field = (label,name,type='text',value='',extra='') => `<label class="field">${esc(label)}<input name="${esc(name)}" type="${esc(type)}" value="${esc(value)}" ${extra}></label>`;
export const area = (label,name,value='',max=2000) => `<label class="field">${esc(label)}<textarea name="${esc(name)}" maxlength="${max}" required rows="4">${esc(value)}</textarea></label>`;
export const select = (label,name,options,value='') => `<label class="field">${esc(label)}<select name="${esc(name)}">${options.map(([v,t])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
export const form = (type,body,button=t('保存する'),id='') => `<form data-form="${esc(type)}" data-id="${esc(id)}">${body}<p class="form-error" role="alert"></p><button type="submit" class="button">${esc(button)}</button></form>`;
export const nameOf = (state,id) => state.advisors.find(a=>a.id===id)?.name || t('利用者');
export const serviceOf = (state,id) => state.services.find(a=>a.id===id);
export function photo(advisor,cls='portrait'){
 const id=Number(/^a(\d+)$/.exec(advisor?.id)?.[1]);
 if(id===3||!Number.isInteger(id)||id<1||id>121)return `<img class="${cls}" src="${assetBase()}images/${esc(['counselor-1.webp','counselor-2.webp'].includes(advisor?.image)?advisor.image:'counselor-1.webp')}" alt="${esc(advisor?.name || t('鑑定士'))}" loading="lazy" width="600" height="450">`;
 const index=id<3?id-1:id-2,atlas=Math.floor(index/40)+1,cell=index%40,row=Math.floor(cell/5),col=cell%5;
 const rows=atlas===1?[0,187,375,565,753,944,1133,1332,1586]:Array.from({length:9},(_,i)=>i*1586/8);
 return `<svg class="${cls}" role="img" aria-label="${esc(advisor.name)}" viewBox="${col*992/5} ${rows[row]} ${992/5} ${rows[row+1]-rows[row]}" preserveAspectRatio="xMidYMid slice"><image href="${assetBase()}images/advisors-${atlas}.webp" width="992" height="1586"/></svg>`;
}
export const money = (title,amount) => `<div class="stat"><small>${esc(title)}</small><strong>${yen(amount)}</strong></div>`;
export function bookingRow(state,b){return t`<article class="booking-row"><div><p class="eyebrow">${esc(date(b.starts_at))} · 最大${b.max_minutes}分</p><h3>${esc(serviceOf(state,b.service_id)?.title || t('オンライン鑑定'))}</h3><p>${esc(nameOf(state,b.advisor_id))}　${yen(b.price_per_minute)}/分</p></div><div>${badge(b.status)}${link(`booking/${b.id}`,t('詳細を見る'),'text-link')}</div></article>`;}
export const categories = [['仕事',t('仕事・日々の選択')],['人間関係',t('人間関係')],['恋愛',t('恋愛')],['暮らし',t('暮らし・気持ち')]];
export const reason = area(t('理由（必須）'),'reason','',500);
