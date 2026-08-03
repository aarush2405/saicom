"""
Asset pipeline.

Reads `saicom_product_assets.xlsx` plus the extracted archives under
`assets/_extracted/`, copies every image into /public under a clean slug, and
writes `src/content/_generated.json` — the data behind src/content/catalogue.ts
and src/content/partners.ts.

Idempotent: safe to re-run whenever the client sends new assets.

    pip install openpyxl pillow
    python scripts/build-assets.py

Expected layout:
    assets/brands.zip  clients.zip  products.zip  "logo saicom.png"
    assets/_extracted/{brands,clients,products}/   <- unzip here first
"""
import os, re, shutil, json
from collections import Counter
import openpyxl
from PIL import Image

ROOT = r"C:\aarush website work"
EX = os.path.join(ROOT, "assets", "_extracted")
PUB = os.path.join(ROOT, "public")

def slugify(text):
    text = text.replace("&", " and ").replace("/", " ")
    text = re.sub(r"[^a-zA-Z0-9]+", "-", text).strip("-").lower()
    return re.sub(r"-{2,}", "-", text)

def strip_prefix(fn):
    m = re.match(r"^imgi_\d+_(.*)$", fn)
    return m.group(1) if m else fn

# ---------------------------------------------------------------- products ---
prod_src = os.path.join(EX, "products")
files = {}
for fn in os.listdir(prod_src):
    files.setdefault(strip_prefix(fn).lower(), fn)

wb = openpyxl.load_workbook(os.path.join(ROOT, "saicom_product_assets.xlsx"), data_only=True)
rows = []
for sheet, catalogue in [
    ("Category 1 (product1.html)", "Catalogue 1"),
    ("Category 2 (product2.html)", "Catalogue 2"),
]:
    for r in wb[sheet].iter_rows(min_row=5, values_only=True):
        if not r[0] and not r[1]:
            continue
        rows.append({
            "group": str(r[0]).strip(),
            "category": str(r[1]).strip(),
            "name": str(r[2]).strip(),
            "img": (r[3] or "").strip(),
            "catalogue": catalogue,
        })

os.makedirs(os.path.join(PUB, "products"), exist_ok=True)
seen = Counter()
dims = []
for row in rows:
    base = slugify(row["name"])
    seen[base] += 1
    slug = base if seen[base] == 1 else f"{base}-{seen[base]}"
    row["slug"] = slug

    src_name = files.get(row["img"].lower())
    if not src_name:
        row["image"] = None
        continue
    ext = os.path.splitext(src_name)[1].lower()
    dest_rel = f"/products/{slug}{ext}"
    src_path = os.path.join(prod_src, src_name)
    shutil.copyfile(src_path, os.path.join(PUB, "products", f"{slug}{ext}"))
    with Image.open(src_path) as im:
        row["width"], row["height"] = im.size
        dims.append(im.size)
    row["image"] = dest_rel

# ------------------------------------------------------- brands & clients ---
BRANDS = {
    1: "D-Link", 2: "Hikvision", 3: "CP Plus", 4: "Trueview", 5: "Securico",
    6: "Honeywell", 7: "Commax", 8: "Dahua Technology", 9: "TP-Link", 10: "eSSL",
    11: "BioMax", 12: "Secureye", 13: "Seagate", 14: "MX", 15: "Beetel",
    16: "Panasonic", 17: "Crystal", 18: "Syntel", 19: "Matrix", 20: "NEC",
    21: "Morley-IAS by Honeywell", 23: "Ravel", 24: "Optex", 25: "Rosslare",
    26: "Tyco Security Products", 27: "CAME", 28: "Bosch", 29: "Grandstream",
}
CLIENTS = {
    1: "Maharashtra Forest Department", 2: "M.H. Marathi High School",
    3: "IOT", 4: "Bank of Baroda", 5: "ICMR – NIIH", 6: "Federal Bank",
    7: "Mumbai District Central Co-operative Bank", 8: "TJSB Sahakari Bank",
    9: "JP Infra", 10: "Mahavitaran", 11: "Shivajirao S. Jondhale Educational Group",
    12: "Corporation Bank", 13: "Union Bank of India", 14: "Cambridge",
    15: "ACH CF", 16: "Kishore Namit Kapoor Acting Institute",
}

def copy_logos(folder, letter, names, out_dir):
    src_dir = os.path.join(EX, folder)
    os.makedirs(os.path.join(PUB, out_dir), exist_ok=True)
    result = []
    for fn in os.listdir(src_dir):
        m = re.match(rf"^imgi_\d+_{letter}(\d+)\.(\w+)$", fn)
        if not m:
            continue
        idx, ext = int(m.group(1)), m.group(2).lower()
        name = names.get(idx)
        if not name:
            continue
        slug = slugify(name)
        shutil.copyfile(os.path.join(src_dir, fn), os.path.join(PUB, out_dir, f"{slug}.{ext}"))
        with Image.open(os.path.join(src_dir, fn)) as im:
            w, h = im.size
        result.append({"slug": slug, "name": name, "logo": f"/{out_dir}/{slug}.{ext}",
                       "width": w, "height": h, "_i": idx})
    result.sort(key=lambda r: r["_i"])
    for r in result:
        del r["_i"]
    return result

brands = copy_logos("brands", "b", BRANDS, "brands")
clients = copy_logos("clients", "c", CLIENTS, "clients")

# --------------------------------------------------------------- identity ---
shutil.copyfile(os.path.join(ROOT, "assets", "logo saicom.png"), os.path.join(PUB, "logo.png"))
for src, dest in [("imgi_113_logo-light.png", "logo-light.png"),
                  ("imgi_114_reg.png", "registrations.png"),
                  ("imgi_115_apple-touch-icon.png", "apple-touch-icon.png")]:
    p = os.path.join(prod_src, src)
    if os.path.exists(p):
        shutil.copyfile(p, os.path.join(PUB, dest))

with Image.open(os.path.join(PUB, "logo.png")) as im:
    logo_size = im.size

# ------------------------------------------------------------------ emit ---
payload = {
    "products": [
        {k: row[k] for k in ("slug", "name", "category", "group", "catalogue", "image", "width", "height") if k in row}
        for row in rows
    ],
    "brands": brands,
    "clients": clients,
}
out = os.path.join(ROOT, "src", "content", "_generated.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(payload, f, ensure_ascii=False, indent=2)

print(f"products: {len(rows)}  with image: {sum(1 for r in rows if r['image'])}")
print(f"brands:   {len(brands)}")
print(f"clients:  {len(clients)}")
print(f"logo:     {logo_size}")
print(f"product image sizes: {Counter(dims).most_common(5)}")
print("wrote", out)
