# AGENTS.md

## Project snapshot
- Static Spanish marketing site for MOSVE (grúa/asistencia vial), deployed as plain files on GitHub Pages.
- No package manager, build, lint, test, or CI workflow in this repo. Do not invent npm/yarn commands.
- `index.html` must remain at repo root; CSS/JS/image paths are relative for GitHub Pages `/(root)` deploy.

## Run / verify
- Preview locally by opening `index.html` in a browser, or serve the repo root with a simple static server (e.g. `python3 -m http.server 8000`).
- Manual smoke check after edits: load page, verify nav/menu, contact links, WhatsApp/mail form flow, and image paths.

## Where to edit
- Page content/structure: `index.html` (Spanish copy; nav anchors point to section IDs like `#servicios`, `#nosotros`, `#preguntas`, `#contacto`).
- Styles: `src/css/styles.css`.
- Behavior: `src/js/main.js`.
- Business contact config (source of truth): `src/js/config.js` (`window.MOSVE_CONFIG`).
- Site images: `assets/images/` (SVGs referenced by `index.html`; README calls out hero/roadside image replacement).

## Behavior gotchas
- Contact UI is config-driven: `phone` is used for `tel:` links/label; `whatsapp` must be digits only (no `+`/spaces); `email` is optional fallback.
- The contact form does not submit to a backend. It opens WhatsApp with a prefilled message when WhatsApp is configured; otherwise it falls back to `mailto:`; otherwise it shows a config warning.
- Keep user-facing text in Spanish and consistent with the existing MOSVE tone unless asked to change it.

## Repo notes
- The live site is the root `index.html` + root `src/` + root `assets/`. `app/` currently contains only empty `assets/images`/`src` scaffolding; do not update it by mistake when changing the site.
- `.github/modernize/.runtime/` contains tool runtime artifacts, not site code.
