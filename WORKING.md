# Working log

This repository is public, and Cloudflare Pages serves the repository root as dearyali.com. Anything committed here is readable by anyone, so nothing private goes in.

## How to run

```powershell
cd source
npm install
npm run build
```

The build writes `app.js`, `index.html`, `robots.txt`, `sitemap.xml` and `assets/` to the repository root. To look at the result locally, serve the root:

```powershell
python -m http.server 8802
```

On a Mac the commands are the same (`python3` instead of `python`).

## Changelog

### 2026-12-14
- Rebuilt the site: same pages as before (Home, Projects, Experience, How I work, Contact, hash routing), new look, new copy. Every fact on the site was checked against the resume and the public repositories.
- The top of every page is about AI and software work only; the earlier engineering career appears on the Experience page.
- Projects are ordered LLM subscription tracker, cross-model review, trading system, then the rest. Only the first opens by default; `#projects/<id>` opens and scrolls to one project.
- Three animated diagrams from the earlier site came back, restyled through `.mech-diagram`.
- Two screenshots in `source/src/assets/` (the cross-model review write-up and The Berkshire Record). `build.mjs` now copies that folder to `assets/`.
- Page title, description, Open Graph text and JSON-LD rewritten. Dark mode removed (the new palette is light only).
- The home page fits one desktop window: its spacing follows the window height and the footer sits at the bottom of the window.

## Lessons learned

- All CSS is inline in the first `<style>` block of `source/src/index.html`. There is no separate stylesheet.
- The earlier site's source is still in git: `git show 3bdebe0:source/src/app.jsx`.
- The local server caches `app.js`. After a build, reload with a changed query string (`/?v=2`) or the old script keeps running.
- The cross-model review page animates its numbers up from zero. A screenshot taken too early shows wrong intermediate values, so the screenshot here is cropped above those tiles.
- Screenshots for the project cards are captured at about 860 px wide so the text is still readable when shown at about 600 px.
- A headless browser capture follows the system colour scheme; force light mode or the page comes out dark.
