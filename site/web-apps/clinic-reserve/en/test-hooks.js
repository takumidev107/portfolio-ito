// Stable public selectors; IDs with suffixes identify a record or option.
export function applyTestIds(root=document) {
  const attrs={'service':'service','date':'date-option','time':'time','tab':'staff-tab','appointment':'appointment','drop':'kanban-column','change':'change','cancel':'cancel','confirm-cancel':'cancel-confirm','save-status':'status-save','unblock':'unblock','info':'info','news':'notice','week':'week','admin-week':'staff-week'};
  for(const [attr,prefix] of Object.entries(attrs))root.querySelectorAll(`[data-${attr}]`).forEach(el=>el.dataset.testid=`${prefix}-${el.getAttribute(`data-${attr}`)}`);
  root.querySelectorAll('[data-action]').forEach(el=>el.dataset.testid=`action-${el.dataset.action}`);
  for(const id of ['doctor','booking-date','login-role','admin-date','patient-search','status-select','change-date','change-time']){
    const el=root.querySelector(`#${id}`);if(el)el.dataset.testid=id;
  }
  for(const id of ['patient-form','contact-form','edit-patient-form','change-form','block-form','notice-form']){
    const form=root.querySelector(`#${id}`);if(!form)continue;
    form.querySelectorAll('[name]').forEach(el=>{if(!el.id)el.dataset.testid=`${id}-${el.name}`;});
    const submit=form.querySelector('button[type="submit"],button:not([type])');if(submit)submit.dataset.testid=`${id}-submit`;
  }
}
