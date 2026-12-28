"""Run directly with python -B tools/anima/test_wiki_source.py. No TeX required."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import crosslinks
import wiki_source as wiki


SAMPLE = r'''+++
related = ["product"]
aliases = ["乘积"]
keywords = ["投影"]
passages = [{url = "/learning/notes.pdf#page=4", order = 8, example = true}]

[[sources]]
collection = "notes"
url = "/notes/one/"
zh = "笔记"
en = "Notes"
+++

# 示例

前一段。

后一段。

## 定义

两项的乘积为
$$
A \times B.
$$

![两个投影](#fig-p)
*乘积与投影。*

从这里继续。

## 等价刻画

另见 [[product]]。

## 例子

- 甲
- 乙

## 性质

1. 甲

2. 乙

## 关联

[[product|乘积]]

## 补充

### 计算

一步。

再算一步。

## 书中用法

### GABC.2

取投影。

# Sample

Just one paragraph.

## Definition

Use the projections.

![Projections](#fig-p)
*Product and projections.*

## Equivalent characterizations

See [[product]].

## Examples

A single example.

## Properties

One property.

## Connections

[[product]]

## Supplements

### Calculation

One step.

## Uses in the book

### GABC.2

Project.

# 图源 / Figure sources

```tikz fig-p
\begin{tikzcd}A & B\end{tikzcd}
```
'''


class TestManuscripts(unittest.TestCase):
    def parse(self, body=SAMPLE):
        return wiki.parse(Path("category/sample.md"), body)

    def test_company_example_lookup(self):
        body = SAMPLE.replace("前一段。", "Advanced Micro Devices（AMD）与 Fastenal（`FAST`）。")
        body = body.replace("再算一步。", "Fastenal（`FAST`）与 O’Reilly Automotive（ORLY）。")
        for topic in ("valuation", "financial-accounting", "markets"):
            doc = wiki.parse(Path(topic) / "sample.md", body)
            self.assertEqual(wiki.example_locations(doc), {
                ("Advanced Micro Devices", "AMD"): "", ("Fastenal", "FAST"): "",
                ("O’Reilly Automotive", "ORLY"): "more-1"})
            for term in ("fast", "orly", "Advanced Micro Devices"):
                self.assertEqual(wiki.find([doc], term), [doc])
            self.assertEqual(doc.meta["aliases"], ["乘积"])
            self.assertEqual(doc.meta["keywords"], ["投影"])
        self.assertFalse(wiki.example_locations(self.parse(body)))
        category = wiki.parse(Path("category/category.md"), SAMPLE)
        machine = wiki.parse(Path("valuation/tool.md"), SAMPLE.replace("前一段。", "Caterpillar（CAT）。"))
        self.assertEqual(wiki.find([category, machine], "CAT"), [machine])
        self.assertIn(category, wiki.find([category, machine], "cat"))

    def test_custom_section_headings(self):
        source = SAMPLE.replace("两项的乘积为", "**成交价与数量.**\n\n两项的乘积为")
        source = source.replace("Use the projections.", "**Price & quantity.**\n\nUse the projections.")
        source = source.replace("## 性质\n", "## 性质\n\n**成交后的结算.**\n")
        source = source.replace("One property.", "**A subheading.** More text.\n\n**Later label.**\n\nOne property.")
        for topic in ("valuation", "markets", "business-analysis"):
            doc = wiki.parse(Path(topic) / "sample.md", source)
            self.assertEqual(doc.section_headings, {
                "zh": {"1": "成交价与数量", "3": "成交后的结算"}, "en": {"1": "Price & quantity"}})
            self.assertEqual(wiki.find([doc], "Price & quantity"), [doc])
            self.assertEqual(doc.sections["1"], self.parse().sections["1"])
            self.assertEqual(doc.figures, self.parse().figures)
            self.assertTrue(doc.sections["3"]["en"].startswith("**A subheading.** More text.¶**Later label.**"))
        for topic in ("category", "financial-accounting"):
            doc = wiki.parse(Path(topic) / "sample.md", source)
            self.assertFalse(doc.section_headings)
            self.assertTrue(doc.sections["1"]["zh"].startswith("**成交价与数量.**¶"))

    def test_custom_labels_preserve_definition_links(self):
        path = Path("valuation/growth.md")
        source = SAMPLE.replace("两项的乘积为", "**增长率.**\n\n::: definition [年增长率] {#def-annual}\n两项的乘积为")
        source = source.replace("从这里继续。", ":::\n从这里继续。")
        source = source.replace("Use the projections.", "**Growth.**\n\n::: definition [Annual growth] {#def-annual}\nUse the projections.\n:::")
        doc = wiki.parse(path, source)
        self.assertEqual(doc.definitions[0]["id"], "def-annual")
        self.assertEqual(wiki.find([doc], "年增长率"), [doc])
        self.assertTrue(doc.sections["1"]["en"].startswith("::: definition"))
        with self.assertRaisesRegex(ValueError, "Empty heading or body"):
            wiki.parse(path, source.replace("One property.", "**Only a label.**"))

    def test_named_definitions(self):
        source = SAMPLE.replace("两项的乘积为", "::: definition [二元积] {#def-pair}\n两项的乘积为")
        source = source.replace("从这里继续。", ":::\n从这里继续。")
        source = source.replace("Use the projections.", "::: definition [Binary product] {#def-pair}\nUse the projections.")
        source = source.replace("*Product and projections.*", "*Product and projections.*\n:::\nExplanation.")
        doc = self.parse(source)
        self.assertEqual(doc.definitions, [dict(id="def-pair", zh="二元积", en="Binary product")])
        self.assertEqual(wiki.find([doc], "二元积"), [doc])
        self.assertIn("[diagram]¶:::¶从这里继续。", doc.sections["1"]["zh"])
        first = "::: definition [二元积] {#def-pair}"
        for invalid in (
            source.replace("def-pair", "def-other", 1),
            source.replace("def-pair", "definition"),
            source.replace(":::\n从这里继续。", "从这里继续。"),
            source.replace(first, first + "\n:::"),
            source.replace(first, first + "\n" + first),
            source.replace("## 定义", "## 陈述"),
            source.replace("## 例子", "## 例子\n" + first + "\nX\n:::"),
            source.replace("从这里继续。", first + "\n第二个定义。\n:::"),
        ):
            with self.subTest(invalid=invalid[:130]), self.assertRaises(ValueError):
                self.parse(invalid)

    def test_reader_edition_is_opt_in(self):
        with TemporaryDirectory() as tmp:
            register = Path(tmp) / "wiki-reviewed.txt"
            first = self.parse()
            other = wiki.parse(Path("category/other.md"), SAMPLE)
            docs = [first, other]
            with self.assertRaises(FileNotFoundError):
                wiki.for_readers(docs, register=register)
            register.write_text("# Still editing\n", encoding="utf8")
            self.assertEqual(wiki.for_readers(docs, register=register), [])
            register.write_text("other # approved\n", encoding="utf8")
            self.assertEqual(wiki.for_readers(docs, register=register), [other])
            self.assertEqual(wiki.for_readers(docs, include_drafts=True, register=register), docs)
            register.write_text("other\nsample\n", encoding="utf8")
            self.assertEqual(wiki.for_readers(docs, register=register), docs)
            for invalid in ("sample\nsample", "unlisted", "../other"):
                register.write_text(invalid, encoding="utf8")
                with self.assertRaises(ValueError):
                    wiki.for_readers(docs, register=register)

    def test_public_checkout_can_resolve_unpublished_names_without_the_manuscript(self):
        with TemporaryDirectory() as tmp:
            path = Path(tmp) / "wiki-pending.json"
            register = Path(tmp) / "wiki-reviewed.txt"
            register.write_text("sample\n", encoding="utf8")
            one = self.parse()
            other = wiki.parse(Path("category/product.md"), SAMPLE.replace("# Sample", "# Product"))
            other.meta["glossary"] = ["I:product"]
            wiki.write_pending([one, other], path, register)
            self.assertNotIn("前一段", path.read_text(encoding="utf8"))
            self.assertNotIn("aliases", path.read_text(encoding="utf8"))
            records = wiki.with_pending([one], path)
            self.assertEqual([r.slug for r in records], ["sample", "product"])
            self.assertEqual(records[1].title["en"], "Product")
            self.assertEqual(records[1].meta, {"glossary": ["I:product"]})
            self.assertEqual(wiki.with_pending([one, other], path), [one, other])
            wiki.write_pending([one], path, register)
            self.assertEqual(wiki.with_pending([one], path), records)
            register.write_text("sample\nproduct\n", encoding="utf8")
            with self.assertRaises(ValueError):
                wiki.write_pending([one], path, register)
            wiki.write_pending([one, other], path, register)
            self.assertEqual(wiki.with_pending([one], path), [one])

    def test_bilingual_content(self):
        doc = self.parse()
        self.assertEqual(doc.primary_heading, ("定义", "Definition"))
        self.assertEqual((doc.topic, doc.slug, doc.title["en"]), ("category", "sample", "Sample"))
        self.assertEqual(doc.sections["0"]["zh"], "前一段。¶后一段。")
        self.assertIn(r"$$A \times B.$$", doc.sections["1"]["zh"])
        self.assertIn("characterization", doc.sections)
        self.assertEqual(doc.sections["2"]["zh"], "• 甲¶• 乙")
        self.assertEqual(doc.sections["3"]["zh"], "1. 甲¶2. 乙")
        self.assertEqual(doc.extras[0]["body"][0]["zh"], "一步。¶再算一步。")
        self.assertEqual(doc.uses[0][1:3], ("GABC", 2))
        self.assertTrue(doc.meta["passages"][0]["example"])
        self.assertNotEqual(doc.meta["aliases"], doc.meta["keywords"])

    def test_company_suffix_is_part_of_the_name(self):
        prose = "Generac Holdings Inc.（GNRC）与 Amazon.com, Inc.（`AMZN`）。"
        prose += "示例，Apple, NVIDIA（NVDA）与 Taiwan Semiconductor Manufacturing Co., Ltd.（TSM）。"
        doc = wiki.parse(Path("valuation/tool.md"), SAMPLE.replace("再算一步。", prose))
        self.assertEqual(wiki.example_locations(doc), {
            ("Generac Holdings Inc.", "GNRC"): "more-1", ("Amazon.com, Inc.", "AMZN"): "more-1",
            ("NVIDIA", "NVDA"): "more-1", ("Taiwan Semiconductor Manufacturing Co., Ltd.", "TSM"): "more-1"})
        self.assertEqual(wiki.find([doc], "Amazon.com"), [doc])

    def test_confirmed_numeric_company_code(self):
        body = SAMPLE.replace("再算一步。", "例如重庆啤酒（`600132`）与应收账款（`124000`）。")
        body = body.replace("One step.", "Chongqing Brewery Co., Ltd. (`600132`) and trade receivables (`124000`).")
        doc = wiki.parse(Path("valuation/tool.md"), body)
        self.assertFalse(wiki.example_locations(doc))
        doc.meta["references"] = [{"author": "重庆啤酒股份有限公司"}, {"author": "Chongqing Brewery Co., Ltd."}]
        self.assertEqual(wiki.example_locations(doc), {
            ("重庆啤酒", "600132"): "more-1", ("Chongqing Brewery Co., Ltd.", "600132"): "more-1"})
        for label in ("重庆啤酒", "Chongqing Brewery", "600132"):
            self.assertEqual(wiki.find([doc], label), [doc])
        for token in ("（600132）", "（`600133`）"):
            pair = {"zh": "重庆啤酒" + token, "en": "Chongqing Brewery Co., Ltd. (`600132`)"}
            self.assertFalse(list(wiki.numeric_case_labels(pair, doc.meta["references"])))


    def test_figures_follow_each_edition(self):
        doc = self.parse()
        self.assertIn("[diagram]¶从这里继续", doc.sections["1"]["zh"])
        self.assertEqual(doc.sections["1"]["en"], "Use the projections.")
        slot, labels, tex = doc.figures[0]
        self.assertEqual(slot, "1")
        self.assertEqual(labels["caption"]["en"], "Product and projections.")
        self.assertEqual(tex["zh"], tex["en"])
        trial = self.parse(SAMPLE.replace("```tikz fig-p\n", "```tikz fig-p zh\nA\n```\n\n```tikz fig-p en\n"))
        self.assertEqual(trial.figures[0][2]["zh"], "A")
        self.assertNotEqual(*trial.figures[0][2].values())

    def test_no_intro_and_stub(self):
        text = SAMPLE.replace("前一段。\n\n后一段。", "").replace("Just one paragraph.", "")
        self.assertNotIn("0", self.parse(text).sections)
        stub = '+++\nrelated = ["a"]\n+++\n# 甲\n引言\n## 定义\n文\n# A\nIntro\n## Definition\nText'
        self.assertEqual(list(self.parse(stub).sections), ["0", "1"])

    def test_soft_breaks(self):
        self.assertEqual(wiki.prose("第一句。\n第二句。"), "第一句。第二句。")
        self.assertEqual(wiki.prose("A wrapped\nsentence"), "A wrapped sentence")

    def test_lookup(self):
        doc = self.parse()
        for term in ["示例", "SAMPLE", "乘积", "投影", "Sample"]:
            with self.subTest(term=term):
                self.assertEqual(wiki.find([doc], term), [doc])
        self.assertEqual(wiki.find([doc], "Nonexistent"), [])

    def test_former_slug_resolves_to_one_article(self):
        def former(slug):
            return SAMPLE.replace("related =", f'redirect_from = ["{slug}"]\nrelated =')
        doc = self.parse(former("old-name"))
        self.assertEqual(wiki.find([doc], "old-name"), [doc])
        self.assertNotIn("old-name", doc.meta["aliases"])
        for slug in ("sample", "../escape", "a/b", "new?query", "index", "topics"):
            with self.subTest(slug=slug), self.assertRaises(ValueError):
                self.parse(former(slug))
        with TemporaryDirectory() as temp:
            folder = Path(temp) / "category"
            folder.mkdir()
            (folder / "sample.md").write_text(former("old-name"), encoding="utf-8")
            self.assertEqual(len(wiki.load(Path(temp))), 1)
            (folder / "another.md").write_text(former("old-name"), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Wiki URL 'old-name'"):
                wiki.load(Path(temp))
            (folder / "another.md").write_text(former("sample"), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Wiki URL 'sample'"):
                wiki.load(Path(temp))

    def test_theorem_headings_preserve_content_and_figures(self):
        baseline = self.parse()
        for zh, en in [("陈述", "Statement"), ("陈述与证明", "Statement and proof")]:
            with self.subTest(heading=zh):
                text = SAMPLE.replace("## 定义", "## " + zh).replace("## Definition", "## " + en)
                doc = self.parse(text)
                self.assertEqual(doc.primary_heading, (zh, en))
                self.assertEqual(doc.sections, baseline.sections)
                self.assertEqual(doc.figures, baseline.figures)
                self.assertNotEqual(doc.digest, baseline.digest)
        with self.assertRaisesRegex(ValueError, "Unmatched section headings"):
            self.parse(SAMPLE.replace("## 定义", "## 陈述"))
        with self.assertRaisesRegex(ValueError, "Unmatched section headings"):
            self.parse(SAMPLE.replace("## 定义", "## 陈述与证明").replace("## Definition", "## Statement"))
        with self.assertRaisesRegex(ValueError, "duplicates"):
            self.parse(SAMPLE.replace("## 定义", "## 陈述\n\n正文\n\n## 定义"))

    def test_pdf_source_must_match_its_own_page(self):
        first = "/learning/notes.pdf#page=4"
        second = "/learning/notes.pdf#page=44"
        text = SAMPLE.replace("/notes/one/", first)
        self.parse(text)
        self.parse(SAMPLE.replace("/notes/one/", "/learning/notes.pdf"))
        for key in ("url", "url_en"):
            meta = self.parse(text).meta
            meta["sources"][0][key] = second
            with self.subTest(key=key), self.assertRaisesRegex(ValueError, "passages: .*#page=44"):
                wiki.validate_meta(meta)
        with self.assertRaisesRegex(ValueError, "Invalid PDF page"):
            self.parse(text.replace("#page=4", "#page=0"))
        meta = self.parse(text).meta
        meta["passages"].append({"url": first})
        with self.assertRaisesRegex(ValueError, "Duplicate URL in passages"):
            wiki.validate_meta(meta)

    def test_pdf_navigation_keeps_pages_and_example_distinct(self):
        first = "/learning/notes.pdf#page=4"
        second = "/learning/notes.pdf#page=44"
        doc = self.parse(SAMPLE.replace("/notes/one/", first))
        doc.meta["passages"].append({"url": second, "order": 9})
        doc.meta["sources"].append(dict(doc.meta["sources"][0], url=second))
        wiki.validate_meta(doc.meta)
        sources = [dict(url=dict(zh=s["url"], en=s["url"])) for s in doc.meta["sources"]]
        terms = {doc.slug: dict(locs=[], sources=sources)}
        with patch.object(crosslinks, "glossary_links", return_value=({}, {})):
            links = crosslinks.compile_links([doc], terms)
            self.assertEqual(links["sources"][doc.slug], [first, second])
            self.assertEqual(links["examples"][doc.slug], [first])
            doc.meta["passages"].pop()
            with self.assertRaisesRegex(ValueError, "sample: .*#page=44"):
                crosslinks.compile_links([doc], terms)

    def test_bad_input(self):
        for old, new in [
            ("## Definition", "## Definiton"),
            ("## 等价刻画", "## 定义"),
            ("## Examples", "### Examples"),
            ("#fig-p", "#fig-missing"),
            ("```tikz fig-p", "```tikz fig-p zh"),
            ("```tikz fig-p", "```tikz fig-orphan"),
            ("aliases =", "alises ="),
            ('["乘积"]', '["投影"]'),
            ('["乘积"]', '["示例"]'),
            ("### GABC.2", "### GABC.4"),
            ("前一段。", "甲¦乙"),
            ("[两个投影]", "[两个投影](#fig-p)\n\n![两个投影]"),
            ("## 关联", "## 关联\n\n单独一行 [diagram]"),
        ]:
            with self.subTest(old=old, new=new), self.assertRaises(ValueError):
                self.parse(SAMPLE.replace(old, new, 1))

    def test_discovery_and_freshness(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            path = root / "category" / "sample.md"
            path.parent.mkdir()
            path.write_text(SAMPLE, encoding="utf8", newline="\n")
            digest = wiki.digest(wiki.load(root))
            path.write_text(SAMPLE, encoding="utf8", newline="\r\n")
            self.assertEqual(wiki.digest(wiki.load(root)), digest)
            path.write_text(SAMPLE.replace("一步。", "再算。"), encoding="utf8")
            self.assertNotEqual(wiki.digest(wiki.load(root)), digest)
            duplicate = root / "algebra" / path.name
            duplicate.parent.mkdir()
            duplicate.write_text(SAMPLE, encoding="utf8")
            with self.assertRaisesRegex(ValueError, "Duplicate Wiki slug"):
                wiki.load(root)
            (root / "category.txt").write_text("@ old", encoding="utf8")
            with self.assertRaisesRegex(ValueError, "Obsolete subject"):
                wiki.load(root)


if __name__ == "__main__":
    unittest.main()
