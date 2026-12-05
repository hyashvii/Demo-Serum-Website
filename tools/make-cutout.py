#!/usr/bin/env python3
"""Remove a baked-in grey/white checkerboard (or any neutral grey background) from a product PNG.
Usage: python3 make-cutout.py input.png output.webp [saturation_threshold]
Needs: pip install pillow numpy scipy
The product must be more colourful than the background (works great for coloured serum bottles)."""
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as ndi

def cut(src, dst, thr=12, width=640):
    im = Image.open(src).convert('RGB')
    a = np.array(im).astype(int)
    sat = a.max(2) - a.min(2)
    lab, _ = ndi.label(sat <= thr)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])) 
    bg = np.isin(lab, edge[edge > 0])
    fg = ~bg
    l2, n2 = ndi.label(fg)
    fg = l2 == (1 + int(np.argmax(ndi.sum(fg, l2, range(1, n2 + 1)))))
    fg = ndi.binary_fill_holes(fg)
    fg = ndi.binary_fill_holes(ndi.binary_closing(ndi.binary_opening(fg, iterations=2), iterations=3))
    al = ndi.gaussian_filter(ndi.binary_erosion(fg, iterations=2).astype(float), 1.1)
    al = np.clip((al - .15) / .7, 0, 1)
    out = Image.fromarray(np.dstack([np.array(im), (al * 255).astype(np.uint8)]), 'RGBA')
    bb = out.getbbox(); pad = 8
    out = out.crop((max(bb[0]-pad, 0), max(bb[1]-pad, 0), min(bb[2]+pad, out.width), min(bb[3]+pad, out.height)))
    if out.width > width:
        out = out.resize((width, round(out.height * width / out.width)), Image.LANCZOS)
    out.save(dst, quality=92, method=6) if dst.endswith('.webp') else out.save(dst)
    print(dst, out.size)

if __name__ == '__main__':
    cut(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 12)
