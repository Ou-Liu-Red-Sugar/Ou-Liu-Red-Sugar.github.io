"""Compile the bilingual cross-disciplinary Wiki and Anima companion. No runtime TeX."""
import argparse
from collections import defaultdict
from html import escape, unescape
import json
import re

import catalog
from catalog import here, repo, text
from build import inline_math
import wiki_diagrams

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


def parse_general_sources(raw_sources, slug):
    out = []
    if not raw_sources.strip():
        return out
    for item in filter(None, raw_sources.split("|")):
        parts = [p.strip() for p in item.split("::")]
        if len(parts) == 4:
            col, url, lzh, len_ = parts
            uzh = uen = url
        elif len(parts) == 5:
            col, uzh, uen, lzh, len_ = parts
        else:
            raise ValueError(f"Invalid general source in {slug}: {item}")
        assert col in source_collections, (slug, col)
        assert lzh and len_ and not re.search("[一-鿿]", len_), (slug, item)
        out.append(dict(
            col=col,
            group=pack(*source_collections[col]),
            url=pack(uzh, uen),
            label=pack(lzh, len_),
        ))
    return out


def senses(rows, pages):
    entries = {}
    sources = defaultdict(list)
    lookup = {(r["v"], r["anchor"]): r["t"] for r in rows}
    labels = {r["t"]: r for r in rows}
    for v in range(2):
        for item in catalog.glossary(v):
            sources[("I", "II")[v] + ":" + item["e"]].append(item)
    for line in text(here / "senses.tsv").splitlines():
        if not line or line.startswith("#"):
            continue
        columns = line.split("\t")
        if len(columns) == 4:
            columns.append("")
        slug, z, e, keys, more = columns
        assert re.fullmatch("[a-z0-9-]+", slug) and slug not in entries, slug
        locs, aliases = {}, []
        def add(v, p, t=""):
            value = dict(v=v, p=p, f=pages[v][p - 1], tag=t, pdf=pdfs[v] + f"#page={p}")
            locs[v, p, t] = value
        for key in filter(None, keys.split("|")):
            src = sources[key].pop(0)
            aliases.extend([src["z"].split("，见")[0], src["e"]])
            add(src["v"], src["p"], lookup.get((src["v"], src["anchor"]), ""))
        for t in more.split():
            r = labels[t]
            add(r["v"], r["p"], t)
        assert locs, slug
        aliases = list(dict.fromkeys(x for x in aliases if x not in (z, e)))
        entries[slug] = dict(title=pack(z, e), aliases=aliases, locs=list(locs.values()), sources=[])
    assert not any(sources.values())

    general_path = here / "general_senses.tsv"
    if general_path.exists():
        for line in text(general_path).splitlines():
            if not line or line.startswith("#"):
                continue
            columns = line.split("\t")
            while len(columns) < 5:
                columns.append("")
            slug, z, e, raw_aliases, raw_sources = columns[:5]
            assert re.fullmatch("[a-z0-9-]+", slug) and slug not in entries, slug
            assert z and e and not re.search("[一-鿿]", e), (slug, z, e)
            aliases = [a.strip() for a in raw_aliases.split("|") if a.strip() and a.strip() not in (z, e)]
            aliases = list(dict.fromkeys(aliases))
            gen_sources = parse_general_sources(raw_sources, slug)
            entries[slug] = dict(title=pack(z, e), aliases=aliases, locs=[], sources=gen_sources)

    for lang in languages:
        assert len({item["title"][lang] for item in entries.values()}) == len(entries)
    related = defaultdict(list)
    for slug, item in entries.items():
        related[item["title"]["zh"].split("（")[0]].append(slug)
    for item in entries.values():
        item["other"] = []
    for name, slugs in related.items():
        if len(slugs) < 2:
            continue
        for slug in slugs:
            item = entries[slug]
            item["other"] = [s for s in slugs if s != slug]
            item["aliases"] = [a for a in item["aliases"] if a not in (name, item["title"]["en"].split(" (")[0])]
    if "distinguished-square" in entries:
        entries["distinguished-square"]["aliases"].extend(["区分方块", "Nisnevich 方形"])
    if "a1-homotopy" in entries:
        entries["a1-homotopy"]["aliases"].append("仿射直线同伦")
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


def format_inline(html_seg):
    # Prose has already been escaped. Keep literal code and MathML (including
    # its TeX annotation) out of the strong-emphasis pass.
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
    masked = re.sub(r"\*\*([^*\n]+?)\*\*", r"<strong>\1</strong>", masked)
    return re.sub(r"\x00M(\d+)\x00", lambda m: tokens[int(m.group(1))], masked)


def format_blocks(raw_html):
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
        seg = format_inline(seg.strip())
        if not seg:
            continue
        m_ol = re.match(r"^(\d+)\.\s+(.*)$", seg, flags=re.S)
        if seg.startswith("•"):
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
                out.append(ch if ch.startswith('<div class="formula">') else f"<p>{ch}</p>")
    flush()
    return "".join(out)


def read_pairs(path):
    """A leading @ names the record. Each subsequent line holds a zh/en pair."""
    raw = text(path)
    parts = re.split(r"^@ ", raw, flags=re.M)
    assert not parts[0].strip(), path
    for section in parts[1:]:
        first, *lines = section.strip().splitlines()
        pairs = []
        for line in lines:
            zh, en = line.split("¦")
            assert zh and en and not re.search("[一-鿿]", en), first
            check_math_balance(zh, (first, line))
            check_math_balance(en, (first, line))
            pairs.append(pack(normalize_display_punct(zh), normalize_display_punct(en)))
        yield first.split(), pairs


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


def build(preview=False):
    rows, pages, selected = catalog.assemble()
    entries = senses(rows, pages)
    topics = defaultdict(list)
    snippets = []
    seen = set()

    def plain(s):
        s = re.sub(r"`([^`\n]+)`", r"\1", s).replace("$", "").replace("**", "")
        s = re.sub(r"(?:^|¶)\s*(?:•|\d+\.)\s*", " ", s)
        return re.sub(r"\s+", " ", s.replace("¶", " ")).strip()

    for file in sorted((here / "wiki").glob("*.txt")):
        cat = file.stem
        assert cat in fields, cat
        dom = fields[cat][0]
        for (key, *refs), body in read_pairs(file):
            assert key not in seen and key not in refs and len(body) in (2, 5), (key, len(body))
            assert refs and len(refs) == len(set(refs)) and all(k in entries for k in refs), (key, refs)
            entry = entries[key]
            is_stub = len(body) == 2
            entry.update(cat=cat, domain=dom, stub=is_stub, related=refs, body=body, extra=[], uses=[])
            entry["lead"] = {l: plain(body[0][l]) for l in languages}
            entry["text"] = {
                l: " ".join([*entry["title"].values(), *entry["aliases"], *(plain(p[l]) for p in body)])
                for l in languages
            }
            topics[cat].append(key)
            snippets.extend(body)
            seen.add(key)
    missing = set(entries) - seen
    if missing:
        assert preview, f"Missing {len(missing)} senses: {sorted(missing)[:10]}"
        for key in missing:
            del entries[key]
        for item in entries.values():
            item["related"] = [t for t in item["related"] if t in entries]
            item["other"] = [t for t in item["other"] if t in entries]

    for path in sorted((here / "supplements").glob("*.txt")):
        for (key,), body in read_pairs(path):
            if preview and key in missing:
                continue
            entry = entries[key]
            assert not entry["stub"], f"Stub entry {key} cannot carry supplements until expanded"
            assert 2 <= len(body), key
            entry["extra"].append(dict(title=body[0], body=body[1:]))
            for l in languages:
                entry["text"][l] += " " + " ".join(plain(p[l]) for p in body)
            snippets.extend(body)
    diagrams = set()
    for line in text(here / "illustrations.txt").splitlines():
        if not line or line.startswith("#"):
            continue
        key, diagram, section, *prompt = line.split(maxsplit=3)
        if preview and key in missing:
            continue
        assert diagram.isidentifier() and section in ("0", "1", "2", "3") and "diagram" not in entries[key], key
        assert diagram not in diagrams, f"Link to the first example instead of repeating {diagram}"
        diagrams.add(diagram)
        entries[key].update(diagram=diagram, section=int(section))
        if prompt:
            question = pack(*prompt[0].split("¦"))
            entries[key]["prompt"] = question
            snippets.append(question)
    for line in text(here / "examples.txt").splitlines():
        if not line or line.startswith("#"):
            continue
        key, target, state, words = line.split(maxsplit=3)
        if preview and (key in missing or target in missing):
            continue
        assert target != key and state.split(".")[0] == entries[target]["diagram"], line
        assert re.fullmatch(r"[a-z]+(?:\.-?\d+)+", state) and "exampleLink" not in entries[key]
        caption = pack(*words.split("¦"))
        entries[key]["exampleLink"] = dict(target=target, state=state, caption=caption)
        snippets.append(caption)
    wiki_diagrams.compile_all()
    diagram_captions = wiki_diagrams.load_for_library(entries, preview)
    snippets.extend(diagram_captions)
    book_terms = defaultdict(list)
    for key, entry in entries.items():
        for loc in entry["locs"]:
            if loc["tag"]:
                book_terms[loc["tag"]].append(key)
    if (here / "uses.txt").exists():
        for (t, key, *steps), body in read_pairs(here / "uses.txt"):
            if preview and key in missing:
                continue
            assert t in selected and len(body) == 1, (t, key)
            assert len(steps) <= 1, (t, key)
            step = int(steps[0]) if steps else 0
            assert step > 0 or not steps, (t, key, step)
            entry = entries[key]
            assert all(x["tag"] != t for x in entry["uses"]), (t, key)
            entry["uses"].append(dict(tag=t, note=body[0], step=step))
            if key not in book_terms[t]:
                book_terms[t].append(key)
            snippets.extend(body)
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
        for part in parts:
            for l in languages:
                part[l] = inline_punct.sub(r'<span class="m-atom">\1\2</span>', part[l])
                part[l] = format_blocks(part[l])
    output = repo / "data" / "anima"
    output.mkdir(exist_ok=True, parents=True)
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
    print(len(tags), "Tags,", len(seen), "bilingual senses,", len(domain_list), "domains,", len(snippets), "text pairs")
    return entries


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview", action="store_true", help="Local check while editing incomplete entries.")
    build(parser.parse_args().preview)
