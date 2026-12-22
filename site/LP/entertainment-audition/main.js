const dialog=document.querySelector('#inquiry');
const openerButtons=document.querySelectorAll('[data-open-form]');
const form=document.querySelector('.demo-form');
let lastOpener;
if(dialog){
  openerButtons.forEach(button=>button.addEventListener('click',()=>{lastOpener=button;dialog.showModal();}));
  document.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{lastOpener?.focus();});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
}
if(form){
  const config=JSON.parse(document.querySelector('#flow-config').textContent);
  const date=form.elements.date;
  const todayParts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const today=['year','month','day'].map(k=>todayParts.find(p=>p.type===k).value).join('-');
  if(date)date.min=today;
  const entry=document.querySelector('[data-step="entry"]');
  const confirmation=document.querySelector('[data-step="confirmation"]');
  const done=document.querySelector('[data-step="done"]');
  const error=form.querySelector('[data-error]');
  const total=form.querySelector('[data-total]');
  const quantity=form.elements.quantity;
  const amount=()=>config.unitPrice*(Number(quantity?.value)||1)+config.shipping;
  const yen=n=>new Intl.NumberFormat('ja-JP').format(n)+'円';
  const updateTotal=()=>{if(total)total.textContent=yen(amount());};
  quantity?.addEventListener('change',updateTotal);updateTotal();
  const age=form.elements.age;
  const guardian=form.querySelector('[data-guardian]');
  age?.addEventListener('input',()=>{if(guardian){const needs=Number(age.value)<18&&age.value!=='';guardian.hidden=!needs;guardian.querySelector('input').required=needs;}});
  const showStep=step=>{entry.hidden=step!=='entry';confirmation.hidden=step!=='confirmation';done.hidden=step!=='done';if(step==='entry')form.querySelector('input,select,textarea')?.focus();else document.querySelector(`[data-step="${step}"] h3`).focus();};
  const fileInputs=[...form.querySelectorAll('input[type="file"]')];
  const validate=()=>{
    error.textContent='';
    if(date){date.setCustomValidity('');const day=new Date(date.value+'T12:00:00+09:00').getUTCDay();if(config.closedWeekday===day)date.setCustomValidity('定休日です。別の希望日を選んでください。');}
    for(const input of fileInputs){input.setCustomValidity('');for(const file of input.files){if(file.size>8*1024*1024){input.setCustomValidity('写真は1枚8MB以内で選んでください。');break;}if(!['image/jpeg','image/png','image/webp'].includes(file.type)){input.setCustomValidity('JPEG・PNG・WebPの写真を選んでください。');break;}}}
    if(!form.reportValidity()){error.textContent='入力内容をご確認ください。必須項目と表示された条件を満たしてください。';return false;}return true;
  };
  fileInputs.forEach(input=>input.addEventListener('change',()=>input.setCustomValidity('')));
  date?.addEventListener('input',()=>date.setCustomValidity(''));
  form.addEventListener('submit',event=>{
    event.preventDefault();if(!validate())return;
    const list=document.querySelector('[data-confirm-list]');list.replaceChildren();
    for(const control of form.elements){if(!control.name||control.type==='submit'||control.type==='checkbox')continue;let value=control.value;if(control.type==='file')value=[...control.files].map(f=>f.name).join('、');if(!value)continue;const dt=document.createElement('dt');dt.textContent=control.dataset.label;const dd=document.createElement('dd');dd.textContent=value;list.append(dt,dd);}
    if(form.elements.guardian?.checked){const dt=document.createElement('dt');dt.textContent='保護者の確認';const dd=document.createElement('dd');dd.textContent='同意・最終選考への同席を確認';list.append(dt,dd);}
    if(config.unitPrice){for(const [label,value] of [['商品代',yen(config.unitPrice*(Number(quantity?.value)||1))],['送料',yen(config.shipping)],['税込総額',yen(amount())]]){const dt=document.createElement('dt');dt.textContent=label;const dd=document.createElement('dd');dd.textContent=value;list.append(dt,dd);}}
    showStep('confirmation');
  });
  document.querySelector('[data-edit]').addEventListener('click',()=>showStep('entry'));
  document.querySelector('[data-complete]').addEventListener('click',()=>{showStep('done');form.reset();fileInputs.forEach(input=>input.setCustomValidity(''));if(guardian){guardian.hidden=true;guardian.querySelector('input').required=false;}updateTotal();document.querySelector('[data-confirm-list]').replaceChildren();});
  document.querySelector('[data-restart]').addEventListener('click',()=>showStep('entry'));
}
