"""The small squares used by the proof controls. Compile with the book's fonts."""
from diagrams import Node, write, svgfile, art
from edition import SQUARES
from html import escape
import re,math
def diagram(key,lang="zh"):
    square="line" if key=="ok" else key
    w,v,u,x,top,l,r,bt=tuple(q.strip("$") for q in SQUARES[square]) if square!='thom' else ('W',r'\mathbb A^n','U',r'\mathbb P^n','','','','')
    if key in ('ok','point','cover'):
        no=r'\text{无原像}' if lang=="zh" else r'\text{no lift}'
        missing=(r'\text{漏掉 }' if lang=="zh" else r'\text{misses }')+r'\infty'
        values={'ok':['1','1','1','[1:1]'],'point':[no,'s=0',no,r'\infty'],'cover':['1','1','1',missing]}[key]
        def mark(a,b):
            tint='red!62!black' if b in (no,missing) else 'teal!72!black'
            return r'{\begin{gathered}'+a+r'\\[-1pt]{\color{'+tint+r'}\scriptstyle '+b+r'}\end{gathered}}'
        w,v,u,x=(mark(a,b) for a,b in zip((w,v,u,x),values))
    def arrow(where,op,swap=False):
        label=(',"{'+op+'}"'+("'" if swap else '')) if op else ''
        return r'\ar['+where+label+']'
    raw=r'\begin{tikzcd}[column sep=3.8em,row sep=2.7em] '+w+' '+arrow('r',top)+' '+arrow('d',l,True)+' & '+v+' '+arrow('d',r)+r' \\ '+u+' '+arrow('r',bt,True)+' & '+x+r' \end{tikzcd}'
    return Node('diagram',raw)
def picture(key,lang="zh",title="交换图表"):
    n=diagram(key,lang)
    path=svgfile(1,n)
    code=(art/path).read_text(encoding="utf-8")[:360]
    w,h=[float(re.search(r'\b'+k+r'="(\d+(?:\.\d+)?)',code)[1]) for k in ('width','height')]
    url='/notebook/anima/figures/'+path
    return (f'<figure class="b-art a-cd" data-tex="{escape(n.raw,quote=True)}">'
            f'<a class="b-zoom" href="{url}" aria-label="{escape(title)}">'
            f'<img src="{url}" width="{math.ceil(w)}" height="{math.ceil(h)}" alt="{escape(title)}" style="--art-size:{round(w/9.6,2)}em" loading="lazy"></a></figure>')
if __name__=="__main__":
    write(1,[diagram(k) for k in ('general','thom','puncture','line','point','ok','cover')]+[diagram(k,'en') for k in ('point','cover')])
