#!/usr/bin/env python3
"""Make the cover thumbnails of the Dhamma-Dāna Archive from the books themselves.

Run from the repository folder, on a computer with internet access:

    python3 tools/make-covers.py

For each line of import/covers.csv it downloads the book from the Dhamma-Dāna Google Drive
(to a temporary folder, not into the repository), takes the cover (the EPUB's cover image,
or the first page of a PDF), and saves it unchanged except for size as
src/assets/covers/<slug>.webp (at most 420 px high, like the existing thumbnails).
Covers that already exist are skipped. Books where no cover was found are listed in
import/covers-missing.csv. Nothing is invented: a book without a cover keeps the generated one.

Needs Python 3 with Pillow (pip install pillow) and, for PDFs, pdftoppm (package poppler-utils).
"""
import csv, io, os, posixpath, re, subprocess, sys, tempfile, urllib.parse, urllib.request, zipfile
import xml.etree.ElementTree as ET
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIST = os.path.join(ROOT, "import", "covers.csv")
OUT = os.path.join(ROOT, "src", "assets", "covers")
MISSING = os.path.join(ROOT, "import", "covers-missing.csv")
URL = "https://drive.usercontent.google.com/download?id={}&export=download&confirm=t"
HEIGHT = 420


def download(drive_id, path):
    req = urllib.request.Request(URL.format(drive_id), headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=300) as resp, open(path, "wb") as out:
        out.write(resp.read())
    with open(path, "rb") as f:
        if f.read(512).lstrip().startswith(b"<"):
            raise RuntimeError("Drive answered with a web page, not the file")


def epub_cover(path):
    with zipfile.ZipFile(path) as z:
        names = z.namelist()
        opf = ET.fromstring(z.read("META-INF/container.xml")).find(".//{*}rootfile").get("full-path")
        base = posixpath.dirname(opf)
        root = ET.fromstring(z.read(opf))
        items = {i.get("id"): i for i in root.findall(".//{*}item")}
        join = lambda href: posixpath.normpath(posixpath.join(base, urllib.parse.unquote(href)))
        # 1. EPUB 3: properties="cover-image"
        for i in items.values():
            if "cover-image" in (i.get("properties") or ""):
                return z.read(join(i.get("href")))
        # 2. EPUB 2: <meta name="cover" content="id">
        for m in root.findall(".//{*}meta"):
            if m.get("name") == "cover" and m.get("content") in items:
                return z.read(join(items[m.get("content")].get("href")))
        # 3. An image whose id or file name says cover
        for i in items.values():
            if (i.get("media-type") or "").startswith("image/") and "cover" in ((i.get("id") or "") + (i.get("href") or "")).lower():
                return z.read(join(i.get("href")))
        # 4. The first image on the first page of the book
        spine = [items[r.get("idref")] for r in root.findall(".//{*}itemref") if r.get("idref") in items]
        if spine:
            page = join(spine[0].get("href"))
            html = z.read(page).decode("utf-8", "ignore")
            m = re.search(r'(?:src|xlink:href|href)="([^"]+\.(?:jpe?g|png|gif|webp))"', html, re.I)
            if m:
                img = posixpath.normpath(posixpath.join(posixpath.dirname(page), urllib.parse.unquote(m.group(1))))
                if img in names:
                    return z.read(img)
    return None


def pdf_cover(path):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(["pdftoppm", "-f", "1", "-l", "1", "-png", "-r", "100", path, os.path.join(d, "p")], check=True, capture_output=True)
        pngs = [f for f in os.listdir(d) if f.endswith(".png")]
        return open(os.path.join(d, pngs[0]), "rb").read() if pngs else None


def save(data, dest):
    im = Image.open(io.BytesIO(data))
    im = im.convert("RGB")
    if im.height > HEIGHT:
        im = im.resize((round(im.width * HEIGHT / im.height), HEIGHT), Image.LANCZOS)
    im.save(dest, "WEBP", quality=78)


def main():
    rows = list(csv.DictReader(open(LIST, encoding="utf-8")))
    if len(sys.argv) > 1:
        rows = [r for r in rows if r["slug"] in sys.argv[1:]]
    os.makedirs(OUT, exist_ok=True)
    missing, made = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        for r in rows:
            dest = os.path.join(OUT, r["slug"] + ".webp")
            if os.path.exists(dest):
                continue
            src = os.path.join(tmp, r["slug"] + "." + r["format"].lower())
            try:
                download(r["drive_id"], src)
                data = epub_cover(src) if r["format"] == "EPUB" else pdf_cover(src) if r["format"] == "PDF" else None
                if not data:
                    raise RuntimeError("no cover image in the file")
                save(data, dest)
                made += 1
                print("ok     ", r["slug"])
            except Exception as e:
                missing.append(dict(r, reason=str(e)))
                print("MISSING", r["slug"], "-", e)
            finally:
                if os.path.exists(src):
                    os.remove(src)
    with open(MISSING, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["slug", "row", "format", "drive_id", "title", "reason"])
        w.writeheader()
        w.writerows(missing)
    print(f"Made {made} covers; {len(missing)} missing (see import/covers-missing.csv).")


if __name__ == "__main__":
    main()
