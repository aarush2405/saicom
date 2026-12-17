"""Trimmed product photos for the shelves on /products, and the cut-outs for its display.

The supplied photos sit in the middle of a 600x400 white field. Trimming the
field lets each product stand on the shelf. Run after build-assets.py.
"""
import collections
import json
import os

from PIL import Image, ImageChops, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
OUT = os.path.join(PUB, "shelf")
WHITE = 244

# Slug: share of the height to keep, where the photo has a reflection below.
CUT_OUT = {
    "bullet-camera": 1,
    "speed-dome-camera": 1,
    "face-door-lock": 1,
    "fire-alarm-system-addressable-type": 1,
    "wi-fi-face-time-attendance-cum-access-control-systems": 1,
    "touch-screen-ip-apartment-intercom-solution": 1,
    "lcd-projector": 1,
    "fire-dry-powder-extinguisher": 1,
    "boom-barrier-manual-automatic": 0.87,
    "tripod-turnstile": 1,
    "robust-a3-device-copier": 1,
}


def trim(photo):
    """Crop to what is not nearly white, with a hair of margin."""
    grey = ImageChops.invert(photo.convert("L")).point(lambda v: 255 if v > 6 else 0)
    box = grey.filter(ImageFilter.MedianFilter(5)).getbbox() or (0, 0, *photo.size)
    x0, y0, x1, y1 = box
    return photo.crop((max(0, x0 - 2), max(0, y0 - 2), min(photo.width, x1 + 2), min(photo.height, y1 + 1)))


def cut_out(photo, keep):
    """Make the white that touches the edge of the photo transparent."""
    w, h = photo.size
    px = photo.load()
    outside = bytearray(w * h)
    queue = collections.deque([(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)])
    while queue:
        x, y = queue.popleft()
        if not (0 <= x < w and 0 <= y < h) or outside[y * w + x] or min(px[x, y]) < WHITE:
            continue
        outside[y * w + x] = 1
        queue.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    mask = Image.frombytes("L", (w, h), bytes(0 if v else 255 for v in outside))
    mask = mask.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    result = photo.convert("RGBA")
    result.putalpha(mask)
    x0, y0, x1, y1 = mask.point(lambda v: 255 if v > 40 else 0).getbbox()
    return result.crop((x0, y0, x1, y0 + round((y1 - y0) * keep)))


os.makedirs(os.path.join(OUT, "cut"), exist_ok=True)
with open(os.path.join(ROOT, "src", "content", "_generated.json"), encoding="utf-8") as f:
    products = json.load(f)["products"]
# Products listed in additions.ts have a photo here but no row in the workbook.
known = {product["slug"] for product in products}
for name in sorted(os.listdir(os.path.join(PUB, "products"))):
    slug = os.path.splitext(name)[0]
    if slug not in known:
        products.append({"slug": slug, "image": f"/products/{name}"})

sizes, cuts = {}, {}
for product in products:
    if not product["image"]:
        continue
    slug = product["slug"]
    photo = Image.open(PUB + product["image"]).convert("RGB")
    small = trim(photo)
    small.save(os.path.join(OUT, f"{slug}.webp"), quality=84, method=6)
    sizes[slug] = small.size
    if slug in CUT_OUT:
        cut = cut_out(photo, CUT_OUT[slug])
        cut.save(os.path.join(OUT, "cut", f"{slug}.webp"), quality=90, method=6)
        cuts[slug] = cut.size

assert len(cuts) == len(CUT_OUT), set(CUT_OUT) - set(cuts)
with open(os.path.join(ROOT, "src", "content", "_shelf.json"), "w", encoding="utf-8") as f:
    json.dump({"sizes": sizes, "cuts": cuts}, f, separators=(",", ":"))
print(f"{len(sizes)} trimmed, {len(cuts)} cut out")
