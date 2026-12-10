#!/usr/bin/env python3
"""Lossless import of the approved Outer Reach directional fleet."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import stat
import subprocess
import zipfile
from PIL import Image

EXPECTED_ZIP_SHA256 = "d9c3e0904ace5cee19174054f5d910c90dd999ba9dc1545ad812d349949810d4"
FAMILIES = {
    "astrion": ("vega", "kepler", "pulsar", "odyssey"),
    "karvex": ("bore", "stratum", "mantle", "titanis"),
    "meridian": ("relay", "transit", "caravan", "monolith"),
    "vanth": ("raven", "spectre", "nemesis", "oblivion"),
}
SIZES = (64, 96, 128, 192)
GRADES = ("S", "M", "L", "XL")
ROOT = "assets/ships/fleet/"
MANIFEST = ROOT + "manifest.json"

def require(condition, message):
    if not condition:
        raise ValueError(message)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def verified_pack(path):
    raw = path.read_bytes()
    require(sha(raw) == EXPECTED_ZIP_SHA256, "Archive SHA-256 mismatch")
    expected = {MANIFEST}
    models = {}
    for family, names in FAMILIES.items():
        expected.add(f"docs/art/directionnels/{family}.png")
        for model, size, grade in zip(names, SIZES, GRADES):
            ident = f"{family}-{model}"
            atlas = f"{family}/{ident}-sheet.png"
            icon = f"{family}/{ident}.png"
            master = f"docs/art/masters/{ident}-master-extrait.png"
            models[ident] = (family, size, grade, atlas, icon)
            expected.update((ROOT + atlas, ROOT + icon, master))
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        entries = archive.infolist()
        require(len(entries) == len(expected) == 53, "Wrong file count")
        require({entry.filename for entry in entries} == expected, "Unexpected or missing paths")
        for entry in entries:
            require(not entry.is_dir() and not stat.S_ISLNK(entry.external_attr >> 16),
                    f"Unexpected entry type: {entry.filename}")
        require(archive.testzip() is None, "ZIP CRC check failed")
        files = {entry.filename: archive.read(entry) for entry in entries}
    manifest = json.loads(files[MANIFEST])
    require(manifest["columns"] == manifest["rows"] == 4 and
            manifest["order"] == "clockwise from north", "Invalid manifest layout")
    assets = manifest["assets"]
    require(len(assets) == 16 and {a["id"] for a in assets} == set(models), "Invalid fleet catalogue")
    for name, data in files.items():
        if name.endswith(".png"):
            with Image.open(io.BytesIO(data)) as im:
                require(im.format == "PNG", f"Not PNG: {name}")
                im.verify()
    for asset in assets:
        ident = asset["id"]
        family, size, grade, atlas, icon = models[ident]
        require(asset["corp"] == family and asset["grade"] == grade and
                asset["cellWidth"] == asset["cellHeight"] == size and
                asset["atlas"] == atlas and asset["orientations"] == 16 and
                asset["stepDegrees"] == 22.5 and asset["anchor"] == [0.5, 0.5],
                f"Invalid metadata: {ident}")
        require(sha(files[ROOT + atlas]) == asset["sha256"], f"Atlas checksum mismatch: {ident}")
        with Image.open(io.BytesIO(files[ROOT + atlas])) as im:
            require(im.mode == "RGBA" and im.size == (size * 4, size * 4), f"Invalid atlas: {ident}")
            alpha = im.getchannel("A")
            require(alpha.getextrema() == (0, 255), f"Invalid alpha: {ident}")
            for i in range(16):
                x, y = (i % 4) * size, (i // 4) * size
                box = alpha.crop((x, y, x + size, y + size)).getbbox()
                require(box is not None and min(box[0], box[1], size-box[2], size-box[3]) > 0,
                        f"Empty or clipped frame {i}: {ident}")
        with Image.open(io.BytesIO(files[ROOT + icon])) as im:
            require(im.mode == "RGBA" and im.size == (size, size), f"Invalid sprite: {ident}")
            require(im.getchannel("A").getextrema() == (0, 255), f"Invalid sprite alpha: {ident}")
    return files

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--verify-only", action="store_true")
    parser.add_argument("--git-ref", help="Compare original bytes against a committed Git tree")
    args = parser.parse_args()
    files = verified_pack(args.archive)
    if args.git_ref:
        for name, data in sorted(files.items()):
            committed = subprocess.check_output(["git", "show", f"{args.git_ref}:{name}"])
            require(sha(committed) == sha(data), f"Git SHA-256 mismatch: {name}")
            print(f"{sha(data)}  {name}")
    elif not args.verify_only:
        for name, data in files.items():
            dest = Path(name)
            require(not any(p.is_symlink() for p in (dest, *dest.parents)), f"Symlink: {name}")
            require(not dest.exists() or dest.read_bytes() == data, f"Refusing overwrite: {name}")
        for name, data in sorted(files.items()):
            dest = Path(name)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
            require(sha(dest.read_bytes()) == sha(data), f"Local SHA-256 mismatch: {name}")
            print(f"{sha(data)}  {name}")
    print("Verified: 53 files, 16 atlases, 256 non-clipped frames.")

if __name__ == "__main__":
    main()
