"""Orthographic line engravings of tubular knots for the home page.

Only regenerate the three static plates when their design changes.
Run from the repository root with NumPy and SciPy installed. The site
serves static SVG. Add --font path/to/serif-g.ttf to rebuild the title
subset using fontTools and Brotli. The source and OFL for Noto Serif SC
are listed in static/notebook/anima/type/SOURCES.md (Anima Song).
"""

import argparse
import gzip
import json
from hashlib import sha256
from math import pi
from pathlib import Path

import numpy as np
from scipy.spatial import cKDTree

OUT = Path("static/notebook/frontispiece")
TAU = pi * 2


def rotate(points, x, y, z):
    mat = np.eye(3)
    for i, degrees in enumerate((x, y, z)):
        a = np.deg2rad(degrees)
        c, s = np.cos(a), np.sin(a)
        r = np.roll(np.roll([[1, 0, 0], [0, c, -s], [0, s, c]], i, axis=0), i, axis=1)
        mat = r @ mat
    return points @ mat.T


def knot(name, t):
    c, s = np.cos, np.sin
    if name == "trefoil":
        return [
            np.column_stack(
                (s(t) + 2 * s(2 * t), c(t) - 2 * c(2 * t), -1.16 * s(3 * t))
            )
        ]
    if name == "figure-eight":
        return [
            np.column_stack(
                ((2 + c(2 * t)) * c(3 * t), (2 + c(2 * t)) * s(3 * t), 1.12 * s(4 * t))
            )
        ]
    if name != "hopf":
        raise ValueError(name)
    return [
        np.column_stack((1.69 * c(t) - 0.85, 1.69 * s(t), t * 0)),
        np.column_stack((1.69 * c(t) + 0.85, t * 0, 1.69 * s(t))),
    ]


def unit(p):
    return p / np.linalg.norm(p, axis=-1, keepdims=True)


def frame(path):
    # A moving normal tangent to the page, and the normal towards the viewer.
    tangent = unit(np.roll(path, -1, 0) - np.roll(path, 1, 0))
    side = unit(np.cross([0, 0, 1], tangent))
    toward = np.cross(tangent, side)
    return side, toward


def split_visible(points, visible):
    spans = np.flatnonzero(np.diff(np.r_[False, visible, False]))
    for i, j in spans.reshape((-1, 2)):
        if j > i + 1:
            yield points[i:j, :2]


def cubic(p, tol=0.105):
    # Fit cubic Bezier segments to projected curves in screen space.
    if len(p) < 6:
        return [("L", p[-1:])]
    i, j = int(len(p) / 3), int(2 * len(p) / 3)
    a, b = p[0], p[-1]
    t = np.linspace(0, 1, len(p))[:, None]
    v = 1 - t
    m = np.hstack([3 * v * v * t, 3 * v * t * t])
    base = (v**3) * a + (t**3) * b
    inner = np.linalg.solve(m[[i, j]], p[[i, j]] - base[[i, j]])
    error = np.sum((base + m @ inner - p) ** 2, axis=1)
    if error.max() <= tol**2:
        return [("C", np.vstack([inner, b]))]
    h = len(p) // 2
    return cubic(p[: h + 1], tol) + cubic(p[h:], tol)


def encode(p):
    def fmt(q):
        return " ".join(map(str, np.rint(q * 10).astype(int).ravel())).replace(
            " -", "-"
        )

    start = np.rint(p[0] * 10) / 10
    out = "M" + fmt(start)
    prev = None
    for op, ctrl in cubic(p):
        digits = fmt(ctrl - start)
        out += (op.lower() if prev != op else " ") + digits
        prev = op
        start = np.rint(start * 10) / 10 + np.rint((ctrl[-1] - start) * 10) / 10
    return out.replace(" -", "-")


def plate(name, angles, radius, ribs=118, lanes=21):
    grid = np.linspace(0, TAU, 3200, endpoint=False)
    curves = [rotate(c, *angles) for c in knot(name, grid)]
    points = np.concatenate(curves)
    lo, hi = points.min(0), points.max(0)
    scale = np.min(np.array([418, 284]) / (hi - lo + 2 * radius)[:2])
    curves = [(p - (lo + hi) / 2) * scale + [240, 162, 0] for p in curves]
    r = radius * scale
    centres = np.concatenate(curves)[::4]
    tree = cKDTree(centres[:, :2])

    def visible(p):
        # The tube is the envelope of a line of balls. A point is hidden
        # where a ball further forward intersects the same viewing ray.
        xy = p[:, :2]
        near = tree.query_ball_point(xy, r - 0.02, return_sorted=False)
        lengths = np.array([len(a) for a in near])
        right = np.concatenate(near).astype(int)
        left = np.repeat(np.arange(len(xy)), lengths)
        delta = centres[right] - p[left]
        dist = np.sum(delta[:, :2] ** 2, axis=1) + np.minimum(0, delta[:, 2]) ** 2
        return ~np.bincount(left[dist < (r - 0.045) ** 2], minlength=len(xy)).astype(
            bool
        )

    strokes = {}

    def add(p, weight, alpha, ok=None):
        ok = visible(p) if ok is None else ok
        group = strokes.setdefault((weight, alpha), [])
        for seg in split_visible(p, ok):
            group.append(encode(seg))

    def shade(p, normal, vis):
        # Denser hatching away from light on the upper left.
        shadow = 0.5 - 0.5 * (normal @ np.array([-0.38, -0.73, 0.56]))
        bands = [
            (0, 0.19, 0.35, 0.63),
            (0.19, 0.39, 0.57, 0.86),
            (0.39, 0.57, 0.93, 0.95),
            (0.57, 1.01, 1.43, 1),
        ]
        for low, high, w, a in bands:
            draw = (shadow >= low) & (shadow < high)
            draw[1:] |= draw[:-1].copy()
            add(p, w, a, vis & draw)

    for c in curves:
        n, b = frame(c)

        # Meridians cut each tube in front-facing semicircles.
        indices = np.linspace(0, len(grid), ribs, endpoint=False, dtype=int)
        u = np.linspace(-pi / 2, pi / 2, 99)[None, :, None]
        q = c[indices, None, :] + r * (
            n[indices, None, :] * np.sin(u) + b[indices, None, :] * np.cos(u)
        )
        vis = visible(q.reshape((-1, 3))).reshape(q.shape[:2])
        for j, arc in enumerate(q):
            add(arc, 0.79 if j % 4 == 0 else 0.47, 0.9 if j % 4 == 0 else 0.67, vis[j])
        for j, u in enumerate(np.linspace(-pi / 2, pi / 2, lanes)):
            q = c + r * (n * np.sin(u) + b * np.cos(u))
            if j == 0 or j == lanes - 1:
                add(np.vstack([q, q[:1]]), 1.1, 1)
            else:
                p = np.vstack([q, q[:1]])
                normals = (q - c) / r
                shade(p, np.vstack([normals, normals[:1]]), visible(p))

    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4800 3240" fill="none" stroke="#184e40" stroke-linecap="round" stroke-linejoin="round">'
    ]

    def line(x, y):
        p = np.column_stack((x, y, np.full_like(x, -1000.0)))
        return "".join(encode(seg) for seg in split_visible(p, visible(p)))

    # Fine construction lines stay behind the engraved surface.
    t = np.linspace(0, TAU, 1350)
    s = np.linspace(-1, 1, 1400)

    def guide(d, dash="", color="#184e40", weight=6, op=0.4):
        div = f' stroke-dasharray="{dash}"' if dash else ""
        parts.append(
            f'<path d="{d}"{div} stroke="{color}" stroke-width="{weight}" opacity="{op:g}"/>'
        )

    def ellipse(rx, ry, tilt):
        a = np.deg2rad(tilt)
        return line(
            240 + rx * np.cos(t) * np.cos(a) - ry * np.sin(t) * np.sin(a),
            162 + rx * np.cos(t) * np.sin(a) + ry * np.sin(t) * np.cos(a),
        )

    def marks(points, r=27):
        parts.append(
            '<g stroke="none" fill="#a83c26">'
            + "".join(
                f'<circle cx="{x * 10:.0f}" cy="{y * 10:.0f}" r="{r}"/>'
                for x, y in points
            )
            + "</g>"
        )

    guide(ellipse(151, 151, 0), "9 28", op=0.68)
    guide(line(240 + 225 * s, 162 - 225 * s * np.tan(np.deg2rad(17))), op=0.5)
    guide(line(240 + s * 0, 162 + 160 * s), "26 36", op=0.44)
    guide(ellipse(217, 66, -17), op=0.43)
    tilt = np.deg2rad(-17)
    marks([(240 + r * np.cos(tilt), 162 + r * np.sin(tilt)) for r in [-217, 217]])
    for (w, op), group in strokes.items():
        parts.append(
            f'<path stroke-width="{w * 10:g}" stroke-opacity="{op:g}" d="{"".join(group)}"/>'
        )
    parts.append("</svg>")
    raw = "\n".join(parts)
    target = OUT / (name + ".svg")
    target.write_text(raw + "\n", encoding="utf8", newline="\n")
    print(target, len(raw), len(gzip.compress(raw.encode())), "scale", round(scale, 1))


def title_font(source):
    from fontTools import subset
    from fontTools.ttLib import TTFont
    from fontTools.varLib.instancer import instantiateVariableFont

    if (
        sha256(source.read_bytes()).hexdigest()
        != "050080d9255a86808f2945bffac582b31ef32bc36411ce29563b4961670c66f9"
    ):
        raise ValueError(
            "Expected the Noto Serif SC 2.003-H1 source used by Anima Song"
        )
    chars = "刘欧红糖数学讲义投资田野笔记与"
    font = TTFont(source, recalcTimestamp=False)
    options = subset.Options()
    options.hinting = False
    options.layout_features = []
    options.name_IDs += [13, 14]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text=chars)
    subsetter.subset(font)
    font = instantiateVariableFont(font, {"wght": 680}, inplace=True)
    for row in font["name"].names:
        if row.nameID in (1, 4, 6, 16):
            row.string = "OuFolio".encode(row.getEncoding())
    font.flavor = "woff2"
    font.save(OUT / "title.woff2")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--font", type=Path, help="Noto Serif SC variable TTF")
    args = parser.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    if args.font:
        title_font(args.font)
    source = Path(__file__).resolve().parents[1] / "data/home/knots.json"
    for spec in json.loads(source.read_text(encoding="utf8")):
        plate(spec["file"], spec["angles"], spec["radius"], spec["ribs"], spec["lanes"])
