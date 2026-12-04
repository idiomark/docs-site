"""Regenerate static/img/og-image.png — Signature System (spec 2026-12-03)."""
import os
from PIL import Image, ImageDraw, ImageFont

INK, PAPER, SEPIA, MUTED = (23, 21, 18), (247, 244, 238), (192, 138, 78), (163, 157, 145)
img = Image.new("RGB", (1280, 640), INK)
d = ImageDraw.Draw(img)

# protocol mark: concentric broken arcs, left side
cx, cy = 170, 320
for r, start, end in ((110, 200, 320), (75, 60, 170), (43, 300, 410)):
    d.arc((cx - r, cy - r, cx + r, cy + r), start, end, fill=SEPIA, width=14)
d.ellipse((cx - 13, cy - 13, cx + 13, cy + 13), fill=SEPIA)

def font(path, size, fallback="consola.ttf"):
    return ImageFont.truetype(path, size) if os.path.exists(path) else ImageFont.truetype("C:/Windows/Fonts/" + fallback, size)

serif = font("C:/Windows/Fonts/georgiai.ttf", 88)
mono = font("C:/Windows/Fonts/JetBrainsMono-Regular.ttf", 30)

d.text((340, 240), "idiomark", font=serif, fill=PAPER)
d.text((344, 370), "signed, not generated", font=mono, fill=SEPIA)
d.text((344, 420), "The personality format, made of you", font=mono, fill=MUTED)
img.save("static/img/og-image.png")
print("og-image.png written")
