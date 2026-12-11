# dsh-ui-scrollbar

English | [中文](README.zh.md)

A DeepSeek Harness (DSH) Web Client bundle that makes scrollbars wide enough and dark enough to be **dragged**.

The shipped skin draws a 5px lane whose thumb is roughly 1.3:1 against the surface, so the bar at the right edge is invisible and scrolling falls back to the wheel. This bundle changes four variables the theme's own `::-webkit-scrollbar` rules already read:

| Variable | Before | After |
| --- | --- | --- |
| `--dsh-scrollbar-width` | 5px | 12px — the hit lane you press and drag |
| `--dsh-scrollbar-thumb-border` | 0px | 2px per side, leaving an 8px drawn pill |
| `--dsw-alias-scrollbar-bg-l1/l2` | neutral 200 / 700 (≈1.3:1, 1.7:1) | neutral 400 / 600 (≈2.5:1, 2.4:1) |
| `--dsw-alias-scrollbar-hover-l1/l2` | neutral 300 / 600 | neutral 500 / 550 (≈3.9:1) |

No scrollbar rule is rewritten, so a surface that sizes its own rail — menus at 6px, the task manager at 9px — keeps that width and only inherits the stronger colour and the insets.

## Install

**From the plugin index (easiest).** In DSH open **Plugins → Discover → Add index source** and enter:

```text
https://wuyun-fudan.github.io/dsh-ui-scrollbar/index.json
```

Then install `dsh-ui-scrollbar` from the card and restart DSH.

**From a local clone.**

```sh
git clone https://github.com/WuYun-Fudan/dsh-ui-scrollbar.git
```

Then in DSH: **Plugins → Add plugin → local directory**, and pick the cloned folder. Installing from a Git spec — what the index above does — resolves the same package as `git+https://github.com/WuYun-Fudan/dsh-ui-scrollbar.git#v1.0.0`.

DSH composes its plugin graph at startup, so a newly installed bundle needs a DSH restart before its row loads; afterwards a page refresh picks it up.

## What it looks like

Nothing to configure: install, restart, and the right edge of the transcript, sidebar lists, the file tree and dialogs carry a visible 8px pill in a 12px lane, with a one-step-stronger hover state, in both colour schemes.

## Limitations

- Firefox has no `::-webkit-scrollbar`: the rail keeps the system-thin width and only the colours change.
- On macOS with “show scrollbars when scrolling”, the browser uses overlay scrollbars and ignores `::-webkit-scrollbar` styling, so the width comes from the system.
- The wider lane takes 7px more from the right of a scrolling content box. The conversation's overlay composer seat already aligns through the same variable; workspace list rows lose the last 1px of their right padding; the subagent lineage menu's bar was already clipped to a sliver by that menu, so it looks unchanged.
- Display and hit area only — wheel and keyboard scroll speed are unchanged.

## Repository layout

| Path | Purpose |
| --- | --- |
| `cordis.patch.yml` | Inserts the `ui-scrollbar` Loader row |
| `index.js` | Host half (no-op; the feature is a Client stylesheet) |
| `client.js` | Client half: mounts the token overrides through `ctx.effect` |
| `locale/*.json` | Bundle row title, description and detail document |
| `docs/DETAIL.md`, `docs/DETAIL.en.md` | Detail document shown in Plugin Manager |
| `docs/index.json` | Plugin index served by GitHub Pages |

MIT licensed.