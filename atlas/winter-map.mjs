import { courseTrail, winterFootprints, winterRoutes } from './winter-routes.mjs';

const kanshanArt = new URL('../assets/mascot/kanshan-comic.png', import.meta.url).href;

export { winterFootprints };

/** Percent positions along the ascending trail (left → right, bottom → top). */
const STOP_AT = [
  {x: 8, y: 78},
  {x: 28, y: 62},
  {x: 48, y: 46},
  {x: 68, y: 30},
  {x: 88, y: 16}
];

function mountainsMarkup() {
  return `
    <svg class="journey-trail-sky" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="trailMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbfaf6"/>
          <stop offset=".55" stop-color="#f7f5ef"/>
          <stop offset="1" stop-color="#eef1e6"/>
        </linearGradient>
        <linearGradient id="farRidge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9aada0" stop-opacity=".32"/>
          <stop offset="1" stop-color="#7e9586" stop-opacity=".14"/>
        </linearGradient>
        <linearGradient id="nearRidge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6f8776" stop-opacity=".38"/>
          <stop offset="1" stop-color="#5a7262" stop-opacity=".16"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="560" fill="url(#trailMist)"/>
      <path fill="url(#farRidge)" d="M0 320 C90 280 160 250 250 270 C360 295 430 230 540 250 C650 270 740 210 850 240 C920 258 970 250 1000 260 L1000 560 L0 560 Z"/>
      <path fill="url(#nearRidge)" d="M0 390 C130 340 210 360 310 335 C420 305 520 360 630 320 C740 280 840 330 940 310 C970 304 990 308 1000 312 L1000 560 L0 560 Z"/>
    </svg>`;
}

function pathMarkup(activeIndex) {
  const points = STOP_AT.map(({x, y}) => `${x * 10},${y * 5.6}`).join(' ');
  const progress = STOP_AT.slice(0, Math.max(1, activeIndex + 1))
    .map(({x, y}) => `${x * 10},${y * 5.6}`).join(' ');
  return `
    <svg class="journey-trail-path" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
      <polyline class="journey-trail-rail" points="${points}"></polyline>
      <polyline class="journey-trail-rail is-progress" points="${progress}"></polyline>
    </svg>`;
}

export function renderWinterMap(progress, nextByPractice, selectedStop, avatarStep = 0) {
  const selected = winterFootprints[selectedStop];
  const nextStop = nextByPractice[selected.route.id];
  const avatar = STOP_AT[Math.min(avatarStep, STOP_AT.length - 1)];
  return `
    <figure class="journey-trail winter-map">
      <div class="journey-trail-scene" role="region" aria-label="山间阶梯进度路径">
        ${mountainsMarkup()}
        ${pathMarkup(avatarStep)}
        <ol class="journey-trail-stops">
          ${courseTrail.map((stop, index) => {
            const locked = Boolean(stop.locked);
            const current = index === avatarStep && !locked;
            const done = index < avatarStep && !locked;
            const at = STOP_AT[index];
            return `
              <li class="journey-trail-stop${locked ? ' is-locked' : ''}${current ? ' is-current' : ''}${done ? ' is-done' : ''}"
                style="--stop-x:${at.x}%;--stop-y:${at.y}%">
                <button type="button"
                  ${locked ? 'disabled aria-disabled="true"' : `data-course-action="${stop.action}"`}
                  aria-current="${current ? 'step' : 'false'}"
                  aria-label="${stop.title}${locked ? '，尚未开放' : ''}">
                  <span class="journey-trail-dot" aria-hidden="true">${done ? '✓' : index + 1}</span>
                  <span class="journey-trail-copy">
                    <strong>${stop.title}</strong>
                    <small>${stop.detail}</small>
                  </span>
                </button>
              </li>`;
          }).join('')}
        </ol>
        <img class="journey-trail-avatar" src="${kanshanArt}" width="320" height="320"
          alt="刘看山" decoding="async" style="--avatar-x:${avatar.x}%;--avatar-y:${avatar.y}%">
      </div>
      <p class="journey-trail-caption">当前招式脚印：${selected.route.practice.name} · 第 ${selected.index + 1} 枚 · 下一点 ${nextStop === selectedStop ? '在此' : '已标记'}</p>
    </figure>`;
}

export function renderWinterRouteNav(selectedRoute) {
  return `<div class="winter-route-nav" role="group" aria-label="选择招式路线">
    ${winterRoutes.map(route => `<button type="button" data-map-route="${route.id}" aria-pressed="${route === selectedRoute}"
      style="--route-ink:${route.color}">${route.practice.name}</button>`).join('')}
  </div>`;
}

/** Zoom/pan removed with the old art map; keep API so callers stay stable. */
export function mountWinterMapZoom() {}
