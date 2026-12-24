"""Small, independently readable passages and routes into the complete packets.

Extract from the same plain Markdown shipped to readers. A chapter's bibliography
describes possible reading, whereas only explicit notes belong to a passage.
"""
import json
import re
from pathlib import Path
from urllib.parse import urljoin

from llms_export import PROTECTED, access_blocks, access_links, search_instructions, site_sections

HEADING = re.compile(r"^##[ \t]+(.+?)[ \t]*\{#([A-Za-z0-9_-]+)\}[ \t]*$", re.M)
NOTE = re.compile(r"^ {0,3}\[\^([^\]\n]+)\]:[^\n]*(?:\n(?:\n)*(?: {4}|\t)[^\n]*)*", re.M)
CITE = re.compile(r"(?<!\\)\[\^([^\]\n]+)\](?!:)")
BRANCH = re.compile(r'<section\b[^>]*\bdata-reading-branch="([^"]+)"[^>]*>', re.I)
END_BRANCH = re.compile(r"</section\s*>", re.I)
GENERATED = "<!-- Generated from published notebook Markdown. -->"


def mask(text):
    """Preserve indices but ignore examples of headings/footnotes in code and math."""
    return PROTECTED.sub(lambda m: re.sub(r"[^\n]", "~", m[0]), text)


def reading_sections(entry, plain, base):
    """Yield metadata and standalone text. Never assign a source by similarity."""
    en = entry["lang"] == "en"
    masked = mask(plain)
    definitions = {}
    spans = []
    for match in NOTE.finditer(masked):
        key = match[1]
        if key in definitions:
            raise ValueError(f'{entry["id"]}: duplicate footnote {key}')
        definitions[key] = plain[match.start():match.end()].rstrip()
        spans.append(match.span())
    # Keep the introduction with the first section and preserve anything after
    # a non-terminal note. A marker inside a code example is just an example.
    for start, end in reversed(spans):
        plain = plain[:start] + plain[end:]
    marks = list(HEADING.finditer(mask(plain)))
    raw = entry["body_markdown"]
    branch_by_id = {}
    for block in BRANCH.finditer(raw):
        end = END_BRANCH.search(raw, block.end())
        for h in HEADING.finditer(raw, block.end(), end.start() if end else len(raw)):
            branch_by_id[h[2]] = block[1]
    seen = set()
    for i, heading in enumerate(marks):
        anchor = heading[2]
        if anchor in seen:
            raise ValueError(f'{entry["id"]}: duplicate article anchor {anchor}')
        seen.add(anchor)
        title = plain[heading.start(1):heading.end(1)].strip()
        body = plain[heading.end():marks[i+1].start() if i+1 < len(marks) else len(plain)].strip()
        if i == 0 and plain[:heading.start()].strip():
            body = plain[:heading.start()].strip() + "\n\n" + body
        notes = list(dict.fromkeys(CITE.findall(mask(body))))
        for key in notes:
            if key not in definitions:
                raise ValueError(f'{entry["id"]}#{anchor}: missing footnote {key}')
            for nested in CITE.findall(mask(definitions[key])):
                if nested not in notes:
                    notes.append(nested)
        page = urljoin(base, entry["url"] + "#" + anchor)
        path = f'/agent/{entry["lang"]}/read/{entry["slug"]}/{anchor}.md'
        meta = dict(id=anchor, title=title, url=path, citations=notes)
        branch = branch_by_id.get(anchor)
        if branch:
            meta["branch"] = branch
        lines = [
            "# " + title, "",
            f'{entry.get("node_id") or entry["id"]} · {entry["title"]} · {"Revised" if en else "修订于"} {entry["revised"]}',
            "", body,
        ]
        if notes:
            lines += ["", "\n\n".join(definitions[key] for key in notes)]
        lines += ["", "---", "", f'[{"Section" if en else "原文位置"}]({page})'
                  + f' · [{"Full chapter" if en else "本篇全文"}]({urljoin(base, entry["markdown"])})'
                  + f' · [{"Sources and scope" if en else "资料与口径"}]({urljoin(base, entry["agent"])})',
                  "", GENERATED]
        yield meta, "\n".join(lines) + "\n"


def packet_intro(entry, base):
    """Put usable choices ahead of the unabridged entry and its raw appendices."""
    zh = entry["lang"] == "zh"
    def link(title, path):
        return f'[{title}]({urljoin(base, path)})'
    links = [link("网页原文" if zh else "Article", entry["url"])]
    if entry.get("markdown"):
        links.append(link("纯正文与脚注" if zh else "Article and notes", entry["markdown"]))
    links.append(link("Agent 索引" if zh else "Agent index", f'/agent/{entry["lang"]}/index.md'))
    lines = ["", " · ".join(links)]
    if entry.get("agent_sections"):
        lines.extend(["", "## 按节读取" if zh else "## Read one section", ""])
        for item in entry["agent_sections"]:
            lines.append("- " + link(item["title"], item["url"]))
        lines.extend(["", ("单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。"
                           if zh else "Each section includes its own footnotes. The original text follows, then the source records.")])
    return lines


def ordered(entries, plan):
    route = plan.get("reading_route", {})
    # The introductory steps stop partway through volume three.
    ids = [key for phase in route.get("phases", []) for key in phase["entry_ids"]]
    if not ids:
        ids = [s["id"] for s in route.get("steps", [])]
    order = {node: i for i, node in enumerate(ids)}
    return sorted(entries, key=lambda e: order.get(e.get("node_id"), len(order)))


def notebook_catalogue(entries, base):
    """Absolute links work from a downloaded file as well as on the site."""
    records = []
    for entry in entries:
        if not entry.get("markdown"):
            continue
        page = urljoin(base, entry["url"])
        sections = [
            dict(item, url=urljoin(base, item["url"]), html=page + "#" + item["id"])
            for item in entry.get("agent_sections", [])
        ]
        records.append(dict(
            node=entry.get("node_id"), title=entry["title"], language=entry["lang"],
            revised=entry["revised"], html=page, markdown=urljoin(base, entry["markdown"]),
            packet=urljoin(base, entry["agent"]), sections=sections,
        ))
    return json.dumps(records, ensure_ascii=False, indent=1) + "\n"


def notebook_index(lang, entries, plan, base, site_readers=False):
    zh = lang == "zh"
    def link(text, path):
        return f"[{text}]({urljoin(base, path)})"

    lines = ["# 刘欧 · Agent 阅读索引" if zh else "# Ou Liu · Reading index for agents", ""]
    if site_readers:
        lines += [
            link("English" if zh else "中文", "/agent/en/index.md" if zh else "/agent/zh/index.md")
            + " · " + link("近期更新" if zh else "Recent changes", f"/{lang}/updates.xml")
            + " · " + access_links(base, lang), "",
            ("本页末尾附有完整的 JSON 目录和站点抓取规则，可直接在文内查阅。"
             if zh else "The complete JSON directory and site crawler rules appear at the end of this page."), "",
            "## 站内搜索" if zh else "## Search the site", "", *search_instructions(base, lang),
            "## 分栏阅读" if zh else "## Browse by subject", "", *site_sections(base, lang),
            "- " + link("投资学笔记分节目录" if zh else "Investment notebook by section (Chinese)", "/agent/notebook.json")
            + " · " + link("笔记全文与符号约定" if zh else "Notebook and notation bundle", "/llms-full.txt"), "",
            "## 按问题查阅" if zh else "## Example lookups", "",
            "- " + link("为什么 β 为零，组合仍可能随大盘下跌而亏损？" if zh else
                       "How can a zero-beta portfolio lose money when the market falls?",
                       f"/agent/{lang}/notes/from-beta-to-conditional-expectation.md"),
            "- " + link("G7QF 的证明用到了什么？" if zh else "What does the proof of G7QF use?",
                       f"/agent/{lang}/geometry/read/G7QF.md"),
            "- " + link("已知公平骰子的点数超过 3，掷出偶数的概率是多少？" if zh else
                       "Given a fair die roll above 3, how likely is an even number?", f"/agent/{lang}/wiki/conditional-expectation.md"),
            "- " + link("矩阵的迹为什么画成一个圈？" if zh else "Why draw a matrix trace as a loop?",
                       f"/{lang}/notes/from-trace-to-thh/#duality-and-categorical-trace"),
            "- " + link("COST 在田野笔记里有哪些线索？" if zh else "Where does COST occur in Fieldnotes?", f"/{lang}/fieldnotes/register/#COST"),
            "- " + link("收款后何时才能确认收入？" if zh else "When is cash received recognised as revenue?", f"/agent/{lang}/wiki/deferred-revenue.md"),
            "",
        ]
    lines += ["## 投资学笔记" if zh else "## Investment notebook", ""]
    own = [e for e in entries if e["lang"] == lang]
    if not own and not zh and any(e["lang"] == "zh" for e in entries):
        lines += ["The chapters are in Chinese. The English notation guide is available separately. " +
                  link("Browse the original chapters", "/agent/zh/index.md"), ""]
    if any(e.get("markdown") for e in entries):
        lines += ["- " + link("按章节号和小节标题查找" if zh else "Look up chapters and sections", "/agent/notebook.json")]
        for e in entries:
            if e.get("node_id") == "NB-S01" and e["lang"] == "zh":
                passage = next((s for s in e.get("agent_sections", []) if s["id"] == "nb-s01-price"), None)
                if passage:
                    lines += ["- " + link("同一个 AAPL 股价，持仓市值和公司市值各用哪个股数？" if zh else
                                        "100 AAPL shares vs. the whole company. Which share count goes where? (Chinese)", passage["url"])]
    lines += ["- " + link("符号与单位" if zh else "Notation and units", f"/agent/{lang}/notation.md")]
    if site_readers:
        lines.append("- " + link("顺序阅读（网页）" if zh else "Reading order (Chinese)", "/zh/notebook/reading-route/")
                     + " · " + link("教学指南" if zh else "Teaching guide (Chinese)", "/zh/notebook/teaching-guide/")
                     + " · " + link("教学基准与示范" if zh else "Teaching examples (Chinese)", "/zh/notebook/teaching-benchmarks/"))
    if own:
        lines += ["", ("每篇标题链接到完整参考材料，开头可选读小节。只读原文可直接打开「正文」。"
                       "修订日记录文章改动，数据期间和出处见原文脚注。"
                       if zh else "Each title opens the full packet with a choice of sections. The plain text link skips the teaching material."), ""]
    phases = {key: p["title"] for p in plan.get("reading_route", {}).get("phases", []) for key in p["entry_ids"]}
    previous = None
    for entry in own:
        node = entry.get("node_id")
        phase = phases.get(node, "按需专题" if zh else "Topics") if phases else None
        if phase != previous and phase:
            if lines[-1]:
                lines.append("")
            lines += ["### " + phase, ""]
        previous = phase
        row = "- " + link((node + " · " if node else "") + entry["title"], entry["agent"])
        if entry.get("markdown"):
            row += " · " + link("正文" if zh else "Plain text", entry["markdown"])
        lines.append(row)
    if site_readers:
        lines += ["", *access_blocks(base, lang)]
    return "\n".join(lines).rstrip() + "\n"



def prune_passages(output_root, files):
    """Prune only this generator's marked files, inside the passage tree."""
    root = Path(output_root).resolve()
    retained = {root / p for p in files}
    for lang in ("zh", "en"):
        folder = root / "static/agent" / lang / "read"
        for path in folder.glob("*/*.md"):
            if path in retained:
                continue
            if path.resolve() != path:
                raise ValueError(f"Linked Agent output path: {path}")
            if path.read_text(encoding="utf-8").rstrip().endswith(GENERATED):
                path.unlink()
