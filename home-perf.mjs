// Safe home-page motion budget: pause off-screen / hidden animated WebPs.
// Does not touch MediaPipe, practice canvas, or pose workers.
const MOTION = 'assets/workbuddy/kanshan-sway.webp';
const STILL = 'assets/workbuddy/kanshan-sway-still.webp';
const SELECTOR = 'img[src*="kanshan-sway.webp"]:not([src*="kanshan-sway-still"])';

function prefersStill() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden;
}

function setSource(img, animated) {
  const next = animated && !prefersStill() ? MOTION : STILL;
  if (!img.dataset.motionSrc) img.dataset.motionSrc = MOTION;
  if (img.getAttribute('src') === next) return;
  img.src = next;
}

function mountHomePerf() {
  const watched = new Set();

  function sync(img) {
    if (!img.isConnected) {
      watched.delete(img);
      return;
    }
    const visible = img.dataset.motionVisible === '1';
    const forceStill = img.hasAttribute('data-motion-still');
    setSource(img, visible && !forceStill);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const img = entry.target;
      img.dataset.motionVisible = entry.isIntersecting && entry.intersectionRatio > 0.08 ? '1' : '0';
      sync(img);
    }
  }, {root: null, threshold: [0, 0.08, 0.2]});

  function watch(img) {
    if (watched.has(img) || !img?.isConnected) return;
    watched.add(img);
    if (img.closest('.wardrobe-trigger, .topbar')) img.setAttribute('data-motion-still', '');
    observer.observe(img);
    sync(img);
  }

  function scan(root = document) {
    for (const img of root.querySelectorAll?.(SELECTOR) || []) watch(img);
    if (root.matches?.(SELECTOR)) watch(root);
  }

  scan();
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType === 1) scan(node);
      }
    }
  }).observe(document.body, {childList: true, subtree: true});

  document.addEventListener('visibilitychange', () => {
    for (const img of watched) sync(img);
  });
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    for (const img of watched) sync(img);
  });
}

mountHomePerf();
