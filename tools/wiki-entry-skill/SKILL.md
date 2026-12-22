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

## Higher categories and animae as a working language

Follow Rune Haugseng's *Yet another introduction to $\infty$-categories* (`https://runegha.folk.ntnu.no/naivecat_web.pdf`) and Bastiaan Cnossen's *Stable Homotopy Theory and Higher Algebra* (`https://animarium.org/stable-homotopy-higher-algebra/`), keeping the terminology and notation of *The Anima of Geometry* (`生象` $\mathsf{An}$, `范畴` $\mathsf{Cat}$, `\operatorname{Map}_{\mathcal C}(x,y)`):
- Present $(\infty,1)$-categories (called simply *categories* in *The Anima of Geometry*) and animae ($\mathsf{An}$) model-independently, always explaining the concrete mechanism clearly:
  - Replace morphism sets by mapping animae $\operatorname{Map}_{\mathcal C}(x,y)\in\mathsf{An}$ (cut out as fibers of $(s,t)\colon\operatorname{Ar}(\mathcal C)\to\mathcal C\times\mathcal C$ where $\operatorname{Ar}(\mathcal C)=\operatorname{Fun}([1],\mathcal C)$), strict equality of morphisms by specified homotopies $g\circ f\simeq h$, and uniqueness by contractibility ($\simeq *$).
  - Deduce categorical results from Haugseng's transparent working facts on $\mathsf{Cat}$ — internal functor categories $\operatorname{Fun}(\mathcal C,\mathcal D)$, the adjoint triple $|{-}|\dashv\iota\dashv(-)^\simeq$ between $\mathsf{An}$ and $\mathsf{Cat}$ (where $|\mathcal C|=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}\mathcal C_n$ is the geometric realization of $\mathcal C$ viewed as its complete Segal simplicial anima), Segal gluing $[2]\simeq[1]\amalg_{[0]}[1]$, the contractible coherent-inverse cell $E\simeq *$, equivalence detection on cores and arrow animae, orthogonality $\ell\perp r$, bifibrations, cone slices / joins $\mathcal I^\lhd$, and Straightening / Unstraightening as an explicit black box — leaving simplicial horn-chasing or complete Segal space verifications to model-comparison entries.
- Do **not** frame entries around Cisinski–Cnossen–Walde *synthetic category theory* (`综合范畴论`) meta-axioms, unexplained cube-chasing, subscripted HoTT identity-type notation `(x =_X y)` (write $\operatorname{Map}_X(x,y)$, $\operatorname{Path}_X(x,y)=\{x\}\times_X\{y\}$, $\Omega_x X$, or $f\simeq g$ instead), or repetitive parenthetical disclaimers about quasicategories and Kan complexes outside entries that specifically compare concrete models.

## Checking the result

Run `python -B tools/anima/build.py`, regenerate font subsets with `python -B tools/anima/typefaces.py` when new CJK characters appear, build with `hugo`, and verify with `node tools/anima/test_library.cjs <build_dir> --all-widths`.
