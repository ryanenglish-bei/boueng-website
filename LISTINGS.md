# Listings page

Lives at `/listings/`. Cards are built from `listings/listings.json`. Brochure PDFs sit in `listings/pdfs/`, card photos in `listings/photos/`.

## Add a listing
1. Put the brochure PDF in `listings/pdfs/` with a short lowercase name, e.g. `1234-main-st.pdf`.
2. Put a photo in `listings/photos/` (landscape, about 1200 x 800, JPG). The brochure's cover photo works well.
3. Add an entry to `listings/listings.json` (copy an existing one):
   - `type`: Office, Industrial, Flex, Retail or Land (drives the filter buttons)
   - `deal`: "For Lease", "For Sale" or "For Lease or Sale"
   - `size`, `rate`, `submarket`: shown on the card; leave `""` to hide
   - `contact`: "Blake Bouldin" or "Ryan English" (names and emails are listed at the top of `assets/js/listings.js`)
   - `pdf` and `photo`: the file paths from steps 1 and 2
4. Commit. Netlify redeploys automatically.

## Remove one
Delete its entry from the JSON, its PDF and its photo.

## Preview locally
The page loads its JSON with `fetch`, so open it through a local server, not by double-clicking:
`python3 -m http.server` then visit http://localhost:8000/listings/
