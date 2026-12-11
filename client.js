window.__ModuleLoader__.load({
  id: 'dsh-ui-scrollbar',
  factory(require) {
    const STYLE_ID = 'dsh-ui-scrollbar/scrollbar.css';

    /*
     * The shipped skin (dsh-client-ui-theme/styles/scrollbar.css) draws a 5px
     * lane whose thumb is #e5e5e5 on a white surface and #3c3c3d on #151517 —
     * roughly 1.3:1 and 1.7:1. The bar is present and technically draggable,
     * but it cannot be seen or hit, so the product ends up wheel-only.
     *
     * This sheet therefore adds no ::-webkit-scrollbar rule of its own. It
     * changes the four inputs the theme's own rules already read, so every
     * scroll container in the product picks the change up:
     *
     *   --dsh-scrollbar-width         5px -> 12px  (the hit lane)
     *   --dsh-scrollbar-thumb-border  0px -> 2px   (12 - 2*2 = 8px drawn pill)
     *   --dsw-alias-scrollbar-bg-l1/l2 and their hover pair -> a visible palette
     *
     * The declaration sits on `html:root body` (0,1,2) so it wins over
     * design-platform.css's `body` (0,0,1) and `body[data-ds-dark-theme]`
     * (0,1,1) without `!important` and regardless of which sheet loads first,
     * while an inline theme override on body still wins, as it should.
     *
     * Surfaces that rebind these variables on their own container keep their
     * values — a menu holding a 6px rail with a 2px thumb still renders exactly
     * that, because the theme's rules substitute the variable at the element
     * that scrolls rather than inheriting a resolved value from body.
     */

    const CSS = `
html:root body {
  /* Hit lane: wide enough to press and drag without hunting for the pixel. */
  --dsh-scrollbar-width: 12px;
  /* Inset on each side of the lane, so the drawn pill is 8px inside 12px. */
  --dsh-scrollbar-thumb-border: 2px;
  /* Thumb tokens: the l1 pair is the base surface, the l2 pair is the elevated
     one (menus, popovers, dialogs). Both move one step darker, and the hover
     pair one step further. */
  --dsw-alias-scrollbar-bg-l1: var(--dsw-static-neutral-400);
  --dsw-alias-scrollbar-bg-l2: var(--dsw-static-neutral-400);
  --dsw-alias-scrollbar-hover-l1: var(--dsw-static-neutral-500);
  --dsw-alias-scrollbar-hover-l2: var(--dsw-static-neutral-500);
}

/* Darker palette, mirrored brighter. The dark theme shipped one step stronger
   on the l2 pair already, so only the base pair and the hover pair move. */
html:root body[data-ds-dark-theme] {
  --dsw-alias-scrollbar-bg-l1: var(--dsw-static-neutral-600);
  --dsw-alias-scrollbar-bg-l2: var(--dsw-static-neutral-600);
  --dsw-alias-scrollbar-hover-l1: var(--dsw-static-neutral-550);
  --dsw-alias-scrollbar-hover-l2: var(--dsw-static-neutral-550);
}
`;

    return {
      apply(ctx) {
        ctx.effect(() => {
          const stale = document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`);
          if (stale !== null) stale.remove();
          const tag = document.createElement('style');
          tag.dataset.plugin = 'dsh-ui-scrollbar';
          tag.dataset.pluginCss = STYLE_ID;
          tag.textContent = CSS;
          document.head.appendChild(tag);
          return () => { tag.remove(); };
        }, 'ui-scrollbar: scrollbar skin');
      },
    };
  },
});