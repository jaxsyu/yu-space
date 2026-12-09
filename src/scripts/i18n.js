import { updateThemeButton } from './theme.js';

let lang = 'en';
let onChange = () => {};

export function getLang() {
  return lang;
}

export function setLangChangeHandler(handler) {
  onChange = handler;
}

function applyDocumentLang() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
}

function updateNavToggleAria(root) {
  const toggle = root.querySelector('#yu-nav-toggle');
  const navClose = root.querySelector('#yu-nav-close');
  const open = toggle?.getAttribute('aria-expanded') === 'true';
  const labels =
    lang === 'en'
      ? { open: 'Open menu', close: 'Close menu' }
      : { open: '打开菜单', close: '关闭菜单' };
  if (toggle) toggle.setAttribute('aria-label', open ? labels.close : labels.open);
  if (navClose) navClose.setAttribute('aria-label', labels.close);
}

export function applyTranslations(root = document) {
  root.querySelectorAll('[data-en]').forEach((el) => {
    el.innerHTML = el.dataset[lang];
  });
  applyDocumentLang();
  updateNavToggleAria(root);
  updateThemeButton(root, lang);
}

export function refreshNavToggleAria(root = document) {
  updateNavToggleAria(root);
}

export function initI18n(root = document) {
  const langBtn = root.querySelector('#yu-lang');
  if (!langBtn) return;

  applyDocumentLang();
  updateThemeButton(root, lang);

  langBtn.addEventListener('click', () => {
    lang = lang === 'en' ? 'zh' : 'en';
    applyTranslations(root);
    langBtn.textContent = lang === 'en' ? '中 / EN' : 'EN / 中';
    onChange();
  });
}