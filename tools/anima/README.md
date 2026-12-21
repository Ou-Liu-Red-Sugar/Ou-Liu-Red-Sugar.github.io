# The Anima of Geometry

The two Chinese PDFs determine the mathematics, the numbering and the page
links for both languages. A Tag names a particular passage. The Tag index
covers both books. The Chinese edition contains both books. The bilingual
annotated reader at `read/` remains available for its original selection.
Wiki articles have their own slugs and may refer to several Tags.

## Building the site

Hugo consumes the checked-in `assets/anima/books/*.html`, the annotated
`assets/anima/{zh,en}.html` and `data/anima/{books,index,tags,terms}.json`. The language-specific Wiki content
adapters create the routes. GitHub Pages needs neither the book sources
nor a running math renderer. Keep generated files in the same commit as
changes to their inputs.

From the repository root, with PaperMod checked out and Hugo Extended
0.152.2 installed, build into a fresh directory. For the site-wide checks,
follow [the Pages workflow](../../.github/workflows/hugo.yaml).

```sh
hugo --minify --destination /path/to/preview --noBuildLock
python -B tools/anima/books/check.py /path/to/preview
node tools/anima/test_books.cjs /path/to/preview
node tools/anima/test_books.cjs /path/to/preview --webkit
node tools/anima/test_proof_views.cjs /path/to/preview
node tools/anima/test_proof_views.cjs /path/to/preview --tags --webkit
node tools/anima/test_book_layout.cjs /path/to/preview
node tools/anima/test_book_layout.cjs /path/to/preview --webkit
node tools/anima/test_inverse.cjs /path/to/preview
node tools/anima/test_geometry.cjs /path/to/preview
node tools/anima/test_charts.cjs /path/to/preview
node tools/anima/test_labels.cjs /path/to/preview
node tools/anima/test_reader.cjs /path/to/preview
node tools/anima/test_navigation.cjs /path/to/preview
node tools/anima/test_library.cjs /path/to/preview --all-widths
```

The browser checks use `playwright-core` (tested with 1.62.1), a local
Chrome or Chromium binary, and the matching Playwright WebKit build.
Set `CHROME_PATH` and `PLAYWRIGHT_BROWSERS_PATH` if necessary. The layout
test accepts `WIDTHS=320,375,393,695,1280` and an optional output path in
`ANIMA_LOG`. The scripts serve
the compiled files by intercepting requests in isolated browser contexts.
Clipboard writes go to the fixture. They cover entry and step exports,
reference panels, exercises, diagram states, reading positions, the two
albums, bilingual links and Wiki exports. Use a fresh browser to judge
legibility and mathematical content separately.

## Updating the books

1. Set `MATHWRITING` to the root of the compiled Mathwriting checkout.
   The default is `F:/Mathwriting`. The compiler reads `AG-zh/AG-zh.pdf`
   and `Motivic-zh/main.pdf`, the two `main.tex` files, chapter TeX and
   matching auxiliary files, and the two terminology lists. The PDFs must
   match `static/papers/notes/{AG-zh,Motivic-zh}.pdf` byte for byte.
2. Use Python with lxml, Pillow, and PyMuPDF (tested with 1.27.2.3) and Node with KaTeX
   (tested with 0.19.1). If KaTeX is outside Node's lookup path, set
   `KATEX` to the absolute path of the installed `katex` package directory.
3. Run `python -B tools/anima/build.py` with Python assertions enabled.
   This checks registered source locations, paired language records and
   citations, then compiles formulas to MathML with TeX annotations.
   The optional `--preview` flag permits incomplete Wiki entries during
   local editing. Run the full command before publishing.
4. For new or updated TeX figures, run `python -B tools/anima/books/diagrams.py 1`
   and `python -B tools/anima/books/diagrams.py 2`. Pass `--again` after
   changing the LaTeX preamble or fonts. Run `python -B tools/anima/books/roadmap.py`
   for the two layouts in `books/unstable.tex`. Their links are measured
   in the compiled PDF. The script checks for overlapping hit areas.
   These steps use XeLaTeX with the fonts and packages of the books.
5. Run `python -B tools/anima/books/publish.py --refresh`. This rebuilds
   the chapter pages and Tag index, applies the [recorded HTML edits](../../docs/anima-pdf-sync.md),
   compiles native MathML and aligns the proof variants in the earlier reader.
   Use a separate `ANIMA_BUILD` directory for temporary files if desired.
   The build reads the Mathwriting checkout without changing it.
6. When the Chinese character set changes, regenerate the local WOFF2
   files with `python -B tools/anima/typefaces.py /path/to/source-fonts`.
   This step requires FontTools and Brotli. [Font sources and licenses](../../static/notebook/anima/type/SOURCES.md)
   give the expected filenames. The script checks the input hashes.
7. Build the site and run the browser checks. Open changed PDF page links,
   particularly entries adjacent to page breaks. For the small figures
   in the books, check the album's page references as well.

## Chinese reading pages

Each volume opens at its contents. Chapter introductions end with a
local outline. Section routes, Tag permalinks and paragraph anchors
have distinct roles. Keep the former first-section anchors reachable
when a chapter is split. Use the compiled link check after moving text.

`books/wording.tsv` contains exact TeX edits and paragraph breaks for
later transfer to the manuscripts. Each original clause must still
match. The default proof always comes from the source. The original ten
annotated readings use `books/readings_i.py` and `books/briefs.py`. Other
proofs are in `books/arguments/*.txt`, grouped by volume and chapter.

Each record begins with its Tag. Append `-2` for a second proof of the
same statement. Use `!` after the key when the book is already concise.
Readers then see just the original and its graph. A blank line ends the
record. Each `label｜explanation` supplies a graph target. The explanations
in order also form the short proof when enabled.

* For a chain, give each inference a line. Prefix the second branch
  of a pair with `+`. Two consecutive pairs connect in parallel. A single
  node following a pair takes both as inputs.
* For individually labelled implications, write each label as
  `premise→reason→conclusion` or `condition⇄reason⇄criterion`.
* Write inline TeX between dollar signs. In an explanation, `[GUTH]` links
  to a Tag and `[GUTH|text]` supplies custom link text. Use `¶` for a
  paragraph break within a step, `=` to share the preceding explanation,
  or, in a graph-only record, `@2-3` to quote source blocks 2 through 3.
  Check those positions when the manuscript changes.

Run `books/check.py` on the build to compare the chapter and Tag versions.
`test_proof_views.cjs` checks every switch and node, measures the short
versions against their originals, and exercises Copy for Agent with
`--tags`. Use `BOOK_KEYS=i-1,ii-2` to restrict a local run. Review the
mathematical content of the graph and the continuous proof together.

## Stable references

`registry.tsv` binds each Tag to a volume and source key. If an author
renames a label, realign its key in the registry while retaining the Tag.
Only after reviewing added passages, run
`python -B tools/anima/catalog.py --register` and review the diff. Never
recycle a published Tag. Use physical PDF pages for links and printed
folios in the prose.

`tags.json` selects the bilingual annotated readings. `edition.py`, the HTML fragments
and the English passages supply its two languages. Write paired text as
`«中文¦English»`. Keep shared markup and formulas outside the pair when
they are identical. A plain `[[G2RX]]` opens the statement. A citation
such as `[[G2RX@line]]` or `[[G2RX@point|«相容基点¦compatible basepoints»]]`
selects a specific use. Its `<template data-use="line" data-target="G2RX">`
or corresponding named template explains how the hypotheses are met and
which conclusion is used here. The compiler keeps the cited statement
available below the explanation.

## Wiki entries

* Each row in `senses.tsv` has a slug, Chinese title, English title,
  glossary keys separated by `|`, and optionally additional Tags separated
  by spaces. Use parentheses to distinguish senses. Multiple source keys
  may name one sense.
* In `wiki/<field>.txt`, begin a record with `@ slug related-slug ...`.
  The next five lines each use `Chinese¦English` and give the motivation,
  definition, example, properties and relationship to other concepts.
  Use `$...$` for inline mathematics and `$$...$$` for displays.
* In `supplements/*.txt`, put the slug after `@ `, followed by the paired
  title and the paired paragraphs of a calculation. A collapsed calculation
  remains available in Copy for Agent.
* In `uses.txt`, a header such as `@ G7QF compatible-basepoints 2` and
  one paired explanation create links in both directions. The optional
  final number is the proof step, counting from one. Check it whenever
  the proof is reorganized.
* A diagram has one home in `illustrations.txt`. A paired question makes
  it opt-in. Point to a specific state from `examples.txt` when another
  article needs the same example. The drawing modules, fonts, reader
  controls and export code are under `static/notebook/`.
