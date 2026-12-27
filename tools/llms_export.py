"""Hugo-native equivalents of vitepress-plugin-llms outputs.

Only canonical, complete notebook Markdown and notation enter the full bundle.
This is a bounded HTML-to-Markdown adapter, not a converter for legacy Hugo
shortcodes or a crawler. It keeps all authored panels, irrespective of visibility.
"""
import json
import re
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin


SCOPE = ("《投资学笔记》正文目前只有中文版，符号与单位有中英两版。"
         "`llms-full.txt` 收录下列正式篇目和符号约定，图表保留文字和表格，脚注按篇编号。"
         "其余栏目请按目录分篇查阅。仅有 PDF 或外部链接的材料尚未转换全文。"
         "写作计划、草稿、工作记录和历史归档不在汇总中。")
PROTECTED = re.compile(
    r"(?P<fence>^`{3,}[^\n]*\n.*?^`{3,}[ \t]*(?:\n|$)|^~{3,}[^\n]*\n.*?^~{3,}[ \t]*(?:\n|$))"
    r"|(?P<code>`+[^`\n]+`+)"
    r"|(?P<autolink><(?:https?://|mailto:)[^<>\s]+>|<[^<>\s@]+@[^<>\s@]+\.[^<>\s@]+>)"
    # Prices on adjacent chart labels are not one TeX expression. Do not
    # protect intervening markup or interpret a currency prefix as a closer.
    r"|(?P<math>\$\$.*?\$\$|\\\[.*?\\\]|\\\(.*?\\\)|"
    r"(?<!\\)\$(?![\s$])(?:\\.|[^$\\<\n]|<(?!/?[a-zA-Z][\w:-]*(?:\s[^<>\n]*)?>))+?(?<![\\\s])\$(?!\d))",
    re.M | re.S,
)
MD_LINK = re.compile(r'(!?\[[^\]\n]*\])\(([^\s)]+)([^)]*)\)')
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "wbr"}
OMIT = {"script", "style", "link", "meta", "button", "input", "select", "textarea"}
BLOCKS = {"div", "section", "article", "figure", "p", "header", "footer", "nav", "aside", "details"}


@dataclass
class Node:
    tag: str
    attrs: dict = field(default_factory=dict)
    children: list = field(default_factory=list)


class Fragment(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.root = Node("root")
        self.stack = [self.root]
        self.feed(text)
        self.close()

    def handle_starttag(self, tag, attrs):
        node = Node(tag, dict(attrs))
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def descendants(node, tag=None):
    for child in node.children:
        if isinstance(child, Node):
            if tag is None or child.tag == tag:
                yield child
            yield from descendants(child, tag)


def absolute(url, page_url):
    return urljoin(page_url, url).replace(" ", "%20")


class Markdown:
    def __init__(self, page_url):
        self.page_url = page_url

    def children(self, node):
        return "".join(self.render(child) for child in node.children)

    def table(self, node):
        rows = []
        header = False
        for row in descendants(node, "tr"):
            cells = [child for child in row.children if isinstance(child, Node) and child.tag in {"td", "th"}]
            if not cells:
                continue
            if any(cell.attrs.get("colspan", "1") != "1" or cell.attrs.get("rowspan", "1") != "1" for cell in cells):
                raise ValueError("LLMS table needs an authored text equivalent for merged cells")
            if not rows:
                header = all(cell.tag == "th" for cell in cells)
            rows.append([re.sub(r"\s+", " ", self.children(cell)).strip().replace("|", r"\|") for cell in cells])
        if not rows:
            return ""
        width = max(map(len, rows))
        rows = [row + [""] * (width - len(row)) for row in rows]
        if not header:
            rows.insert(0, ["项目", "说明"] if width == 2 else [""] * width)
        lines = ["| " + " | ".join(rows[0]) + " |", "| " + " | ".join(["---"] * width) + " |"]
        lines += ["| " + " | ".join(row) + " |" for row in rows[1:]]
        return "\n\n" + "\n".join(lines) + "\n\n"

    def asset_overview(self, node):
        panels = {item.attrs["data-asset-panel"]: item for item in descendants(node)
                  if "data-asset-panel" in item.attrs}
        rendered = set()
        pieces = []
        for nav in descendants(node, "nav"):
            labels = [item for item in descendants(nav, "span")
                      if "asset-group-label" in item.attrs.get("class", "").split()]
            title = self.children(labels[0]).strip() if labels else nav.attrs.get("aria-label", "")
            if title:
                pieces.append("\n\n### " + title + "\n\n")
            for button in descendants(nav, "button"):
                key = button.attrs.get("data-asset-choice")
                if key in panels and key not in rendered:
                    pieces.append(self.children(panels[key]).replace("\n\n### ", "\n\n#### ", 1))
                    rendered.add(key)
        # Include authored panels even when no navigation button points to them.
        pieces += [self.children(panel) for key, panel in panels.items() if key not in rendered]
        return "".join(pieces)

    def render(self, node):
        if isinstance(node, str):
            return node
        tag = node.tag
        if tag in OMIT:
            return ""
        if "data-asset-overview" in node.attrs:
            return self.asset_overview(node)
        if "business-exchange" in node.attrs.get("class", "").split() and node.attrs.get("aria-label"):
            # CSS supplies arrow direction; the accessible label states both
            # counterparties and directions, unlike the visible short labels.
            return "\n\n" + node.attrs["aria-label"] + "\n\n"
        if tag == "table":
            return self.table(node)
        content = self.children(node)
        if tag == "a":
            return f'[{content.strip()}]({absolute(node.attrs["href"], self.page_url)})' if node.attrs.get("href") else content
        if tag == "img":
            return f'![{node.attrs.get("alt", "")}]({absolute(node.attrs["src"], self.page_url)})' if node.attrs.get("src") else content
        if tag == "iframe":
            return f'\n\n[{node.attrs.get("title", "交互内容 / Interactive content")}]({absolute(node.attrs["src"], self.page_url)})\n\n' if node.attrs.get("src") else content
        if tag in {"strong", "b", "em", "i", "figcaption", "summary"} and not content.strip():
            return ""
        if tag in {"strong", "b"}:
            return "**" + content.strip() + "** "
        if tag in {"em", "i"}:
            return "*" + content.strip() + "*"
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            return "\n\n" + "#" * int(tag[1]) + " " + content.strip() + "\n\n"
        if tag in {"figcaption", "summary"}:
            return "\n\n**" + content.strip() + "**\n\n"
        if tag in {"ul", "ol"}:
            items = [child for child in node.children if isinstance(child, Node) and child.tag == "li"]
            return "\n\n" + "\n".join((f"{index}. " if tag == "ol" else "- ") +
                                         re.sub(r"\s+", " ", self.children(item)).strip()
                                         for index, item in enumerate(items, 1)) + "\n\n"
        if tag == "br":
            return "\n"
        if tag == "hr":
            return "\n\n---\n\n"
        if tag == "span":
            if "data-text-versions" in node.attrs or "data-text-detail" in node.attrs:
                return content
            return content + (" " if content else "")
        if tag in BLOCKS:
            return "\n\n" + content.strip() + "\n\n"
        if tag == "svg":
            if node.attrs.get("aria-label"):
                return "\n\n" + node.attrs["aria-label"].strip() + "\n\n"
            titles = [self.children(item).strip() for item in descendants(node) if item.tag in {"title", "desc", "text"}]
            if not titles:
                raise ValueError("LLMS SVG needs an authored title, description or text equivalent")
            return "\n\n" + "\n".join(titles) + "\n\n"
        return content


def plain_markdown(body, page_url):
    protected = []

    def hold(match):
        protected.append(match.group())
        return f"\x00LLMS{len(protected) - 1}\x00"

    text = PROTECTED.sub(hold, body)
    if re.search(r"\{\{[<%]", text):
        raise ValueError("LLMS export does not convert legacy Hugo shortcodes; supply complete canonical Markdown")
    text = Markdown(page_url).render(Fragment(text).root)
    text = MD_LINK.sub(lambda match: match[1] + "(" + absolute(match[2], page_url) + match[3] + ")", text)
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    for index, original in enumerate(protected):
        text = text.replace(f"\x00LLMS{index}\x00", original)
    return text.rstrip() + "\n"


def exportable(entry):
    return (entry.get("published", True) and not entry.get("draft", False)
            and entry.get("status") not in {"draft", "planned", "archived"}
            and entry.get("kind") not in {"outline", "plan"}
            and bool(entry.get("body_markdown", "").strip()))


def markdown_url(entry):
    return f'/llms/{entry["lang"]}/notebook/{entry["slug"]}.md'


def namespace_footnotes(body, prefix):
    # Leave examples in code and mathematics untouched when combining documents.
    pieces, start = [], 0
    for match in PROTECTED.finditer(body):
        pieces.append(re.sub(r"\[\^([^\]]+)\]", lambda m: f"[^{prefix}--{m[1]}]", body[start:match.start()]))
        pieces.append(match.group())
        start = match.end()
    pieces.append(re.sub(r"\[\^([^\]]+)\]", lambda m: f"[^{prefix}--{m[1]}]", body[start:]))
    return "".join(pieces)


def agent_directory(base):
    """One manifest for the JSON, browser and plain-text readers."""
    root = urljoin(base, "/agent/")
    directory = {
        "version": 1, "site": base, "html": root,
        "robots": urljoin(base, "/robots.txt"),
        "sitemap": urljoin(base, "/sitemap.xml"), "llms": urljoin(base, "/llms.txt"),
        "search": {"method": "GET", "url": urljoin(base, "/.well-known/search?q={query}"), "type": "text/markdown"},
        "wiki": root + "wiki.json", "geometry": root + "geometry.json",
        "fieldnotesTree": root + "fieldnotes-tree.json",
        "notebook": root + "notebook.json", "notebookText": urljoin(base, "/llms-full.txt"),
    }
    common = dict(index="index.md", topics="wiki/index.md", notes="notes.md", library="library.json",
                  geometry="geometry.md", fieldnotesGuide="fieldnotes.md", fieldnotes="fieldnotes.json",
                  glossary="glossary.json", about="about.md")
    for lang, extra in (("zh", dict(accounting="accounting/index.md", blog="blog/index.md", tree="fieldnotes/tree.md")),
                        ("en", dict(invest="invest/index.md", papers="papers.md"))):
        directory[lang] = {k: root + lang + "/" + path for k, path in {**common, **extra}.items()}
        directory[lang]["updates"] = urljoin(base, f"/{lang}/updates.xml")
    directory["zh"]["readingRoute"] = urljoin(base, "/zh/notebook/reading-route/")
    return json.dumps(directory, indent=2, ensure_ascii=False) + "\n"


def crawler_rules(base):
    """One policy for the custom domain, Pages origin and human-readable exports."""
    readers = ("Claude-SearchBot", "Claude-User", "Google-Extended", "GoogleOther",
               "GPTBot", "OAI-SearchBot", "ChatGPT-User", "*")
    # Specific groups supersede the wildcard group. Keep the same exclusions
    # in each one, including for parsers that match the first applicable rule.
    public = "".join(f"User-agent: {bot}\nDisallow: /wish/\nAllow: /\n\n" for bot in readers)
    return ("# Public pages may be used for model training except by Anthropic.\n"
            "# Claude search and user-requested browsing remain available.\n"
            "User-agent: ClaudeBot\nUser-agent: anthropic-ai\nUser-agent: Claude-Web\nDisallow: /\n\n"
            f"{public}"
            f"Sitemap: {urljoin(base, '/sitemap.xml')}\n"
            f"# Agent directory: {urljoin(base, '/agent/')}\n"
            f"# Markdown: {urljoin(base, '/llms.txt')}\n")



def access_links(base, lang):
    zh = lang == "zh"
    return " · ".join(f"[{label}]({urljoin(base, path)})" for label, path in [
        ("网页目录" if zh else "HTML directory", "/agent/"),
        ("结构化目录" if zh else "JSON directory", "/agent/index.json"),
        ("robots.txt", "/robots.txt"), ("站点地图" if zh else "Sitemap", "/sitemap.xml")])


def access_blocks(base, lang):
    # Some readers accept only the page a user explicitly shared.
    zh = lang == "zh"
    return ["## 全站目录与抓取规则" if zh else "## Directory and crawler rules", "",
            access_links(base, lang), "", "```json", agent_directory(base).rstrip(), "```", "",
            ("公开页面可供搜索和用户主动访问。本站允许 Google-Extended 和 GPTBot 等使用公开内容训练模型，但不允许 Anthropic 将其用于训练 Claude。"
             if zh else "Search and user-requested browsing are welcome. The site permits model training on public content, including by Google and OpenAI, except for training Claude."),
            "", "```text", crawler_rules(base).rstrip(), "```"]


def search_instructions(base, lang):
    endpoint = urljoin(base, "/.well-known/search")
    hint = ("将检索词按 UTF-8 做 URL 编码。结果以 Markdown 返回，附原文链接。引用时请核对相应段落。"
            if lang == "zh" else
            "URL-encode the query in UTF-8. Results are Markdown excerpts with source links. Cite the original passage.")
    return [f"`GET {endpoint}?q={{query}}`", "", hint, ""]


def site_sections(base, lang):
    """Keep the two language indexes and llms.txt on the same public routes."""
    zh = lang == "zh"
    notice = json.loads((Path(__file__).resolve().parents[1] / "data/wiki_notice.json").read_text(encoding="utf-8"))[lang]
    wiki_note = ("" if zh else " ").join((notice["review"], notice["reuse"]))

    def link(path, cn, en):
        return f"[{cn if zh else en}]({urljoin(base, '/agent/' + path)})"

    def row(*parts):
        return "- " + " · ".join(parts)

    return [
        row(link(f"{lang}/notes.md", "数学笔记与讲义", "Mathematical notes and lectures"),
            link(f"{lang}/library.json", "文章、小节与 PDF 目录", "Articles, sections and PDFs")),
        row(link(f"{lang}/geometry.md", "《几何生象》两卷与精读", "The Anima of Geometry · guided readings"),
            link("geometry.json", "按 Tag 查原文、书页和证明", "Look up a Tag, passage or PDF page"),
            "全书为中文，精读有中英两版" if zh else link("zh/geometry.md", "", "Both volumes in Chinese")),
        row(link(f"{lang}/wiki/index.md", "按学科查 Wiki", "Wiki by subject"),
            link("wiki.json", "双语词目与别名", "Bilingual terms and aliases"),
            link(f"{lang}/glossary.json", "缩写与准则", "Abbreviations and standards")),
        "  " + wiki_note,
        row(link("zh/accounting/index.md", "基础会计学原理", "Accounting (Chinese)"),
            link("zh/blog/index.md", "随笔", "Blog (Chinese)"),
            link("en/invest/index.md", "Investing Lab（英文独立专栏）", "Investing Lab (separate English series)")),
        row(link(f"{lang}/fieldnotes.md", "田野笔记选读与主题", "Fieldnotes by topic"),
            link("zh/fieldnotes/tree.md", "探索经过与出处", "Observations and sources (Chinese)"),
            link(f"{lang}/fieldnotes.json", "公司登记表与往期样本", "Companies and earlier samples"),
            link("fieldnotes-tree.json", "探索树数据", "Tree data")),
        row(link("en/papers.md", "论文题录与期刊链接", "Publication details and journal links"),
            link(f"{lang}/about.md", "关于作者", "About the author")),
    ]


def llms_outputs(source_root, entries, bodies, notation_documents, base_url):
    files, documents = {}, []
    for entry in sorted((entry for entry in entries if exportable(entry)),
                        key=lambda entry: (entry["lang"] != "zh", entry["lang"], entry["slug"])):
        url = markdown_url(entry)
        page_url = urljoin(base_url, entry["url"])
        body = plain_markdown(bodies[entry["id"]], page_url)
        text = (f'# {entry["title"]}\n\n{entry["summary"]}\n\n'
                f'网页 / HTML: [{entry["title"]}]({page_url})\n\n'
                f'语言 / Language: {entry["lang"]} · 更新 / Revised: {entry["revised"]}\n\n{body}')
        files[Path("static") / url.lstrip("/")] = text
        documents.append((entry["id"], entry["title"], entry["summary"], url, text))
    for lang, title, body in notation_documents:
        url = f"/llms/{lang}/notebook/notation.md"
        text = f"# {title}\n\n网页 / HTML: [{title}]({urljoin(base_url, f'/{lang}/notebook/notation/')})\n\n" + plain_markdown(body, urljoin(base_url, f"/{lang}/notebook/notation/"))
        files[Path("static") / url.lstrip("/")] = text
        documents.append((f"notation-{lang}", title, "共用符号与单位 / Shared notation and units", url, text))
    index = ["# 刘欧 · Ou Liu", "",
             "> 数学笔记、投资学笔记、会计、田野笔记与随笔。Mathematics, investing, accounting, Fieldnotes and essays.", "",
             f'[中文阅读索引]({base_url}agent/zh/index.md) · [English reading index]({base_url}agent/en/index.md) · '
             f'[中文主页]({base_url}zh/) · [English home]({base_url}en/)', ""]
    if (Path(source_root) / "layouts/partials/agent/directory.html").is_file():
        files[Path("static/agent/index.json")] = agent_directory(base_url)
        files[Path("static/robots.txt")] = crawler_rules(base_url)
        index += [access_links(base_url, "zh"), "",
                  "本站允许 Google-Extended、OAI-SearchBot 和 ChatGPT-User 等读取公开内容。中英文阅读索引末尾均附有完整的 JSON 目录与站点抓取规则。", "",
                  f'[近期更新]({base_url}zh/updates.xml) · [Latest updates]({base_url}en/updates.xml)', "",
                  "## 站内搜索 / Search", "", *search_instructions(base_url, "zh"),
                  "## 分栏阅读 / Reading by subject", "", *site_sections(base_url, "zh"),
                  f'- [Mathematics]({base_url}agent/en/notes.md) · [English library]({base_url}agent/en/library.json) · '
                  f'[Guided readings]({base_url}agent/en/geometry.md) · [Wiki]({base_url}agent/en/wiki/index.md) · '
                  f'[Fieldnotes]({base_url}agent/en/fieldnotes.md)', ""]
    index += ["## 投资学笔记 / Investment notebook", "", SCOPE, "",
              "The chapters are currently in Chinese only. The notation guide is available in both languages.", "",
              f'- [中文目录]({base_url}zh/notebook/) · [English overview]({base_url}en/notebook/) · '
              f'[按小节查找 / Passages]({base_url}agent/notebook.json)',
              f'- [笔记全文 / Notebook bundle]({base_url}llms-full.txt) · [符号与单位]({base_url}agent/zh/notation.md) · '
              f'[Notation and units]({base_url}agent/en/notation.md)',
              f'- [Agent 教学指南]({base_url}zh/notebook/teaching-guide/) · '
              f'[教学基准与示范]({base_url}zh/notebook/teaching-benchmarks/)', "",
              "### 按篇阅读 / Individual chapters and notation", ""]
    index += [f'- [{title}]({urljoin(base_url, url)}) · {summary}' for _, title, summary, url, _ in documents]
    files[Path("static/llms.txt")] = "\n".join(index) + "\n"
    full = ["# 投资学笔记全文 / Investment notebook full text\n\n" + SCOPE]
    full += [namespace_footnotes(text, identity) for identity, _, _, _, text in documents]
    files[Path("static/llms-full.txt")] = "\n\n---\n\n".join(full).rstrip() + "\n"
    return files


def prune_obsolete_markdown(output_root, expected_files):
    """Remove only obsolete files from this exporter's dedicated output namespace."""
    root = Path(output_root).resolve()
    directory = (root / "static/llms").resolve()
    if not directory.is_relative_to(root):
        raise ValueError("LLMS export directory escapes output root")
    expected = {(root / path).resolve() for path in expected_files}
    for path in directory.rglob("*.md"):
        resolved = path.resolve()
        if not resolved.is_relative_to(directory):
            raise ValueError("LLMS output path escapes its owned directory")
        if resolved not in expected:
            path.unlink()
