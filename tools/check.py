#!/usr/bin/env python3
"""Validate static assets, internal links, anchors, and SVGs for collet-dev.github.io."""

from html.parser import HTMLParser
from pathlib import Path
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent


class PageInspector(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.refs: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if "id" in attr_map and attr_map["id"]:
            self.ids.add(attr_map["id"])
        for key in ("href", "src"):
            val = attr_map.get(key)
            if val:
                self.refs.append((key, val))


def main() -> int:
    errors: list[str] = []

    required = [
        "index.html",
        "ownership.html",
        "basis.html",
        "404.html",
        "favicon.svg",
        ".nojekyll",
        "assets/tokens.css",
        "assets/site.js",
        "assets/collet-mark.svg",
        "assets/plates/cellgrid.js",
        "assets/plates/gauge-plates.js",
        "assets/plates/plates-gauge.js",
        "assets/plates/plates-seam.js",
        "assets/plates/plates-stride.js",
        "assets/plates/plates-reel.js",
    ]
    for rel in required:
        if not (ROOT / rel).exists():
            errors.append(f"Missing required file: {rel}")

    for svg_path in ROOT.rglob("*.svg"):
        try:
            ET.parse(svg_path)
        except ET.ParseError as exc:
            errors.append(f"Malformed SVG {svg_path.relative_to(ROOT)}: {exc}")

    pages: dict[Path, PageInspector] = {}
    for html_path in sorted(ROOT.glob("*.html")):
        pages[html_path] = PageInspector()
        pages[html_path].feed(html_path.read_text(encoding="utf-8"))

    for html_path, inspector in pages.items():
        for kind, ref in inspector.refs:
            if ref.startswith(("http://", "https://", "mailto:")):
                continue
            path_part, _, frag = ref.partition("#")
            if not path_part:
                if frag and frag not in inspector.ids:
                    errors.append(f"{html_path.name}: broken anchor #{frag}")
                continue
            rel_path = path_part.lstrip("/") if path_part.startswith("/") else path_part
            target = (
                (ROOT / "index.html")
                if rel_path == ""
                else ((ROOT / rel_path) if path_part.startswith("/") else (html_path.parent / rel_path))
            )
            if not target.exists():
                errors.append(f"{html_path.name}: missing {kind} target {ref}")
            elif frag and target in pages and frag not in pages[target].ids:
                errors.append(f"{html_path.name}: broken anchor {ref}")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print("OK: collet-dev.github.io static validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
