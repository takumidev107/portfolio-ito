import { mountLangSwitch } from '../assets/lang-switch.js?v=20261028-en';
const isEnglish = document.documentElement.lang === 'en';

const header = document.querySelector('.detail-header');
if (header) mountLangSwitch(header);

const links = document.querySelectorAll('[data-enlarge]');
if (links.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'image-dialog';
  dialog.setAttribute('aria-label', isEnglish ? 'Enlarged project image' : '作品画像の拡大表示');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'dialog-close';
  close.textContent = isEnglish ? 'Close ×' : '閉じる ×';
  const image = document.createElement('img');
  dialog.append(close, image);
  document.body.append(dialog);
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.showModal();
      document.documentElement.classList.add('image-open');
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => document.documentElement.classList.remove('image-open'));
}
