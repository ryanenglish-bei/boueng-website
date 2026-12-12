# boueng.com

Static website for Bouldin & English, Inc. Plain HTML, CSS and a little JavaScript. No build step.

## Pages
- `/` home: `index.html`
- `/listings/` listings: see `LISTINGS.md` for adding or removing a listing
- `/contact/` contact forms (owner and tenant), with a thank-you page at `/contact/thanks/`

Shared styles live in `assets/css/site.css`, shared script in `assets/js/site.js`, logos in `assets/img/`.
The header and footer are repeated in each page; if you change one, change them all.

## Hosting (Netlify)
- Connect this repo in Netlify. Build command: none. Publish directory: `/` (repo root).
- `_redirects` sends old WordPress URLs to the new pages.
- The contact forms use Netlify Forms. After the first deploy, in Netlify go to
  Forms → Form notifications → add an email notification for `owner-inquiry` and `tenant-inquiry`,
  sent to a company inbox.

## Preview locally
`python3 -m http.server` in this folder, then open http://localhost:8000/

## Design option 4 (branch `design-option-4`)
Cedar Bark top bar with the B&E monogram, Mosswood hero with the Bouldin & English wordmark, light stone page, Golden Fennel buttons. The theme lives in the "Design option 4" block at the end of `assets/css/site.css`; the monogram is `assets/img/monogram.svg` (light) and `monogram-dark.svg` (favicon).
