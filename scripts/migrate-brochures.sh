#!/usr/bin/env bash
# One-time copy of the brochure PDFs from the old WordPress site into brochures/pdfs/.
# Run from the repo root:  bash scripts/migrate-brochures.sh
set -euo pipefail
cd "$(dirname "$0")/../brochures/pdfs"
base="https://boueng.com/wp-content/uploads"
while read -r src dest; do
  [ -z "$src" ] && continue
  echo "-> $dest"
  curl -fsSL "$base/$src" -o "$dest"
done <<'LIST'
2026/05/3487-Orange-Grove-N.pdf 3487-orange-grove-ave.pdf
2023/06/10411-Old-Placerville-Rd-Ste-210-v3.pdf 10411-old-placerville-rd-ste-210.pdf
2024/08/11351-Folsom-Blvd-Suite-1.pdf 11351-folsom-blvd-ste-1.pdf
2015/05/10266-Rockingham.200.120-3.pdf 10266-rockingham-dr.pdf
2025/01/3129-Fite-Stes-110-120-and-130-Flier-v1.pdf 3129-fite-circle.pdf
2021/05/2200-sunrise-flier-168-220-240.pdf 2200-sunrise-blvd.pdf
2018/08/11088-Olson-Flier.pdf 11088-olson-dr.pdf
LIST
echo "Done. $(ls *.pdf | wc -l) PDFs in brochures/pdfs/"
