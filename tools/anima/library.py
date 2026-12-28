"""Compile the bilingual cross-disciplinary Wiki and Anima companion. No runtime TeX."""
import argparse
from collections import defaultdict
from html import escape, unescape
import json
import re

import catalog
import crosslinks
from catalog import here, repo, text
from build import inline_math
import wiki_diagrams
import wiki_source

languages = ("zh", "en")
domains = {
    "math": ("数学", "Mathematics"),
    "investing": ("投资与金融", "Investing and finance"),
    "accounting": ("会计与商业", "Accounting and business"),
}
fields = {
    "category": ("math", "范畴论", "Category theory"),
    "algebra": ("math", "代数", "Algebra"),
    "scheme": ("math", "概形", "Schemes"),
    "sheaf": ("math", "层与下降", "Sheaves and descent"),
    "topology": ("math", "拓扑", "Topology"),
    "derived": ("math", "导出几何", "Derived geometry"),
    "motivic": ("math", "母题同伦论", "Motivic homotopy"),
    "operations": ("math", "六函子", "Six operations"),
    "stable": ("math", "稳定同伦论", "Stable homotopy"),
    "measure": ("math", "测度论与实分析", "Measure theory and real analysis"),
    "probability": ("math", "概率与随机分析", "Probability and stochastic analysis"),
    "k-theory": ("math", "连续 K-理论与高阶代数", "Continuous K-theory and higher algebra"),
    "valuation": ("investing", "企业经营与估值", "Fundamentals and valuation"),
    "markets": ("investing", "组合、市场与衍生品", "Portfolios, markets and derivatives"),
    "financial-accounting": ("accounting", "财务会计与三表勾稽", "Financial accounting and statements"),
    "business-analysis": ("accounting", "商业模式与产业结构", "Business models and industry structure"),
}
source_collections = {
    "notes": ("数学笔记与讲义", "Mathematics notes"),
    "notebook": ("投资学笔记", "Investment notebook"),
    "accounting": ("会计学原理", "Accounting principles"),
    "fieldnotes": ("田野笔记", "Fieldnotes"),
}
pack = lambda z, e: dict(zh=z, en=e)
pdfs = ["/papers/notes/" + v + ".pdf" for v in catalog.volumes]


def references(doc):
    for item in doc.meta.get("sources", []):
        col = item["collection"]
        assert col in source_collections, (doc.path, col)
        assert not re.search("[一-鿿]", item["en"]), (doc.path, item)
        yield dict(
            col=col, group=pack(*source_collections[col]),
            url=pack(item["url"], item.get("url_en", item["url"])),
            label=pack(item["zh"], item["en"]),
        )


def senses(rows, pages, articles, preview=False):
    """Resolve printed index keys to pages, in the order of the book catalog."""
    entries = {}
    sources = defaultdict(list)
    lookup = {(r["v"], r["anchor"]): r["t"] for r in rows}
    labels = {r["t"]: r for r in rows}
    for v in range(2):
        for item in catalog.glossary(v):
            sources[("I", "II")[v] + ":" + item["e"]].append(item)
    related = defaultdict(list)
    for doc in articles:
        slug, meta = doc.slug, doc.meta
        locs = {}

        def add(v, p, t=""):
            locs[v, p, t] = dict(v=v, p=p, f=pages[v][p - 1], tag=t, pdf=pdfs[v] + f"#page={p}")

        for key in meta.get("glossary", []):
            assert sources[key], (doc.path, "missing or exhausted glossary key", key)
            src = sources[key].pop(0)
            add(src["v"], src["p"], lookup.get((src["v"], src["anchor"]), ""))
        for tag in meta.get("tags", []):
            row = labels[tag]
            add(row["v"], row["p"], tag)
        aliases = meta.get("aliases", [])
        entry = entries[slug] = dict(title=doc.title, aliases=aliases,
                                      locs=list(locs.values()), sources=list(references(doc)))
        if meta.get("references"):
            entry["references"] = meta["references"]
        if meta.get("keywords"):
            entry["keywords"] = meta["keywords"]
        if meta.get("redirect_from"):
            entry["formerSlugs"] = meta["redirect_from"]
        related[doc.title["zh"].split("（")[0]].append(slug)

    if not preview:
        assert not any(sources.values()), [key for key, values in sources.items() if values]
    for lang in languages:
        assert len({item["title"][lang] for item in entries.values()}) == len(entries)
    for slugs in related.values():
        for slug in slugs:
            entries[slug]["other"] = [s for s in slugs if s != slug]
    return entries


def check_math_balance(s, ctx):
    for p in s.split("¶"):
        assert p.strip(), ctx
        stripped = re.sub(r"\$\$[^$]+?\$\$", "", p)
        assert "$$" not in stripped and stripped.count("$") % 2 == 0, (ctx, p)


def normalize_display_punct(s):
    def repl(m):
        body, punct = m[1].rstrip(), m[2]
        mark = "." if punct in "。." else ","
        if body and body[-1] not in ".,;:?!":
            body = body + mark
        return f"$${body}$$"
    return re.sub(r"\$\$([^$]+?)\$\$\s*([，。；;,.])", repl, s)


INLINE_LINK_RE = re.compile(r"\[\[([a-z0-9][a-z0-9-]{2,})(?:\|([^\]\n]+))?\]\]")


def whole_terms(prose, titles, keywords, related):
    """Keep a related term from linking just part of a longer name in this article."""
    words = set()
    for title in related:
        short = re.split(r"（| \(| / ", title, maxsplit=1)[0].strip().lower()
        if len(short) >= 2:
            words.add(short)
    if not words:
        return []
    # Use only phrases in the actual prose. Never send the catalog, identifiers,
    # or links to unpublished pages to the browser.
    text = prose.lower()
    return sorted({name for candidate in (*titles, *keywords)
                   if (name := candidate.lower()) in text and name not in words
                   and any(word in name for word in words)})


def format_inline(html_seg, lang="zh", titles=None, visible=None, subterms=None):
    # Prose has already been escaped. Keep literal code, explicit Wiki links,
    # and MathML (including its TeX annotation) out of the strong-emphasis pass.
    tokens = []
    def shield(m):
        token = m[0]
        if m[1] is not None:
            # Keep short tickers and ratios on one line, even with spaces.
            label = unescape(m[1])
            attr = ' class="w-symbol"' if label.isascii() and len(label) <= 12 else ""
            token = f"<code{attr}>{m[1]}</code>"
        tokens.append(token)
        return f"\x00M{len(tokens) - 1}\x00"
    masked = re.sub(r"<math\b.*?</math>|`([^`<\n]+)`", shield, html_seg, flags=re.S)
    def link_shield(m):
        slug = m[1]
        raw_lbl = m[2].strip() if m[2] else escape(titles[slug][lang], quote=False)
        lbl = re.sub(r"\*\*([^*\n]+?)\*\*", r"<strong>\1</strong>", raw_lbl)
        # Preserve the author's label, including any emphasis and inline math.
        if visible is not None and slug not in visible:
            return lbl
        # A literal subterm takes the reader to its own definition. The main
        # title, arbitrary labels, and links without a label keep the intro.
        fragment = ""
        if subterms and m[2] and slug in subterms:
            name = unescape(raw_lbl).replace("**", "").casefold()
            fragment = subterms[slug].get((lang, name), "")
        token = (
            f'<a href="/{lang}/wiki/{slug}/{fragment}" data-reference="wiki-{slug}" '
            f'data-no-preview aria-haspopup="dialog">{lbl}</a>'
        )
        tokens.append(token)
        return f"\x00M{len(tokens) - 1}\x00"
    masked = INLINE_LINK_RE.sub(link_shield, masked)
    masked = re.sub(r"\*\*([^*\n]+?)\*\*", r"<strong>\1</strong>", masked)
    while "\x00M" in masked:
        masked = re.sub(r"\x00M(\d+)\x00", lambda m: tokens[int(m.group(1))], masked)
    return masked


def format_blocks(raw_html, lang="zh", titles=None, visible=None, subterms=None):
    out, items, list_kind = [], [], None
    def flush():
        nonlocal list_kind
        if items:
            tag = "ol" if list_kind == "ol" else "ul"
            cls = "w-list w-ol" if list_kind == "ol" else "w-list"
            out.append(f'<{tag} class="{cls}">' + "".join(f"<li>{it}</li>" for it in items) + f"</{tag}>")
            items.clear()
            list_kind = None
    for seg in raw_html.split("¶"):
        seg = seg.strip()
        # The parser has paired the fences and checked both editions. Labels
        # have already been HTML-escaped. Only a full page assigns DOM ids.
        if seg == ":::":
            flush()
            out.append("</div></div>")
            continue
        marker = wiki_source.DEFINITION.fullmatch(seg)
        if marker:
            flush()
            label, anchor = marker.groups()
            out.append(f'<div class="w-def w-named" data-definition="{anchor}"><h3>{label}</h3><div>')
            continue
        if lang == "zh":
            # A run-in list heading takes a period. Leave sentence endings alone.
            seg = re.sub(r"^((?:•|\d+\.)\s*\*\*[^*¶]+?)(?:\*\*。|。\*\*)\s*(?=\S)", r"\1.** ", seg)
        seg = format_inline(seg, lang, titles, visible, subterms)
        if not seg:
            continue
        # A full-width space after a bold list label can hang outside the
        # line box on phones. A word space collapses at the line break.
        seg = re.sub(r"^((?:•|\d+\.)\s*<strong>.*?</strong>)\u3000", r"\1 ", seg, count=1, flags=re.S)
        m_ol = re.match(r"^(\d+)\.\s+(.*)$", seg, flags=re.S)
        if seg == "[diagram]":
            flush()
            out.append("<!--wiki-diagram-->")
        elif seg.startswith("•"):
            if list_kind == "ol":
                flush()
            list_kind = "ul"
            items.append(seg[1:].strip())
        elif m_ol:
            if list_kind == "ul":
                flush()
            list_kind = "ol"
            items.append(m_ol.group(2).strip())
        else:
            flush()
            for ch in re.split(r'(<div class="formula">.*?</div>)', seg, flags=re.S):
                ch = ch.strip()
                if not ch:
                    continue
                # A run-in title ends with a period inside the initial bold
                # phrase. Keep the paragraph and its text intact for existing
                # annotation links. Standalone labels can be accounting titles.
                if ch.startswith("<strong>"):
                    head, end, rest = ch.partition("</strong>")
                    # The inline math wrapper keeps its final period
                    # inside the span to prevent a break before it.
                    if end and head.endswith((".", "</math>.</span>")) and rest.strip():
                        ch = f'<span class="w-subhead" role="heading" aria-level="3">{head}{end}</span>{rest}'
                out.append(ch if ch.startswith('<div class="formula">') else f"<p>{ch}</p>")
    flush()
    return "".join(out)


def prepare_pair(pair, key):
    assert pair["zh"] and pair["en"] and not re.search("[一-鿿]", pair["en"]), key
    for lang in languages:
        check_math_balance(pair[lang], (key, lang))
        pair[lang] = normalize_display_punct(pair[lang])
    return pair


def check_links(key, parts, entries):
    item = entries[key]
    for part in parts:
        assert not re.search(r"\[\[[a-z0-9][a-z0-9-]{2,}(?:\|[^\]\n]+)?\]\]s\b", part["en"]), (
            key, "plural suffix outside [[...]] link", part["en"])
        for lang in languages:
            for match in INLINE_LINK_RE.finditer(part[lang]):
                target = match[1]
                assert target in entries and target != key, (key, "invalid inline link", target)
                # An inline link needs a preview even for another sense of the
                # same name. The page already deduplicates navigation links.
                if target not in item["related"]:
                    item["related"].append(target)


def typeset_texts(items):
    # Keep user prose escaped and formulas semantically marked. One Node call per edition.
    if not items:
        return
    sep = "\x1e"
    source = sep.join(escape(d[l], quote=False) for d in items for l in languages)
    parts = inline_math(source).split(sep)
    assert len(parts) == 2 * len(items)
    for i, d in enumerate(items):
        for j, l in enumerate(languages):
            d[l] = parts[2 * i + j]


def load_glossary(entries, visible):
    gpath = here / "glossary_codes.tsv"
    if not gpath.exists():
        return [], []
    items, compiled = [], []
    seen_ids = set()
    for no, line in enumerate(text(gpath).splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        cols = line.split("\t")
        assert len(cols) == 12, (no, len(cols), line)
        gid, code, kind, pattern, full_en, title_zh, desc_zh, desc_en, slug, url, url_zh, url_en = [c.strip() for c in cols]
        assert re.fullmatch(r"[a-z0-9-]+", gid) and gid not in seen_ids, (no, gid)
        seen_ids.add(gid)
        assert kind in ("abbr", "std"), (no, kind)
        assert not slug or slug in entries, (no, gid, slug)
        if slug and slug not in visible:
            continue
        assert not re.search("[一-鿿]", full_en + " " + desc_en + " " + url_en), (no, gid)
        rx = re.compile(pattern)
        item = dict(
            id=gid,
            code=code,
            kind=kind,
            full=full_en,
            title=pack(title_zh, full_en),
            desc=pack(desc_zh, desc_en),
            slug=slug,
            url=url,
            urlLabel=pack(url_zh, url_en) if url else None,
        )
        items.append(item)
        compiled.append((item, rx))
    return items, compiled


def build(preview=False, *, include_drafts=False):
    rows, pages, selected = catalog.assemble()
    manuscripts = wiki_source.load()
    articles = wiki_source.for_readers(manuscripts, include_drafts=include_drafts or preview)
    visible = {doc.slug for doc in articles}
    # Resolve printed glossary positions and link labels against the full catalog.
    # Only the selected manuscripts are typeset or exposed to the site.
    catalog_docs = wiki_source.with_pending(manuscripts)
    entries = senses(rows, pages, catalog_docs, preview=preview)
    titles_map = {k: e["title"] for k, e in entries.items()}
    titles_by_lang = {lang: {t[lang] for t in titles_map.values()} for lang in languages}
    topics = defaultdict(list)
    snippets = []
    raw_blobs = {}

    def plain(s, lang="zh"):
        if ":::" in s:
            s = wiki_source.DEFINITION.sub(r"\1", s)
            s = re.sub(r"(^|¶):::(?=¶|$)", r"\1", s)
        s = s.replace("[diagram]", "")
        s = INLINE_LINK_RE.sub(lambda m: (m[2].strip() if m[2] else entries[m[1]]["title"][lang]), s)
        s = re.sub(r"`([^`\n]+)`", r"\1", s).replace("$", "").replace("**", "")
        s = re.sub(r"(?:^|¶)\s*(?:•|\d+\.)\s*", " ", s)
        return re.sub(r"\s+", " ", s.replace("¶", " ")).strip()

    for doc in wiki_source.by_topic(articles):
        key, cat = doc.slug, doc.topic
        assert cat in fields, cat
        dom = fields[cat][0]
        entry = entries[key]
        refs = list(doc.meta["related"])
        assert key not in refs and all(k in entries for k in refs), (doc.path, refs)
        content = [prepare_pair(pair, key) for pair in doc.sections.values()]
        no_intro = "0" not in doc.sections
        is_stub = "2" not in doc.sections
        assert dom == "math" or not (no_intro or "characterization" in doc.sections), doc.path
        assert not (is_stub and doc.extras), f"Expand {key} before adding supplements"
        if doc.primary_heading != wiki_source.SECTIONS["1"]:
            entry["primaryHeading"] = pack(*doc.primary_heading)
        if doc.section_headings:
            entry["sectionHeadings"] = doc.section_headings
        if doc.definitions:
            entry["definitions"] = doc.definitions
        if doc.definitions or doc.section_headings:
            indexed = {*doc.title.values(), *entry["aliases"]}
            labels = [d[lang] for d in doc.definitions for lang in languages]
            labels.extend(h["1"] for h in doc.section_headings.values() if "1" in h)
            entry["keywords"] = list(dict.fromkeys([
                *entry.get("keywords", []), *(name for name in labels if name not in indexed)
            ]))
        if "characterization" in doc.sections:
            entry["characterization"] = doc.sections["characterization"]
        # Slots 0–4 are stable even without an introduction. The characterization
        # and the supplements are separate from the numbered sections.
        sections = [doc.sections.get(str(i), pack("", "")) for i in range(2 if is_stub else 5)]
        entry.update(cat=cat, domain=dom, stub=is_stub, related=refs, body=sections, extra=doc.extras, uses=[], codes=[])
        check_links(key, content, entries)
        entry["lead"] = {
            l: plain(next((p for p in content[0][l].split("¶") if not p.startswith(":::")), "")
                     if dom == "math" else content[0][l], l)
            for l in languages
        }
        if examples := wiki_source.example_locations(doc):
            entry["cases"] = [[name, code, anchor] for (name, code), anchor in examples.items()]
            entry["keywords"] = list(dict.fromkeys([
                *entry.get("keywords", []), *(label for pair in examples for label in pair)
            ]))
        names = [*entry["title"].values(), *entry["aliases"], *entry.get("keywords", [])]
        prose = {l: " ".join(plain(p[l], l) for p in content) for l in languages}
        raw_blobs[key] = " ".join([*names, *(p["zh"] + " " + p["en"] for p in content)])
        for lang, headings in doc.section_headings.items():
            text = " ".join(headings.values())
            prose[lang] += " " + text
            raw_blobs[key] += " " + text
        topics[cat].append(key)
        snippets.extend(content)
        for extra in doc.extras:
            parts = [prepare_pair(pair, key) for pair in [extra["title"], *extra["body"]]]
            check_links(key, extra["body"], entries)
            for lang in languages:
                prose[lang] += " " + " ".join(plain(p[lang], lang) for p in parts)
            raw_blobs[key] += " " + " ".join(p["zh"] + " " + p["en"] for p in parts)
            snippets.extend(parts)
        entry["text"] = {l: " ".join([*names, prose[l]]) for l in languages}
        for lang in languages:
            related = (titles_map[k][lang] for k in refs if k in visible)
            phrases = whole_terms(prose[lang], titles_by_lang[lang], entry.get("keywords", []), related)
            if phrases:
                entry.setdefault("wholeTerms", {})[lang] = phrases

    glossary_items, compiled_glossary = load_glossary(entries, visible)
    entries = {key: e for key, e in entries.items() if key in visible}
    subterms = {
        slug: {(lang, d[lang].casefold()): "#" + d["id"]
               for d in e["definitions"] for lang in languages
               if d[lang].casefold() != e["title"][lang].casefold()}
        for slug, e in entries.items() if e.get("definitions")
    }
    for key, entry in entries.items():
        for field in ("related", "other"):
            entry[field] = [slug for slug in entry[field] if slug in visible]
        if entry["domain"] in ("investing", "accounting") and compiled_glossary:
            blob = raw_blobs.get(key, "")
            hits = []
            for item, rx in compiled_glossary:
                m = rx.search(blob)
                if m or item["slug"] == key:
                    pos = -1 if item["slug"] == key else m.start()
                    tier = 0 if item["slug"] == key else (1 if item["kind"] == "abbr" else 2)
                    hits.append((tier, pos, item["id"]))
            hits.sort()
            entry["codes"] = [gid for _, _, gid in hits]
    diagrams = set()
    for doc in articles:
        spec = doc.meta.get("illustration")
        if spec:
            model = spec["model"]
            assert model.isidentifier() and model not in diagrams, (doc.path, model)
            diagrams.add(model)
            entry = entries[doc.slug]
            entry.update(diagram=model, section=spec["section"])
            if "zh" in spec:
                entry["prompt"] = prepare_pair(pack(spec["zh"], spec["en"]), doc.slug)
                snippets.append(entry["prompt"])
    for doc in articles:
        link = doc.meta.get("example")
        if link:
            target, state = link["target"], link["state"]
            assert target in titles_map, doc.path
            if target not in visible:
                continue
            assert target != doc.slug and state.split(".")[0] == entries[target]["diagram"], doc.path
            assert re.fullmatch(r"[a-z]+(?:\.-?\d+)+", state), doc.path
            caption = prepare_pair(pack(link["zh"], link["en"]), doc.slug)
            entries[doc.slug]["exampleLink"] = dict(target=target, state=state, caption=caption)
            snippets.append(caption)
    figures = wiki_diagrams.compile_all(articles=articles)
    diagram_captions = wiki_diagrams.load_for_library(entries, figures)
    snippets.extend(diagram_captions)
    for key, entry in entries.items():
        sections = {str(i): [part] for i, part in enumerate(entry["body"])}
        if "characterization" in entry:
            sections["characterization"] = [entry["characterization"]]
        sections.update({f"extra-{i}": part["body"] for i, part in enumerate(entry["extra"], 1)})
        for slot, parts in sections.items():
            for lang in languages:
                raw = "¶".join(part[lang] for part in parts)
                markers = raw.count("[diagram]")
                if markers:
                    assert markers == raw.split("¶").count("[diagram]"), (key, slot, lang, "diagram must be a separate paragraph")
                    figures = entry["diagrams"].get(slot, [])
                    assert figures, (key, slot, lang, "missing diagram")
                    assert markers == 1 or markers == len(figures), (key, slot, lang, markers, "markers for", len(figures), "figures")
    book_terms = defaultdict(list)
    for key, entry in entries.items():
        for loc in entry["locs"]:
            if loc["tag"]:
                book_terms[loc["tag"]].append(key)
    uses = [(n, doc.slug, tag, step, note) for doc in articles for n, tag, step, note in doc.uses]
    for _, key, tag, step, note in sorted(uses, key=lambda item: item[0]):
        assert tag in selected, (tag, key)
        entry = entries[key]
        assert all(x["tag"] != tag for x in entry["uses"]), (tag, key)
        entry["uses"].append(dict(tag=tag, note=prepare_pair(note, key), step=step))
        if key not in book_terms[tag]:
            book_terms[tag].append(key)
        snippets.append(note)
    tags = {}
    chapters = []
    for row in rows:
        v, k, tag = row["v"], row["k"], row["t"]
        title = pack(row["z"], row["e"])
        assert all(title.values()), tag
        if k == "chapter":
            chapter = tag
            chapters.append(tag)
        snippets.append(title)
        page_link = pdfs[v] + "#page="
        tags[tag] = dict(
            title=title, raw=row["z"] + " " + row["e"], kind=k, chapter=chapter,
            num=row["n"], vol=v, folio=row["f"], pdf=page_link + str(row["p"]),
            reader=tag in selected, editorial=row["editorial"], terms=book_terms[tag],
            refs=[dict(f=pages[v][i - 1], pdf=page_link + str(i)) for i in row["refs"]],
        )
    typeset_texts(snippets)
    inline_punct = re.compile(r'(<math\b(?![^>]*display="block")[^>]*>(?:(?!</math>).)*?</math>)([，。！？、；：,.?!])')
    for cap in diagram_captions:
        for l in languages:
            cap[l] = inline_punct.sub(r'<span class="m-atom">\1\2</span>', cap[l])
    for entry in entries.values():
        parts = entry["body"] + [p for extra in entry["extra"] for p in extra["body"]]
        # A book application may contain prose on both sides of a display.
        # Render its paragraphs and equations as sibling blocks in both readers.
        parts.extend(use["note"] for use in entry["uses"])
        if "characterization" in entry:
            parts.append(entry["characterization"])
        for part in parts:
            for l in languages:
                part[l] = inline_punct.sub(r'<span class="m-atom">\1\2</span>', part[l])
                part[l] = format_blocks(part[l], l, titles_map, visible, subterms)
    # Another author may save a manuscript while TeX is running. Resolve the
    # reading links from the same parsed articles before writing any index.
    if not preview:
        navigation = crosslinks.encode(crosslinks.compile_links(catalog_docs, entries))
    output = repo / "data" / "anima"
    output.mkdir(exist_ok=True, parents=True)
    if glossary_items or not preview:
        (output / "glossary.json").write_text(
            json.dumps(glossary_items, ensure_ascii=False, indent=2) + "\n",
            encoding="utf8",
            newline="\n",
        )
    def save(file, values):
        data = ",\n".join(
            json.dumps(k) + ":" + json.dumps(v, ensure_ascii=False, separators=(",", ":"))
            for k, v in values.items()
        )
        (output / (file + ".json")).write_text("{\n" + data + "\n}\n", encoding="utf8", newline="\n")
    save("terms", entries)
    save("tags", tags)
    domain_list = []
    for dkey, dlabel in domains.items():
        dfields = [k for k, (dom, *_) in fields.items() if dom == dkey and topics[k]]
        if dfields:
            domain_list.append(dict(
                key=dkey,
                title=pack(*dlabel),
                count=sum(len(topics[k]) for k in dfields),
                fields=dfields,
            ))
    save("index", dict(
        sourceHash=wiki_source.digest(articles),
        **({"includesDrafts": True} if include_drafts or preview else {}),
        order=list(tags),
        chapters=chapters,
        expanded=[k for k, e in entries.items() if e["extra"]],
        illustrated=[k for k, e in entries.items() if e["diagrams"] or e.get("diagram") or e.get("exampleLink")],
        stubs=[k for k, e in entries.items() if e["stub"]],
        domains=domain_list,
        fields=[
            dict(key=k, domain=dom, title=pack(zl, el), items=topics[k])
            for k, (dom, zl, el) in fields.items() if topics[k]
        ],
        kinds={k: pack(*v) for k, v in catalog.kinds.items() if any(r["k"] == k for r in rows)},
    ))
    if not preview:
        crosslinks.OUT.write_text(navigation, encoding="utf8", newline="\n")
    print(len(tags), "Tags,", len(articles), "of", len(manuscripts), "bilingual senses,", len(domain_list), "domains,", len(snippets), "text pairs")
    return entries


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview", action="store_true", help="Allow unmatched printed glossary keys in a local draft.")
    parser.add_argument("--include-drafts", action="store_true", help="Include all manuscripts for an isolated editorial build.")
    args = parser.parse_args()
    build(args.preview, include_drafts=args.include_drafts)
