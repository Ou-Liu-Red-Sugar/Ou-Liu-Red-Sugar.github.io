"""The interactive overview preserves the book's text, operators and arrows."""
import json
from pathlib import Path
from diagrams import key

unstable='6455116baadf9e'
locations = (
    ('G4PQ','光滑概形'), ('GKZY','Yoneda 嵌入'),
    ('G6QU','筛余完备化'), ('GZ6S','交替局部化公式'),
    ('GQ3H','母题空间'), ('G1PT','添基点'), ('GEHK','带基点母题空间'),
    ('GWK5','分类映射与粘合'),
    ('GB7W','向量丛的分类'), ('GB4K','代数 K-理论'), ('GW79','闭开局部化'),
    ('G9SU','余纤维与缩积'),
    ('G3BN','母题球面'), ('G7TH','Thom 空间'),
    ('GN2K','带支撑商'), ('GYBP','同伦纯性')
)
def overview(r,n,picture):
    from inlines import link,esc
    from bookmap import style
    bounds=json.loads(Path(__file__).with_name('unstable.json').read_text(encoding='utf-8'))
    jumps=[]
    for t,name in locations:
        v=r.tags[t]['vol']
        loc=style(v,r.book.nodes[t]) or '构造概览'
        if loc[0].isdigit():loc='§'+loc
        where=('卷一 · ' if not v else '')+loc
        hint=where+'　'+name
        coords=''.join(f'--{size[0]}{var}:{value}%;' for size,boxes in bounds.items()
                       for var,value in zip('xywh',boxes[t],strict=True))
        jumps.append(link(r.book.tags[t].replace('#','?via=unstable#'),'',
                    f' class="b-hotspot" data-jump="{t}" aria-label="{esc(name+"，"+where)}" style="{coords}"')+
                     '<span class="b-map-hint" aria-hidden="true">'+esc(hint)+'</span>')
    imgs=''.join(f'<img class="b-drawing-{mode}" alt="" src="/notebook/anima/figures/map-unstable-{mode}.svg">'
                 for mode in ('wide','compact'))
    return ('<figure id="map-unstable" class="b-flow" aria-label="从光滑概形到两类母题空间" data-tex="'+esc(n.raw)+'">'+
        '<div class="b-sheet">'+imgs+''.join(jumps)+
        '<div class="b-map-caption">点按图中符号或文字可读原文</div>'+
        picture.split('<img')[0].replace('title="放大原图"','title="查看原书图"')+'原书插图 ↗</a></div></figure>')
