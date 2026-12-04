"""Regenerate the favicon set from the whorl mark — kills the stale brick-red
PCP-era favicons. Run from repo root:  python scripts/make-favicons.py

Writes: static/img/favicon-16.png, -32.png, -192.png, -512.png,
        static/img/apple-touch-icon.png (180), static/img/favicon.ico
Light-ground marks (paper) — same geometry as static/img/logo.svg.
"""
from PIL import Image, ImageDraw

PAPER, INK, SEPIA = (247, 244, 238), (23, 21, 18), (192, 138, 78)


def draw_mark(size, ground):
    """The 64-box mark: gold dot + two ink broken arcs, centered at scale."""
    s = size / 64.0
    img = Image.new("RGB", (size, size), ground)
    d = ImageDraw.Draw(img)
    cx = cy = 32 * s
    r_dot = 6 * s
    d.ellipse((cx - r_dot, cy - r_dot, cx + r_dot, cy + r_dot), fill=SEPIA)
    w = max(1, round(6 * s))
    for r, a0, a1 in ((13.5 * s, 120, 442), (24 * s, 118, 440)):
        box = (cx - r, cy - r, cx + r, cy + r)
        d.arc(box, a0, a1, fill=INK, width=w)
    return img


sizes = [16, 32, 192, 512]
imgs = {}
for n in sizes:
    # 16px is too small for two arcs + dot at full detail: use single arc cut
    if n <= 32:
        s = n / 64.0
        img = Image.new("RGB", (n, n), PAPER)
        d = ImageDraw.Draw(img)
        d.ellipse((26 * s, 26 * s, 38 * s, 38 * s), fill=SEPIA)
        d.arc((8 * s, 8 * s, 56 * s, 56 * s), 118, 440, fill=INK,
              width=max(1, round(5 * s)))
        imgs[n] = img
    else:
        imgs[n] = draw_mark(n, PAPER)
    imgs[n].save(f"static/img/favicon-{n}.png")

imgs[180] = draw_mark(180, PAPER)
imgs[180].save("static/img/apple-touch-icon.png")
imgs[32].save("static/img/favicon.ico", sizes=[(16, 16), (32, 32)])
print("favicon set written")
