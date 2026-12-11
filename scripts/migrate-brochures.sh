#!/usr/bin/env bash
# One-time copy of the brochure PDFs from the old WordPress site into brochures/pdfs/.
# Reads each entry's "source_pdf" and "pdf" from brochures/brochures.json.
# Run from the repo root:  bash scripts/migrate-brochures.sh
set -euo pipefail
cd "$(dirname "$0")/../brochures"
mkdir -p pdfs
python3 -c 'import json
for b in json.load(open("brochures.json")):
    if b.get("source_pdf"): print(b["source_pdf"], b["pdf"])' |
while read -r src dest; do
  echo "-> $dest"
  curl -fsSL "$src" -o "$dest"
done
echo "Done. $(ls pdfs/*.pdf | wc -l) PDFs in brochures/pdfs/"
