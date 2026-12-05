#!/usr/bin/env python3
"""Copy archive books from the Dhamma-Dāna Google Drive into src/archive/files, so the site hosts them.

Run it on a computer with internet access, from the repository folder:

    python3 tools/fetch-drive-files.py            # the files marked "host" in import/to-host.csv
    python3 tools/fetch-drive-files.py --row 474  # one book (the row number in dda-books.csv)
    python3 tools/fetch-drive-files.py --all      # also the files marked "check" (only after their terms are checked)

Only files whose terms allow free redistribution are marked "host". A file that is already in
src/archive/files is skipped. The site shows a download button as soon as the file is there.
For each file the script also writes the title, author, publisher and rights found inside the
EPUB or PDF to import/hosted-metadata.csv, to check the titles on the site against the books.
Needs nothing but Python 3 (pypdf is used for PDF metadata if it is installed).
"""
import csv, os, re, sys, urllib.request, zipfile, xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIST = os.path.join(ROOT, "import", "to-host.csv")
DEST = os.path.join(ROOT, "src", "archive", "files")
META = os.path.join(ROOT, "import", "hosted-metadata.csv")
URL = "https://drive.usercontent.google.com/download?id={}&export=download&confirm=t"


def epub_meta(path):
    with zipfile.ZipFile(path) as z:
        container = ET.fromstring(z.read("META-INF/container.xml"))
        opf = container.find(".//{*}rootfile").get("full-path")
        md = ET.fromstring(z.read(opf)).find("{*}metadata")
        get = lambda tag: "; ".join((e.text or "").strip() for e in md.findall("{http://purl.org/dc/elements/1.1/}" + tag))
        return dict(title=get("title"), author=get("creator"), publisher=get("publisher"), date=get("date"), rights=get("rights"))


def pdf_meta(path):
    try:
        from pypdf import PdfReader
    except ImportError:
        return dict(title="", author="", publisher="", date="", rights="(install pypdf to read PDF metadata)")
    info = PdfReader(path).metadata or {}
    return dict(title=info.get("/Title", ""), author=info.get("/Author", ""), publisher=info.get("/Producer", ""), date=info.get("/CreationDate", ""), rights="")


def main():
    args = sys.argv[1:]
    rows = list(csv.DictReader(open(LIST, encoding="utf-8")))
    if "--row" in args:
        want = args[args.index("--row") + 1]
        rows = [r for r in rows if r["row"] == want]
    elif "--all" not in args:
        rows = [r for r in rows if r["status"] == "host"]
    os.makedirs(DEST, exist_ok=True)
    found = []
    for r in rows:
        path = os.path.join(DEST, r["file"])
        if not os.path.exists(path):
            print("Downloading", r["file"], "...", flush=True)
            req = urllib.request.Request(URL.format(r["drive_id"]), headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req) as resp, open(path + ".part", "wb") as out:
                out.write(resp.read())
            head = open(path + ".part", "rb").read(512)
            if head.lstrip().startswith(b"<"):
                os.remove(path + ".part")
                print("  Drive answered with a web page instead of the file; skipped. Download it by hand from https://drive.google.com/file/d/%s/view" % r["drive_id"])
                continue
            os.replace(path + ".part", path)
        try:
            meta = epub_meta(path) if path.endswith(".epub") else pdf_meta(path) if path.endswith(".pdf") else {}
        except Exception as e:  # a damaged file should not stop the others
            meta = dict(rights="could not read: %s" % e)
        found.append(dict(file=r["file"], row=r["row"], site_title=r["title"], size_mb=round(os.path.getsize(path) / 1e6, 1), **meta))
    if found:
        keys = ["file", "row", "site_title", "size_mb", "title", "author", "publisher", "date", "rights"]
        with open(META, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=keys, extrasaction="ignore")
            w.writeheader()
            w.writerows(found)
        print("Wrote", META)
    print("Done:", len(found), "files in", DEST)


if __name__ == "__main__":
    main()
