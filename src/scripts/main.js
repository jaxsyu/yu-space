import { projects } from '../data/projects.js';
import { getLang, initI18n, refreshNavToggleAria, setLangChangeHandler } from './i18n.js';
import { initTheme } from './theme.js';

const root = document;

function initMobileNav() {
  const toggle = root.querySelector('#yu-nav-toggle');
  const menu = root.querySelector('#yu-nav-menu');
  const navClose = root.querySelector('#yu-nav-close');
  const navEnd = root.querySelector('.nav-end');
  if (!toggle || !menu || !navEnd) return;

  const mobileMq = window.matchMedia('(max-width: 760px)');

  /** 窄屏下把菜单挂到 body，避免 header 层叠导致 fixed 错位 */
  const placeMenu = () => {
    if (mobileMq.matches) {
      if (menu.parentElement !== document.body) {
        document.body.appendChild(menu);
      }
      return;
    }
    if (menu.parentElement !== navEnd) {
      navEnd.insertBefore(menu, navEnd.firstChild);
    }
    menu.classList.remove('nav-right--open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-menu-open');
  };

  placeMenu();
  mobileMq.addEventListener('change', placeMenu);

  const close = () => {
    menu.classList.remove('nav-right--open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-menu-open');
    refreshNavToggleAria(root);
  };

  const setOpen = (open) => {
    menu.classList.toggle('nav-right--open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-menu-open', open);
    refreshNavToggleAria(root);
  };

  toggle.addEventListener('click', () => {
    placeMenu();
    setOpen(!menu.classList.contains('nav-right--open'));
  });

  navClose?.addEventListener('click', close);

  menu.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('nav-right--open')) close();
  });
}

function initCarousel() {
  const lang = () => getLang();
  let current = 0;

  const card = root.querySelector('#yu-project-card');
  const visual = root.querySelector('#yu-project-visual');
  const dotsContainer = root.querySelector('#yu-dots');
  const indexFoot = root.querySelector('#yu-project-index-foot');

  const fields = {
    slideLabel: root.querySelector('#yu-project-slide-label'),
    categoryLeft: root.querySelector('#yu-project-cat-left'),
    categoryRight: root.querySelector('#yu-project-cat-right'),
    name: root.querySelector('#yu-project-name'),
    desc: root.querySelector('#yu-project-desc'),
    tags: root.querySelector('#yu-project-tags'),
    links: root.querySelector('#yu-project-links'),
  };

  const total = String(projects.length).padStart(2, '0');

  function formatIndex(i) {
    return `${String(i + 1).padStart(2, '0')} / ${total}`;
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    projects.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Project ${i + 1}`);
      btn.addEventListener('click', () => move(i));
      dotsContainer.appendChild(btn);
    });
  }

  function getDots() {
    return [...dotsContainer.querySelectorAll('button')];
  }

  function render() {
    const p = projects[current];
    const l = lang();
    const isEn = l === 'en';

    fields.slideLabel.textContent = isEn ? p.slideLabel : p.zhSlideLabel;
    fields.categoryLeft.textContent = isEn ? p.categoryLeft : p.zhCategoryLeft;
    fields.categoryRight.textContent = isEn ? p.categoryRight : p.zhCategoryRight;
    fields.name.textContent = p.name;
    fields.desc.textContent = isEn ? p.desc : p.zhDesc;

    const tagList = p.tagsZh && !isEn ? p.tagsZh : p.tags;
    fields.tags.innerHTML = tagList.map((t) => `<span class="tag">${t}</span>`).join('');

    fields.links.innerHTML = p.links
      .map((item) => {
        const label = isEn ? item.link : item.zhLink;
        if (item.textOnly) {
          return `<span class="project-link-text">${label}</span>`;
        }
        const linkLabel = `${label} ↗`;
        if (item.external) {
          return `<a class="project-link" href="${item.href}" target="_blank" rel="noreferrer">${linkLabel}</a>`;
        }
        return `<a class="project-link" href="${item.href}">${linkLabel}</a>`;
      })
      .join('');

    visual.className = `project-visual visual--${p.visual}`;
    visual.setAttribute('data-visual', p.visual);

    const idx = formatIndex(current);
    if (indexFoot) indexFoot.textContent = idx;

    getDots().forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function move(n) {
    current = (n + projects.length) % projects.length;
    card.style.opacity = '0.55';
    card.style.transform = 'translateY(6px)';
    setTimeout(() => {
      render();
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 160);
  }

  buildDots();
  root.querySelector('#yu-prev').addEventListener('click', () => move(current - 1));
  root.querySelector('#yu-next').addEventListener('click', () => move(current + 1));

  let startX = 0;
  card.addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX;
    },
    { passive: true },
  );
  card.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) move(current + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );

  root.querySelector('#yu-carousel').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') move(current + 1);
    if (e.key === 'ArrowLeft') move(current - 1);
  });

  setLangChangeHandler(render);
  render();
}

initTheme(root);
initI18n(root);
initMobileNav();
initCarousel();