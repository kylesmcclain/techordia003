# Techordia 003 — staging redesign

Full redesign/rebuild of the Techordia MSP website. Staging at
**https://kylesmcclain.github.io/techordia003/**

- Plain HTML/CSS/vanilla JS, no build step. GitHub Pages serves the repo root (`.nojekyll`).
- Design system: `assets/css/app.css` (Fraunces / Source Sans 3 / IBM Plex Mono, warm paper + midnight ink + logo blue/teal).
- Shared header/footer pattern: `_templates/page-shell.html` — keep all pages in sync with it.
- Build brief, voice rules, and per-page blueprints: `BRIEF.md`.
- Research that informed the redesign (IDT analysis, MSP marketing, anti-AI copy guide): `_research/`.

Production site source lives in the separate `techordia-site2` repo. This repo is staging/development only.
