"""Verify that the production reading paths work without JavaScript or private data."""
import argparse
import html
import json
import re
from collections import Counter
from pathlib import Path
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
    terms = data("anima/terms")
    wiki = decoded(directory["wiki"])
    require(Counter(row["slug"] for row in wiki) == Counter(terms.keys()), "Wiki dictionary differs from source")
    catalog = data("fieldnotes/catalog")
    glossary = data("anima/glossary")
    for lang in ("zh", "en"):
        menu = directory[lang]
        index = document(menu["index"])
        for key in ("notes", "topics", "glossary", "fieldnotes", "updates"):
            require(menu[key] in index, f"{lang}: missing {key} link")
            verify(menu[key])
        document(menu["notes"])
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
    require(Counter(urlsplit(row["html"]).path for row in catalogue) == Counter(articles.keys()), "Chapter set mismatch")
    expected = set()
    for row in catalogue:
        entry = articles[urlsplit(row["html"]).path]
        verify(row["html"])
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
