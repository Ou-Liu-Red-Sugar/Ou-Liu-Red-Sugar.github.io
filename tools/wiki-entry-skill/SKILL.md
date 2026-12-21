---
name: wiki-entry
description: Write or revise a bilingual entry in the mathematics Wiki of Ou-Liu-Red-Sugar.github.io. The two Chinese volumes of 几何生象 supply the notation, hypotheses, source locations and starting glossary. The Wiki complements the HTML reader with worked examples and internal links.
---

# Mathematics Wiki

Follow the project AGENTS.md and the user's current request. For Chinese prose, use the project writing workflow. The reader may arrive from the search box with only the name of the object, or in the middle of a proof.

## Finding an entry

Start with `tools/anima/senses.tsv`. Search Chinese and English names, aliases and related entries before adding a sense. Keep a published slug for the same object. When a name has distinct meanings, disambiguate the titles in both languages with the subject in parentheses. Compare the conventions of both volumes. Each sense has a source in a glossary or one or more book Tags.

A new line has five tab-separated fields, in order. Use the slug, Chinese title, English title, source keys joined by `|`, then any additional Tags separated by spaces. A source key starts with `I:` or `II:` and uses the printed English glossary name. Inspect `registry.tsv` to locate a page for an additional concept. Use its most relevant Tag.

## Working through the concept

Choose the question the definition settles. A change of ring, choice of basepoint, failed gluing or comparison of two maps will often do more than a list of uses. State needed hypotheses locally. Keep explanations of subsidiary terms in their own entries, with a path back to the object in question.

The source is `tools/anima/wiki/<subject>.txt`. Put the slug and related slugs on a line beginning with `@ `. The next five lines each contain a Chinese paragraph and its English counterpart separated by `¦`. They form the introduction, definition, example, properties and connections. Use `¶` within a line to split a longer section into two paragraphs. The example should let a reader calculate or distinguish something. Write the reason for a connection. Use inline TeX between single dollar signs.

For a longer calculation, use `tools/anima/supplements/` with the same record separator. Begin with the bilingual question, then the paired paragraphs of the derivation. Link to a figure at the appropriate parameter values in `examples.txt` when it already explains the point. Use `illustrations.txt` only when the diagram earns its space. A drawing has one home.

When the reader uses a definition, record the exact objects and step in `tools/anima/uses.txt` under `@ TAG slug`. This text appears in the reader's preview and in the Wiki margin. A shared subject alone does not establish a use.

## Checking the result

Follow [the build notes](../anima/README.md). Rebuild both languages, check the corresponding Chinese page, read both renderings and test the links in both directions. Inspect the Copy for Agent preview with any optional derivation closed and open. Keep the source and compiled outputs together. The generated pages come from Hugo content adapters and do not require individual Markdown files in the content directories.
