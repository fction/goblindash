"""Export the dashboard sprite, individual SVGs and the downloadable icon pack."""

from copy import deepcopy
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "artwork" / "icons" / "source"
ASSETS = ROOT / "assets"
SVG_NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVG_NS)

# Stroke widths are measured in the 24-unit viewBox. The compact controls
# run at 14–20 CSS pixels. The card arrow is the primary action on a card.
OPTICAL_STROKES = {
    "card-deck": 2.125,
    "overview": 2.125,
    "top-up": 2.125,
    "security": 2.125,
    "help": 2.125,
    "verification": 2.25,
    "close": 2.25,
    "declined": 2.25,
    "chevron": 2.5,
    "check": 2.5,
    "card-details": 3,
}


def svg_tag(name):
    return f"{{{SVG_NS}}}{name}"


def svg_bytes(element):
    ET.indent(element, space="  ")
    return ET.tostring(element, encoding="utf-8") + b"\n"


def export():
    icons = ASSETS / "icons"
    icons.mkdir(exist_ok=True)
    sprite = ET.Element(svg_tag("svg"))
    with ZipFile(ROOT / "goblin-icons.zip", "w", compression=ZIP_DEFLATED) as archive:
        for source in sorted(SOURCES.glob("*.svg")):
            master = ET.parse(source).getroot()
            attrs = {
                "viewBox": master.attrib["viewBox"],
                "fill": "none",
                "stroke": "currentColor",
                "stroke-width": str(OPTICAL_STROKES.get(source.stem, 2)),
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "shape-rendering": "geometricPrecision",
            }
            symbol = ET.SubElement(sprite, svg_tag("symbol"), {"id": source.stem, **attrs})
            symbol.extend(deepcopy(shape) for shape in master)
            standalone = ET.Element(svg_tag("svg"), {"width": "24", "height": "24", **attrs})
            standalone.extend(master)
            drawing = svg_bytes(standalone)
            (icons / source.name).write_bytes(drawing)
            archive.writestr(source.name, drawing)
    (ASSETS / "glyphs.svg").write_bytes(svg_bytes(sprite))


if __name__ == "__main__":
    export()
