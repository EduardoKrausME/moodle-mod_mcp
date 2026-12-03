#!/usr/bin/env python3
"""Build/validate shared responsive WebPs; never modify the originals. Requires Pillow."""
import argparse
import hashlib
import json
import re
from pathlib import Path
from PIL import Image, ImageOps

SHARED = Path(__file__).resolve().parent
ROOT = SHARED.parents[2]
IMAGES = ROOT / "pt_br" / "timeline" / "images"
WIDTHS = ((400, 76), (800, 82))

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def sync_block(text, marker, source):
    begin, end = f"/* BEGIN SHARED {marker} */", f"/* END SHARED {marker} */"
    if text.count(begin) != 1 or text.count(end) != 1:
        raise ValueError(f"Missing or duplicate block {marker}")
    before, rest = text.split(begin, 1)
    _, after = rest.split(end, 1)
    return before + begin + "\n" + source.rstrip() + "\n" + end + after

def update_file(path, text, check):
    if path.read_text(encoding="utf-8") == text:
        return
    if check:
        raise ValueError(f"Generated content out of date: {path.relative_to(ROOT)}")
    path.write_text(text, encoding="utf-8")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    alt = json.loads((SHARED / "image-descriptions.json").read_text(encoding="utf-8"))
    originals = sorted(IMAGES.glob("*/*.webp"))
    expected = {IMAGES / category / (key + ".webp") for category, rows in alt.items() for key in rows}
    if set(originals) != expected:
        raise ValueError("Original inventory differs from image catalogue")
    hashes = {path: digest(path) for path in originals}
    for path in originals:
        with Image.open(path) as source:
            source.load()
            if source.format != "WEBP":
                raise ValueError(f"Not WebP: {path}")
            image = ImageOps.exif_transpose(source).convert("RGB")
            for width, quality in WIDTHS:
                height = round(image.height * width / image.width)
                dest = path.parent / "_optimized" / f"{path.stem}-{width}.webp"
                if not args.check:
                    dest.parent.mkdir(exist_ok=True)
                    image.resize((width, height), Image.Resampling.LANCZOS).save(dest, "WEBP", quality=quality, method=6)
                with Image.open(dest) as thumb:
                    if thumb.format != "WEBP" or thumb.size != (width, height):
                        raise ValueError(f"Invalid responsive image: {dest}")
                    thumb.load()
                if dest.stat().st_size >= path.stat().st_size:
                    raise ValueError(f"Responsive image is not smaller: {dest}")
    if any(digest(p) != value for p, value in hashes.items()):
        raise ValueError("An original image was modified")
    runtime = (SHARED / "runtime.js").read_text(encoding="utf-8")
    css = (SHARED / "runtime.css").read_text(encoding="utf-8")
    export = (SHARED / "portable-export.js").read_text(encoding="utf-8")
    for lang in ("pt_br", "en"):
        for name, rows in alt.items():
            path = ROOT / lang / "timeline" / (name + ".html")
            text = path.read_text(encoding="utf-8")
            text = sync_block(text, "TIMELINE RUNTIME", runtime)
            text = sync_block(text, "TIMELINE CSS", css)
            values = re.search(r"const timelineImageIds = new Set\((\[[^\n]+\])\);", text)
            if values is None or set(json.loads(values.group(1))) != set(rows):
                raise ValueError(f"Image ID mismatch: {path}")
            desc = {key: rows[key][lang] for key in json.loads(values.group(1))}
            encoded = json.dumps(desc, ensure_ascii=False, separators=(",", ":"))
            text, count = re.subn(r"const timelineAlt = \{[^\n]+\};", lambda _: "const timelineAlt = "+encoded+";", text)
            if count != 1:
                raise ValueError(f"Image description block mismatch: {path}")
            text, count = re.subn(r"const timelineOptimized = (?:true|false);", "const timelineOptimized = true;", text)
            if count != 1:
                raise ValueError(f"Missing optimization flag: {path}")
            update_file(path, text, args.check)
        app = ROOT / lang / "app.js"
        update_file(app, sync_block(app.read_text(encoding="utf-8"), "PORTABLE TIMELINE EXPORT", export), args.check)
    print(f"{len(originals)} originals preserved; {len(originals)*len(WIDTHS)} responsive variants validated.")

if __name__ == "__main__":
    main()
