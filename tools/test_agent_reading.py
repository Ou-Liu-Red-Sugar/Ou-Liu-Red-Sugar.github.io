"""Check reading boundaries separately from the fixture site's end-to-end checks."""
import json
import tempfile
import unittest
from pathlib import Path

from agent_reading import (GENERATED, notebook_catalogue, notebook_index, ordered, packet_intro,
                           prune_passages, reading_sections)
from llms_export import agent_directory, crawler_rules, plain_markdown

BASE = "https://example.org/"
ARTICLE = dict(id="zh-sample", lang="zh", slug="sample", node_id="NB-T01", title="样本",
               revised="2026-01-02", url="/zh/notebook/sample/", markdown="/llms/zh/notebook/sample.md",
               agent="/agent/zh/sample.md")


def passages(text):
    return list(reading_sections(dict(ARTICLE, body_markdown=text),
                                 plain_markdown(text, BASE + "zh/notebook/sample/"), BASE))


class AgentReading(unittest.TestCase):
    def test_single_fetch_directory_and_rules(self):
        directory = json.loads(agent_directory(BASE))
        self.assertEqual(directory["html"], BASE + "agent/")
        self.assertEqual(directory["search"]["url"], BASE + ".well-known/search?q={query}")
        for lang in ["zh", "en"]:
            index = notebook_index(lang, [], {}, BASE, site_readers=True)
            self.assertEqual(json.loads(index.split("```json\n")[1].split("```")[0]), directory)
            self.assertIn(crawler_rules(BASE), index)
            self.assertIn("User-agent: OAI-SearchBot\nAllow: /", index)
            self.assertIn("User-agent: ChatGPT-User\nAllow: /", index)
            self.assertIn("User-agent: Google-Extended\nAllow: /", index)
            self.assertIn("User-agent: GPTBot\nAllow: /", index)
            self.assertIn("User-agent: ClaudeBot", index)
            self.assertIn(BASE + "sitemap.xml", index)

    def test_notes_stay_with_the_passage_including_indirect_sources(self):
        (first, a), (second, b) = passages("""前言[^a]

## 甲 {#first}

正文[^a]，又引[^a]。

## 乙 {#second}

例子[^b]。

[^a]: 第 2 页[^c]
    续注

[^b]: 第 7 页
[^c]: [表格](/report.pdf#page=4) 与[^a]互见。
""")
        self.assertEqual(first["citations"], ["a", "c"])
        self.assertEqual(second["citations"], ["b"])
        self.assertIn("前言", a)
        self.assertNotIn("前言", b)
        self.assertEqual(a.count("[^a]:"), 1)
        self.assertIn("续注", a)
        self.assertIn("https://example.org/report.pdf#page=4", a)
        self.assertNotIn("第 7 页", a)
        self.assertIn("#second)", b)
        self.assertNotIn("第 2 页", b)

    def test_code_and_math_arent_headings_or_citations(self):
        [(section, text)] = passages(r"""## 例子 {#visible}

```md
## 另一节 {#fake}
[^fake]: 测试
```

`[^other]` 与 \(x[^n]\) 都是字面内容。
""")
        self.assertEqual(section["citations"], [])
        self.assertIn(r"\(x[^n]\)", text)
        self.assertIn("[^fake]: 测试", text)

    def test_branch_and_following_common_passage(self):
        first, second = passages("""<section id="outer" data-reading-branch="software">

## 软件 {#story}

计费[^a]。

</section>

## 共用 {#common}

小结。

[^a]: 账单
""")
        self.assertEqual(first[0]["branch"], "software")
        self.assertNotIn("branch", second[0])
        self.assertNotIn("账单", second[1])

    def test_missing_or_duplicate_anchors_and_notes(self):
        for body in ["[^missing]", "[^a]\n\n[^a]: 一\n[^a]: 二", "## 重用 {#one}"]:
            with self.subTest(body=body), self.assertRaises(ValueError):
                passages("## 标题 {#one}\n\n" + body)

    def test_long_route_and_language(self):
        other = dict(ARTICLE, node_id="NB-T02", title="另一篇")
        plan = {"reading_route": {"steps": [{"id": "NB-T01"}],
                "phases": [{"title": "甲", "entry_ids": ["NB-T02", "NB-T01"]}]}}
        entries = ordered([ARTICLE, other], plan)
        self.assertEqual(entries[0], other)
        index = notebook_index("zh", entries, plan, BASE)
        self.assertEqual(index.count("### 甲"), 1)
        self.assertLess(index.index("另一篇"), index.index("样本"))
        english = notebook_index("en", entries, plan, BASE)
        self.assertIn("in Chinese", english)
        self.assertIn(BASE+"agent/zh/index.md", english)
        self.assertNotIn("另一篇", english)

    def test_public_links_in_catalogue_and_packet(self):
        [(section, _)] = passages("## 小节 {#part}\n\n材料")
        article = dict(ARTICLE, agent_sections=[section])
        [record] = json.loads(notebook_catalogue([article], BASE))
        self.assertEqual(record["sections"][0]["html"], BASE + "zh/notebook/sample/#part")
        self.assertIn(record["sections"][0]["url"], "\n".join(packet_intro(article, BASE)))
        self.assertNotIn("body_markdown", record)

    def test_cleanup_only_removes_obsolete_generated_files(self):
        with tempfile.TemporaryDirectory() as tmp:
            directory = Path(tmp) / "static/agent/zh/read/sample"
            directory.mkdir(parents=True)
            for name in ["old.md", "new.md"]:
                (directory / name).write_text("Title\n"+GENERATED+"\n", encoding="utf-8")
            (directory / "mine.md").write_text("My note", encoding="utf-8")
            prune_passages(tmp, [Path("static/agent/zh/read/sample/new.md")])
            self.assertEqual({f.name for f in directory.iterdir()}, {"mine.md","new.md"})


if __name__ == "__main__":
    unittest.main()
