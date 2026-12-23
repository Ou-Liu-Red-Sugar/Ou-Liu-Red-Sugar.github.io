"""Build the two blackboard symbols used by the Chinese TeX manuscripts.

Run with TeX Live, fonttools and brotli. No TeX installation is needed on Pages.
"""
from hashlib import sha256
from pathlib import Path
from subprocess import check_output

from fontTools import t1Lib
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.ttLib import TTFont


folder = Path(__file__).resolve().parents[2] / "static/notebook/anima/type"
sources = [
    ("bbold10.pfb", "685e3dced692226acc560891ca75172b219b178b5d9ad2883f8c08caf174ba39", 1, "Delta", 0x0394),
    ("dsrom10.pfb", "103378762242b3b83a318ea6140f0570e2f2e2d87a0edfa42a69fe0d79badcc9", 49, "one", 0x1D7D9),
]


def build():
    # Delta has no double-struck Unicode scalar. The reader selects this
    # face only on explicit blackboard tokens, never on plain Greek letters.
    postscript = "AnimaBlackboard-Regular"
    metrics = {".notdef": (500, 0)}
    outlines = {".notdef": T2CharStringPen(500, None).getCharString()}
    cmap = {}
    for name, checksum, slot, source, codepoint in sources:
        file = Path(check_output(["kpsewhich", name], text=True).strip())
        if sha256(file.read_bytes()).hexdigest() != checksum:
            raise ValueError(f"Check the changed TeX font before repacking {name}")
        font = t1Lib.T1Font(str(file))
        assert font["Encoding"][slot] == source
        assert font["FontMatrix"] == [0.001, 0, 0, 0.001, 0, 0]
        pool = font.getGlyphSet()
        glyph = pool[source]
        bounds = BoundsPen(pool)
        glyph.draw(bounds)
        width = round(glyph.width)
        pen = T2CharStringPen(width, pool)
        glyph.draw(pen)
        outlines[source] = pen.getCharString()
        metrics[source] = (width, round(bounds.bounds[0]))
        cmap[codepoint] = source

    # MathJax 4 CHTML uses bold capital Delta as its fallback for the
    # double-struck variant. Only that explicit variant uses this face.
    cmap[0x1D6AB] = cmap[0x0394]

    builder = FontBuilder(1000, isTTF=False)
    builder.setupGlyphOrder(list(metrics))
    builder.setupCharacterMap(cmap)
    notice = "BBOLD Type 1, Copyright 2007 TeX Users Group. Doublestroke V1.111, Olaf Kummer."
    builder.setupNameTable({
        "familyName": "Anima Blackboard", "styleName": "Regular",
        "fullName": "Anima Blackboard Regular", "psName": postscript,
        "uniqueFontIdentifier": "Anima Blackboard Regular v1.000",
        "copyright": notice, "version": "Version 1.000",
    })
    builder.setupCFF(postscript, {"FullName": "Anima Blackboard Regular",
                     "FamilyName": "Anima Blackboard", "Notice": notice}, outlines, {})
    builder.setupHorizontalMetrics(metrics)
    # Keep the line box compatible with the adjacent STIX Two Math symbols.
    builder.setupHorizontalHeader(ascent=762, descent=-238)
    builder.setupOS2(sTypoAscender=762, sTypoDescender=-238, usWinAscent=762,
                     usWinDescent=238, sCapHeight=683, sxHeight=479)
    builder.setupPost()
    builder.font["head"].created = builder.font["head"].modified = 3700000000
    builder.font.recalcTimestamp = False
    builder.font.flavor = "woff2"
    dest = folder / "blackboard.woff2"
    builder.save(dest)
    with TTFont(dest) as saved:
        assert saved.getBestCmap() == cmap
        print(dest.name, dest.stat().st_size, saved.getBestCmap())


if __name__ == "__main__":
    build()
