# In Motion — Figma import bundle

Static HTML mirrors of the design canvas, structured for **html.to.design** (Figma plugin) imports.

## How to use

1. Push this folder to a GitHub repo.
2. Enable **GitHub Pages** (Settings → Pages → deploy from `main` branch root).
3. Open the `index.html` URL in a browser to confirm it renders.
4. In Figma, open the **html.to.design** plugin and paste the URL of the section you want to import (e.g. `https://your-name.github.io/your-repo/4-pipelines.html`).
5. Wait ~3 seconds after the page loads (Geist font + Lucide icons hydrate async) before triggering the import.

## Files

| Page | Section |
|---|---|
| `0-email.html` | ⓪ Email card — recommendation-first (tight depth) |
| `0_5-news.html` | ⓪.5 News card — recommendation-first |
| `1-architecture.html` | ① Architecture — Signals · Workstream · Engine Room |
| `2-dock.html` | ② Action Dock — base states |
| `3-results.html` | ③ Post-tap action results |
| `3_5-im-routes.html` | ③½ Workstream + Engine Room main panes |
| `4-pipelines.html` | ④ Made in Motion · Pipelines |
| `5-utilities.html` | ⑤ Made in Motion · Utilities (stub) |
| `index.html` | Link list to all sections |

## Dependencies (sibling files used by the demos)

- `styles.css` — all CSS, imports the design-system tokens
- `design-system/` — color/type tokens + Geist font files
- `*.jsx` — the React components for each section (loaded via Babel-standalone in the browser)

## Notes for html.to.design users

- Use viewport width **1440px** in the plugin settings — matches the artboard sizes.
- The plugin will flatten `color-mix()` and CSS-variable hops to static fills. Expect light cleanup after import.
- These pages are **design references only**, not production code. The bundled `design_handoff_pipelines/README.md` (separate handoff) covers implementation guidance.
