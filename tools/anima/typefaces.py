"""Regenerate the four self-hosted OFL webfonts after a vocabulary change.

python -m pip install fonttools brotli
python tools/anima/typefaces.py path/to/sources
Source names, URLs, releases and licenses are in static/notebook/anima/type/.
No network access, font installation or font tools are needed on Pages.
"""
from hashlib import sha256
from pathlib import Path
import argparse
import re
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont

base = Path(__file__).resolve().parents[2]
folder = base / "static/notebook/anima/type"
fonts = {
    # input filename, SHA256, output family, partial variable axis
    "sans-g.ttf": ("a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da", "Sans", (400, 650)),
    "serif-g.ttf": ("050080d9255a86808f2945bffac582b31ef32bc36411ce29563b4961670c66f9", "Song", (400, 650)),
    "wenkai-g.ttf": ("f4b8a34d1f838fe411540cb7c97b1c384ac9738a876c4104500bc42508b2312a", "Kai", None),
    "stix-g.ttf": ("e8ececec9092ad9259355beba48de49e0729d4ffd0cd13ec9b08de38ba5d82bd", "Math", None),
}

def used():
    globs = (
        'assets/anima/zh.html', 'assets/anima/books/*.html', 'layouts/anima/*.html', 'data/anima/*.json',
        'tools/anima/wiki/*/*.md', 'content-zh/wiki/_index.md',
        'layouts/partials/wiki/**/*.html', 'data/wiki_notice.json',
        'assets/js/wiki-*.js', 'static/notebook/wiki-discussions.js',
        'layouts/wiki/*.html', 'layouts/notes/anima*.html', 'layouts/notes/series.html', 'layouts/partials/home/math-shelf.html',
        'layouts/partials/notebook/*.html', 'content-zh/notes/jihe-shengxiang.md',
        'static/notebook/anima*.js', 'static/notebook/geometry*.js', 'static/notebook/math-library.js',
    )
    characters = set("、。《》「」『』〈〉。…？！：“”‘’·，（）／；宋黑楷体字字号默认屏幕自动适合宽度小标准大恢复")
    for glob in globs:
        for path in base.glob(glob):
            source = path.read_text(encoding="utf8")
            characters.update(re.findall(r"[\u3000-\u303f\u3400-\u9fff\uff01-\uff60]", source))
    return {ord(c) for c in characters}

def build(src, name, axis, charset):
    font = TTFont(src, recalcTimestamp=False)
    if name != "Math":
        missing = charset - set(font.getBestCmap())
        if missing:
            print("System fallback for", ''.join(map(chr, sorted(missing))))
        opts = subset.Options()
        opts.name_IDs = ["*"]
        opts.name_languages = ["*"]
        opts.hinting = False
        # Preserve CJK punctuation but leave Latin prose and formulae to their own fonts.
        opts.layout_features = []
        builder = subset.Subsetter(options=opts)
        builder.populate(unicodes=charset)
        builder.subset(font)
        if axis:
            instantiateVariableFont(font, {"wght":axis}, inplace=True)
    names = font['name']
    family = "Anima " + name
    # Derived web subsets use new family names. Retain upstream copyright,
    # trademark, author, version, license and license URL records.
    labels = {1:family, 2:"Regular", 3:family+" Web", 4:family,
              6:family.replace(" ","")+"-Web", 16:family, 17:"Regular",25:"Anima"+name}
    names.names[:] = [n for n in names.names if n.nameID not in labels]
    for key, val in labels.items():
        names.setName(val, key, 3, 1, 0x409)
    font.flavor = "woff2"
    dst = folder / (name.lower()+'.woff2')
    font.save(dst)
    check = TTFont(dst)
    if name == 'Math':
        assert 'MATH' in check and 0x1D465 in check.getBestCmap()
    else:
        assert ord("象") in check.getBestCmap()
    print(dst.name, len(check.getBestCmap()), 'characters,', dst.stat().st_size, 'bytes',flush=True)

if __name__=="__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("source", type=Path)
    args = ap.parse_args()
    folder.mkdir(parents=True,exist_ok=True)
    chars = used()
    for filename,(digest, label, weights) in fonts.items():
        path = args.source/filename
        if sha256(path.read_bytes()).hexdigest()!=digest:
            raise SystemExit(f"Different upstream file: verify release and license of {filename}")
        build(path, label, weights, chars)
