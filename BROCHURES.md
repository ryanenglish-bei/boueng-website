# Brochures page

Lives at `/brochures/`. Cards are built from `brochures/brochures.json`; the PDFs sit in `brochures/pdfs/`.

## Add a brochure
1. Put the PDF in `brochures/pdfs/` with a short lowercase name, e.g. `1234-main-st.pdf`.
2. Add an entry to `brochures/brochures.json` (copy an existing one):
   - `type`: Office, Industrial, Flex, Retail or Land (drives the filter buttons)
   - `deal`: "For Lease" or "For Sale"
   - `size`, `rate`, `submarket`: shown on the card; leave `""` to hide
   - `contact`: "Ryan English" or "Blake Bouldin" (links to their email; names and emails are listed at the top of `assets/js/brochures.js`)
3. Commit. The host redeploys automatically.

## Remove one
Delete its entry from the JSON and its PDF.

## First-time setup
`bash scripts/migrate-brochures.sh` copies the 7 current brochures from the old WordPress site into `brochures/pdfs/`.

## Preview locally
The page loads its JSON with `fetch`, so open it through a local server, not by double-clicking:
`python3 -m http.server` then visit http://localhost:8000/brochures/
