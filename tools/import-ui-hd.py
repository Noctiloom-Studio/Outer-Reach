#!/usr/bin/env python3
"""Import du kit HD approuvé, sans exécuter de code contenu dans le ZIP."""
import argparse
import hashlib
from pathlib import Path
import subprocess
import zipfile

EXPECTED = "0f37cac8c21331d5e3c8ef3fce17f4bc92a76457ebb372a0d7e3cbf467c7ba4c"
PNG_NAMES = """joystick-base meter-energy-preview slot-empty meter-shield-preview action-shield slot-active meter-cargo-preview reticle nav-inventory button-primary joystick-knob button-standard button-disabled panel-wide notice-info panel-compact nav-journal action-energy portrait-frame nav-map notice-danger button-selected nav-ship meter-hull-preview action-mine slot-ready nav-comms radar action-scan slot-locked notice-warning action-cargo""".split()
FILES = {"assets/ui/hd/" + name + ".png" for name in PNG_NAMES} | {
    "assets/ui/hd/manifest.json",
    "assets/title/outer-reach-logo-hd.png",
    "docs/art/ui-hd-master.png",
    "src/ui/hd-skin.css",
}
OLD = 'src="assets/title/outer-reach-logo.svg"'
NEW = 'src="assets/title/outer-reach-logo-hd.png"'
LINK = '<link rel="stylesheet" href="src/ui/hd-skin.css">'

def require(condition, message):
    if not condition:
        raise SystemExit(message)

def git(*args):
    return subprocess.check_output(["git", *args])

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("archive", type=Path)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--install", action="store_true")
    mode.add_argument("--git-ref")
    args = parser.parse_args()
    require(hashlib.sha256(args.archive.read_bytes()).hexdigest() == EXPECTED, "ZIP différent du pack approuvé")
    with zipfile.ZipFile(args.archive) as z:
        names = [x.filename for x in z.infolist() if not x.is_dir()]
        require(len(names) == len(set(names)), "Entrées dupliquées")
        require(set(names) == FILES | {"LISEZ-MOI.txt", "install-kit.py"}, "Contenu inattendu")
        files = {name: z.read(name) for name in sorted(FILES)}
    for name, data in files.items():
        if name.endswith(".png"):
            require(data.startswith(b"\x89PNG\r\n\x1a\n"), "PNG invalide : " + name)
    if args.install:
        require(git("branch", "--show-current").decode().strip() == "dev", "Branche dev requise")
        require(not git("status", "--porcelain"), "Dépôt non propre")
        index = Path("index.html")
        html = index.read_text(encoding="utf-8")
        require(OLD in html or NEW in html, "Logo existant non reconnu")
        require("</head>" in html, "En-tête HTML absent")
        for name, data in files.items():
            dest = Path(name)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
        html = html.replace(OLD, NEW)
        if LINK not in html:
            html = html.replace("</head>", LINK + "</head>", 1)
        index.write_text(html, encoding="utf-8")
    else:
        for name, data in files.items():
            require(git("show", args.git_ref + ":" + name) == data, "Fichier distant différent : " + name)
        html = git("show", args.git_ref + ":index.html").decode()
        require(NEW in html and LINK in html, "Habillage non activé")
    print(f"{len(files)} fichiers du kit exact contrôlés.")

if __name__ == "__main__":
    main()
