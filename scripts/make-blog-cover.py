"""Regenerate static/img/blog-signed-not-generated.png — dedicated cover for the
launch post (Signed Edition, plate-09 language: paper ground, hairline whorl
field right, gold dot full stop). 1280x640.

Run from repo root:  python scripts/make-blog-cover.py
Then flip the blog post frontmatter:  image: /img/blog-signed-not-generated.png
(Currently the post uses /img/og-image.png as stopgap cover.)
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont

PAPER = (247, 244, 238)
INK = (23, 21, 18)
SEPIA = (192, 138, 78)

W, H = 1280, 640
img = Image.new("RGB", (W, H), PAPER)
d = ImageDraw.Draw(img)

# whisper field: whorl arcs tiled at 96px, rotated -8deg, 10% ink — right half only
def whorl(draw, ox, oy, s, stroke_w, alpha_col):
    r1, r2 = 13.5 * s, 24 * s
    cx, cy = 32 * s + ox, 32 * s + oy
    # inner broken arc (matches mark geometry: arc r13.5, gap upper-right)
    box1 = (cx - r1, cy - r1, cx + r1, cy + r1)
    draw.arc(box1, start=120, end=442, fill=alpha_col, width=stroke_w)
    box2 = (cx - r2, cy - r2, cx + r2, cy + r2)
    draw.arc(box2, start=118, end=440, fill=alpha_col, width=stroke_w)

whorl_alpha = (23, 21, 18)  # drawn at low alpha via overlay below

overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
od = ImageDraw.Draw(overlay)
s = 1.0
for gy in range(-1, 8):
    for gx in range(6, 14):  # right half only
        x, y = gx * 96, gy * 96
        # rotate -8deg about canvas center
        rad = math.radians(-8)
        px, py = x - W / 2, y - H / 2
        rx = px * math.cos(rad) - py * math.sin(rad) + W / 2
        ry = px * math.sin(rad) + py * math.cos(rad) + H / 2
        whorl(od, rx - 32 * s, ry - 32 * s, s, 2, (23, 21, 18, 26))
img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
d = ImageDraw.Draw(img)

# gold dot, large, lower-left field — the full stop
d.ellipse((96, 430, 96 + 44, 430 + 44), fill=SEPIA)

serif = "C:/Windows/Fonts/georgiai.ttf"
if not os.path.exists(serif):
    serif = "C:/Windows/Fonts/timesi.ttf"
headline = ImageFont.truetype(serif, 84)
mono_path = "C:/Windows/Fonts/JetBrainsMono-Regular.ttf"
if not os.path.exists(mono_path):
    mono_path = "C:/Windows/Fonts/consola.ttf"
mono = ImageFont.truetype(mono_path, 24)

d.text((96, 150), "Signed,", font=headline, fill=INK)
d.text((96, 240), "not generated.", font=headline, fill=INK)
d.text((98, 380), "IDIOMARK — THE PERSONALITY FORMAT FOR AI",
       font=mono, fill=(107, 102, 93))

img.save("static/img/blog-signed-not-generated.png")
print("blog-signed-not-generated.png written")
