"""Compile site navigation from the checked-in Wiki, book indexes and passage IDs.

No TeX, Mathwriting checkout, network or third-party Python modules are needed.
Editorial text and translations stay in their respective collections.
"""
import argparse
from collections import Counter, defaultdict
from html import unescape
import json
from pathlib import Path
import re
from urllib.parse import parse_qs, urlsplit

import wiki_source

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DATA = ROOT / "data" / "anima"
OUT = DATA / "crosslinks.json"
STOCHASTIC = "/learning/stochastic.pdf"
LECTURE = "/zh/notes/stochastic-processes-financial-markets/"


def read(path):
    return path.read_text(encoding="utf-8")


def glossary_links(terms, articles):
    """Join on the printed English key, never on approximate title matches.

    Unnumbered terms have a stable r- anchor but no book Tag. Preserve those
    targets from the two generated bilingual indexes, including page breaks.
    """
    keys = {}
    if list(terms) != [doc.slug for doc in articles if doc.slug in terms]:
        raise ValueError("Stale Wiki terms or catalog order. Run python tools/anima/library.py")
    for doc in articles:
        slug = doc.slug
        if slug in terms and (terms[slug]["title"] != doc.title or terms[slug]["cat"] != doc.topic):
            raise ValueError(f"Stale Wiki term {doc.path}. Run python tools/anima/library.py")
        for key in doc.meta.get("glossary", []):
            if keys.setdefault(key, slug) != slug:
                raise ValueError(f"Ambiguous printed glossary key {key}")
    links = defaultdict(dict)
    indexes = {}
    short_names = {}
    for page in ("i-terms", "ii-terms", "i-index"):
        vol = page.split("-")[0]
        v = int(vol == "ii")
        markup = read(ROOT / "assets" / "anima" / "books" / (page + ".html"))
        items = indexes[page] = []
        rows = re.findall(r'<li><a href="([^"]+)">(.*?)</a></li>', markup, re.S)
        for url, cells in rows:
            # MathML includes a TeX annotation as well as the visible glyphs.
            plain = re.sub(r"<annotation\b.*?</annotation>", "", cells, flags=re.S)
            visible = re.findall(r"<span>(.*?)</span>", plain, re.S)
            col = 0 if page == "i-terms" else 1
            english = unescape(re.sub("<[^>]+>", "", visible[col])).replace("\u2061", "")
            folio = re.search(r"<small>(.*?)</small>", cells)[1]
            if page == "i-index":
                # The Chinese index lists synonyms on separate rows. Only use
                # a printed variant from the same volume and printed page.
                slug = short_names[english, folio]
            else:
                slug = keys[vol.upper() + ":" + english]
            if page == "i-terms":
                for part in [english, *english.split(" / ")]:
                    for name in (part, part.split(" (")[0]):
                        if short_names.setdefault((name, folio), slug) != slug:
                            raise ValueError(f"Ambiguous index entry {name}, p. {folio}")
            items.append(slug)
            if "#r-" in url and page != "i-index":
                links[slug][v, folio] = url
        if not rows or len(rows) != markup.count("<li>"):
            raise ValueError(f"Unexpected glossary layout in {page}")
    if set(keys.values()) != {k for items in indexes.values() for k in items}:
        raise ValueError("Inconsistent Wiki and book glossaries")
    # Keep a slot for every printed row so a hidden entry cannot shift the
    # next row's Wiki button onto the wrong line.
    indexes = {page: [slug if slug in terms else "" for slug in items]
               for page, items in indexes.items()}
    tags = json.loads(read(DATA / "books.json"))["tags"]
    book = defaultdict(list)
    for slug, term in terms.items():
        for loc in term["locs"]:
            tag = loc["tag"]
            href = tags[tag]["link"] if tag else links[slug][loc["v"], loc["f"]]
            book[slug].append(href)
    return book, indexes


def checked_links(*, include_drafts=False):
    """Check the files on disk when the link checker runs independently."""
    articles = wiki_source.load()
    index = json.loads(read(DATA / "index.json"))
    selected = wiki_source.for_readers(articles, include_drafts=include_drafts)
    terms = json.loads(read(DATA / "terms.json"))
    if index.get("sourceHash") != wiki_source.digest(selected) or list(terms) != [d.slug for d in selected]:
        raise ValueError("Wiki selection or manuscripts changed. Regenerate the reader with tools/anima/build.py")
    return compile_links(wiki_source.with_pending(articles), terms)


def compile_links(articles, terms):
    """Use the same source snapshot for titles, captions, reading destinations and backlinks."""
    pages = defaultdict(list)
    book, indexes = glossary_links(terms, articles)
    sources = defaultdict(list)
    examples = defaultdict(list)
    seen = set()

    def add(path, slug, fragment):
        if (path, slug) in seen:
            return
        seen.add((path, slug))
        pages[path].append([slug, fragment])

    for slug, hrefs in book.items():
        for href in hrefs:
            path, anchor = href.split("#")
            add(path, slug, anchor)
    # URLs beginning with /notes/ and /fieldnotes/ exist in both languages.
    # All other destinations retain their authored language, including PDFs.
    links = [(doc.slug, row) for doc in articles if doc.slug in terms for row in doc.meta.get("passages", [])]
    for slug, row in sorted(links, key=lambda pair: pair[1].get("order", wiki_source.DEFAULT_ORDER)):
        url = row["url"]
        pdf = bool(wiki_source.PDF_PAGE.fullmatch(url))
        if not pdf and not re.fullmatch(r"/(?:notes/|zh/(?:notebook|accounting)/|fieldnotes/register/)[\w./-]*#[\w:=-]+", url):
            raise ValueError(f"Invalid reading destination for {slug}: {url}")
        if ".." in url or url in sources[slug]:
            raise ValueError(f"Invalid or duplicate reading destination for {slug}: {url}")
        path, fragment = url.split("#")
        sources[slug].append(url)
        if row.get("example"):
            if not pdf:
                raise ValueError(f"Example marker requires a PDF page: {slug} {url}")
            examples[slug].append(url)
        if path == "/fieldnotes/register/":
            add(url, slug, fragment)
        elif pdf:
            if path == STOCHASTIC:
                add(LECTURE, slug, "wiki-" + slug)
        else:
            add(path, slug, fragment)
    filters = {}
    for slug, term in terms.items():
        categories = {"book"} if book.get(slug) else set()
        identifiers = {loc["tag"] for loc in term["locs"] if loc["tag"]}
        # Retain original related reading with no known subsection. Never
        # assign a made-up anchor. Company records supersede the tree root.
        for src in term.get("sources", []):
            # Only HTML readings can substitute one subsection for the document.
            # Check page-specific labels against the actual navigation output.
            for url in dict.fromkeys(src["url"].values()):
                try:
                    wiki_source.validate_pdf_source(url, sources.get(slug, []))
                except ValueError as exc:
                    raise ValueError(f"{slug}: {exc}") from exc
            path = src["url"]["zh"].split("#")[0]
            if path.endswith(".pdf"):
                continue
            if path.startswith(("/zh/notes/", "/zh/fieldnotes/")):
                path = path.removeprefix("/zh")
            if any(u.split("#")[0] == path or (path == "/fieldnotes/" and u.startswith(path))
                   for u in sources.get(slug, [])):
                continue
            sources[slug].append(path)
        if not book.get(slug) and not sources.get(slug) and not term.get("references"):
            raise ValueError(f"No reading destination for {slug}")
        for url in sources.get(slug, []):
            path, _, fragment = url.partition("#")
            area = path.removeprefix("/zh").split("/")[1]
            categories.add("notes" if path.endswith(".pdf") else area)
            if area == "fieldnotes" and fragment:
                identifiers.add(fragment)
            if code := re.match(r"^(nb-[a-z][0-9]+|ac-[0-9]+)", fragment):
                identifiers.add(code[1].upper())
        filters[slug] = [" ".join(sorted(categories)), " ".join(sorted(identifiers))]
    return dict(book=book, sources=sources, pages=pages, glossaries=indexes, filters=filters, examples=examples)


def encode(data):
    # A line per key keeps changes in the generated file reviewable.
    def item(obj):
        return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    return "{\n" + ",\n".join(
        item(section) + ":{\n" + ",\n".join(
            item(key) + ":" + item(value) for key, value in sorted(rows.items())
        ) + "\n}" for section, rows in data.items()
    ) + "\n}\n"


def check_visibility(folder, terms):
    """Catch old pages left by an incremental build and references outside the Wiki."""
    published = set(terms)
    routes = published | {s for item in terms.values() for s in item.get("formerSlugs", [])}
    for lang in ("zh", "en"):
        html = {f.parent.name for f in (folder / lang / "wiki").glob("*/index.html")}
        markdown = {f.stem for f in (folder / "agent" / lang / "wiki").glob("*.md") if f.stem != "index"}
        for kind, actual in (("HTML", html), ("Markdown", markdown)):
            if actual != routes:
                raise ValueError(f"{lang} {kind} Wiki routes differ from the reader edition: {sorted(routes ^ actual)[:8]}")
    directory = [row["slug"] for row in json.loads(read(folder / "agent/wiki.json"))]
    if set(directory) != published or len(directory) != len(published):
        raise ValueError("Stale or duplicate entries in agent/wiki.json")
    hidden = {doc.slug.encode() for doc in wiki_source.with_pending(wiki_source.load())} - {k.encode() for k in routes}
    if hidden:
        targets = re.compile(
            rb"""(?:/wiki/|data-(?:lookup-slug|wiki)=['"]?|data-ref(?:erence)?=['"]?(?:term-G[A-Z0-9]{3}-|wiki-)|[?&#]term-)"""
            rb"""([a-z0-9-]+)(?=[/#\s"'?&>,]|\.md\b)""")
        for path in folder.rglob("*"):
            if path.suffix not in (".html", ".md", ".json", ".xml", ".js", ".txt", ".css") or not path.is_file():
                continue
            leaked = hidden.intersection(targets.findall(path.read_bytes()))
            if leaked:
                raise ValueError(f"{path.relative_to(folder)} refers to hidden Wiki entries: {sorted(leaked)[:5]}")
    print(f"Checked {len(published)} bilingual Wiki entries, {len(routes - published)} redirects and {len(hidden)} hidden manuscripts")


def check_site(folder, data):
    """Ordinary link checks cannot see a fragment encoded inside ?from=."""
    check_visibility(folder, json.loads(read(DATA / "terms.json")))
    books = json.loads(read(DATA / "books.json"))
    tags = json.loads(read(DATA / "tags.json"))
    expected = defaultdict(set)
    for key, rows in data["pages"].items():
        path = key.split("#")[0]
        if path.startswith(("/fieldnotes/", "/notes/")):
            for lang in ("zh", "en"):
                expected["/" + lang + path].update(map(tuple, rows))
        else:
            expected[path].update(map(tuple, rows))
    for name, items in data["glossaries"].items():
        page = books["pages"][name]
        routes = [page["url"]]
        if page.get("entry"):
            routes.append(books["tags"][page["entry"]]["url"])
        for path in routes:
            seen = Counter()
            for slug in items:
                if not slug:
                    continue
                seen[slug] += 1
                suffix = "" if seen[slug] == 1 else f"-{seen[slug]}"
                expected[path].add((slug, f"wiki-{slug}{suffix}"))
    for tag, meta in tags.items():
        for slug in meta.get("terms", []):
            expected[books["tags"][tag]["url"]].add((slug, tag))
            for lang in ("zh", "en"):
                expected[f"/{lang}/notes/anima-of-geometry/tags/"].add((slug, tag))

    link_pattern = re.compile(r'''<a\b[^>]*?\bhref=["']?([^"'\s>]+)''')
    id_pattern = re.compile(r'''\sid=["']?([\w:.-]+)''')
    checked = 0
    for path, pairs in expected.items():
        html = read(folder / path.lstrip("/") / "index.html")
        ids = set(id_pattern.findall(html))
        # Short notes also link one selected occurrence in each translation.
        # The same term must have a section link with a shared preview.
        if re.fullmatch(r"/(zh|en)/notes/[^/]+/", path):
            inline = Counter(re.findall(r"""\sid=["']?term-([\w-]+)(?=["'\s>])""", html))
            for slug, count in inline.items():
                if count != 1 or not any(key == slug for key, _ in pairs):
                    raise ValueError(f"Duplicate or unregistered inline Wiki term in {path}: {slug}")
                pairs.add((slug, f"term-{slug}"))
        found = set()
        for href in link_pattern.findall(html):
            if "/wiki/" not in href or "?from=" not in href:
                continue
            url = urlsplit(unescape(href))
            slug = url.path.rstrip("/").split("/")[-1]
            source, = parse_qs(url.query)["from"]
            anchor = urlsplit(source).fragment
            if source != path + "#" + anchor or anchor not in ids:
                raise ValueError(f"Broken Wiki return link in {path}: {source}")
            if url.path != f"/{path.split('/')[1]}/wiki/{slug}/":
                raise ValueError(f"Incorrect Wiki language in {path}: {href}")
            found.add((slug, anchor))
            checked += 1
        if pairs != found:
            raise ValueError(f"Unexpected Wiki links on {path}: {sorted(pairs ^ found)[:5]}")
    print(f"Checked {checked} Wiki return links across {len(expected)} pages")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--check", action="store_true", help="Check instead of rewriting the navigation index")
    cli.add_argument("--build-dir", type=Path, help="Also verify encoded return links in this Hugo build")
    cli.add_argument("--include-drafts", action="store_true", help="Check an isolated editorial build including all manuscripts")
    args = cli.parse_args()
    data = checked_links(include_drafts=args.include_drafts)
    payload = encode(data)
    if args.check:
        if not OUT.is_file() or read(OUT) != payload:
            raise SystemExit("Stale Wiki navigation. Run python tools/anima/library.py")
    else:
        OUT.write_text(payload, encoding="utf-8", newline="\n")
    print(len(data["book"]), "book senses,", len(data["sources"]), "other linked senses,",
          sum(map(len, data["pages"].values())), "return links")
    if args.build_dir:
        check_site(args.build_dir, data)


if __name__ == "__main__":
    main()
