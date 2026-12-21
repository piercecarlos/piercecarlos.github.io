# Portfolio

Static site, no build step. All content lives in `data/projects.js`.

- **Preview locally:** `python -m http.server 8765` inside this folder, then open http://localhost:8765
- **Add a project:** copy a block in `window.PROJECTS` and change the fields.
- **Add images:** put files in `assets/projects/<slug>/`, set `cover` and/or list them in `gallery`.
- **Add resume:** drop a PDF in `assets/` and set `PROFILE.resume`.
- **Host free:** push this folder to GitHub Pages, or drag it into Netlify / Cloudflare Pages.

Honesty rules (from the master resume): wing CFD results, a built wind tunnel, and the RC plane
must not be claimed until they exist. Phone number is intentionally not on the site.
