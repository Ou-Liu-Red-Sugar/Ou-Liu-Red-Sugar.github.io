"""Compile the bilingual companion from the checked Chinese books. No runtime TeX."""
import argparse
from collections import defaultdict
from html import escape
import json
import re

import catalog
from catalog import here, repo, text
from build import inline_math

languages = ("zh", "en")
fields = {
    "category": ("范畴论", "Category theory"), "algebra": ("代数", "Algebra"),
    "scheme": ("概形", "Schemes"), "sheaf": ("层与下降", "Sheaves and descent"),
    "topology": ("拓扑", "Topology"), "derived": ("导出几何", "Derived geometry"),
    "motivic": ("母题同伦论", "Motivic homotopy"), "operations": ("六函子", "Six operations"),
    "stable": ("稳定同伦论", "Stable homotopy"),
}
pack = lambda z,e: dict(zh=z,en=e)
pdfs = ["/papers/notes/"+v+".pdf" for v in catalog.volumes]


def senses(rows, pages):
    entries = {}
    sources = defaultdict(list)
    lookup = {(r["v"], r["anchor"]):r["t"] for r in rows}
    labels = {r["t"]:r for r in rows}
    for v in range(2):
        for item in catalog.glossary(v):
            sources[("I", "II")[v]+":"+item["e"]].append(item)
    for line in text(here/"senses.tsv").splitlines():
        if not line or line.startswith("#"):
            continue
        columns = line.split("\t")
        if len(columns)==4:
            columns.append("")
        slug,z,e,keys,more = columns
        assert re.fullmatch("[a-z0-9-]+",slug) and slug not in entries,slug
        locs, aliases = {}, []
        def add(v,p,t=""):
            value=dict(v=v, p=p, f=pages[v][p-1], tag=t, pdf=pdfs[v]+f"#page={p}")
            locs[v,p,t]=value
        for key in filter(None,keys.split("|")):
            src = sources[key].pop(0)
            aliases.extend([src["z"].split("，见")[0],src["e"]])
            add(src["v"],src["p"],lookup.get((src["v"],src["anchor"]),""))
        for t in more.split():
            r=labels[t]
            add(r["v"],r["p"],t)
        assert locs, slug
        aliases=list(dict.fromkeys(x for x in aliases if x not in (z,e)))
        entries[slug]=dict(title=pack(z,e),aliases=aliases,locs=list(locs.values()))
    assert not any(sources.values())
    for lang in languages:
        assert len({item['title'][lang] for item in entries.values()})==len(entries)
    related = defaultdict(list)
    for slug,item in entries.items():
        related[item['title']['zh'].split("（")[0]].append(slug)
    for item in entries.values():
        item["other"]=[]
    for name,slugs in related.items():
        if len(slugs)<2:
            continue
        for slug in slugs:
            item=entries[slug]
            item["other"]=[s for s in slugs if s!=slug]
            item["aliases"]=[a for a in item["aliases"] if a not in (name,item['title']['en'].split(' (')[0])]
    entries["distinguished-square"]["aliases"].extend(["区分方块","Nisnevich 方形"])
    entries["a1-homotopy"]["aliases"].append("仿射直线同伦")
    return entries


def read_pairs(path):
    """A leading @ names the record. Each subsequent line holds a zh/en pair."""
    raw=text(path)
    parts=re.split(r"^@ ",raw,flags=re.M)
    assert not parts[0].strip(),path
    for section in parts[1:]:
        first,*lines=section.strip().splitlines()
        pairs=[]
        for line in lines:
            zh,en=line.split("¦")
            assert zh and en and not re.search("[一-鿿]",en), first
            assert all(x.count("$")%2==0 for x in (zh,en)), (first,line)
            assert all(p.strip() and p.count("$")%2==0 for x in (zh,en) for p in x.split("¶")), (first,line)
            pairs.append(pack(zh,en))
        yield first.split(),pairs


def typeset_texts(items):
    # Keep user prose escaped and formulas semantically marked. One Node call per edition.
    sep = "\x1e"
    source = sep.join(escape(d[l],quote=False) for d in items for l in languages)
    parts = inline_math(source).split(sep)
    assert len(parts)==2*len(items)
    for i,d in enumerate(items):
        for j,l in enumerate(languages):
            d[l]=parts[2*i+j]


def build(preview=False):
    rows,pages,selected=catalog.assemble()
    entries=senses(rows,pages)
    topics=defaultdict(list)
    snippets=[]
    seen=set()
    for file in sorted((here/"wiki").glob("*.txt")):
        cat=file.stem
        assert cat in fields,cat
        for (key,*refs),body in read_pairs(file):
            assert key not in seen and key not in refs and len(body)==5,key
            assert refs and len(refs)==len(set(refs)) and all(k in entries for k in refs),key
            entry=entries[key]
            entry.update(cat=cat,related=refs,body=body,extra=[],uses=[])
            # .Plain and .Summary provide the existing bilingual site search with plain prose.
            plain = lambda s: s.replace("$","").replace("¶"," ")
            entry["lead"]={l:plain(body[0][l]) for l in languages}
            entry["text"]={l:" ".join([*entry["title"].values(),*entry["aliases"],
                          *(plain(p[l]) for p in body)]) for l in languages}
            topics[cat].append(key)
            snippets.extend(body)
            seen.add(key)
    missing=set(entries)-seen
    if missing:
        assert preview,f"Missing {len(missing)} senses: {sorted(missing)[:10]}"
        for key in missing:
            del entries[key]
        for item in entries.values():
            item['related']=[t for t in item['related'] if t in entries]
            item['other']=[t for t in item['other'] if t in entries]

    for path in sorted((here/"supplements").glob("*.txt")):
        for (key,),body in read_pairs(path):
            if preview and key in missing:
                continue
            entry=entries[key]
            assert 2 <= len(body),key
            entry["extra"].append(dict(title=body[0],body=body[1:]))
            for l in languages:
                entry["text"][l]+=" "+" ".join(plain(p[l]) for p in body)
            snippets.extend(body)
    diagrams=set()
    for line in text(here/"illustrations.txt").splitlines():
        if not line or line.startswith("#"):
            continue
        key,diagram,section,*prompt=line.split(maxsplit=3)
        if preview and key in missing:
            continue
        assert diagram.isidentifier() and section in ("0","1","2","3") and "diagram" not in entries[key],key
        assert diagram not in diagrams, f"Link to the first example instead of repeating {diagram}"
        diagrams.add(diagram)
        entries[key].update(diagram=diagram,section=int(section))
        if prompt:
            question=pack(*prompt[0].split("¦"))
            entries[key]["prompt"]=question
            snippets.append(question)
    for line in text(here/"examples.txt").splitlines():
        if not line or line.startswith("#"):
            continue
        key,target,state,words=line.split(maxsplit=3)
        if preview and (key in missing or target in missing):
            continue
        assert target!=key and state.split(".")[0]==entries[target]["diagram"],line
        assert re.fullmatch(r"[a-z]+(?:\.-?\d+)+",state) and "exampleLink" not in entries[key]
        caption=pack(*words.split("¦"))
        entries[key]["exampleLink"]=dict(target=target,state=state,caption=caption)
        snippets.append(caption)
    book_terms=defaultdict(list)
    for key,entry in entries.items():
        for loc in entry["locs"]:
            if loc["tag"]:
                book_terms[loc["tag"]].append(key)
    if (here/"uses.txt").exists():
        for (t,key,*steps),body in read_pairs(here/"uses.txt"):
            if preview and key in missing:
                continue
            assert t in selected and len(body)==1,(t,key)
            assert len(steps)<=1,(t,key)
            step = int(steps[0]) if steps else 0
            assert step>0 or not steps,(t,key,step)
            entry=entries[key]
            assert all(x["tag"]!=t for x in entry["uses"]),(t,key)
            entry["uses"].append(dict(tag=t,note=body[0],step=step))
            if key not in book_terms[t]:
                book_terms[t].append(key)
            snippets.extend(body)
    tags={}
    chapters=[]
    for row in rows:
        v,k,tag=row["v"],row["k"],row["t"]
        title=pack(row["z"],row["e"])
        assert all(title.values()),tag
        if k=="chapter":
            chapter=tag
            chapters.append(tag)
        snippets.append(title)
        page_link=pdfs[v]+"#page="
        tags[tag]=dict(title=title,raw=row['z']+' '+row['e'],kind=k,chapter=chapter,
            num=row["n"],vol=v,folio=row["f"],pdf=page_link+str(row["p"]),
            reader=tag in selected,editorial=row["editorial"],terms=book_terms[tag],
            refs=[dict(f=pages[v][i-1],pdf=page_link+str(i)) for i in row["refs"]])
    typeset_texts(snippets)
    # Keep a closing punctuation mark with the formula on its left, even at narrow measures.
    for entry in entries.values():
        parts=entry['body']+[p for extra in entry['extra'] for p in extra['body']]
        for part in parts:
            for l in languages:
                part[l]=re.sub(r'(<math\b[^>]*>(?:(?!</math>).)*?</math>)([，。！？、；：,.?!])',
                               r'<span class="m-atom">\1\2</span>',part[l])
        for part in entry['body']:
            for l in languages:
                part[l]=re.sub(r'\s*¶\s*','</p><p>',part[l])
    output=repo/"data"/"anima"
    output.mkdir(exist_ok=True,parents=True)
    def save(file,values):
        # One line per key keeps diffs of independent entries separate.
        data=",\n".join(json.dumps(k)+":"+json.dumps(v,ensure_ascii=False,separators=(",",":"))
                         for k,v in values.items())
        (output/(file+".json")).write_text("{\n"+data+"\n}\n",encoding="utf8",newline="\n")
    save("terms",entries)
    save("tags",tags)
    save("index",dict(order=list(tags),chapters=chapters,expanded=[k for k,e in entries.items() if e["extra"]],
        fields=[dict(key=k,title=pack(*label),items=topics[k]) for k,label in fields.items() if topics[k]],
        kinds={k:pack(*v) for k,v in catalog.kinds.items() if any(r["k"]==k for r in rows)}))
    print(len(tags),"Tags,",len(seen),"bilingual senses,",len(snippets),"text pairs")
    return entries


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--preview",action="store_true",help="Local check while editing incomplete entries.")
    build(parser.parse_args().preview)
