import {t} from '../shared/i18n.js';
import {esc,yen,date,heading,field,area,form,empty} from './ui.js';
import {catalog,advisor,reserve,feed,durationOptions} from './catalog.js';
import {mountCatalog} from './catalog-list.js';
import {dashboard,booking,problems,problem,notifications} from './customer.js';
import {room,duration,roomStatus,messages} from './room.js';
import {advisorHome,schedule,services,posts,finance,onboarding,admin} from './workspace.js';
import {legal} from './legal.js';
import {apiUrl} from '../shared/locale.js';

const API='/web-services/tell-me/api';
const content=document.querySelector('#content');
const modal=document.querySelector('#modal');
let state, csrf, busy=false, stream, audioContext, lastOpener, modalFields={}, generation=0;
let catalogValues={},unmountCatalog=()=>{};
const demoIdentities=new Map([...document.querySelector('#identity').options].filter(option=>option.value.startsWith('a')&&option.value!=='admin').map(option=>[option.value,option.textContent.replace(t('鑑定士 · '),'')]));
const route=()=>{const parts=location.hash.replace(/^#\/?/,'').split('/');return [parts[0]||'advisors',parts[1]||''];};
async function api(path,body){
 const response=await fetch(apiUrl(`${API}/${path}`),{method:body?'POST':'GET',credentials:'same-origin',headers:body?{'Content-Type':'application/json','X-CSRF-Token':csrf}:{},body:body?JSON.stringify(body):undefined});
 const result=await response.json().catch(()=>({error:{message:t('応答を読み取れませんでした。時間をおいて再度お試しください。')}}));
 if(!response.ok)throw new Error(result.error?.message||t('操作を完了できませんでした。'));
 return result;
}
function notify(text){const toast=document.querySelector('#toast');toast.textContent=text;toast.classList.toggle('visible',!!text);}
async function load(renderPage=true){const expected=generation;const next=await api('state');if(expected!==generation)return false;if(next.session?.mode!=='demo')throw new Error(t('操作デモとして確認できないため、操作を停止しました。'));state=next;state.advisors.sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true}));state.slots.sort((a,b)=>a.starts_at.localeCompare(b.starts_at));csrf=state.session.csrf||csrf;if(renderPage)render();return true;}
function navigate(path){if(location.hash===`#/${path}`)render();else location.hash=`/${path}`;}
function render(){
 if(!state)return;
 const catalogCount=content.querySelectorAll('.advisor-card').length||12;
 unmountCatalog();
 const [page,id]=route();
 const role=state.session.role;
 const roleNav=role==='customer'?[['advisors',t('鑑定士を探す')],['dashboard',t('マイページ')],['problems',t('相談ノート')],['feed',t('鑑定士のことば')]]:role==='advisor'?[['advisor-home',t('相談室')],['schedule',t('スケジュール')],['services',t('メニュー')],['problems',t('相談ノート')],['posts',t('投稿')],['finance',t('報酬')],['onboarding',t('審査')]]:[['admin',t('運営ノート')],['finance',t('精算・台帳')],['advisors',t('公開ページ')]];
 roleNav.push(['notifications',t`お知らせ${state.notifications.filter(n=>!n.read).length?` (${state.notifications.filter(n=>!n.read).length})`:''}`]);
 document.querySelector('#navigation').innerHTML=roleNav.map(([path,text])=>`<a href="#/${path}" ${page===path?'aria-current="page"':''}>${esc(text)}</a>`).join('');
 for(const a of state.advisors)demoIdentities.set(a.id,a.name);
 document.querySelector('#identity').innerHTML=t`<option value="customer">利用者</option>${[...demoIdentities].sort(([a],[b])=>a.localeCompare(b,undefined,{numeric:true})).map(([id,name])=>t`<option value="${esc(id)}">鑑定士 · ${esc(name)}</option>`).join('')}<option value="admin">運営</option>`;
 document.querySelector('#identity').value=role==='advisor'?state.session.actor_id:role;
 const protectedAdvisor=['advisor-home','schedule','services','posts','onboarding'];
 if((protectedAdvisor.includes(page)&&role!=='advisor')||(page==='admin'&&role!=='admin')){
  content.innerHTML=empty(t('この役割では表示できません'),t('上部から該当する役割に切り替えるか、一覧へお戻りください。'),'advisors',t('鑑定士一覧へ'));return;
 }
 const views={advisors:()=>catalog(state),advisor:()=>advisor(state,id),reserve:()=>reserve(state,id),feed:()=>feed(state),dashboard:()=>dashboard(state),booking:()=>booking(state,id),problems:()=>problems(state),problem:()=>problem(state,id),notifications:()=>notifications(state),room:()=>room(state,id),'advisor-home':()=>advisorHome(state),schedule:()=>schedule(state),services:()=>services(state),posts:()=>posts(state),finance:()=>finance(state),onboarding:()=>onboarding(state),admin:()=>admin(state),guide:()=>legal('guide'),terms:()=>legal('terms'),safety:()=>legal('safety')};
 content.innerHTML=(views[page]||(()=>empty(t('ページが見つかりません'),t('メニューからページを開いてください。'),'advisors',t('鑑定士一覧へ'))))();
 if(page==='advisors')unmountCatalog=mountCatalog(state,catalogValues,catalogCount);
 const offerForm=content.querySelector('form[data-form="offer.create"]');if(offerForm)updateOfferOptions(offerForm);
 document.title=t`${content.querySelector('h1')?.textContent||t('オンライン相談')}｜Oracles`;
 if(page==='room'&&stream){const video=document.querySelector('#self-video');if(video){video.srcObject=stream;video.hidden=false;}}
}
async function command(data,source){
 if(busy)return;
 if(data.type.startsWith('dialog.')){openDialog(data,source);return;}
 if(['session.end','post.delete','problem.close','schedule.remove'].includes(data.type)&&!source?.hasAttribute?.('data-confirmed')){openDialog({type:'dialog.confirm',command:data},source);return;}
 busy=true;
 const submit=source?.querySelector?.('[type="submit"]')||source;
 if(submit&&'disabled'in submit)submit.disabled=true;
 notify(t('保存しています…'));
 try{
  const result=await api('actions',data);
  await load(false);
  if(modal.open)modal.close();
  if(data.type==='chat.send')source.reset();
  if(['booking.create','offer.accept'].includes(data.type)&&result.id)navigate(`booking/${result.id}`);
  else if(data.type==='problem.create'&&result.id)navigate(`problem/${result.id}`);
  else if(data.type==='session.end')navigate(`booking/${data.id}`);
  else render();
  notify(data.type==='booking.create'?t('予約を申し込みました。担当鑑定士の承諾をお待ちください。'):data.type==='session.end'?t('鑑定を終了しました。明細をご確認ください。'):t('保存しました。'));
 }catch(error){
  notify(error.message);
  const errorBox=source?.querySelector?.('.form-error');if(errorBox)errorBox.textContent=error.message;
 }finally{busy=false;if(submit&&'disabled'in submit)submit.disabled=false;}
}
function openDialog(data,opener){
 lastOpener=opener;modalFields={};let title,body;
 if(data.type==='dialog.confirm'){
  title=data.command.type==='session.end'?t('鑑定を終了しますか？'):t('操作を実行しますか？');
  modalFields={...data.command};
  body=form(data.command.type,t('<p>実行後の結果は画面に表示され、体験データに保存されます。</p>'),t('実行する'),data.command.id).replace('<form ','<form data-confirmed ');
 }else if(data.type==='dialog.report'){
  title=t('気になる内容を知らせる');modalFields={target_type:data.target_type,target_id:data.target_id};body=form('report.create',area(t('気になった点・理由'),'reason','',500),t('運営へ記録する'));
 }else if(data.type==='dialog.reason'){
  title=data.type_name==='booking.cancel'?t('予約を取り消す'):t('対応の理由を記録する');modalFields={...(data.status?{status:data.status}:{})};body=form(data.type_name,area(t('理由'),'reason','',500),t('記録する'),data.id);
 }else if(data.type==='dialog.propose'){
  title=t('別の日時を提案する');body=form('booking.propose',field(t('候補日時（端末のタイムゾーン）'),'starts_at','datetime-local','','required'),t('候補日時を提案'),data.id);
 }else if(data.type==='dialog.refund'){
  title=t('返金を記録する');body=form('admin.refund',field(t`返金額（残り${yen(data.max)}まで）`,'amount','number',data.max,`required min="1" max="${data.max}"`)+area(t('返金理由'),'reason','',500),t('デモ返金を記録する'),data.id);
 }
 document.querySelector('#modal-content').innerHTML=heading('CONFIRMATION',title)+body;
 document.querySelector('#modal-content h1').id='modal-title';
 modal.showModal();
}
document.addEventListener('submit',event=>{
 const target=event.target;
 if(target.id==='search'){event.preventDefault();catalogValues=Object.fromEntries(new FormData(target));catalogValues.q=catalogValues.q.trim();unmountCatalog();unmountCatalog=mountCatalog(state,catalogValues);return;}
 if(!target.matches('[data-form]'))return;
 event.preventDefault();
 if(!target.reportValidity())return;
 const data={type:target.dataset.form,...(target.closest('dialog')?modalFields:{}),...Object.fromEntries(new FormData(target))};
 if(target.dataset.id)data.id=target.dataset.id;
 for(const name of ['max_minutes','min_minutes','price_per_minute','rating','budget','amount'])if(name in data)data[name]=Number(data[name]);
 if('consent'in data)data.consent=true;
 for(const name of ['starts_at','ends_at'])if(data[name])data[name]=new Date(data[name]).toISOString();
 if(data.type==='chat.send')data.client_message_id=crypto.randomUUID();
 command(data,target);
});
document.addEventListener('click',event=>{
 if(event.target.closest('.skip')){event.preventDefault();content.focus();content.scrollIntoView();return;}
 const button=event.target.closest('[data-command]');if(button)command(JSON.parse(button.dataset.command),button);
 if(event.target.closest('[data-close]'))modal.close();
 const device=event.target.closest('[data-device]');if(device)deviceControl(device.dataset.device);
});
document.addEventListener('change',event=>{
 const target=event.target;
 const bookingForm=target.closest('form[data-form="booking.create"],form[data-form="offer.create"]');
 if(!bookingForm||!['starts_at','service_id'].includes(target.name))return;
 if(bookingForm.dataset.form==='offer.create'){updateOfferOptions(bookingForm);return;}
 const service=state.services.find(s=>s.id===bookingForm.elements.service_id.value);
 const slot=state.slots.find(s=>s.advisor_id===service.advisor_id&&s.starts_at===bookingForm.elements.starts_at.value);
 if(!slot)return;
 bookingForm.elements.max_minutes.innerHTML=durationOptions(service,slot).map(([n,label])=>`<option value="${n}">${esc(label)}</option>`).join('');
});
function updateOfferOptions(target){
 const service=state.services.find(s=>s.id===target.elements.service_id.value);
 const slots=state.slots.filter(s=>s.advisor_id===service.advisor_id&&new Date(s.ends_at)-new Date(s.starts_at)>=service.min_minutes*60000);
 const previous=target.elements.starts_at.value;
 target.elements.starts_at.innerHTML=slots.map(s=>`<option value="${esc(s.starts_at)}">${esc(date(s.starts_at))}</option>`).join('');
 if(slots.some(s=>s.starts_at===previous))target.elements.starts_at.value=previous;
 const slot=slots.find(s=>s.starts_at===target.elements.starts_at.value);
 target.elements.max_minutes.required=true;
 target.elements.max_minutes.innerHTML=slot?durationOptions(service,slot).map(([n,label])=>`<option value="${n}">${esc(label)}</option>`).join(''):'';
 target.querySelector('[type="submit"]').disabled=!slot;
 target.querySelector('.form-error').textContent=slot?'':t('このメニューの最低時間を満たす空き枠がありません。スケジュールに枠を追加してください。');
}
modal.addEventListener('close',()=>lastOpener?.focus());
document.querySelector('#identity').addEventListener('change',async event=>{
 if(busy){event.target.value=state.session.role==='advisor'?state.session.actor_id:state.session.role;return;}
 busy=true;generation++;event.target.disabled=true;stopDevices();
 try{const value=event.target.value;const session=await api('identity',{role:['customer','admin'].includes(value)?value:'advisor',...(!['customer','admin'].includes(value)?{actor_id:value}:{})});csrf=session.csrf||csrf;await load(false);const [page,id]=route();if(['booking','room','problem'].includes(page))navigate(`${page}/${id}`);else navigate(state.session.role==='advisor'?'advisor-home':state.session.role==='admin'?'admin':'dashboard');render();notify(t('役割を切り替えました。'));}catch(error){notify(error.message);render();}finally{busy=false;event.target.disabled=false;}
});
function stopDevices(){stream?.getTracks().forEach(track=>track.stop());stream=null;audioContext?.close().catch(()=>{});audioContext=null;const video=document.querySelector('#self-video');if(video){video.srcObject=null;video.hidden=true;}}
async function deviceControl(type){const status=document.querySelector('#device-status');try{if(type==='stop'){stopDevices();status.textContent=t('カメラ・マイクを停止しました。');}else if(type==='preview'){stopDevices();stream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});const video=document.querySelector('#self-video');video.srcObject=stream;video.hidden=false;await video.play();status.textContent=t('この端末内でプレビュー中です。マイクも取得できました。映像と音声は送信しません。');}else{audioContext||=new AudioContext();await audioContext.resume();const osc=audioContext.createOscillator(),gain=audioContext.createGain();gain.gain.value=.08;osc.connect(gain).connect(audioContext.destination);osc.frequency.value=440;osc.start();osc.stop(audioContext.currentTime+.3);status.textContent=t('短い確認音を鳴らしました。');}}catch{stopDevices();status.textContent=t('機器を利用できませんでした。ブラウザの許可をご確認ください。機器なしでも操作デモは進められます。');}}
window.addEventListener('hashchange',()=>{stopDevices();render();content.focus({preventScroll:true});window.scrollTo(0,0);});
window.addEventListener('pagehide',()=>{stopDevices();unmountCatalog();});
window.addEventListener('pageshow',event=>{if(event.persisted)render();});
let polling=false;
setInterval(async()=>{
 if(!state||busy||polling||document.hidden||route()[0]!=='room')return;
 polling=true;
 try{
  const previous=state.bookings.find(b=>b.id===route()[1]);
  const oldStatus=JSON.stringify([previous?.status,previous?.session]);
  if(!await load(false))return;
  const b=state.bookings.find(b=>b.id===route()[1]);if(!b)return;
  const structuralChange=previous?.status!==b.status||previous?.session?.status!==b.session?.status||previous?.session?.customer_joined!==b.session?.customer_joined||previous?.session?.advisor_joined!==b.session?.advisor_joined;
  if(structuralChange){
   const input=document.querySelector('form[data-form="chat.send"] textarea');
   const draft=input?.value,focused=document.activeElement===input;
   render();
   const restored=document.querySelector('form[data-form="chat.send"] textarea');
   if(restored&&draft){restored.value=draft;if(focused)restored.focus();}
   if(b.status==='COMPLETED')stopDevices();
   return;
  }
  const time=document.querySelector('#meter-time');if(time)time.textContent=duration(b.session?.elapsed_seconds||0);
  const amount=document.querySelector('#meter-amount');if(amount)amount.textContent=yen(b.session?.amount||0);
  const status=document.querySelector('#room-status');if(status&&oldStatus!==JSON.stringify([b.status,b.session]))status.innerHTML=roomStatus(b);
  const msg=document.querySelector('#messages');if(msg)msg.innerHTML=messages(state,b);
 }catch(error){notify(t`更新できませんでした：${error.message}`);}finally{polling=false;}
},3000);
try{const session=await api('session');if(session.mode!=='demo')throw new Error(t('操作デモとして確認できませんでした。'));csrf=session.csrf;await load();}catch(error){content.innerHTML=empty(t('相談室に接続できませんでした'),error.message)+t`<p><button type="button" class="button" id="retry">もう一度開く</button></p>`;document.querySelector('#retry').addEventListener('click',()=>location.reload());}
