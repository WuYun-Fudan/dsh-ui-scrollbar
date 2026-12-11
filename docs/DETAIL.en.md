# Draggable scrollbars

Two things in the shipped skin make dragging practically impossible: the lane is 5px wide, and the thumb colour is #e5e5e5 (light) or #3c3c3d (dark) — roughly 1.3:1 and 1.7:1 against the surface. The thumb is there, but it cannot be seen or hit, so scrolling falls back to the wheel.

This plugin does not redraw the scrollbar. It changes the few variables the theme's own rules read, so every scrollbar in the product moves with it.

## What it changes

- Lane: 5px → 12px. That is the hit area you press and drag.
- Thumb inset: 0px → 2px per side, so 12 − 2×2 = 8px of drawn pill — easy to grab, still slim.
- Palette, one step stronger: neutral 400 in the light theme (about 2.5:1, 500 on hover at about 3.9:1), neutral 600 in the dark theme (about 2.4:1, 550 on hover). The override targets `--dsw-alias-scrollbar-bg-l1/l2` and the hover pair, so panels and third-party plugins that read those variables directly become visible too.
- No `::-webkit-scrollbar` rule is rewritten: the theme's own sheet keeps working and simply reads the new numbers. A surface that sizes its own rail — menus at 6px, the task manager at 9px — keeps that width.

## Usage

Install and it applies; there is nothing to configure. After a page refresh, point at the right edge of the transcript or a sidebar list and drag the thumb. Both colour schemes are covered.

## Limitations

- Firefox has no `::-webkit-scrollbar`: the rail keeps the system-thin width and only the colours change.
- On macOS with "show scrollbars when scrolling", the browser uses overlay scrollbars and ignores `::-webkit-scrollbar` styling, so the width comes from the system.
- The wider lane takes 7px more from the right of a scrolling content box. The conversation's overlay composer seat already aligns through the same variable; the workspace list rows lose the last 1px of their right padding; the subagent lineage menu's bar was already clipped to a sliver by that menu, so it looks unchanged.
- Display and hit area only — wheel and keyboard scroll speed are unchanged.