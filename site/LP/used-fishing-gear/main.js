(() => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menu = $('#menu');
  const menuToggle = $('[data-testid="menu-toggle"]');
  const inquiry = $('#inquiry');
  const form = $('.inquiry-form');
  const lock = () => document.body.classList.toggle('modal-open', !!$('dialog[open]'));
  let navigating = false, navigationFrame = 0, navigationId = 0;

  const compactHeader=matchMedia('(max-width: 1023px)');
  const placeDepth=()=>{
    const hud=$('.depth-hud');
    if(compactHeader.matches)$('.site-header .brand').after(hud);
    else $('.depth-rail').after(hud);
  };
  compactHeader.addEventListener('change',placeDepth);placeDepth();

  menuToggle.addEventListener('click', () => {
    menu.showModal(); menuToggle.setAttribute('aria-expanded', 'true'); lock();
  });
  $('[data-menu-close]').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => {
    menuToggle.setAttribute('aria-expanded', 'false'); lock(); if (!navigating) menuToggle.focus({preventScroll:true});
  });
  const targetPosition = target => target.id === 'surface' ? 0 : Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, target.getBoundingClientRect().top + scrollY - $('.site-header').offsetHeight));
  function navigateTo(target, updateHistory = true) {
    cancelAnimationFrame(navigationFrame); const id = ++navigationId; navigating = true;
    $$('dialog[open]').forEach(dialog => dialog.close()); lock();
    const start = scrollY, started = performance.now(), duration = reduced() ? 0 : 620;
    // Read the current pinned layout at the click, and re-read during the finite trip.
    let destination = targetPosition(target);
    const finish = () => {
      navigationFrame = requestAnimationFrame(() => {
        if (id !== navigationId) return;
        const corrected = targetPosition(target);
        if (Math.abs(scrollY - corrected) > 1) scrollTo({top:corrected,behavior:'instant'});
        window.dispatchEvent(new Event('depthlayout'));
        if (updateHistory && location.hash !== `#${target.id}`) history.pushState(null,'',`#${target.id}`);
        const heading = target.matches('h1,h2,main') ? target : $('h1,h2',target) || target;
        heading.setAttribute('tabindex','-1'); heading.classList.add('anchor-focus'); heading.focus({preventScroll:true});
        navigating = false;
        document.dispatchEvent(new CustomEvent('depthnavigationend',{detail:{id:target.id,elapsed:performance.now()-started,error:scrollY-targetPosition(target)}}));
      });
    };
    function step(now) {
      if (id !== navigationId) return;
      const progress = duration ? Math.min(1,(now-started)/duration) : 1;
      destination = targetPosition(target);
      const eased = 1-(1-progress)**3;
      scrollTo({top:start+(destination-start)*eased,behavior:'instant'});
      if (progress < 1) navigationFrame=requestAnimationFrame(step); else finish();
    }
    navigationFrame=requestAnimationFrame(step);
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!link||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const target=document.getElementById(decodeURIComponent(link.hash.slice(1)));if(!target)return;
    event.preventDefault();navigateTo(target);
  });
  const cancelNavigation=()=>{if(navigating){cancelAnimationFrame(navigationFrame);navigationId++;navigating=false;}};
  addEventListener('wheel',cancelNavigation,{passive:true});addEventListener('touchstart',cancelNavigation,{passive:true});
  addEventListener('keydown',event=>{if(['PageDown','PageUp','Home','End','ArrowDown','ArrowUp',' '].includes(event.key))cancelNavigation();});
  addEventListener('popstate',()=>{const target=document.getElementById(location.hash.slice(1)||'surface');if(target)navigateTo(target,false);});

  let lastOpener;
  let objectURLs = [];
  const error = $('[data-error]', form);
  const previews = $('.photo-previews');
  const revokePreviews = () => { objectURLs.forEach(url => URL.revokeObjectURL(url)); objectURLs = []; previews.replaceChildren(); };
  const showStep = (name, focus = true) => {
    $$('[data-step]', inquiry).forEach(step => { step.hidden = step.dataset.step !== name; });
    inquiry.scrollTop = 0;
    if (focus) (name === 'entry' ? form.elements.name : $(`[data-step="${name}"] h3`, inquiry)).focus({preventScroll:true});
  };
  const reset = () => {
    form.reset(); revokePreviews(); error.textContent = '';
    $$('input,select,textarea', form).forEach(control => { control.setCustomValidity(''); control.removeAttribute('aria-invalid'); control.removeAttribute('aria-describedby'); });
    $('[data-confirm-list]').replaceChildren(); showStep('entry', false);
  };
  $$('[data-open-form]').forEach(button => button.addEventListener('click', () => {
    lastOpener = button;
    form.elements.type.value = button.dataset.openForm;
    if (button.hasAttribute('data-use-memo')) form.elements.message.value = $('#memo-output').textContent;
    inquiry.showModal(); lock(); showStep('entry');
  }));
  $$('[data-close]', inquiry).forEach(button => button.addEventListener('click', () => inquiry.close()));
  inquiry.addEventListener('close', () => { reset(); lock(); if (!navigating) lastOpener?.focus({preventScroll:true}); });
  inquiry.addEventListener('click', event => {
    if (event.target !== inquiry) return;
    const r = inquiry.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) inquiry.close();
  });
  error.id = 'inquiry-error';
  const validateFiles = () => {
    const input = form.elements.photos; input.setCustomValidity('');
    for (const file of input.files) {
      if (file.size > 8 * 1024 * 1024) { input.setCustomValidity('写真は1枚8MB以内で選んでください。'); break; }
      if (!['image/jpeg','image/png','image/webp'].includes(file.type)) { input.setCustomValidity('JPEG・PNG・WebPの写真を選んでください。'); break; }
    }
    return input.validity.valid;
  };
  form.elements.photos.addEventListener('change', () => {
    revokePreviews();
    if (!validateFiles()) { error.textContent = form.elements.photos.validationMessage; return; }
    error.textContent = '';
    for (const file of form.elements.photos.files) {
      const img = new Image(); const url = URL.createObjectURL(file); objectURLs.push(url);
      img.src = url; img.alt = file.name; img.width = 80; img.height = 80; previews.append(img);
    }
  });
  form.addEventListener('input', event => {
    event.target.removeAttribute('aria-invalid'); event.target.removeAttribute('aria-describedby');
  });
  form.addEventListener('submit', event => {
    event.preventDefault(); error.textContent = ''; validateFiles();
    $$('[aria-invalid]', form).forEach(control => control.removeAttribute('aria-invalid'));
    const invalid = [...form.elements].find(control => control.willValidate && !control.validity.valid);
    if (invalid) {
      const label = invalid.dataset.label;
      let message = `${label}をご確認ください。`;
      if (invalid.validity.valueMissing) message = invalid.type === 'checkbox' ? '料金・ご利用条件とプライバシーポリシーへの同意を確認してください。' : `${label}を入力してください。`;
      else if (invalid.name === 'age') message = '年齢は18歳以上の整数で入力してください。';
      else if (invalid.type === 'email') message = 'メールアドレスを正しい形式で入力してください。';
      else if (invalid.validity.customError) message = invalid.validationMessage;
      error.textContent = message; invalid.setAttribute('aria-invalid', 'true'); invalid.setAttribute('aria-describedby', error.id); invalid.focus(); return;
    }
    const list = $('[data-confirm-list]'); list.replaceChildren();
    for (const control of form.elements) {
      if (!control.name) continue;
      const value = control.type === 'file' ? [...control.files].map(file => file.name).join('、') || 'なし' : control.type === 'checkbox' ? '確認しました' : control.value;
      const dt = document.createElement('dt'); dt.textContent = control.dataset.label;
      const dd = document.createElement('dd'); dd.textContent = value;
      list.append(dt, dd);
    }
    showStep('confirmation');
  });
  $('[data-edit]').addEventListener('click', () => showStep('entry'));
  $('[data-complete]').addEventListener('click', () => showStep('done'));

  const grades = {
    a: {appearance:'使用感が少ない', operation:'基本動作確認済み', appearanceWidth:90, operationWidth:100},
    b: {appearance:'通常使用の傷', operation:'基本動作確認済み', appearanceWidth:62, operationWidth:100},
    c: {appearance:'目立つ傷や補修歴', operation:'確認範囲を個別に表示', appearanceWidth:30, operationWidth:48},
  };
  $$('input[name="grade"]').forEach(input => input.addEventListener('change', () => {
    const value = grades[input.value];
    $('[data-grade-appearance]').textContent = value.appearance;
    $('[data-grade-operation]').textContent = value.operation;
    $('[data-appearance-gauge]').style.width = `${value.appearanceWidth}%`;
    $('[data-operation-gauge]').style.width = `${value.operationWidth}%`;
    $('.grade-watermark').textContent = input.value.toUpperCase();
    $$('[data-grade-image]').forEach(photo => {
      photo.hidden = photo.dataset.gradeImage !== input.value; photo.classList.remove('grade-wipe');
      if (!photo.hidden && !reduced()) { void photo.offsetWidth; photo.classList.add('grade-wipe'); }
    });
    requestAnimationFrame(() => window.ScrollTrigger?.refresh());
  }));
  const updateMemo = () => {
    const selected = name => $(`input[name="${name}"]:checked`).value;
    $('#memo-output').textContent = `${selected('place')}で${selected('fish')}を狙う。${selected('gear')}。`;
  };
  $$('.memo-choices input').forEach(input => input.addEventListener('change', updateMemo));

  $$('.faq-list details').forEach(details => {
    const summary = $('summary', details); let animation;
    summary.addEventListener('click', event => {
      if (reduced()) return;
      event.preventDefault();
      const from = details.getBoundingClientRect().height;
      const opening = !details.open || details.dataset.closing === 'true';
      animation?.cancel(); details.dataset.closing = String(!opening); details.open = true;
      const to = opening ? summary.offsetHeight + $('.faq-answer', details).offsetHeight + 1 : summary.offsetHeight + 1;
      animation = details.animate({height:[`${from}px`,`${to}px`]}, {duration:280,easing:'cubic-bezier(.2,.7,.2,1)'});
      animation.onfinish = () => {
        details.open = opening; delete details.dataset.closing; animation = null;
        window.ScrollTrigger?.refresh(); window.dispatchEvent(new Event('depthlayout'));
      };
    });
  });
  $$('details').forEach(details => details.addEventListener('toggle', () => {
    if (!details.dataset.closing) { window.ScrollTrigger?.refresh(); window.dispatchEvent(new Event('depthlayout')); }
  }));
})();
