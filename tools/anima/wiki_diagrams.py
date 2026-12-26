"""Batch-compile Wiki commutative diagrams (tikz-cd) and schematics (TikZ) to cropped vector SVGs."""
import argparse
import hashlib
import os
import re
import subprocess
import sys
from pathlib import Path

import fitz

here = Path(__file__).resolve().parent
repo = here.parents[1]
sys.path.insert(0, str(here / "books"))
import wiki_source
from diagrams import prepare

out_dir = repo / "static/notebook/anima/wiki-figures"
cache_root = Path(os.environ.get("ANIMA_BUILD", str(repo / "tmp" / "anima-wiki-art")))


def safeid(tex: str) -> str:
    return hashlib.sha256(tex.encode("utf-8")).hexdigest()[:14]


def wrap_snippet(tex: str) -> str:
    t = tex.strip()
    t = t.replace(r"\mathbb{1}", r"\One").replace(r"\mathbb{\Delta}", r"\bDelta")
    if t.startswith(r"\begin{tikzcd}") and not t.startswith("$"):
        t = r"$\displaystyle " + t + "$"
    elif r"\begin{tikzcd}" in t and r"\begin{tikzpicture}" not in t and not t.startswith("$"):
        t = r"$\displaystyle " + t + "$"
    return re.sub(r"\n\s*\n", "\n", t)


def parse_diagram_files(articles=None):
    """Yield pictures in the order in which the author placed them in the text."""
    if articles is None:
        articles = wiki_source.load()
    for doc in articles:
        for slot, labels, tex in doc.figures:
            for lang, localized in tex.items():
                stripped = re.sub(r"\\\\|\\\$", "", localized)
                assert stripped.count("$") % 2 == 0, f"Unbalanced $ in {doc.path} {slot} ({lang})"
            yield doc.slug, slot, labels, tex, doc.path.name


def compile_all(again: bool = False, articles=None):
    records = list(parse_diagram_files(articles))
    work = {}
    for slug, slot, _labels, tex, fname in records:
        for lang, lt in tex.items():
            snip = wrap_snippet(lt)
            kid = safeid(snip)
            svg_path = out_dir / f"w-{kid}.svg"
            if again or not svg_path.exists():
                work[kid] = (slug, slot, lang, fname, snip)

    if not work:
        print(f"All {len(records)} wiki diagram records up to date ({out_dir}).")
        return records

    cache_root.mkdir(parents=True, exist_ok=True)
    pre = prepare(0, cache_root)
    # Add extra TikZ libraries useful for geometric/topological schematics
    pre = pre.replace(
        r"\begin{document}",
        r"\usetikzlibrary{backgrounds,fit,shapes.geometric,angles,quotes}" + "\n" + r"\begin{document}",
    )
    body = [pre]
    ordered = list(work.items())
    for i, (kid, (slug, slot, lang, fname, snip)) in enumerate(ordered):
        body.append(
            f"\\typeout{{WIKI ART {i+1}/{len(ordered)} {slug} {kid}}}\n"
            r"\begingroup\thispagestyle{empty}\null\vfill\begin{lrbox}{\animaart}"
            + snip
            + r"\end{lrbox}\noindent\makebox[\linewidth][c]{\usebox{\animaart}}\par\vfill\null\endgroup\clearpage"
        )
    body.append(r"\end{document}")
    (cache_root / "wiki_art.tex").write_text("\n".join(body), encoding="utf-8")

    with (cache_root / "wiki_tex.log").open("wb") as logf:
        proc = subprocess.run(
            ["xelatex", "-interaction=nonstopmode", "-no-shell-escape", "-halt-on-error", "wiki_art.tex"],
            cwd=cache_root,
            stdout=logf,
            stderr=logf,
        )
    if proc.returncode:
        log_tail = (cache_root / "wiki_tex.log").read_text(encoding="utf-8", errors="replace")[-2200:]
        print(log_tail)
        raise SystemExit(proc.returncode)

    out_dir.mkdir(parents=True, exist_ok=True)
    with fitz.open(cache_root / "wiki_art.pdf") as pdf:
        assert len(pdf) == len(ordered), (len(pdf), len(ordered))
        for page, (kid, (slug, slot, lang, fname, snip)) in zip(pdf, ordered):
            rect = fitz.Rect()
            for tp, box in page.get_bboxlog():
                if tp != "ignore-text":
                    rect |= fitz.Rect(box)
            rect = rect + (-3.5, -3.5, 3.5, 3.5)
            if rect.is_empty or rect.width > 560 or rect.height > 680:
                print(f"Warning: check diagram geometry {slug} ({fname}): {rect}")
            page.set_cropbox(rect & page.rect)
            svg = page.get_svg_image(text_as_path=True)
            assert "<script" not in svg, slug
            # Match warm paper background on knockout strokes/fills so light & dark invert seamlessly
            svg = re.sub(r"#ffffff\b", "#faf7f1", svg, flags=re.I)
            (out_dir / f"w-{kid}.svg").write_text(svg, encoding="utf-8", newline="\n")

    print(f"Compiled {len(ordered)} new SVG(s) across {len(records)} wiki diagram records.")
    return records


def load_for_library(entries: dict, records):
    """Attach compiled diagram metadata to entries dict and return caption pairs for math typesetting."""
    captions = []
    for entry in entries.values():
        entry["diagrams"] = {}
    for slug, slot, labels, tex, fname in records:
        entry = entries[slug]
        if slot == "0":
            assert all(entry["body"][0].values()), f"{slug} has no introduction for this diagram"
        if slot == "characterization":
            assert slot in entry, f"{slug} has no characterization for this diagram"
        if slot.startswith("extra-"):
            idx = int(slot.split("-")[1])
            assert idx <= len(entry["extra"]), f"{slug} has {len(entry['extra'])} supplements, got {slot}"
        urls, widths, heights, texes = {}, {}, {}, {}
        for lang in ("zh", "en"):
            lt = tex[lang]
            snip = wrap_snippet(lt)
            kid = safeid(snip)
            svg_file = out_dir / f"w-{kid}.svg"
            assert svg_file.exists(), f"Missing compiled SVG {svg_file.name} for {slug} ({fname}); run wiki_diagrams.py"
            head = svg_file.read_text(encoding="utf-8")[:360]
            w = float(re.search(r'\bwidth="(\d+(?:\.\d+)?)', head)[1])
            h = float(re.search(r'\bheight="(\d+(?:\.\d+)?)', head)[1])
            urls[lang] = f"/notebook/anima/wiki-figures/w-{kid}.svg"
            widths[lang] = round(w, 2)
            heights[lang] = round(h, 2)
            texes[lang] = lt
        rec = {"svg": urls, "w": widths, "h": heights, "tex": texes, **labels}
        if "caption" in labels:
            captions.append(labels["caption"])
        entry["diagrams"].setdefault(slot, []).append(rec)
    return captions


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--again", action="store_true", help="Recompile all diagrams ignoring cache.")
    compile_all(ap.parse_args().again)
