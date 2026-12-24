"""Verify that the production reading paths work without JavaScript or private data."""
import argparse
import html
import json
import re
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path
from urllib.robotparser import RobotFileParser
from urllib.parse import unquote, urlsplit

from agent_reading import CITE, HEADING, NOTE, mask
from build_notebook import BASE_URL
from llms_export import exportable

ROOT = Path(__file__).resolve().parents[1]
TEX = re.compile(r'<annotation encoding="application/x-tex">(.*?)</annotation>', re.S)
LINK = re.compile(r"\]\((https?://[^)\s]+)")
BAD = re.compile(r"localhost|127\.0\.0\.1|[A-Za-z]:[\\/](?:Users|Fieldnotes)|docs/production|"
                 r"<(?:math|annotation|svg|script|button|span|div|li)\b|<no value>|<nil>|%!|runtime_reading_log")


def read(path):
    return path.read_text(encoding="utf-8-sig")


def data(name):
    return json.loads(read(ROOT / "data" / (name + ".json")))


def check(root):
    root = root.resolve()
    stats, errors, visited, ids = Counter(), [], set(), {}

    def require(condition, message):
        if not condition:
            errors.append(message)

    def target(url):
        parsed = urlsplit(url)
        path = root / unquote(parsed.path).lstrip("/")
        if parsed.path.endswith("/"):
            path = path / "index.html"
        return path

    def verify(url):
        if url in visited or not url.startswith(BASE_URL):
            return
        visited.add(url)
        path = target(url)
        if not path.is_file():
            errors.append(f"Missing reading target {url}")
            return
        anchor = unquote(urlsplit(url).fragment)
        if anchor and path.suffix == ".html":
            if path not in ids:
                ids[path] = set(re.findall(r'\bid=(?:["\x27])?([^"\x27\s>]+)', read(path)))
            require(anchor in ids[path], f"Missing anchor {url}")

    def document(url):
        verify(url)
        text = read(target(url))
        problem = BAD.search(text)
        if problem:
            errors.append(f"{url}: unexpected {problem[0]!r}")
        for link in LINK.findall(text):
            verify(link)
        return text

    def decoded(url):
        return json.loads(document(url))

    directory_url = BASE_URL + "agent/index.json"
    require(directory_url in read(root / "llms.txt"), "No discovery link in llms.txt")
    directory = decoded(directory_url)
    require(directory["site"] == BASE_URL, "Noncanonical site origin")
    verify(directory["notebookText"])
    lookup = BASE_URL + ".well-known/search?q={query}"
    overview = read(root / "llms.txt")
    require(directory["search"] == {"method": "GET", "url": lookup, "type": "text/markdown"}
            and lookup in overview, "Search discovery mismatch")
    for key in ("llms", "sitemap", "geometry", "fieldnotesTree", "html", "robots"):
        verify(directory[key])
    landing = read(target(directory["html"]))
    rules = read(target(directory["robots"])).strip()
    require(directory["html"] == BASE_URL + "agent/" and directory["robots"] == BASE_URL + "robots.txt",
            "Agent landing page and crawler rules must be at the root")
    for key in ("html", "robots"):
        require(directory[key] in overview, f"Missing {key} discovery link in llms.txt")
    parser = RobotFileParser()
    parser.parse(rules.splitlines())
    for bot in ("OAI-SearchBot", "ChatGPT-User", "Googlebot", "Google-Extended", "GoogleOther",
                "GPTBot", "CCBot", "Claude-SearchBot", "Claude-User", "Claude-Agent", "UnlistedBot"):
        for url in (directory_url, directory["html"], directory["robots"], directory["zh"]["index"]):
            require(parser.can_fetch(bot, url), f"Site rules block {bot} on {url}")
        require(not parser.can_fetch(bot, BASE_URL + "wish/example/"), f"Missing path exclusion for {bot}")
    for bot in ("ClaudeBot", "anthropic-ai", "Claude-Web"):
        require(not parser.can_fetch(bot, directory_url), f"Missing training exclusion for {bot}")
    require(parser.site_maps() == [directory["sitemap"]], "Incorrect sitemap in robots.txt")
    for field, expected in (("site-rules", rules), ("site-directory", read(target(directory_url)).strip())):
        block = re.search(rf'<pre id="?{field}"?><code>(.*?)</code></pre>', landing, re.S)
        require(block and html.unescape(block[1]).strip() == expected, f"Stale or missing HTML block {field}")

    def locations(url):
        tree = ET.parse(target(url))
        values = [loc.text for loc in tree.findall(".//{*}loc")]
        require(len(values) == len(set(values)), f"Duplicate location in {url}")
        for loc in values:
            require(loc.startswith(BASE_URL), f"Wrong origin in {url}")
            require(not urlsplit(loc).path.casefold().startswith("/wish/"), "Excluded page in sitemap")
            verify(loc)
        return set(values)

    maps = locations(directory["sitemap"])
    for language in ("zh", "en"):
        locations(BASE_URL + language + "/sitemap.xml")
    book_map = BASE_URL + "sitemap-books.xml"
    require(maps == {book_map, BASE_URL + "zh/sitemap.xml", BASE_URL + "en/sitemap.xml"}, "Sitemap index")
    books = data("anima/books")
    book_urls = {BASE_URL + item["url"].lstrip("/") for item in [*books["volumes"], *books["pages"].values()]}
    require(locations(book_map) == book_urls, "Book sitemap differs from published volumes")
    for url in book_urls:
        page = read(target(url))
        require("noindex" not in page and url in page, f"Unindexable book page {url}")
    stats["book_urls"] = len(book_urls)

    def verify_tex(raw, text, name):
        # Paragraph whitespace and Markdown table separators can change in transit.
        compact = "".join(text.replace(r"\|", "|").split())
        for formula in TEX.findall(raw):
            value = "".join(html.unescape(formula).replace(r"\|", "|").split())
            require(value in compact, f"Missing formula in {name}: {formula[:58]}")
            stats["book_formulas"] += 1

    book_index = document(directory["zh"]["geometry"])
    book_text = {}
    for key, page in books["pages"].items():
        url = BASE_URL + f"agent/zh/geometry/{key}.md"
        text = document(url)
        require(url in book_index and url in read(target(page["url"])), f"Undiscoverable book text {key}")
        require(BASE_URL + page["url"].lstrip("/") in text, f"Missing return link {key}")
        verify_tex(read(ROOT / f"assets/anima/books/{key}.html"), text, key)
        book_text[key] = text
    tags = data("anima/tags")
    geometry = decoded(directory["geometry"])
    require(geometry.keys() == books["tags"].keys(), "Book Tag set mismatch")
    for tag, row in geometry.items():
        item, source = books["tags"][tag], tags[tag]
        require(row["markdown"] == BASE_URL + "agent/zh/geometry/" + item["file"] + ".md"
                and "Tag " + tag in book_text[item["file"]], f"Incorrect chapter for {tag}")
        require(row["html"] == BASE_URL + item["link"].lstrip("/")
                and row["pdf"] == BASE_URL + source["pdf"].lstrip("/")
                and row["folio"] == source["folio"] and row["volume"] == source["vol"] + 1, f"Location of {tag}")
        for key in ("html", "pdf", "markdown"):
            verify(row[key])
    stats["book_tags"] = len(geometry)
    tree = decoded(directory["fieldnotesTree"])
    tree_text = document(directory["zh"]["tree"])
    routes = data("fieldnotes/routes")
    require([r["id"] for r in tree["routes"]] == [r["id"] for r in routes], "Missing exploration branch")
    for row, source in zip(tree["routes"], routes):
        require(row["parent"] == source.get("p") and row["note"] == source["note"]
                and row["question"] == source.get("think") and source["note"] in tree_text, f"Branch {row['id']}")
        expected = [{"label": s["label"], "url": s["url"]} for s in source.get("sources", [])]
        require(row["sources"] == expected and all(s["url"] in tree_text for s in expected),
                f"Sources of {row['id']}")
    stats["fieldnotes_routes"] = len(routes)
    stats["fieldnotes_topics"] = len(tree["topics"])
    terms = data("anima/terms")
    wiki = decoded(directory["wiki"])
    require(Counter(row["slug"] for row in wiki) == Counter(terms.keys()), "Wiki dictionary differs from source")
    catalog = data("fieldnotes/catalog")
    glossary = data("anima/glossary")
    for lang in ("zh", "en"):
        menu = directory[lang]
        index = document(menu["index"])
        require("```json\n" + read(target(directory_url)).strip() + "\n```" in index,
                f"{lang}: inline JSON differs from index.json")
        require("```text\n" + rules + "\n```" in index, f"{lang}: inline robots.txt mismatch")
        require(directory["html"] in index and directory["robots"] in index, f"{lang}: directory discovery")
        require(lookup in index and directory["geometry"] in index, f"Missing discovery in {lang}")
        language_keys = ("accounting", "blog", "tree") if lang == "zh" else ("invest", "papers")
        for key in ("notes", "topics", "glossary", "fieldnotes", "updates", "fieldnotesGuide",
                    "geometry", "library", "about", *language_keys):
            require(menu[key] in index, f"{lang}: missing {key} link")
            verify(menu[key])
        library = decoded(menu["library"])
        sections = {key: document(menu[key]) for key in (["notes", "accounting", "blog"] if lang == "zh"
                                                          else ["notes", "invest", "papers"])}
        require({r["section"] for r in library["articles"]} == (sections.keys() - {"papers"}) | {"about"},
                f"Unexpected library sections for {lang}")
        for row in library["articles"]:
            url = row["markdown"]
            text = document(url)
            require(row["html"] in text and url in read(target(row["html"])), f"Article return links {url}")
            require(url in sections.get(row["section"], index), f"Missing library listing {url}")
            require(not re.search(r'\]\((?:\.\.?/|/|#)', text), f"Relative article link in {url}")
            for heading in row["headings"]:
                require(heading["html"] in text, f"Missing section {heading['html']}")
            if url.endswith("/from-beta-to-conditional-expectation.md"):
                require("#radon-nikodym" in text and text.count("#beta-lab-") == 3, f"Missing beta lab {url}")
            stats["library_articles"] += 1
        for pdf in library["pdfs"]:
            verify(pdf["url"])
            require(pdf["pages"] > 0 and pdf["language"] == lang, f"PDF details {pdf['url']}")
            stats["pdfs"] += 1
        guide = document(menu["geometry"])
        guided = read(ROOT / f"assets/anima/{lang}.html")
        for key, body in re.findall(r'<article\b[^>]*\bid="(G[A-Z0-9]{3})"[^>]*>(.*?)</article>', guided, re.S):
            url = geometry[key]["guided"][lang]
            require(url in guide, f"Missing guided reading {key}")
            text = document(url)
            verify_tex(body, text, url)
            for nested in re.findall(r'\bid="(G[A-Z0-9]{3})"', body):
                require(geometry[nested]["guided"][lang] == url and nested in text, f"Guided Tag {nested}")
            stats["guided_readings"] += 1
        topic_index = document(menu["topics"])
        topics = {}
        for field in data("anima/index")["fields"]:
            url = BASE_URL + f'agent/{lang}/wiki/topics/{field["key"]}.md'
            require(url in topic_index, f"Missing subject {url}")
            topics[field["key"]] = document(url)
        codes = decoded(menu["glossary"])
        require([r["id"] for r in codes] == [r["id"] for r in glossary], f"{lang}: glossary IDs")
        for row, original in zip(codes, glossary):
            for key in ("html", "markdown"):
                verify(row[key])
            require(row["description"] == original["desc"][lang] and row["code"] == original["code"]
                    and row.get("source", "") == original["url"], f'{lang}: glossary {row["id"]}')
        records = decoded(menu["fieldnotes"])
        companies = {r["code"]: r for r in records["current"] + records["archive"]}
        fieldnotes = document(menu["fieldnotesGuide"])
        require(Counter(code for t in tree["topics"] for code in t["codes"]) == Counter(companies.keys()),
                f"{lang}: a company is missing or repeated in the topic index")
        for topic in tree["topics"]:
            url = topic["markdown"][lang]
            require(url in fieldnotes, f"Missing topic {url}")
            text = document(url)
            for code in topic["codes"]:
                company = companies[code]
                require(unquote(company["html"]) in unquote(text)
                        and company["label"] in text and company["clue"] in text, f"{lang}: topic {code}")
        require(records["updated"] == catalog["updated"], f"{lang}: stale public index")
        require(Counter(row["code"] for row in records["current"]) == Counter(catalog["companies"].keys()),
                f"{lang}: Fieldnotes coverage")
        for record in records["current"] + records["archive"]:
            code = record["code"]
            require(set(record) == {"code", "name", "status", "label", "clue", "dates", "trails", "html"},
                    f"Unexpected public fields for {code}")
            require(all(set(t) == {"title", "others"} for t in record["trails"]), f"Extra fields in {code} leads")
            source = catalog["companies"].get(code)
            require((source and record["status"] == source["status"]) or (not source and record["status"] == "archive"),
                    f"{lang}: incorrect status {code}")
            verify(record["html"])
        stats["public_companies"] = len(records["current"])
        stats["glossary"] = len(codes)
        for row in wiki:
            slug = row["slug"]
            entry = terms[slug]
            url = row[lang]
            text = document(url)
            require(url in topics[entry["cat"]], f"Missing subject link {url}")
            require(text.startswith("# " + entry["title"][lang] + "\n"), f"Incorrect title {url}")
            require(row["title"] == entry["title"] and row["aliases"] == entry["aliases"], f"Wrong aliases {url}")
            html_url = BASE_URL + f"{lang}/wiki/{slug}/"
            for section in ["definition", "example", "properties", "connections", "sources"]:
                if not entry["stub"]:
                    require(html_url + "#" + section in text, f"Missing {section} in {url}")
            parts = [part[lang] for part in entry["body"]]
            for number, extra in enumerate(entry["extra"], 1):
                require(html_url + "#more-" + str(number) in text, f"Missing supplement {number}: {url}")
                parts.append(extra["title"][lang])
                parts.extend(part[lang] for part in extra["body"])
            parts.extend(use["note"][lang] for use in entry["uses"])
            for group in entry.get("diagrams", {}).values():
                for diagram in group:
                    require(diagram["svg"][lang] in text, f"Missing diagram {url}")
                    if diagram.get("caption"):
                        parts.append(diagram["caption"][lang])
            for part in parts:
                for tex in TEX.findall(part):
                    require(html.unescape(tex) in text, f"Lost TeX from {url}: {tex[:50]}")
                    stats["tex"] += 1
            for source in entry["sources"]:
                require(source["url"][lang] in text, f"Missing source {url}")
            for loc in entry["locs"]:
                require(loc["pdf"] in text, f"Missing PDF {url}")
            stats["wiki_texts"] += 1

    articles = {entry["url"]: entry for entry in data("notebook")["entries"] if exportable(entry)}
    catalogue = decoded(directory["notebook"])
    route_url = directory["zh"]["readingRoute"]
    verify(route_url)
    route = read(target(route_url))
    for label, body in (("agent directory", landing), ("reading route", route)):
        require("<template data-ref=" not in body and "data-reference=" not in body,
                f"Check whether {label} needs any reference previews")
    require(route_url == BASE_URL + "zh/notebook/reading-route/", "Wrong reading route")
    require("已读" not in re.sub(r"<[^>]+>", "", route), "Read state must come from the reader's browser")
    require(re.findall(r'data-route-entry="?([\w-]+)', route) ==
            [s["id"] for p in data("notebook_map")["reading_route"]["phases"] for s in p["steps"]],
            "Reading route does not follow the plan")
    require(Counter(urlsplit(row["html"]).path for row in catalogue) == Counter(articles.keys()), "Chapter set mismatch")
    expected = set()
    for row in catalogue:
        entry = articles[urlsplit(row["html"]).path]
        verify(row["html"])
        fragment = "#entry-" + row["node"]
        verify(route_url + fragment)
        require(read(target(row["html"])).count(urlsplit(route_url).path + fragment) == 2,
                f'Missing return link at the top or bottom of {row["html"]}')
        packet = read(target(row["packet"]))
        full = document(row["markdown"])
        require([s["id"] for s in row["sections"]] == [m[2] for m in HEADING.finditer(mask(entry["body_markdown"]))],
                f'Section order: {row["node"]}')
        definitions = {n[1]: n[0] for n in NOTE.finditer(full)}
        used = set()
        for section in row["sections"]:
            url = section["url"]
            expected.add(target(url))
            text = document(url)
            require(section["html"] in text and row["markdown"] in text and row["packet"] in text,
                    f"Missing return links in {url}")
            require(url in packet.split("## Supplied entry", 1)[0], f"Missing passage link in {row['packet']}")
            require(text.startswith("# " + section["title"] + "\n"), f"Missing title {url}")
            cites = set(CITE.findall(mask(text)))
            notes = {n[1]: n[0] for n in NOTE.finditer(text)}
            require(cites == set(notes) == set(section["citations"]), f"Citation mismatch {url}")
            require(all(definitions.get(key) == val for key, val in notes.items()), f"Changed source note {url}")
            used.update(cites)
            stats["passages"] += 1
        require(used == set(definitions), f'Lost notes in {row["node"]}')
        stats["source_notes"] += len(used)
    require(expected == set((root / "agent").glob("*/read/*/*.md")), "Stale Agent passages")
    stats["chapters"] = len(catalogue)
    stats["unique_local_links"] = len(visited)
    return stats, errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build-dir", type=Path, required=True)
    stats, errors = check(parser.parse_args().build_dir)
    print(json.dumps(dict(stats=stats, errors=errors[:30], error_count=len(errors)), indent=2, ensure_ascii=False))
    raise SystemExit(1 if errors else 0)
