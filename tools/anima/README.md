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
2. Use Python 3.11+ with lxml, Pillow, and PyMuPDF (tested with 1.27.2.3) and Node with KaTeX
   (tested with 0.19.1). If KaTeX is outside Node's lookup path, set
   `KATEX` to the absolute path of the installed `katex` package directory.
3. Run `python -B tools/anima/build.py` with Python assertions enabled.
   This checks registered source locations, paired language records and
   citations, then compiles formulas to MathML with TeX annotations.
   Run the [Wiki checks](#checking-and-building) after editing an article.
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

Each bilingual article has one editable file in [wiki/](wiki/), grouped by
subject. The filename (without `.md`) is the slug used under both `/zh/wiki/`
and `/en/wiki/`. Moving an article between subjects keeps its URLs. Edit this
file for changes to either language, the search terms, sources, links, notes
or figures. The compiler reads these files directly. The JSON in `data/anima/`
and the pages in the Hugo destination are generated.

Examples in the source tree include [Thom space](wiki/motivic/thom-space.md),
[complete Segal anima](wiki/category/complete-segal-anima.md),
[σ-algebra and measurable space](wiki/measure/sigma-algebra-and-measurable-space.md),
[discounted cash flow](wiki/valuation/discounted-cash-flow.md) and
[going concern](wiki/financial-accounting/going-concern.md). The
[editorial guide](../../docs/wiki-style-guide.md) covers planning, references
and review. Keep review notes and superseded drafts outside `wiki/`.

### Which articles appear

[wiki-reviewed.txt](wiki-reviewed.txt) lists the articles available to readers.
Add the canonical slug once both editions have completed review. Remove the slug
to hide both editions while keeping their shared Markdown file. An existing
article's former URLs follow its canonical slug. An unlisted article has no
reader page, search result or Agent export. Links in prose keep their wording
and printed book indexes keep their original rows and page numbers.

After changing this list, rebuild with `python -B tools/anima/build.py` to
refresh the annotated reader as well as the Wiki indexes. Give Hugo an empty
destination so it cannot serve output left over from a previous selection.
The link check below also checks the set of generated pages and scans for
references to hidden articles. `wiki_source.py --find` still searches all
manuscripts available locally.

Before preparing a public checkout, run `python -B tools/anima/wiki_source.py --write-pending`
in the editorial checkout. Commit the Markdown files listed in the review register.
The generated `wiki-pending.json` stores only bilingual titles and printed
glossary keys for the other entries. This lets a clean checkout build the same
reader while the unfinished manuscripts stay local. A catalog record cannot
stand in for a missing reviewed file.

To proofread unlisted manuscripts, use an isolated copy of the site.
In that copy only, add `--include-drafts` to both `build.py` and the
`crosslinks.py --check` command. Keep that output separate from the reader
edition. The older `--preview` option also includes drafts, relaxes printed
glossary validation and skips the navigation rebuild. Reserve it for debugging
individual manuscripts in a separate copy.

### Public comments

Each Wiki page uses the site's GitHub Discussions integration. Open Feedback
for an article or the discussion button beside a heading for a section.
Select text and choose Annotate, or start a note and tap a paragraph, formula
or figure. Check the highlighted passage before posting. Comments and excerpts
are public, including those posted from a local preview. A link back to a
changed paragraph may lead to its section instead.

To review comments, use the read-only command below with an authenticated
GitHub CLI. Omit the author filter to include reader feedback. Check the
quoted text against the current manuscript before editing it.

```sh
python -B tools/anima/wiki_discussions.py --author "@me" --since 2026-12-26 --json
python -B tools/anima/test_wiki_discussions.py
node tools/anima/test_wiki_discussions.cjs /path/to/preview
node tools/anima/test_wiki_discussions.cjs /path/to/preview --webkit
```

### Editing an article

Use UTF-8. The `+++` header is TOML. Write the Chinese H1 and its whole article
first, then the English H1 and its article. The H1s set the two titles.
Paragraphs are separated by blank lines. A single newline can wrap a sentence
or a display. The two editions may use different sentences and paragraphs.
Use the section names below, in order.

| Chinese heading | English heading | Content |
| --- | --- | --- |
| Text after the H1 | Text after the H1 | Introduction. Mathematics entries may omit it. |
| `## 定义` | `## Definition` | First section for a concept |
| `## 陈述` | `## Statement` | Alternative first section for a theorem |
| `## 陈述与证明` | `## Statement and proof` | Alternative when the proof follows in the same section |
| `## 等价刻画` | `## Equivalent characterizations` | Optional for full mathematics entries |
| `## 例子` | `## Examples` | Examples |
| `## 性质` | `## Properties` | Properties |
| `## 关联` | `## Connections` | Connections |
| `## 补充` | `## Supplements` | Optional. Use a `###` heading per supplement. |
| `## 书中用法` | `## Uses in the book` | Optional. Use `### G7QF` or `### G7QF.2` for proof step 2. |

Choose one matching pair of first section headings. The existing
`#definition` link and the positions of figures stay the same for all three.
A stub has an introduction and the first section in each language. Within a
supplement, ordinary paragraphs can break independently. A standalone
`---` separates groups of paragraphs paired across languages. Use it only
when those groups need to stay distinct.

For `valuation`, `markets` and `business-analysis`, keep the section names
above in the source. To give a section a more specific title, begin it
with a separate bold paragraph ending in a period, as in accounting articles.

```md
## 定义

**EV 与 EBITDA 的口径.**

正文从这里开始。
```

Use the same convention in English, for example `**Matching EV and EBITDA.**`
under `## Definition`. Each edition can rename any of the four sections
independently. Sections without a label keep their usual titles. The reader,
mobile navigation and Agent exports use the displayed titles while links
still target `#definition`, `#example`, `#properties` and `#connections`.
Use plain text for labels. Keep the definition self-contained so quick
reference can show it without the heading. The definition heading is
searchable alongside the entry name and any named definitions.

If a page defines several concepts, put each definition in its own block
under `## 定义` or `## Definition`. Follow it with the explanation or proof
outside the block. See [Abelian category](wiki/category/abelian-category.md).

```markdown
::: definition [加性范畴] {#def-additive}
具有有限直和的 Abel 群-范畴称为**加性范畴**。
:::
```

Use a plain-text name and a unique `def-` anchor in lowercase letters, digits
and hyphens. Use the same anchors in the same order in both languages.
The page links to each definition and keeps the original `#definition` link.
When the label in `[[slug|label]]` matches the name of a definition in that
language, the link opens that definition. A label matching the main title
keeps the article introduction as its destination.
Single definitions can continue to use the section without a block.

The reader supports `**emphasis**`, inline code, `- ` and numbered lists,
`[[slug]]`, `[[slug|label]]`, inline `$...$` and display `$$...$$` mathematics.
The site compiles math to MathML.

For a short heading such as `**Décalage.**`, include the period inside
the bold text and start the explanation in the same paragraph. The article
page sets the heading on its own line and keeps the paragraph intact for
annotations. Bold terms and labels in lists stay inline.

A diagram reference occupies its own
paragraph at the exact place where the reader needs it. Write the caption on
the next line in the same paragraph. Supply alt text, a caption or both.

```markdown
![The projections from the product.](#fig-product)
*The maps are the two projections.*

Write the next paragraph here.
```

After both articles, collect the drawing code under `# 图源 / Figure sources`.
For example, the corresponding source is

````markdown
# 图源 / Figure sources

```tikz fig-product
\begin{tikzcd}
X & X\times Y \arrow[l,"p"'] \arrow[r,"q"] & Y
\end{tikzcd}
```
````

Use one shared block for an untranslated drawing. When the drawing contains
words, supply two blocks with the same ID and the suffixes `zh` and `en`, as
in `tikz fig-product zh`. IDs start with `fig-` and are local to a file.
The two languages use the same IDs in the same sequence within a section.
A figure can follow a different paragraph in each language. Figures within
the explanation also appear in quick lookup. To include a final figure in
lookup, use `![…](#fig-product "preview")`. The site resolves figure IDs to SVG.
A generic Markdown viewer cannot compile these drawings or expand Wiki links.

### Header and reading links

* `related` lists the other slugs to display. An explicit Wiki link in
  the text adds its target to this list automatically. A browser may also
  link the first mention of a related term. It skips names already linked
  by the author and matches longer names first to keep article titles,
  aliases and named definitions intact. When a longer Wiki title or a
  search term from this article occurs in the text, the browser skips any
  shorter name inside it, as in 范畴 within 指标范畴. Headings, bold labels and figure
  captions use only links chosen by the author. For example, an occurrence
  of 零化轨迹 inside 非零化轨迹 is skipped. Use an explicit link to choose
  the precise passage or wording. `aliases` lists
  alternate names. Use `keywords` for related search terms and special
  cases without calling them synonyms.
* After merging entries, add the former slugs to `redirect_from` in the
  surviving manuscript. Keep both printed glossary keys, use `aliases`
  for the former titles, and point all internal links at the retained slug.
  Each old URL forwards to the corresponding language and preserves its
  query string and fragment. Old Agent Markdown URLs serve the same text.
  The former slugs remain searchable with `--find` and have no separate
  entry in the Wiki index. Do not leave a second manuscript at an old URL.
* `order` sets the position in a subject. `catalog_order` preserves the book
  index order, including repeated printed keys. Both are optional for new
  entries. Entries without a number sort by slug after the numbered entries.
* `glossary` lists the exact volume and printed keys, e.g. `["II:Thom space"]`.
  `tags` lists additional book locations. `use_order` records the order of
  multiple backlinks at the same proof.
* `[[sources]]` describes a course or notebook link with `collection`,
  `url`, optional `url_en`, and the two link labels `zh` and `en`.
  Collections are `notes`, `notebook`, `accounting` and `fieldnotes`.
  In `passages`, each `url` points to a specific section or PDF page.
  For each PDF page named in `[[sources]]` (including `url_en`), put the
  same URL in `passages`, including `#page=N`. A link to page 20 does not
  cover page 66 of the same PDF. Use a single source label without a
  fragment if it applies to every listed page of that document.
  Optional `order` maintains the order of links in the source document.
  Use `example = true` for a worked example in a PDF.
* `[[references]]` holds an external work's `author`, `title`, `url`, `lang`
  and `locators`. Each locator has a label `locator` and optionally a physical
  PDF page `page`, counted from one. Use as many works as needed.
* `[illustration]` assigns an interactive model to its home article,
  with `model`, `section` (0–3) and an optional pair of questions in
  `zh` and `en`. Another article can link to it with `[example]`, specifying
  the `target`, `state`, `zh` and `en`. Shared drawing modules stay under
  `static/notebook/`. The shared abbreviation dictionary, printed book
  registry and fonts are separate site resources.

### Checking and building

With Python 3.11 or later, validate a single draft or the full tree without
TeX or the book checkout. The file argument is optional.

```sh
python -B tools/anima/wiki_source.py --find "Thom 空间"
python -B tools/anima/wiki_source.py tools/anima/wiki/motivic/thom-space.md
python -B tools/anima/wiki_source.py
python -B tools/anima/test_wiki_source.py
```

To regenerate the reader data, use the book prerequisites above, including
XeLaTeX for uncached figures, then build to a fresh local destination.

```sh
python -B tools/anima/build.py
hugo --minify --destination /path/to/preview --noBuildLock
python -B tools/anima/crosslinks.py --check --build-dir /path/to/preview
node tools/anima/test_library.cjs /path/to/preview --all-widths
```

For a focused browser check, run
`node tools/anima/test_library.cjs /path/to/preview --slug=thom-space`.
It opens the article at 320 and 1150 pixels in both languages and checks
the page, references, figures, math and export. Repeat the `--slug=` option
to check several changed articles. The full run also exercises the directory.

The compiler generates entry and navigation data from the same set of
manuscripts in memory. The link check reads the files again to flag any
edits to the selected edition since that build. For a parallel review, build
and check an isolated snapshot. Check the
rendered article, its diagrams, lookup and exported text in both languages.
