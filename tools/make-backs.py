#!/usr/bin/env python3
"""Builds a plausible 'back of the bottle' image for the hero 360 spin: removes the front label text
(inpainting) and sets a small ingredients label. Needs pillow, numpy, opencv-python."""
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
F = '/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'
font = lambda w, s: ImageFont.truetype(F % w, s, index=0)
ITEMS = [
 ('retinol-serum', 'Aqua, Glycerin, Retinol, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Sodium Hyaluronate, Panthenol, Propanediol, Phenoxyethanol.'),
 ('hydra-glow', 'Aqua, Glycerin, Sodium Hyaluronate, Ceramide NP, Ceramide AP, Ceramide EOP, Panthenol, Propanediol, Phenoxyethanol.'),
 ('cica-repair', 'Aqua, Glycerin, Centella Asiatica Extract, Sodium Hyaluronate, Panthenol, Propanediol, Phenoxyethanol.')]
def wrap(d, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = w
    return lines + [cur]
for name, inci in ITEMS:
    p = f'client/public/img/cut/{name}.webp'; im = Image.open(p).convert('RGBA'); a = np.array(im); rgb = a[..., :3].copy(); alpha = a[..., 3]
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY); y0, y1, x0, x1 = 740, 1145, 78, 420
    zone = gray[y0:y1, x0:x1]; dark = zone < (np.percentile(zone, 50) - 38)
    col = tuple(int(c) for c in np.median(rgb[y0:y1, x0:x1][dark], axis=0)) + (255,)
    m = np.zeros(gray.shape, np.uint8); m[y0:y1, x0:x1] = dark.astype(np.uint8) * 255; m = cv2.dilate(m, np.ones((5, 5), np.uint8))
    rgb = cv2.inpaint(rgb, m, 6, cv2.INPAINT_TELEA)
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay); cx = 247
    def centered(y, t, f, track=0):
        ws = [d.textlength(c, font=f) for c in t]; x = cx - (sum(ws) + track * (len(t) - 1)) / 2
        for c, w in zip(t, ws): d.text((x, y), c, font=f, fill=col, anchor='lm'); x += w + track
    centered(795, 'INGREDIENTS', font('Bold', 20), 5)
    d.line([(190, 822), (304, 822)], fill=col, width=2)
    y = 862
    for ln in wrap(d, inci, font('Regular', 19), 270): centered(y, ln, font('Regular', 19)); y += 29
    centered(1050, 'Fragrance-free  ·  30 ml  ·  1.01 fl.oz', font('Medium', 18))
    centered(1085, 'Made with care by AURELLE', font('Regular', 17))
    out = Image.fromarray(np.dstack([rgb, alpha]), 'RGBA'); out.alpha_composite(lay)
    out.save(f'client/public/img/cut/{name}-back.webp', quality=92, method=6); print(name)

# plain "core" images (no label at all) used to give the bottle real thickness while it spins edge-on
for name, _ in ITEMS:
    im = Image.open(f'client/public/img/cut/{name}.webp').convert('RGBA'); a = np.array(im); rgb = a[..., :3].copy(); alpha = a[..., 3]
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY); m = np.zeros(gray.shape, np.uint8)
    m[575:700, 40:450] = 255                                   # AURELLE sticker
    zone = gray[740:1145, 40:450]; m[740:1145, 40:450] = (zone < (np.percentile(zone, 50) - 38)).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((7, 7), np.uint8))
    rgb = cv2.inpaint(rgb, m, 9, cv2.INPAINT_TELEA)
    Image.fromarray(np.dstack([rgb, alpha]), 'RGBA').save(f'client/public/img/cut/{name}-core.webp', quality=85, method=6); print(name, 'core')
