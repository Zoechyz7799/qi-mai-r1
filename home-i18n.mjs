// Home first-screen zh/en only. Does not touch document lang, journey, practice, or panel voice settings.
const STORAGE_KEY = 'qimai.homeLocale';
const COPY = {
  'zh-CN': {
    titleDoc: '气脉陪练 · 刘看山陪你舒展',
    brand: '气脉陪练',
    brandTag: '和刘看山，一起慢慢来',
    eventEntry: '创客松参赛作品',
    eventTrack: '出海赛道',
    inkLabel: '今日练习',
    title: '和看山一起，<br>把日子练松一点。',
    cta: '60 秒快练',
    courseLead: '或直接体验完整课程：',
    courseSeated: '坐姿·一椅松风',
    courseStanding: '站姿·易筋经十二势（端侧 AI 视觉跟练）',
    mascot: '刘看山',
    mascotAria: '和刘看山一起练习，双击立即提醒',
    switchAria: '首屏语言',
  },
  en: {
    titleDoc: 'Qimai · Stretch with Kanshan',
    brand: 'Qimai',
    brandTag: 'Take it easy with Kanshan',
    eventEntry: 'Makerathon entry',
    eventTrack: 'Going Global',
    inkLabel: "Today's practice",
    title: 'Loosen up your day<br>with Kanshan.',
    cta: '60-second break',
    courseLead: 'Or try a full course: ',
    courseSeated: 'Seated · One-Chair Soft Wind',
    courseStanding: 'Standing · Yijinjing 12 forms (on-device AI coaching)',
    mascot: 'Kanshan',
    mascotAria: 'Practice with Kanshan. Double-click for a quick reminder.',
    switchAria: 'Home language',
  },
};

function readLocale() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'zh-CN') return stored;
  } catch {}
  return 'zh-CN';
}

function writeLocale(locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {}
}

function applyHomeLocale(locale) {
  const copy = COPY[locale] || COPY['zh-CN'];
  const root = document.getElementById('home');
  if (!root) return;

  document.title = copy.titleDoc;

  for (const node of document.querySelectorAll('[data-home-i18n]')) {
    const key = node.getAttribute('data-home-i18n');
    const value = copy[key];
    if (value == null) continue;
    if (node.hasAttribute('data-home-i18n-html')) node.innerHTML = value;
    else node.textContent = value;
  }

  for (const node of document.querySelectorAll('[data-home-i18n-aria]')) {
    const key = node.getAttribute('data-home-i18n-aria');
    const value = copy[key];
    if (value != null) node.setAttribute('aria-label', value);
  }

  const switcher = document.getElementById('homeLangSwitch');
  if (switcher) {
    switcher.setAttribute('aria-label', copy.switchAria);
    for (const button of switcher.querySelectorAll('[data-home-lang]')) {
      const active = button.getAttribute('data-home-lang') === locale;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      button.classList.toggle('is-active', active);
    }
  }

  root.dataset.homeLocale = locale;
}

function mountHomeI18n() {
  const locale = readLocale();
  applyHomeLocale(locale);

  const switcher = document.getElementById('homeLangSwitch');
  if (!switcher) return;

  switcher.addEventListener('click', (event) => {
    const button = event.target.closest('[data-home-lang]');
    if (!button || !switcher.contains(button)) return;
    const next = button.getAttribute('data-home-lang');
    if (next !== 'en' && next !== 'zh-CN') return;
    writeLocale(next);
    applyHomeLocale(next);
  });
}

mountHomeI18n();
