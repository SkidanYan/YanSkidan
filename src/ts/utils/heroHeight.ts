export const heroHeight = (): void => {
  const header = document.querySelector<HTMLElement>('.header');
  if (!header) return;

  const update = (): void => {
    const rootStyle = document.documentElement.style;
    const headerHeight = header.offsetHeight;
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
    const heroHeight = Math.max(viewportHeight - headerHeight, 0);

    rootStyle.setProperty('--header-height', `${headerHeight}px`);
    rootStyle.setProperty('--hero-min-height', `${Math.round(heroHeight)}px`);
  };

  update();

  window.addEventListener('resize', update, { passive: true });
  window.visualViewport?.addEventListener('resize', update, { passive: true });

  new ResizeObserver(update).observe(header);
};