#!/usr/bin/env python3
"""Check the optional brand-ui day/night SVG icon layout. Python 3.9+."""
import argparse
import json
import math
from pathlib import Path
import re
from xml.etree import ElementTree as ET


def inspect_icon(path):
    svg = ET.parse(path).getroot()
    if svg.tag != "{http://www.w3.org/2000/svg}svg":
        raise ValueError("expected an SVG with its XML namespace")
    box = tuple(map(float, svg.get("viewBox", "").replace(",", " ").split()))
    if (len(box) != 4 or not all(map(math.isfinite, box)) or
            box[2] <= 0 or box[3] <= 0):
        raise ValueError("invalid viewBox")
    shapes = {"circle", "ellipse", "line", "path", "polygon", "polyline", "rect", "use"}
    if not any(node.tag.split("}")[-1] in shapes for node in svg.iter()):
        raise ValueError("no vector geometry")
    return box


def check(root):
    rows = json.loads((root / "index.json").read_text(encoding="utf-8-sig"))
    if not isinstance(rows, list) or not rows:
        raise ValueError("index.json must contain a non-empty array")
    seen = set()
    errors = []
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("expected an object per icon")
        key, name = row.get("id"), row.get("name")
        if not isinstance(key, str) or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", key):
            raise ValueError(f"invalid icon id {key!r}")
        if key in seen or not isinstance(name, str) or not name.strip():
            raise ValueError(f"duplicate id or missing name for {key}")
        seen.add(key)
        boxes = set()
        for theme in ("day", "night"):
            for state in ("off", "on"):
                path = root / theme / f"{key}-{state}.svg"
                try:
                    if not path.resolve().is_relative_to(root):
                        raise ValueError("outside icon directory")
                    boxes.add(inspect_icon(path))
                except (OSError, ET.ParseError, ValueError) as error:
                    errors.append(f"{path.relative_to(root)}: {error}")
        if len(boxes) > 1:
            errors.append(f"{key}: inconsistent viewBox across variants")
    if errors:
        raise ValueError("\n".join(errors))
    return len(seen)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("icons", type=Path)
    args = parser.parse_args()
    try:
        count = check(args.icons.resolve())
    except (OSError, ValueError) as error:
        parser.error(str(error))
    print(f"{count} icons, {count * 4} SVG variants checked")


if __name__ == "__main__":
    main()
