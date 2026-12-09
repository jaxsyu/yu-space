const STORAGE_KEY = 'yu-theme';

const META_COLORS = {
  dark: '#1a1b19',
  light: '#f5f5f2',
};

export function getTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function themeAriaLabel(theme, lang) {
  const toLight = lang === 'zh' ? '切换到浅色模式' : 'Switch to light mode';
  const toDark = lang === 'zh' ? '切换到深色模式' : 'Switch to dark mode';
  return theme === 'dark' ? toLight : toDark;
}

export function updateThemeButton(root = document, lang = 'en') {
  const btn = root.querySelector('#yu-theme');
  if (!btn) return;
  const theme = getTheme();
  btn.textContent = theme === 'dark' ? '☀' : '☾';
  btn.setAttribute('aria-label', themeAriaLabel(theme, lang));
}

export function applyTheme(theme, root = document) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = META_COLORS[theme];
  updateThemeButton(root);
}

export function initTheme(root = document) {
  const stored = localStorage.getItem(STORAGE_KEY);
  const theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
  applyTheme(theme, root);

  root.querySelector('#yu-theme')?.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next, root);
  });
}