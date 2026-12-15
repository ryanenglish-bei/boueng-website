"""Build the B&E monogram SVG (Playfair Display 800 B + outlined E).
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
H = 708; EW = 507/706*H; ET = H*0.19; x0 = 31+(663-31)*0.76; SW = 25   # E proportions from Outfit Bold, offset 0.76
E = f"M{x0:.1f} 0H{x0+EW:.1f}V{ET:.1f}H{x0+ET:.1f}V{(H-ET)/2:.1f}H{x0+EW*0.9:.1f}V{(H+ET)/2:.1f}H{x0+ET:.1f}V{H-ET:.1f}H{x0+EW:.1f}V{H}H{x0:.1f}Z"
pad = SW; vx = 31-pad; vw = (x0+EW+pad)-vx; vh = H+2*pad
grain = ('<filter id="g" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.45" numOctaves="2" seed="7" result="f"/>'
 '<feColorMatrix in="f" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -18 0 0 0 14.2" result="s"/>'
 '<feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="2" seed="3" result="b"/>'
 '<feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.35 0 0 0 1.16" result="i"/>'
 '<feComposite in="s" in2="i" operator="arithmetic" k1="1" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>')
open(out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.1f} {-pad} {vw:.1f} {vh}" role="img" aria-label="Bouldin &amp; English"><title>Bouldin &amp; English</title><defs>{grain}</defs>'
 f'<path filter="url(#g)" fill="{bcol}" d="{B}"/><path fill="none" stroke="{ecol}" stroke-width="{SW}" stroke-linejoin="miter" d="{E}"/></svg>')
