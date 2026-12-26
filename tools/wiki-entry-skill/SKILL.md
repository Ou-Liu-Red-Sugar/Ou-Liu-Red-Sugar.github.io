---
name: wiki-entry
description: Write or revise a bilingual entry (full or stub) in the cross-disciplinary site Wiki of Ou-Liu-Red-Sugar.github.io, spanning mathematics (The Anima of Geometry, probability & stochastic analysis, continuous K-theory), investing & finance, and accounting & business analysis.
---

# Cross-Disciplinary Bilingual Wiki

Follow the project `AGENTS.md` and `docs/writing-requirements.md`. The Wiki serves as the unified bilingual conceptual lexicon across the entire site (`/zh/wiki/` and `/en/wiki/`), organized in a two-level `domain -> subject` taxonomy (`math`, `investing`, `accounting`, extensible in `tools/anima/library.py`).

## Editing one article

Every term has one source file, `tools/anima/wiki/<subject>/<slug>.md`.
Read the [authoring guide](../anima/README.md#wiki-entries), the
[site style guide](../../docs/wiki-style-guide.md) and the current
`chinese-writing` method before rewriting. Check the original article, both
languages, diagrams, supplementary material and cited sources together.
Use [complete Segal anima](../anima/wiki/category/complete-segal-anima.md) and
[Thom space](../anima/wiki/motivic/thom-space.md) as concrete examples of
how the two editions and figures fit together. Adapt the explanation to
the discipline and the specific question.

Edit the TOML header, the Chinese and English articles, and the drawing
sources in the same file. Include alternate names in `aliases` and related
search terms in `keywords`. Use `glossary` and `tags` for the books, `sources`
and `passages` for local reading links, and `references` for external works.
Use `## 等价刻画` and `## Equivalent characterizations` to separate an
equivalent criterion from the definition. Place each figure and its caption
with the paragraph or list item that uses it. Keep each language readable as
a continuous article. The editions can differ in paragraph count and phrasing.

Finish the current article and review it in both languages before starting
the next one. Read each language twice after editing, checking the subject
matter and then the exposition and placement of figures. Record the actual
changes, unresolved questions and checks separately from the source. Discuss
uncertain translations with the author.

## Higher categories and animae

Use the two volumes' terminology and symbol indexes first. Check the bilingual Markdown file and the definition in the book before choosing a Chinese expression. Reuse the same term in connected entries, examples, follow-up proofs, captions and diagram labels. When a term is absent, check the author's existing notes and describe the construction in ordinary language if needed.

- Write the simplex category 单形范畴 as $\mathbb{\Delta}$, including $\mathbb{\Delta}^{\mathrm{op}}$, $\mathbb{\Delta}_+$ and $\mathbb{\Delta}_{\le n}$. Keep $\Delta^n$ for the standard simplex and $\Delta$ for a diagonal.
- Use 静止生象 and 静止对象 for static animae and static objects. For a property, write e.g. “映射生象都是静止的”. Distinguish the property from applying $\tau_{\le 0}$ and from truncation at other degrees.
- A span $X\leftarrow Z\to Y$ is 伸展. Its dual $X\to Z\leftarrow Y$ is 余伸展. Check arrow directions before naming a diagram.
- Use $\mathsf{H}(S)$ for motivic spaces, $\mathsf{H}_*(S)$ for pointed motivic spaces, and $\mathsf{H}^{\mathrm{fr}}(S)$ for framed motivic spaces. Retain the actual base. Distinguish these from $\mathsf{SH}(S)$ for stable motivic homotopy and $\operatorname{Spc}(\mathcal C)$ for the Balmer spectrum.

Keep the notation of *The Anima of Geometry*. Here 范畴 means an $(\infty,1)$-category, $\mathsf{Cat}$ denotes the category of small categories, and $\mathsf{An}$ the category of small animae (生象).

- Start with the construction or question in the entry. Introduce a tool where it is used, specify what it acts on and say what it gives. For example, to recover the element corresponding to $\alpha:h_X\to P$, evaluate $\alpha_X$ at $\operatorname{id}_X$. A list of tools leaves this step unexplained.
- Write $\operatorname{Map}_{\mathcal C}(x,y)$ for a mapping anima, $f\simeq g$ for a homotopy, and $\operatorname{Path}_X(x,y)=\{x\}\times_X\{y\}$ or $\Omega_x X$ for path or loop animae. Specify which space of choices is contractible when uniqueness matters.
- Discuss a model when the construction uses it or when comparing presentations. Translate *model-independent* as 模型无关. In a comparison, identify the construction that stays equivalent and the presentations being compared.
- Retain standard mathematical names. Put lecture titles, authors and section numbers in the references. For a PDF, put the verified page numbers and locators in the article’s `[[references]]` table. These links appear under 出处与相关 → 参考文献. Avoid using the lecturer's name or a methodological label as an entry heading, a premise, or a substitute for an argument.

References for authors: [Rune Haugseng, *Yet another introduction to $\infty$-categories*](https://runegha.folk.ntnu.no/naivecat_web.pdf) and [Bastiaan Cnossen, *Stable Homotopy Theory and Higher Algebra*](https://animarium.org/stable-homotopy-higher-algebra/).

## Checking the result

Validate the file with `python -B tools/anima/wiki_source.py <path-to-file>`.
Follow the [local build and reader checks](../anima/README.md#checking-and-building).
Work in an independent preview directory when several groups are editing.
Verify both languages at phone and desktop widths, including links, captions,
displays and the Agent export. Keep generated JSON separate from the editable
manuscripts.
