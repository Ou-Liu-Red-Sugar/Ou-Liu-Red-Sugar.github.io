---
name: wiki-entry
description: Write or revise a bilingual entry (full or stub) in the cross-disciplinary site Wiki of Ou-Liu-Red-Sugar.github.io, spanning mathematics (The Anima of Geometry, probability & stochastic analysis, continuous K-theory), investing & finance, and accounting & business analysis.
---

# Cross-Disciplinary Bilingual Wiki

Follow the project `AGENTS.md` and `docs/writing-requirements.md`. The Wiki serves as the unified bilingual conceptual lexicon across the entire site (`/zh/wiki/` and `/en/wiki/`), organized in a two-level `domain -> subject` taxonomy (`math`, `investing`, `accounting`, extensible in `tools/anima/library.py`).

## Registering a sense

- **Entries from *The Anima of Geometry*** live in `tools/anima/senses.tsv` (`slug \t zh \t en \t glossary_keys \t extra_tags`), verified against the printed glossaries of Volumes I and II.
- **Entries outside *The Anima of Geometry*** (other mathematics lecture notes, probability & stochastic calculus, investing & valuation, financial accounting, business models, or standalone concepts without a site citation) live in `tools/anima/general_senses.tsv`:
  `slug \t zh_title \t en_title \t aliases_pipe \t sources_pipe`
  where `sources_pipe` is optional `|`-separated records `collection::url::label_zh::label_en` (or `collection::url_zh::url_en::label_zh::label_en`) with `collection` in `notes`, `notebook`, `accounting`, or `fieldnotes`.

## Authoring full and placeholder entries

Entries live in `tools/anima/wiki/<subject>.txt` under `@ <slug> <related_slug_1> <related_slug_2> ...`:

- **Full entry (5 lines of `zh¦en`)**: `intro`, `definition`, `example`, `properties`, `connections`.
- **Placeholder / stub entry (2 lines of `zh¦en`)**: `intro` and `definition` (automatically marked `stub: true` in the index and rendered with a clean placeholder notice until expanded).

Within `definition`, `example`, `properties`, `connections`, and `tools/anima/supplements/*.txt`:
- Use standalone displayed equations `$$...$$` for defining universal properties, identities, exact sequences, SDEs, or valuation/accounting bridges.
- Use `¶• **Heading**：...` for unordered bullet points and `¶1. **Step**：...` for ordered numbered lists (`¶` separates blocks inside a single `zh` or `en` line).
- Add companion vector `tikz-cd` commutative diagrams or `TikZ` schematics in `tools/anima/diagrams/<subject>.txt` (`@ <slug> <slot>`, optional `caption: zh¦en`, followed by `\begin{tikzcd}...\end{tikzcd}` or `\begin{tikzpicture}...\end{tikzpicture}`), compiled via `python tools/anima/wiki_diagrams.py`.

## Higher categories and animae

Use the two volumes' terminology and symbol indexes first. Check the bilingual entry in `tools/anima/senses.tsv` and the definition in the book before choosing a Chinese expression. Reuse the same term in connected entries, examples, follow-up proofs, captions and diagram labels. When a term is absent, check the author's existing notes and describe the construction in ordinary language if needed.

- Write the simplex category 单形范畴 as $\mathbb{\Delta}$, including $\mathbb{\Delta}^{\mathrm{op}}$, $\mathbb{\Delta}_+$ and $\mathbb{\Delta}_{\le n}$. Keep $\Delta^n$ for the standard simplex and $\Delta$ for a diagonal.
- Use 静止生象 and 静止对象 for static animae and static objects. For a property, write e.g. “映射生象都是静止的”. Distinguish the property from applying $\tau_{\le 0}$ and from truncation at other degrees.
- A span $X\leftarrow Z\to Y$ is 伸展. Its dual $X\to Z\leftarrow Y$ is 余伸展. Check arrow directions before naming a diagram.
- Use $\mathsf{H}(S)$ for motivic spaces, $\mathsf{H}_*(S)$ for pointed motivic spaces, and $\mathsf{H}^{\mathrm{fr}}(S)$ for framed motivic spaces. Retain the actual base. Distinguish these from $\mathsf{SH}(S)$ for stable motivic homotopy and $\operatorname{Spc}(\mathcal C)$ for the Balmer spectrum.

Keep the notation of *The Anima of Geometry*. Here 范畴 means an $(\infty,1)$-category, $\mathsf{Cat}$ denotes the category of small categories, and $\mathsf{An}$ the category of small animae (生象).

- Start with the construction or question in the entry. Introduce a tool where it is used, specify what it acts on and say what it gives. For example, to recover the element corresponding to $\alpha:h_X\to P$, evaluate $\alpha_X$ at $\operatorname{id}_X$. A list of tools leaves this step unexplained.
- Write $\operatorname{Map}_{\mathcal C}(x,y)$ for a mapping anima, $f\simeq g$ for a homotopy, and $\operatorname{Path}_X(x,y)=\{x\}\times_X\{y\}$ or $\Omega_x X$ for path or loop animae. Specify which space of choices is contractible when uniqueness matters.
- Discuss a model when the construction uses it or when comparing presentations. Translate *model-independent* as 模型无关. In a comparison, identify the construction that stays equivalent and the presentations being compared.
- Retain standard mathematical names. Put lecture titles, authors and section numbers in the references. For a PDF, add the entry slug and its verified page numbers and locators under the work in `data/anima/references.yaml`. These links appear under 出处与相关 → 参考文献. Avoid using the lecturer's name or a methodological label as an entry heading, a premise, or a substitute for an argument.

References for authors: [Rune Haugseng, *Yet another introduction to $\infty$-categories*](https://runegha.folk.ntnu.no/naivecat_web.pdf) and [Bastiaan Cnossen, *Stable Homotopy Theory and Higher Algebra*](https://animarium.org/stable-homotopy-higher-algebra/).

## Checking the result

Run `python -B tools/anima/build.py`, regenerate font subsets with `python -B tools/anima/typefaces.py` when new CJK characters appear, build with `hugo`, and verify with `node tools/anima/test_library.cjs <build_dir> --all-widths`.
