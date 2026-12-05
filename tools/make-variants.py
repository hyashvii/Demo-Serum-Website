#!/usr/bin/env python3
"""Demo helper: builds recoloured + relabelled bottle cut-outs from the three supplied bottles.
Needs pillow, numpy, opencv-python. Output: client/public/img/cut/<id>.webp"""
import cv2, numpy as np, sys
from PIL import Image, ImageDraw, ImageFont
BASE = {'retinol': 'client/public/img/cut/retinol-serum.webp', 'hydra': 'client/public/img/cut/hydra-glow.webp', 'cica': 'client/public/img/cut/cica-repair.webp'}
F = '/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'
# id, base, hue shift (deg), sat scale, title lines, tagline lines, with lines
V = [
 ('bakuchiol-renew', 'retinol', 26, .85, ['BAKUCHIOL', 'SERUM'], ['Gentle Renewal', '& Smoothing Care'], ['With Bakuchiol', '+ Squalane']),
 ('azelaic-clarity', 'hydra', 62, .9, ['AZELAIC', 'SERUM'], ['Clarifying & Calming', 'Tone Care'], ['With Azelaic Acid', '+ Zinc PCA']),
 ('rice-water-glow', 'retinol', 14, .30, ['RICE GLOW', 'SERUM'], ['Brightening &', 'Softening Care'], ['With Rice Ferment', '+ Niacinamide']),
 ('green-tea-balance', 'cica', -46, 1.0, ['GREEN TEA', 'SERUM'], ['Oil-Balance &', 'Pore Care'], ['With Green Tea', '+ Zinc PCA']),
 ('marine-bounce', 'hydra', -24, 1.0, ['MARINE LIFT', 'SERUM'], ['Plumping & Bounce', 'Care'], ['With Marine Peptides', '+ Hyaluronic Acid']),
 ('pha-smooth', 'retinol', -26, 1.0, ['PHA SMOOTH', 'SERUM'], ['Gentle Polishing', 'for Sensitive Skin'], ['With PHA + Panthenol', '+ Aloe']),
]
def font(w, s): return ImageFont.truetype(F % w, s, index=0)
def spaced(d, xy_center, text, f, fill, track=0):
    ws = [d.textlength(c, font=f) for c in text]; tot = sum(ws) + track * (len(text) - 1)
    x = xy_center[0] - tot / 2
    for c, w in zip(text, ws):
        d.text((x, xy_center[1]), c, font=f, fill=fill, anchor='lm'); x += w + track
def build(v):
    id_, base, dh, ss, title, tag, wth = v
    im = Image.open(BASE[base]).convert('RGBA'); a = np.array(im); rgb = a[..., :3].copy(); alpha = a[..., 3]
    # 1. remove old label text (dark strokes in the lower label area) by inpainting
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY); m = np.zeros(gray.shape, np.uint8)
    y0, y1, x0, x1 = 740, 1085, 78, 420
    zone = gray[y0:y1, x0:x1]; dark = (zone < (np.percentile(zone, 50) - 38)).astype(np.uint8) * 255
    m[y0:y1, x0:x1] = dark; m = cv2.dilate(m, np.ones((5, 5), np.uint8), iterations=1)
    rgb = cv2.inpaint(rgb, m, 6, cv2.INPAINT_TELEA)
    # 2. recolour glass + cap (saturated pixels only)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV).astype(np.float32)
    w = np.clip((hsv[..., 1] - 25) / 60, 0, 1)
    hsv[..., 0] = (hsv[..., 0] + dh / 2 * w) % 180
    hsv[..., 1] = hsv[..., 1] * (1 - w + w * ss)
    rgb = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2RGB)
    # 3. new label text in a dark shade of the new hue
    ref = cv2.cvtColor(np.uint8([[[ (np.median(hsv[900:1000, 200:300, 0])), 200, 95 ]]]), cv2.COLOR_HSV2RGB)[0, 0]
    col = tuple(int(c) for c in ref) + (255,)
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); cx = 247
    tf = font('Bold', 47)
    for i, t in enumerate(title):
        s = 47
        while True:
            tf = font('Bold', s)
            if sum(d.textlength(c, font=tf) for c in t) + 4 * (len(t) - 1) <= 255 or s < 30: break
            s -= 1
        spaced(d, (cx, 777 + i * 53), t, tf, col, 4)
    d.line([(182, 884), (327, 884)], fill=col, width=2)
    for i, t in enumerate(tag): spaced(d, (cx, 929 + i * 37), t, font('Medium', 26), col, 0)
    for i, t in enumerate(wth): spaced(d, (cx, 1025 + i * 31), t, font('Regular', 22), col, 0)
    out = Image.fromarray(np.dstack([rgb, alpha]), 'RGBA'); out.alpha_composite(lay)
    out.save(f'client/public/img/cut/{id_}.webp', quality=92, method=6); print(id_)
for v in V: build(v)
