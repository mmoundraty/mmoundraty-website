/** Runs `callback` while the page scrolls, at most once per frame. */
export function onScroll(callback) {
  let isScheduled = false;

  window.addEventListener(
    'scroll',
    () => {
      if (isScheduled) return;
      isScheduled = true;

      requestAnimationFrame(() => {
        isScheduled = false;
        callback();
      });
    },
    { passive: true },
  );
}
