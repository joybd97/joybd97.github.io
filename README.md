# Portfolio — "Request Trace", binary rain theme

A static three.js portfolio. Scrolling sends a request through a system; one swarm of
1,331 binary digits rebuilds itself for each stop.

## Run

```powershell
node server.js
```

Open http://localhost:5173. Opening `index.html` directly from disk will not work, because
browsers block JavaScript modules on `file://`.

## Edit the content

All text is in [js/content.js](js/content.js), taken from a LinkedIn profile export and public GitHub repositories.

- Skills: keep five groups (the 3D graph has five clusters).
- Projects: `shape` can be `knot`, `wave`, `rings` or `tower`.
- Experience: the 3D commit graph is split into three employers; the education steps into four schools.
- Phone: set `profile.phone` to `''` to hide it.
- Résumé: add the PDF to this folder and set `resumeUrl`.
- Page title and description for search engines: `index.html`.

## Deploy

Upload `index.html`, `css/` and `js/` to any static host (GitHub Pages, Netlify, Vercel,
Cloudflare Pages). There is no build step. three.js and the fonts load from public CDNs.

## Built-in behaviour

- `Ctrl K` / `⌘ K` command palette
- Reader mode (text only, stops rendering), light and dark themes
- Honours reduced-motion, and falls back to text if WebGL or the CDN is unavailable
