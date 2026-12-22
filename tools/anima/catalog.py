"""Index the Chinese PDF destinations. The TeX list of theorems can lag a page break."""
from collections import defaultdict, Counter
import argparse
import hashlib
import json
import os
from pathlib import Path
import re

import fitz

here = Path(__file__).resolve().parent
repo = here.parents[1]
books = Path(os.environ.get("MATHWRITING", "F:/Mathwriting"))
registry = here / "registry.tsv"
out = repo / "data/anima_index.json"
volumes = ("AG-zh", "Motivic-zh")
kinds = {
    "chapter": ("章", "Chapter"), "section": ("节", "Section"),
    "subsection": ("小节", "Subsection"), "paragraph": ("段", "Paragraph"),
    "bookdiagram": ("图", "Figure"), "figure": ("图", "Figure"),
    "booktable": ("表", "Table"), "equation": ("式", "Equation"),
    "definition": ("定义", "Definition"), "example": ("例", "Example"),
    "remark": ("注", "Remark"), "proposition": ("命题", "Proposition"),
    "theorem": ("定理", "Theorem"), "corollary": ("推论", "Corollary"),
    "lemma": ("引理", "Lemma"), "exercise": ("习题", "Exercise"),
    "warning": ("警告", "Warning"), "notation": ("记号", "Notation"),
    "construction": ("构造", "Construction"), "claim": ("断言", "Claim"),
    "observation": ("观察", "Observation"), "fact": ("事实", "Fact"),
    "convention": ("约定", "Convention"), "idea": ("思路", "Idea"),
    "summary": ("小结", "Summary"),
}
toc = re.compile(r'\\@writefile\{(\w+)\}\{\\contentsline \{([^}]+)\}\{(.*)\}\{([^}]+)\}\{([^}]+)\}\\protected')
label = re.compile(r'\\newlabel\{([^}]+)\}\{\{([^}]*)\}\{([^}]+)\}\{(.*)\}\{([^}]+)\}\{\}\}')
counter = re.compile(r'\\newlabel\{(.*?)@cref\}\{\{\[([^]]*)\]')
numberline = re.compile(r'\\numberline \{([\dA-Z.]+)\}')
extra = {"bookdiagram", "booktable", "equation"}
letters = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"


def text(path):
    return path.read_text(encoding="utf-8-sig")


def key_for(source, used):
    """Assign once. Future editions reuse the recorded Tag even when the number changes."""
    for attempt in range(10000):
        token = hashlib.sha256((source+"."+str(attempt)).encode("utf-8")).digest()
        tag = "G" + "".join(letters[n % len(letters)] for n in token[:3])
        if tag not in used:
            return tag
    raise ValueError("Tag space exhausted")


def title_of(where, raw):
    if where == "loe":
        _, _, title = raw.partition(r"\thmtformatoptarg {")
        title = title.removesuffix("}")
        title = re.sub(r'\\hyperref\s*\[.*?\]\{(.*)\}',r'\1',title)
        # Bibliographical details stay in the original statement.
        title = re.split(r'[，；、 ]*(?:参见|见)?\s*\{?\\blx@', title)[0].rstrip("；，~ {")
    else:
        title = numberline.sub("", raw).replace(r"\nonumberline ", "")
    title = re.sub(r'\\hskip 1em\\relax\s*', '　',title)
    title = title.replace(r"\v {C}", "Č").replace(r"\v {c}", "č").replace(r"\ss ", "ß")
    title = title.replace(r"{\O }", "Ø").replace(r"{\ae }", "æ").replace("--", "–")
    title = re.sub(r'\s+',' ', title.strip().strip("."))
    return title


def accents(value):
    for before,after in [(r"\'e","é"),(r'\"u',"ü"),(r'\"a',"ä"),(r'\"o',"ö"),
                         (r'\"i',"ï"),(r"\ss ","ß"),(r"\v{C}","Č"),(r"~"," ")]:
        value=value.replace(before,after)
    return value


def glossary(i):
    root=books/volumes[i]
    path=root/("main/terminology.tex" if i else "backmatter/Terminology.tex")
    main=text(root/"main.tex")
    aux="\n".join(text(root/(f+".aux")) for f in re.findall(r'^\\include\{([^}]+)\}',main,re.M))
    anchors=dict(re.findall(r'^\\newlabel\{([^}]+)\}.*\}\{([^}]+)\}\{\}\}',aux,re.M))
    doc=fitz.open(repo/"static/papers/notes"/(volumes[i]+".pdf"))
    dest=doc.resolve_names()
    def tidy(value):
        value=re.sub(r'\\emph\{([^}]*)\}',r'\1',value)
        return accents(value.strip()).replace(r"\infty","∞").replace(r"\Proj","Proj").replace(r"\Spec","Spec").replace("$","")
    terms=[]
    for line in text(path).splitlines():
        if i and line.startswith(r"\TermRow"):
            zh,en,key=re.search(r'^\\TermRow\{.*?\}\{([^}]+)\}\{([^}]+)\}\{([^}]+)\}',line).groups()
        elif not i and r"\AGtermref{" in line and "&" in line:
            _,en,zh,last=line.split("&")
            key=re.search(r'\\AGtermref\{([^}]+)\}',last)[1]
        else:
            continue
        assert key in anchors,key
        anchor=anchors[key]
        p=dest[anchor]["page"]+1
        terms.append(dict(z=tidy(zh),e=tidy(en),v=i,p=p,anchor=anchor,key=key))
    doc.close()
    return terms


def read_book(i):
    volume = volumes[i]
    root = books/volume
    pdf = repo/"static/papers/notes"/(volume+".pdf")
    assert pdf.read_bytes() == (root/("main.pdf" if i else "AG-zh.pdf")).read_bytes()
    files = re.findall(r'^\\include\{([^}]+)\}', text(root/"main.tex"), re.M)
    aux = {f:text(root/(f+".aux")) for f in files}
    content = "\n".join(aux.values())
    labels = defaultdict(list)
    for key, num, folio, title, dest in label.findall(content):
        if not key.endswith("@cref"):
            labels[dest].append(key)
    counters = dict(counter.findall(content))
    doc = fitz.open(pdf)
    destinations = doc.resolve_names()
    pages = [p.get_label() for p in doc]
    hits = defaultdict(set)
    start = next(j for j,f in enumerate(pages) if f=="1")
    for page in doc:
        # A table of contents or index entry is a locator rather than an application.
        if page.number < start or page.number+1>=(156 if i else 429):
            continue
        for link in page.get_links():
            if target:=link.get("nameddest"):
                hits[target].add(page.number+1)
    rows = []
    last = {}
    n_corrections = 0
    for file, data in aux.items():
        for line in data.splitlines():
            if item:=toc.match(line):
                where,kind,title,listed,anchor=item.groups()
                num=numberline.search(title)
                no=num[1] if num else ""
                zh=title_of(where,title)
                if kind=="figure":
                    zh="实结点的爆破"
            elif lab:=label.match(line):
                key,no,listed,_,anchor=lab.groups()
                kind=counters.get(key)
                if kind not in extra:
                    continue
                zh=""
            else:
                continue
            assert kind in kinds and anchor in destinations,(anchor,kind)
            page=destinations[anchor]["page"]+1
            folio=pages[page-1]
            if folio!=listed and no:
                n_corrections+=1
                assert no in re.sub(r"\s","",doc[page-1].get_text()), (anchor, no, folio)
            keys=labels[anchor]
            key=keys[0] if keys else file+"!"+kind+"!"+(zh or no)
            if key.startswith(("friend:", "lex:", "tail:")):
                key=file+"!"+kind+"!"+(zh or no)
            # Disambiguate repeated, unlabelled headings within one chapter.
            if not keys and key in last:
                key+="!"+no
            assert key not in last, (file, key, no)
            last[key]=anchor
            refs=sorted(hits[anchor])
            rows.append(dict(v=i,k=kind,n=no,z=zh,f=folio,p=page,labels=keys,editorial=not zh,
                             anchor=anchor,key=volume+"/"+key,refs=refs,file=file))
    assert len(rows)==len(toc.findall(content))+sum(1 for k in counters.values() if k in extra)
    assert len({r["anchor"] for r in rows})==len(rows)
    doc.close()
    print(volume,len(rows),"objects,",n_corrections,"page-break corrections,",sum(len(r['refs']) for r in rows),"backlinks")
    return rows, pages


def load_register():
    table={}
    if registry.exists():
        for row in text(registry).splitlines():
            if not row or row.startswith("#"):
                continue
            tag,key,zh,en=row.split("\t")
            assert key not in table and re.fullmatch(r"G[A-Z0-9]{3}",tag),tag
            table[key]=(tag,zh,en)
    return table


def assemble(update=False):
    from edition import EN
    selected = json.loads(text(here/"tags.json"))
    register=load_register()
    used={t for t,_,_ in register.values()}|set(selected)
    rows=[]
    pages=[]
    found=set()
    for i,volume in enumerate(volumes):
        volume_rows,folios=read_book(i)
        pages.append(folios)
        for j,r in enumerate(volume_rows):
            tag,zh,en=register.get(r["key"],("","",""))
            for unique,(vol,_,target,_,title,physical) in selected.items():
                if vol!=volume:
                    continue
                if target.startswith("after:"):
                    if j==0 or target[6:] not in volume_rows[j-1]["labels"] or r['k']!="remark":
                        continue
                elif target not in r["labels"]:
                    continue
                assert physical==r["p"] and unique not in found and (not tag or tag==unique), (unique,r)
                tag,zh,en=unique,title,EN[unique]
                found.add(unique)
            if not tag:
                assert update, ("Unregistered object",r["key"])
                tag=key_for(r["key"],used)
                used.add(tag)
            r.update(t=tag,z=accents(zh or r["z"]),e=en)
        rows+=volume_rows
    assert found==set(selected) and len(rows)==len({r['t'] for r in rows})
    stale=set(register)-{r["key"] for r in rows}
    assert not stale, ("Realign renamed keys before updating. Never recycle published Tags.",stale)
    if update:
        lines=["# Tag\tVolume/source key\tChinese locator\tEnglish locator"]
        lines.extend("\t".join(r[k] for k in ("t","key","z","e")) for r in rows)
        registry.write_text("\n".join(lines)+"\n",encoding="utf-8",newline="\n")
    return rows,pages,selected


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--register",action="store_true")
    opts=parser.parse_args()
    entries,pages,selected=assemble(opts.register)
    print(Counter(r["k"] for r in entries),len(entries),"Tags")
