#!/usr/bin/env python3
"""Build the site emblem and every icon size from the official emblem image.

Usage: python3 scripts/make-emblem-icons.py <source-emblem.png|jpg>
Keeps the emblem's proportions and colours. Only the white area outside the
circular seal becomes transparent.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "public" / "images" / "school-emblem.png"

im = Image.open(src).convert("RGB")
# Bounding box of the seal: anything not near-white.
gray = ImageOps.grayscale(im)
mask = gray.point(lambda p: 255 if p < 240 else 0)
bbox = mask.getbbox()
left, top, right, bottom = bbox
w, h = right - left, bottom - top
side = max(w, h)
cx, cy = (left + right) / 2, (top + bottom) / 2
pad = int(side * 0.01)
side += pad * 2

# Square crop around the seal on white.
square = Image.new("RGB", (side, side), (255, 255, 255))
crop = im.crop((left, top, right, bottom))
square.paste(crop, (int(side / 2 - w / 2), int(side / 2 - h / 2)))

# Circular alpha mask (anti-aliased at 4x).
big = side * 4
alpha = Image.new("L", (big, big), 0)
ImageDraw.Draw(alpha).ellipse((pad * 4, pad * 4, big - pad * 4, big - pad * 4), fill=255)
alpha = alpha.resize((side, side), Image.LANCZOS)

emblem = square.convert("RGBA")
emblem.putalpha(alpha)

MASTER = 1024
emblem = emblem.resize((MASTER, MASTER), Image.LANCZOS)

# Full emblem with transparency: header, footer, about page, manifest.
out_dir = ROOT / "public" / "images"
out_dir.mkdir(parents=True, exist_ok=True)
emblem.save(out_dir / "school-emblem.png", optimize=True)

# Maskable / square icon: emblem on a white rounded square so it reads on any launcher.
def square_icon(size: int, background=(255, 255, 255, 255), scale=1.0) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), background)
    inner = int(size * scale)
    art = emblem.resize((inner, inner), Image.LANCZOS)
    off = (size - inner) // 2
    canvas.alpha_composite(art, (off, off))
    return canvas

# Next.js file conventions in src/app
app_dir = ROOT / "src" / "app"
square_icon(512, scale=0.96).save(app_dir / "icon.png", optimize=True)
square_icon(180, scale=0.92).save(app_dir / "apple-icon.png", optimize=True)

# PWA icons in public/icons
icons_dir = ROOT / "public" / "icons"
icons_dir.mkdir(parents=True, exist_ok=True)
square_icon(192, scale=0.96).save(icons_dir / "icon-192.png", optimize=True)
square_icon(512, scale=0.96).save(icons_dir / "icon-512.png", optimize=True)
square_icon(512, scale=0.78).save(icons_dir / "icon-maskable-512.png", optimize=True)
square_icon(32, scale=0.98).save(icons_dir / "favicon-32x32.png", optimize=True)

# Multi-size favicon.ico
ico_sizes = [(16, 16), (32, 32), (48, 48)]
base = square_icon(256, scale=0.98)
base.save(app_dir / "favicon.ico", format="ICO", sizes=ico_sizes)

print("Done: school-emblem.png, icon.png, apple-icon.png, favicon.ico, PWA icons")
