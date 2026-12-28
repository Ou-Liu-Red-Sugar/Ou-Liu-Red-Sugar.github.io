"""Read one bilingual Wiki article per Markdown file. Python 3.11+, stdlib only.

The body uses the site's Markdown subset. Keep the two language sections
independent down to paragraph and figure placement. Only the section names,
proof references and shared figure IDs have to agree.
"""
import argparse
from collections import defaultdict
from dataclasses import dataclass
from hashlib import sha256
import json
from pathlib import Path
import re
import tomllib
from unicodedata import normalize

ROOT = Path(__file__).resolve().parent / "wiki"
REVIEWED = ROOT.parent / "wiki-reviewed.txt"
PENDING = ROOT.parent / "wiki-pending.json"
LANGUAGES = ("zh", "en")
SECTIONS = {
    "1": ("定义", "Definition"),
    "characterization": ("等价刻画", "Equivalent characterizations"),
    "2": ("例子", "Examples"),
    "3": ("性质", "Properties"),
    "4": ("关联", "Connections"),
    "supplements": ("补充", "Supplements"),
    "uses": ("书中用法", "Uses in the book"),
}
# These headings share the first numbered section and its permanent link.
PRIMARY_HEADINGS = (SECTIONS["1"], ("陈述", "Statement"), ("陈述与证明", "Statement and proof"))
SLUG = re.compile(r"[a-z0-9-]+")
PDF_PAGE = re.compile(r"/[\w./-]+\.pdf#page=[1-9][0-9]*")
IMAGE = re.compile(r'!\[(.*)\]\(#(fig-[\w-]+)( "preview")?\)(?:\n\*(.+)\*)?')
SOURCE = re.compile(r"^```tikz (fig-[\w-]+)(?: (zh|en))?\n(.+?)\n```[ \t]*$", re.M | re.S)
# Named definitions share the primary section, but have language-independent
# anchors. Keep their labels plain so they can also be used in links and search.
DEFINITION = re.compile(r"::: definition \[([^\[\]\n$*<>]+)\] \{#(def-[a-z0-9]+(?:-[a-z0-9]+)*)\}")
# The first paragraph may name a section. Never consume inline emphasis,
# links, or a subheading followed by prose in the same paragraph.
CUSTOM_TOPICS = {"valuation", "markets", "business-analysis"}
SECTION_LABEL = re.compile(r"\*\*([^*<$>\x60\[\]\n]+)\.\*\*")
DEFAULT_ORDER = 1_000_000_000


@dataclass
class Article:
    path: Path
    meta: dict
    title: dict
    sections: dict
    extras: list
    uses: list
    figures: list
    digest: str
    primary_heading: tuple[str, str]
    definitions: list
    section_headings: dict

    @property
    def slug(self):
        return self.path.stem

    @property
    def topic(self):
        return self.path.parent.name


def require(ok, message):
    if not ok:
        raise ValueError(message)


def valid_strings(values):
    return all(isinstance(s, str) and s.strip() for s in values)


def validate_pdf_source(url, destinations):
    """A document label can cover many pages. A page label must name a real link."""
    path, has_fragment, _ = url.partition("#")
    if not path.endswith(".pdf"):
        return
    if has_fragment:
        require(PDF_PAGE.fullmatch(url), f"Invalid [[sources]] PDF page: {url}")
        require(url in destinations, f"Missing [[sources]] PDF page in passages: {url}")
    else:
        require(any(u.startswith(path + "#page=") for u in destinations),
                f"No physical PDF page in passages for [[sources]]: {path}")


def validate_meta(meta):
    lists = {"glossary", "tags", "aliases", "keywords", "related", "redirect_from"}
    allowed = lists | {"order", "catalog_order", "references", "passages", "sources", "illustration", "example", "use_order"}
    require(not (meta.keys() - allowed), f"Unknown fields: {sorted(meta.keys() - allowed)}")
    for field in ("order", "catalog_order"):
        n = meta.get(field, DEFAULT_ORDER)
        require(type(n) is int and n > 0, f"Invalid {field}")
    for key in lists:
        items = meta.get(key, [])
        require(isinstance(items, list) and valid_strings(items), f"Expected an array of strings for {key}")
        if key != "glossary":  # Two occurrences of a printed key can refer to different pages.
            require(len(items) == len(set(items)), f"Duplicate {key}")
    require(meta.get("related") and all(map(SLUG.fullmatch, meta["related"])), "Set related to an array of slugs")
    for slug in meta.get("redirect_from", []):
        require(SLUG.fullmatch(slug) and slug not in {"index", "topics"}, f"Invalid former Wiki slug: {slug}")
    require(isinstance(meta.get("sources", []), list), "Use [[sources]] for each source")
    for source in meta.get("sources", []):
        required = {"collection", "url", "zh", "en"}
        require(isinstance(source, dict) and required <= source.keys() <= required | {"url_en"}
                and valid_strings(source.values()), f"Invalid [[sources]]: {source}")
    require(isinstance(meta.get("passages", []), list), "Set passages to an array of tables")
    destinations = set()
    for passage in meta.get("passages", []):
        require(isinstance(passage, dict) and {"url"} <= passage.keys() <= {"url", "order", "example"}
                and isinstance(passage["url"], str) and type(passage.get("example", False)) is bool
                and type(passage.get("order", 1)) is int and passage.get("order", 1) > 0,
                f"Invalid passage: {passage}")
        url = passage["url"]
        if url.partition("#")[0].endswith(".pdf"):
            require(PDF_PAGE.fullmatch(url), f"Invalid PDF page in passages: {url}")
        require(url not in destinations, f"Duplicate URL in passages: {url}")
        destinations.add(url)
    for source in meta.get("sources", []):
        validate_pdf_source(source["url"], destinations)
        if "url_en" in source:
            validate_pdf_source(source["url_en"], destinations)
    require(isinstance(meta.get("references", []), list), "Use [[references]] for each work")
    for ref in meta.get("references", []):
        fields = {"author", "title", "url", "lang"}
        require(isinstance(ref, dict) and ref.keys() == fields | {"locators"}
                and valid_strings(ref[key] for key in fields) and ref["url"].startswith(("https://", "http://"))
                and isinstance(ref["locators"], list) and ref["locators"], f"Invalid reference: {ref}")
        for loc in ref["locators"]:
            require(isinstance(loc, dict) and {"locator"} <= loc.keys() <= {"locator", "page"}
                    and valid_strings([loc["locator"]]) and type(loc.get("page", 1)) is int
                    and loc.get("page", 1) > 0, f"Invalid locator: {loc}")
    if "illustration" in meta:
        item = meta["illustration"]
        keys = {"model", "section"}
        require(isinstance(item, dict) and (item.keys() == keys or item.keys() == keys | set(LANGUAGES))
                and type(item["section"]) is int and item["section"] in range(4)
                and valid_strings(v for k, v in item.items() if k != "section"), "Invalid [illustration]")
    if "example" in meta:
        item = meta["example"]
        require(isinstance(item, dict) and item.keys() == {"target", "state", "zh", "en"}
                and valid_strings(item.values()), "Invalid [example]")
    order = meta.get("use_order", {})
    require(isinstance(order, dict) and all(type(n) is int and n > 0 for n in order.values()), "Invalid use_order")


def read_meta(raw):
    require(raw.startswith("+++\n"), "Missing +++ TOML header")
    front, sep, body = raw[4:].partition("\n+++\n")
    require(sep, "Unclosed +++ TOML header")
    meta = tomllib.loads(front)
    validate_meta(meta)
    return meta, body.strip()


def source_files(folder=ROOT):
    legacy = list(folder.glob("*.txt"))
    require(not legacy, f"Obsolete subject file {legacy[0] if legacy else ''}. Edit the individual Markdown file.")
    paths = sorted(folder.rglob("*.md"))
    require(paths, f"No Wiki Markdown files in {folder}")
    seen = {}
    for path in paths:
        require(path.parent.parent == folder and SLUG.fullmatch(path.stem) and SLUG.fullmatch(path.parent.name)
                and path.suffix == ".md", f"Expected wiki/<subject>/<slug>.md: {path}")
        require(path.stem not in seen, f"Duplicate Wiki slug: {path} and {seen.get(path.stem)}")
        seen[path.stem] = path
        yield path


def headings(body, level):
    """Return the text before the first heading and (title, text) pairs."""
    parts = re.split(r"(?m)^" + "#" * level + r"[ \t]+(.+?)[ \t]*$", body)
    return parts[0].strip(), [(h.strip(), b.strip()) for h, b in zip(parts[1::2], parts[2::2])]


def parse_tex(raw):
    sources = defaultdict(dict)
    require(not SOURCE.sub("", raw).strip(), "Malformed figure source. Use a fenced tikz block with a figure ID.")
    for name, lang, tex in SOURCE.findall(raw):
        group = sources[name]
        require(lang not in group and tex.strip(), f"Duplicate or empty source for {name} {lang}")
        group[lang] = tex.strip()
    for name, group in sources.items():
        require(set(group) in ({""}, set(LANGUAGES)), f"Supply shared TeX or both zh and en for {name}")
        if "" in group:
            sources[name] = dict.fromkeys(LANGUAGES, group[""])
    return sources


def prose(text):
    # Soft line breaks can wrap prose or a display; a blank line starts a paragraph.
    text = re.sub(r"\$\$\s*\n(.*?)\n[ \t]*\$\$", lambda m: "$$" + m[1].strip() + "$$", text, flags=re.S)
    wrapped = "\n".join(line.strip() for line in text.splitlines())
    wrapped = re.sub(r"(?<=[一-鿿，。？！、；：])\n(?=[一-鿿，。？！、；：])", "", wrapped)
    return wrapped.replace("\n", " ")


def body_text(raw, images, slot, definitions=None):
    blocks = []
    opened = None
    if ":::" in raw:
        raw = re.sub(r"(?m)^:::[^\n]*$", r"\n\n\g<0>\n\n", raw)
    for p in re.split(r"\n[ \t]*\n+", raw.strip()):
        p = p.strip()
        if not p:
            continue
        if p.startswith(":::"):
            require(definitions is not None, "Named definitions belong under ## 定义 / ## Definition")
            if p == ":::":
                require(opened is not None and len(blocks) > opened, "Unmatched or empty definition")
                opened = None
            else:
                marker = DEFINITION.fullmatch(p)
                require(marker and opened is None, f"Invalid or nested definition: {p}")
                title, anchor = marker.groups()
                require(title == title.strip() and anchor not in definitions, f"Invalid or duplicate definition: {p}")
                definitions[anchor] = title
                opened = len(blocks) + 1
            blocks.append(p)
            continue
        img = IMAGE.fullmatch(p)
        if img:
            alt, name, preview, caption = img.groups()
            labels = {k: v for k, v in (("caption", caption), ("alt", alt)) if v}
            require(labels, f"Add an alt text or caption to {name}")
            images[slot].append((name, labels, bool(preview)))
            blocks.append("[diagram]")
            continue
        require("![" not in p and "[diagram]" not in p, f"Invalid figure placement in {slot}: {p[:80]}")
        require(not re.search(r"(?m)^#{1,6}\s|^```|^---$", p), f"Unexpected heading or block in {slot}: {p[:80]}")
        # Accept both tight lists and lists with blank lines between items.
        for line in re.split(r"\n(?=(?:-|\d+\.)[ \t]+)", p):
            value = prose(line)
            blocks.append("• " + value[2:] if value.startswith("- ") else value)
    require(opened is None, "Unclosed definition")
    require(blocks, f"Empty section {slot}")
    return "¶".join(blocks)


def place_images(chunks, images):
    """Adjacent end figures use the section's end slot in the reader data.

    Embedded figures have an explicit position, also visible in quick lookup.
    A terminal image marked "preview" is likewise included in a lookup.
    """
    if not images:
        return chunks
    count = sum(c.count("[diagram]") for c in chunks)
    require(count == len(images), "Inconsistent figure count")
    if chunks[-1].endswith("¶" + "¶".join(["[diagram]"] * count)) and not any(im[2] for im in images):
        chunks[-1] = chunks[-1].rsplit("¶[diagram]", count)[0]
    return chunks

def edition(raw, lang):
    first, sections = headings(raw, 2)
    column = LANGUAGES.index(lang)
    names = {pair[column]: key for key, pair in SECTIONS.items()}
    names.update({pair[column]: "1" for pair in PRIMARY_HEADINGS})
    keys = []
    main, extra, uses = {}, [], {}
    definitions = {}
    images = defaultdict(list)
    if first:
        main["0"] = body_text(first, images, "0")
    for name, body in sections:
        require(name in names, f"Unknown {lang} section {name!r}")
        key = names[name]
        keys.append(key)
        if key in ("supplements", "uses"):
            lead, items = headings(body, 3)
            require(not lead and items, f"Use ### headings under {name}")
            for title, text in items:
                if key == "supplements":
                    slot = f"extra-{len(extra) + 1}"
                    chunks = [body_text(x, images, slot) for x in re.split(r"(?m)^---[ \t]*$", text)]
                    extra.append((title, place_images(chunks, images.get(slot))))
                else:
                    match = re.fullmatch(r"(G[A-Z0-9]+)(?:\.([1-9][0-9]*))?", title)
                    require(match and title not in uses, f"Invalid or duplicate proof reference {title!r}")
                    uses[title] = body_text(text, images, "uses")
                    require("uses" not in images, "Proof references cannot contain diagrams")
        else:
            named = definitions if name == SECTIONS["1"][column] else None
            main[key] = body_text(body, images, key, named)
    require(keys == [k for k in SECTIONS if k in keys], f"Check sequence and duplicates in {lang} sections: {keys}")
    valid = {"1", "2", "3", "4"}
    require(set(main) == {"0", "1"} or (set(main) - {"0", "characterization"} == valid),
            f"Incomplete {lang} edition: {list(main)}")
    for slot, text in main.items():
        main[slot] = place_images([text], images.get(slot))[0]
    return main, extra, uses, images, sections[0][0], definitions


def combine_figures(zh, en, sources):
    require(zh.keys() == en.keys(), "Figures occur in different sections in the two languages")
    figures = []
    seen = set()
    for slot in zh:
        require(len(zh[slot]) == len(en[slot]), f"Unequal numbers of figures in {slot}")
        for (name, labels, _), (other, translated, _) in zip(zh[slot], en[slot]):
            require(name == other and name not in seen, f"Duplicate or out-of-order figure {name}/{other}")
            require(name in sources, f"Missing TeX for {name}")
            require(labels.keys() == translated.keys(), f"Translate the caption and alt text of {name}")
            require(not any(re.search("[一-鿿]", t) for t in translated.values()), f"Chinese in English label for {name}")
            pair = {k: dict(zh=labels[k], en=translated[k]) for k in labels}
            figures.append((slot, pair, sources[name]))
            seen.add(name)
    require(seen == sources.keys(), f"Unused TeX: {sorted(sources.keys() - seen)}")
    return figures


def take_section_headings(path, sections):
    """Keep display labels separate from the definition shown in quick reference."""
    labels = {}
    if path.parent.name not in CUSTOM_TOPICS:
        return labels
    for slot, pair in sections.items():
        if slot not in {"1", "2", "3", "4"}:
            continue
        for lang, text in pair.items():
            first, _, body = text.partition("¶")
            match = SECTION_LABEL.fullmatch(first)
            if not match:
                continue
            title = match[1].strip()
            require(title and body, f"Empty heading or body in {lang} section {slot}")
            require(lang != "en" or not re.search("[一-鿿]", title), f"Expected an English heading: {title}")
            labels.setdefault(lang, {})[slot] = title
            pair[lang] = body
    return labels


def parse(path, raw):
    require("¶" not in raw and "¦" not in raw, "Use Markdown paragraphs and separate language sections")
    meta, body = read_meta(raw)
    require(path.stem not in meta.get("redirect_from", []), f"Self-redirect: {path.stem}")
    lead, parts = headings(body, 1)
    require(not lead and len(parts) in (2, 3), "Use one Chinese and one English H1, followed by optional figure sources")
    source = ""
    if len(parts) == 3:
        heading, source = parts.pop()
        require(heading == "图源 / Figure sources" and source, f"Invalid figure section {heading!r}")
    (zh, left), (en, right) = parts
    require(zh and en and not re.search("[一-鿿]", en), "Expected a Chinese title followed by an English title")
    aliases = set(meta.get("aliases", []))
    keywords = set(meta.get("keywords", []))
    require(not aliases & keywords and not {zh, en} & (aliases | keywords),
            "Duplicate title, alias or search term")
    z, ze, zu, zi, zh_heading, zd = edition(left, "zh")
    e, ee, eu, ei, en_heading, ed = edition(right, "en")
    require(list(zd) == list(ed), "Match definition anchors and their order in the two editions")
    definitions = [dict(id=k, zh=zd[k], en=ed[k]) for k in zd]
    primary_heading = (zh_heading, en_heading)
    require(primary_heading in PRIMARY_HEADINGS, f"Unmatched section headings: {zh_heading} / {en_heading}")
    require(z.keys() == e.keys(), "Match sections in the two editions")
    require(len(ze) == len(ee), "Unequal numbers of supplements")
    require(zu.keys() == eu.keys(), "Unequal proof references")
    sections = {key: dict(zh=value, en=e[key]) for key, value in z.items()}
    section_headings = take_section_headings(path, sections)
    extras = []
    for (zt, zb), (et, eb) in zip(ze, ee):
        require(len(zb) == len(eb), f"Match --- breaks in {zt!r} and {et!r}")
        extras.append(dict(title=dict(zh=zt, en=et), body=[dict(zh=x, en=y) for x, y in zip(zb, eb)]))
    order = meta.get("use_order", {})
    uses = []
    for code, note in zu.items():
        tag, _, step = code.partition(".")
        uses.append((order.get(tag, DEFAULT_ORDER), tag, int(step or 0), dict(zh=note, en=eu[code])))
    require(set(order) <= {u[1] for u in uses}, "Unknown tag in use_order")
    figures = combine_figures(zi, ei, parse_tex(source))
    return Article(path, meta, dict(zh=zh, en=en), sections, extras, uses, figures,
                   sha256(raw.encode()).hexdigest(), primary_heading, definitions, section_headings)


def read_article(path):
    try:
        return parse(path, path.read_text(encoding="utf-8-sig"))
    except ValueError as exc:
        raise ValueError(f"{path}: {exc}") from exc


def load(folder=ROOT):
    docs = [read_article(path) for path in source_files(folder)]
    owners = {d.slug: d.path for d in docs}
    for doc in docs:
        for old in doc.meta.get("redirect_from", []):
            require(old not in owners, f"Wiki URL {old!r} used by {owners.get(old)} and {doc.path}")
            owners[old] = doc.path
    return sorted(docs, key=lambda a: (a.meta.get("catalog_order", DEFAULT_ORDER), a.slug))


def for_readers(articles, *, include_drafts=False, register=REVIEWED):
    """Keep editorial lookups independent of the bilingual reader edition."""
    if include_drafts:
        return articles
    names = set()
    for number, line in enumerate(register.read_text(encoding="utf-8-sig").splitlines(), 1):
        slug = line.partition("#")[0].strip()
        if not slug:
            continue
        require(SLUG.fullmatch(slug) and slug not in names,
                f"{register}:{number}: invalid or repeated Wiki slug {slug!r}")
        names.add(slug)
    missing = names.difference(doc.slug for doc in articles)
    require(not missing, f"{register}: unknown reviewed entries {sorted(missing)}")
    return [doc for doc in articles if doc.slug in names]


@dataclass
class CatalogRecord:
    """Enough to resolve a printed index key or the label of a disabled link."""
    path: Path
    title: dict
    meta: dict

    @property
    def slug(self):
        return self.path.stem


def with_pending(articles, path=PENDING):
    """Supply index records only. Selection and checksums always use real files."""
    if not path.is_file():
        return articles
    present = {doc.slug for doc in articles}
    items = list(articles)
    for slug, row in json.loads(path.read_text(encoding="utf8")).items():
        require(SLUG.fullmatch(slug), f"Invalid catalog slug {slug}")
        if slug in present:
            continue
        require(set(row) <= {"title", "glossary"} and set(row["title"]) == set(LANGUAGES)
                and all(isinstance(t, str) and t.strip() for t in row["title"].values())
                and valid_strings(row.get("glossary", [])), f"Invalid index record for {slug}")
        items.append(CatalogRecord(path.parent / f"{slug}.md", row["title"],
                                   {"glossary": row.get("glossary", [])}))
    return items


def write_pending(articles, path=PENDING, register=REVIEWED):
    """Keep draft prose, figures, aliases and editorial material outside the release."""
    selected = {doc.slug for doc in for_readers(articles, register=register)}
    rows = {}
    for doc in with_pending(articles, path):
        if doc.slug not in selected:
            row = {"title": doc.title}
            if doc.meta.get("glossary"):
                row["glossary"] = doc.meta["glossary"]
            rows[doc.slug] = row
    lines = [json.dumps(key) + ": " + json.dumps(rows[key], ensure_ascii=False) for key in sorted(rows)]
    path.write_text("{\n" + ",\n".join(lines) + "\n}\n", encoding="utf-8", newline="\n")


def digest(articles):
    """Detect stale build products without requiring a TeX installation on CI."""
    rows = (f"{doc.topic}/{doc.slug}.md {doc.digest}\n" for doc in articles)
    return sha256("".join(rows).encode()).hexdigest()


def by_topic(docs):
    return sorted(docs, key=lambda a: (a.topic, a.meta.get("order", DEFAULT_ORDER), a.slug))


# In a case, “Fastenal（`FAST`）” explicitly pairs a name with a short
# label. Index both for lookup, without making either an alias or a link.
CASE_LABEL = re.compile(
    # Permit a final legal suffix (Amazon.com, Inc.), never an arbitrary
    # comma-joined prefix from the preceding company or clause.
    r"(?<![A-Za-z0-9])([a-z]?[A-Z][A-Za-z0-9.&’' -]{1,63}?"
    r"(?:, *(?:Inc(?:orporated)?|Corp(?:oration)?|Ltd|Limited|LLC|LLP|PLC|plc|L\.P|L\.L\.C)\.?)?)"
    r"（(`?)([A-Z][A-Z0-9.-]{1,6})\2）"
)


def numeric_case_labels(pair, references):
    """Confirm a six-digit ticker in both languages against the cited issuers."""
    for match in re.finditer(r"（`([0-9]{6})`）", pair["zh"]):
        code = match[1]
        marker = f"(`{code}`)"
        if marker not in pair["en"]:
            continue
        # The author supplies the boundary in running Chinese. Bare account
        # numbers, dates and unlabeled passages do not identify an issuer.
        authors = {ref["author"] for ref in references}
        names = authors | {name.removesuffix("股份有限公司") for name in authors}
        zh = pair["zh"][:match.start()].rstrip()
        en = pair["en"].split(marker, 1)[0].rstrip()
        short = max((s for s in names if s and zh.endswith(s)), key=len, default="")
        full = max((s for s in authors if en.endswith(s)), key=len, default="")
        if short and full:
            yield short, code
            yield full, code


def example_locations(doc):
    """Use the first explicit mention. Prefer open prose to a folded supplement."""
    if doc.topic not in {"valuation", "markets", "financial-accounting"}:
        return {}
    anchors = {"1": "definition", "2": "example", "3": "properties", "4": "connections",
               "characterization": "characterization"}
    parts = [(anchors.get(key, ""), pair) for key, pair in doc.sections.items()]
    for i, extra in enumerate(doc.extras, 1):
        parts.extend((f"more-{i}", pair) for pair in extra["body"])
    locations = {}
    for anchor, pair in parts:
        for m in CASE_LABEL.finditer(pair["zh"]):
            locations.setdefault((m[1].strip(), m[3]), anchor)
        for label in numeric_case_labels(pair, doc.meta.get("references", [])):
            locations.setdefault(label, anchor)
    return locations


def find(articles, query):
    """Look up an editable file by slug, title, alias or related search term."""
    def key(value):
        return " ".join(normalize("NFKC", value).casefold().split())

    needle = key(query)
    require(needle, "Enter a title, slug, alias or search term")
    matches = []
    code_query = False
    for doc in articles:
        names = [doc.slug, *doc.title.values(), *doc.meta.get("aliases", []), *doc.meta.get("redirect_from", [])]
        names = list(map(key, names))
        terms = list(map(key, doc.meta.get("keywords", [])))
        examples = example_locations(doc)
        terms.extend(key(item) for pair in examples for item in pair)
        if any(code == query.strip() for _, code in examples):
            code_query = True
        terms.extend(key(d[lang]) for d in doc.definitions for lang in LANGUAGES)
        terms.extend(key(labels["1"]) for labels in doc.section_headings.values() if "1" in labels)
        if needle in names:
            rank = 0
        elif needle in terms:
            rank = 1
        elif any(needle in name for name in names + terms):
            rank = 2
        else:
            continue
        matches.append((rank, doc.slug, doc))
    return [doc for rank, _, doc in sorted(matches, key=lambda item: item[:2])
            if not code_query or rank < 2]


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("files", nargs="*", type=Path, help="Validate individual Markdown files")
    cli.add_argument("--find", metavar="TERM", help="Locate a source by name in either language")
    cli.add_argument("--write-pending", action="store_true", help="Export only labels and printed keys for unpublished entries")
    args = cli.parse_args()
    if args.write_pending and (args.files or args.find is not None):
        cli.error("--write-pending needs the full source tree")
    articles = [read_article(path) for path in args.files] if args.files else load()
    if args.write_pending:
        write_pending(articles)
    if args.find is not None:
        found = find(articles, args.find)
        if not found:
            raise SystemExit(f"No Wiki manuscript matches {args.find!r}")
        for doc in found:
            print(f"{doc.title['zh']} · {doc.title['en']}\n{doc.path}")
        return
    print(len(articles), "bilingual Markdown entries,", len({a.topic for a in articles}), "subjects,",
          sum(len(a.figures) for a in articles), "figures,", sum(len(a.extras) for a in articles), "supplements")


if __name__ == "__main__":
    main()
