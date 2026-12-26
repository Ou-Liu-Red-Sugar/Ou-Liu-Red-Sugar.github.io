"""Local proof reader. Read only the two compiled chapters, never write in Mathwriting."""
import json, re, subprocess, os, html, unicodedata, sys
from pathlib import Path

here = Path(__file__).resolve().parent
repo = here.parents[1]
sys.path.insert(0, str(repo / "tools"))
from site_origin import BASE_URL
books = Path(os.environ.get("MATHWRITING", "F:/Mathwriting"))
katex = os.environ.get("KATEX", "katex")
read = lambda name: (here/name).read_text(encoding="utf-8")
def unique(items):
    d = dict(items)
    assert len(d) == len(items), "Duplicate Tag"
    return d
tags = json.loads(read("tags.json"),object_pairs_hook=unique)
meta, labels, blocks = {}, {}, {}
volumes = {"AG-zh":("卷一","函子式代数几何","AG-zh.pdf"),"Motivic-zh":("卷二","母题同伦论","main.pdf")}
for volume,(_,_,file) in volumes.items():
    local = repo / "static/papers/notes" / (volume+".pdf")
    assert local.read_bytes() == (books/volume/file).read_bytes(), f"Verify page numbers for {volume}"
for tag,(vol,chapter,label,kind,title,physical) in tags.items():
    assert re.fullmatch(r'G[A-Z0-9]{3}',tag) and (vol,label) not in labels
    labels[vol,label] = tag
    path=books/vol/"main"/chapter
    tex=path.with_suffix(".tex").read_text(encoding="utf-8")
    aux=path.with_suffix(".aux").read_text(encoding="utf-8")
    following=label.startswith("after:")
    occurrence = (r'\begin{bookdiagram}{' if kind=="图" else r'\label{')+label.removeprefix("after:")+'}'
    assert tex.count(occurrence)==1,label
    number, folio = re.findall(re.escape(r'\newlabel{'+label.removeprefix('after:')+'}')+r'\{\{([^\}]+)\}\{(\d+)\}',aux)[0]
    if following:
        number=number.rsplit('.',1)[0]+'.'+str(int(number.split('.')[-1])+1)
        note_line,=[line for line in aux.splitlines() if r'\contentsline {remark}' in line and (r'\numberline {' + number +'}') in line]
        folio=re.search(r'\}\{(\d+)\}\{remark\.',note_line)[1]
    assert int(folio) + (7 if vol=="AG-zh" else 6)==physical,tag
    volume, book, _ = volumes[vol]
    name = "§"+number if kind=="节" else f"{kind} {number}"
    pdf=f"papers/notes/{vol}.pdf#page={physical}"
    meta[tag]=dict(tag=tag,vol=volume,book=book,name=name,title=title,number=number,label=label,
                   page=folio,href="/"+pdf,pdf=BASE_URL+pdf)
    if tag in ('GZGM','GQX7','GRNN','GKDC','G8V6','GP44','GMDG','GP5X','G9JJ','GQ3H'):
        # These have a manually transcribed bilingual statement in the reader,
        # including a text equivalent for each original diagram. Keep the
        # literal proof when one exists, not the surrounding TeX environments.
        proof=""
        if tag in ("GP44","GP5X"):
            proof=tex.split(occurrence,1)[1].split(r"\begin{proof}",1)[1].split(r"\end{proof}",1)[0]
        blocks[tag]=dict(text="",proof=proof)
    elif vol=="AG-zh":
        part=tex.split(r"\label{sec:aff-sphere}")[1].split(r"\ChapterFriend")[0].strip()
        part=re.sub(r'\\Needspace\{.*?\}', '', part)
        part=re.sub(r'\\begin\{bookdiagram\}.*?\\end\{bookdiagram\}',"@@DISCS@@",part,flags=re.S)
        left,right=part.split(r"\begin{remark}")
        note,tail=right.split(r"\end{remark}")
        note=note.split(r"\label{rmk:tate-circle}")[1]
        note="\n".join(l for l in note.splitlines() if not l.startswith((r"\index",r"\zhtermindex")))
        note=re.sub(r'\\zhtermindex(?:\{[^}]*\}){4}', '', note).strip()
        disc="图 2.8.1。在单位圆上 $s=1/t=\\bar t$。翻转 $t$ 盘后，$t=i$ 与 $s=-i$ 相合，两个圆心分别是南极 $0$ 与北极 $\\infty$。"
        blocks[tag]=dict(text={"G3AJ":left.replace("@@DISCS@@",disc)+"\n"+note+"\n"+tail,"G5CZ":disc,"G8MN":note}[tag].strip(),proof="")
        if tag=="G3AJ":
            blocks[tag].update(before=left,after=tail)
    else:
        env={"命题":"proposition","引理":"lemma","定义":"definition","推论":"corollary","注":"remark"}[kind]
        following_source=tex.split(occurrence)[1]
        if following:
            following_source=re.split(r'\\begin\{remark\}(?:\[[^\]]*\])?',following_source,maxsplit=1)[1]
        text,rest=following_source.split(r"\end{"+env+"}",1)
        proof=""
        if rest.strip().startswith(r"\begin{proof}"):
            proof=rest.split(r"\begin{proof}")[1].split(r"\end{proof}")[0].strip()
        blocks[tag]=dict(text=text.strip(),proof=proof)
for tag,b in blocks.items():
    for field,v in b.items():
        v=v.replace(r"\TermAnchor{join}","").replace(r"\qedhere","").replace(r"\leavevmode","")
        v=v.replace(r"\Cref{lem:Nis-square-pushout}","引理 1.4.2 [G2RX]").replace(r"\Cref{prop:B-G}","命题 1.1.8 [GB2H]")
        for name,ref_tag in labels.items():
            if name[0]=='Motivic-zh' and not name[1].startswith("after:"):
                v=v.replace(r'\Cref{'+name[1]+'}',meta[ref_tag]['name']+' ['+ref_tag+']')
        v=re.sub(r"(\[G[A-Z1-9]{3}\])(?=[\u3400-\u9fff])",r"\1 ",v)
        v=v.replace(r'\v{C}ech','Čech')
        for key,num in [('sec:cat-meet-glue','第 1.3.6 小节'),('sec:aff-descent','第 2.5 节'),('sec:proj-compare-lines','第 3.1.6 小节')]:
            v=v.replace(r'\Cref{'+key+'}',num)
        v=v.replace(r'\cite{BH}',"[BH21]").replace(r"\cite[命题~A.2(d)]{BH2021}","[BH21, A.2(d)]").replace(r"\cite[定理~3.2.5]{AHW2017}","[AHW17, 3.2.5]")
        v=re.sub(r'\\G\b',r'\\mathbb G',v)
        v=re.sub(r'\\([ZQC])\b',r'\\mathbb \1',v)
        v=v.replace(r"\Spec",r"\operatorname{Spec}").replace(r"\operatorname {Spec}",r"\operatorname{Spec}")
        b[field]=v.strip()
    if tag=="G3AJ":
        left,tail=b.pop("before"),b.pop("after")
    meta[tag].update(b)

def link(t, override=None):
    target=meta[t]
    return f'<a href="#{t}">{override or target["name"]}</a>'

def excerpt(v):
    v=html.escape(v,quote=False)
    v=v.replace("引理 1.4.2 [G2RX]",link("G2RX")).replace("命题 1.1.8 [GB2H]",link("GB2H"))
    v=v.replace("命题~1.4.6",link("G7QF")).replace("[BH21]",'<a href="/papers/notes/AG-zh.pdf#page=430" target="_blank" rel="noopener">[BH21]</a>')
    v=v.replace("第 1.3.6 小节","[[GZGM@circle|第 1.3.6 小节]]")
    for label,page in [('第 2.5 节',91),('第 3.1.6 小节',120)]:
        v=v.replace(label,f'<a target="_blank" rel="noopener" href="/papers/notes/AG-zh.pdf#page={page}">{label}</a>')
    v=re.sub(r"\\(?:emph|textbf)\{([^{}]+)\}",r"<strong>\1</strong>",v)
    v=v.replace(r"\[","\n\n$$").replace(r"\]","$$\n\n")
    return "\n".join(p.strip() if p.strip().startswith(("$$","@@","<div")) else f"<p>{p.strip()}</p>" for p in re.split(r'\n\s*\n',v) if p.strip())

def variant(match):
    # Chromium only implements mathvariant="normal". Encode mathematical alphabets
    # in the presentation branch; retain the unmodified TeX annotation for export.
    style, letter = match.groups()
    key = style.upper() + (" CAPITAL " if letter.isupper() else " SMALL ") + letter.upper()
    try:
        glyph = unicodedata.lookup("MATHEMATICAL " + key)
    except KeyError:
        glyph = unicodedata.lookup(key)
    return f'<mi mathvariant="normal">{glyph}</mi>'

def inline_math(source):
    from mathml import native_math
    formulas=[]
    def mark(m):
        formulas.append([html.unescape(m[2]).strip(),m[1]=="$$"])
        return "%%MATH"+str(len(formulas)-1)+"%%"
    body=re.sub(r'(\${1,2})([^$]+?)\1',mark,source,flags=re.S)
    render=r"""
    const k=require(process.argv[1]);
    const entries=JSON.parse(require('fs').readFileSync(0,'utf8'));
    const out=entries.map(([formula,displayMode])=>{
      const text=k.renderToString(formula,{displayMode,output:'mathml',throwOnError:true,
        strict:'error',trust:false,macros:{'\\G':'\\mathbb G','\\A':'\\mathbb A','\\C':'\\mathbb C',
          '\\Q':'\\mathbb Q','\\Z':'\\mathbb Z','\\Spec':'\\operatorname{Spec}',
          '\\Proj':'\\operatorname{Proj}','\\Idem':'\\operatorname{Idem}'}});
      return text.slice(text.indexOf('<math'),text.indexOf('</math>')+7);
    });
    process.stdout.write(JSON.stringify(out));
    """
    proc=subprocess.run(["node","-e",render,katex],input=json.dumps(formulas),capture_output=True,encoding="utf8")
    if proc.returncode: raise ValueError(proc.stderr[-2600:])
    data=json.loads(proc.stdout)
    def replace(m):
        i=int(m[1])
        math=re.sub(r'<mi mathvariant="(double-struck|sans-serif|script)">([a-zA-Z])</mi>',variant,native_math(data[i]))
        # KaTeX inserts an invisible Function Application operator, but native
        # MathML engines omit its thin space before a free argument.
        math=re.sub(r'(<mi(?: mathvariant="normal")?>(?:Spec|Proj|Hom|Map|Fun|End|Aut|Sym|Ext|Tor|dim|rank|id|colim|lim|arg|sin|cos|tan|log|exp|ker|im|coker|tr|det|supp|codim|ht|ord|deg|Frac|Gr|gr|Ann|Bl|Tot|fib|cofib|Spf|Pic|Div|rad|Hom|Gal|Sing|Tr)</mi>(?:<mo>⁡</mo>)?)(?=<(?:mi|mn|msub|msup)\b)',r'\1<mspace width="0.22em"/>',math)
        if formulas[i][1]: return '<div class="formula">'+math+'</div>'
        return math
    return re.sub(r"%%MATH(\d+)%%",replace,body)

if __name__=="__main__":
    from edition import typeset
    import argparse
    import library
    cli=argparse.ArgumentParser()
    cli.add_argument("--preview",action="store_true",help="Allow unfinished dictionary entries in a local build.")
    cli.add_argument("--include-drafts",action="store_true",help="Include all manuscripts for an isolated editorial build.")
    args=cli.parse_args()
    entries=library.build(args.preview,include_drafts=args.include_drafts)
    for lang in ("zh","en"):
        target = repo/"assets"/"anima"/(lang+".html")
        target.parent.mkdir(parents=True,exist_ok=True)
        page = typeset(lang,meta,left,tail,read,excerpt,inline_math,entries)
        compiled=repo/'data/anima/books.json'
        if compiled.is_file():
            import sys
            sys.path.insert(0,str(repo/'tools/anima/books'))
            from annotated import sync
            page=sync(page,lang,json.loads(compiled.read_text(encoding='utf8')))
        target.write_text(page,encoding="utf-8",newline="\n")
        print(lang, len(meta), "tags",page.count("<math "), "formulae",len(page.encode("utf-8")),"bytes")
