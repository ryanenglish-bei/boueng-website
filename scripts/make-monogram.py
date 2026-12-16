"""Build the B&E monogram SVG (clean Playfair Display 800 B + outlined E with a wider spine).
Usage: python3 scripts/make-monogram.py OUT.svg B_COLOR E_COLOR
Needs fonttools and Playfair Display ExtraBold (pf800.ttf) next to this script or at /tmp/fonts/."""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
out, bcol, ecol = sys.argv[1:4]
here = os.path.dirname(__file__)
ttf = next(p for p in [os.path.join(here, 'pf800.ttf'), '/tmp/fonts/pf800.ttf'] if os.path.exists(p))
f = TTFont(ttf); gs = f.getGlyphSet(); g = f.getBestCmap()[ord('B')]
sp = SVGPathPen(gs); gs[g].draw(TransformPen(sp, (1, 0, 0, -1, 0, 708))); B = sp.getCommands()
H = 708; ETS = H*0.19 + 632*0.06; EW = 507/706*H; ET = H*0.19; x0 = 31+(663-31)*0.82; SW = 25   # E proportions from Outfit Bold, offset 0.82 (Dec 15)
E = f"M{x0:.1f} 0H{x0+EW:.1f}V{ET:.1f}H{x0+ETS:.1f}V{(H-ET)/2:.1f}H{x0+EW*0.9:.1f}V{(H+ET)/2:.1f}H{x0+ETS:.1f}V{H-ET:.1f}H{x0+EW:.1f}V{H}H{x0:.1f}Z"
pad = SW; vx = 31-pad; vw = (x0+EW+pad)-vx; vh = H+2*pad
open(out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.1f} {-pad} {vw:.1f} {vh}" role="img" aria-label="Bouldin &amp; English"><title>Bouldin &amp; English</title>'
 f'<path fill="{bcol}" d="{B}"/><path fill="none" stroke="{ecol}" stroke-width="{SW}" stroke-linejoin="miter" d="{E}"/></svg>')
