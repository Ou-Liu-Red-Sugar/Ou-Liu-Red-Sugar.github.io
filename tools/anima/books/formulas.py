"""Precompile the two books' formulae, failing on unrecognised math commands."""
import html, subprocess, unicodedata, functools
from manuscript import *
from diagrams import visual
from build import variant

def definitions(v):
    source=clean(text(dirs[v]/'main.tex'))
    source=source[source.index(r'\newcommand{\One}'):source.index(r'\newcommand{\TermAnchor}')]
    names={}
    for kind,cmd,t in re.findall(r'^\\(newcommand|DeclareMathOperator)\{(\\[A-Za-z]+)\}\{(.+)\}$',source,re.M):
        if kind=='DeclareMathOperator':t=r'\operatorname{'+t+'}'
        names[cmd]=t.replace(r'\AMSbmathbb',r'\mathbb').replace(r'\mathds',r'\mathbb').replace(r'\bbDelta',r'\mathbb{\Delta}')
    names.update({r'\yo':r'\text{よ}',r'\bbDelta':r'\mathbb{\Delta}',r'\mathds':r'\mathbb',r'\AMSbmathbb':r'\mathbb'})
    return names
commands=[definitions(v) for v in (0,1)]
inline=re.compile(r'\$([^$]+)\$')
@functools.lru_cache(None)
def normalize(v,s):
    s=macro(s,'label','!',lambda *_:'')
    s=short(s)
    s=re.sub(r'\\[a-zA-Z]+',lambda m:commands[v].get(m[0],m[0]),s)
    s=s.replace(r'\lhook\joinrel\longrightarrow',r'\hookrightarrow')
    s=s.replace(r"\normalfont\'E","É").replace(r"\normalfont\'e","é")
    s=s.replace(r'\sslash',r'\mathbin{/\mkern-5mu/}')
    if r'@{\;\longrightarrow\;}' in s:
        s=s.replace(r'r@{\;\longrightarrow\;}c@{\;\rightrightarrows\;}l','rcccl')
        arrows=iter([r'&\longrightarrow&',r'&\rightrightarrows&']*3)
        s=re.sub('&',lambda _:next(arrows),s)
    return re.sub(r'@\{(?:\\q+uad)+\}','',s)

def collect(docs):
    from bookmap import terms, chinese_index
    from briefs import steps
    import readings_i, proof_views
    for v, piece in proof_views.sources():
        for expr in inline.findall(piece):yield normalize(v,expr),False
    for piece in readings_i.sources():
        for expr in inline.findall(piece):yield normalize(0,expr),False
    for rows in steps.values():
        for precise in rows:
            for expr in inline.findall(precise):yield normalize(1,expr),False
    for i,records in enumerate((terms(0),terms(1),chinese_index())):
        for _,zh,en,_ in records:
            for s in inline.findall(zh+en):yield normalize(i%2,s),False
    for d in docs:
        for n in d.tree.walk():
            if visual(n) or n.kind in ('itemize','enumerate'):continue
            if n.kind in ('math','equation') or n.raw.startswith(r'\begin{array}'):
                yield normalize(d.v,n.raw),True
            else:
                t=n.raw if n.kind!='friend' else ' '.join(json.loads(n.raw))
                for s in inline.findall(t):
                    yield normalize(d.v,s),False

from mathml import native_math

def format_math(s):
    s=native_math(s)
    s=re.sub(r'<mi mathvariant="(double-struck|sans-serif|script|bold|fraktur)">([a-zA-Z])</mi>',variant,s)
    s=re.sub(r'<mn mathvariant="double-struck">1</mn>',r'<mn>𝟙</mn>',s)
    s=re.sub(r'(<mi(?: mathvariant="normal")?>[a-zA-Z]{2,}</mi>(?:<mo>⁡</mo>)?)(?=<(?:mi|mn|msub|msup)\b)',r'\1<mspace width="0.22em"/>',s)
    return s

class Formulas:
    def __init__(self,docs):
        entries=list(collect(docs))
        table=list(dict.fromkeys(entries))
        source=json.dumps(table,ensure_ascii=False)
        stamp=safeid(source+text(here/'math.cjs'))
        path=cache/('math-'+stamp+'.json')
        if path.exists():
            data=json.loads(text(path))
        else:
            p=subprocess.run(['node',str(here/'math.cjs')],input=source,capture_output=True,encoding="utf8")
            if p.returncode:raise ValueError(p.stderr[-1300:])
            data=json.loads(p.stdout)
            path.write_text(p.stdout,encoding='utf8')
        errors=[(x[0],y['error']) for x,y in zip(table,data,strict=True) if not isinstance(y,str)]
        print(f'{len(entries)} formulae, {len(data)} unique, {len(errors)} errors')
        if errors:
            (cache/'errors.json').write_text(json.dumps(errors,ensure_ascii=False,indent=1),encoding='utf8')
            print(Counter(e.split(' at position')[0][:75] for x,e in errors).most_common(48))
            raise SystemExit(1)
        self.table=dict(zip(table,map(format_math,data)))
    def __call__(self,v,raw,display=False):
        return self.table[normalize(v,raw),display]
if __name__=='__main__':Formulas(load())
