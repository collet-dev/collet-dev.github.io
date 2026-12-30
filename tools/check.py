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

    required = ["index.html", "404.html", "favicon.svg", ".nojekyll", "assets/tokens.css", "assets/app.js", "assets/collet-mark.svg"]
    for rel in required:
        if not (ROOT / rel).exists():
            errors.append(f"Missing required file: {rel}")

    for svg_path in ROOT.rglob("*.svg"):
        try:
            ET.parse(svg_path)
        except ET.ParseError as exc:
            errors.append(f"Malformed SVG {svg_path.relative_to(ROOT)}: {exc}")

    for html_path in sorted(ROOT.glob("*.html")):
        inspector = PageInspector()
        inspector.feed(html_path.read_text(encoding="utf-8"))
        for kind, ref in inspector.refs:
            if ref.startswith(("http://", "https://", "mailto:")):
                continue
            if ref.startswith("#"):
                anchor = ref[1:]
                if anchor and anchor not in inspector.ids:
                    errors.append(f"{html_path.name}: broken anchor #{anchor}")
                continue
            target = (ROOT / ref.lstrip("/")) if ref.startswith("/") else (html_path.parent / ref)
            if not target.exists():
                errors.append(f"{html_path.name}: missing {kind} target {ref}")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print("OK: collet-dev.github.io static validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
