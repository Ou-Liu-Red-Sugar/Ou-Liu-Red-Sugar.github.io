"""Compile the Chinese books to inert Hugo resources. Never writes to Mathwriting."""
from render import *
import argparse

target=repo/'assets/anima/books'
out=repo/'data/anima/books.json'
def write(path,content):
    path.parent.mkdir(exist_ok=True,parents=True)
    content=content.rstrip()+'\n'
    if not path.exists() or text(path)!=content:path.write_text(content,encoding='utf8',newline='\n')
def display(s):
    return s.replace('\u00a0',' ').replace('\u200b','').strip()
def pack(x):
    return json.dumps(x,ensure_ascii=False,separators=(',',':'))
def reading_routes(b):
    # Stop order follows the two original prefaces and the end of I.1.6.
    # A named detour is anchored to the actual unnumbered passage.
    paths=[
        ('first','初学概形','遇到生象可以先看集合的例子。读完伴随，再看方程怎样给出几何。',
        'G6YX GJ7D GDFC GEPK GN5R GGNK GR9P GKAH GDD6 question GGRG GKNG'),
        ('schemes','学过概形','一个整点 [2∶3]，为什么要用两张坐标卡来写？',
        'G3AJ G2K3 GHHE GLMV'),
        ('bridge','准备读卷二','两条半圆粘成圆周，两个圆盘粘成球面。两次的交叠各是什么？',
        'GZGM G5CZ G58G GA85 GLCS'),
        ('line','从射影直线读起','两张仿射坐标卡都可以缩成一点。粘合时，交叠的部分去了哪里？',
        'G3DU G5CZ GR9J G47X G7QF G77F G7H4 GHPM'),
        ('bott','从代数 K-理论读起','在哪里能认出 Bott 类？怎样让它可逆？',
        'GPN4 GUBC GZJQ G2CL GA62 G9KW G78C G3BC GTGN G7FU'),
        ('double','从一个双点读起','先忘掉标架，再忘掉乘法，最后只记下秩。什么时候才分不清两个点和一个双点？',
        'GMVU G733 GCVF')]
    return [dict(id=key,name=name,lead=lead,vol=int(i>=3),steps=[
        dict(tag=t,url=b.tags[t] if t!='question' else b.get(0,'sec:cat-final-question'))
        for t in ids.split()]) for i,(key,name,lead,ids) in enumerate(paths)]
def compile_books(refresh=False):
    b=Book(load(refresh));r=Renderer(b,Formulas(b.docs))
    vols=[dict(title=titles[v],short=volumes[v],pdf=pdf(v),url=home(v),chapters=[]) for v in (0,1)]
    pages={};tags={};tree=[];sources={};rendered={}
    for pg in b.pages:
        body=r.render(pg)
        if pg.nodes and pg.nodes[0].kind=='chapter':
            first=next((c for d in b.docs if d.entry==pg.chapter for c in d.tree.children if c.kind=='section' and c.tag),None)
            if first:r.split_from[first.tag]=r.count
        for key,t in [('i-2-gbh3','GR77'),('i-2-g83d','GF4T'),('i-3-acc15e50','GB4Q')]:
            if key==pg.file:r.split_from[t]=r.count
        assert pg.file not in pages
        rendered[pg.file]=body
        write(target/(pg.file+'.html'),body)
        ch=pg.chapter or pg.file
        vol=vols[pg.v]
        if ch not in sources:
            tree=[]
            item=dict(id=ch,number='',url=pg.url,name=r.name(pg),pages=[],sections=[])
            if pg.chapter:item['number']=b.nodes[pg.chapter].num
            sources[ch]=item;vol['chapters'].append(item)
        chapter=sources[ch]
        chapter['pages'].append(pg.file)
        name=r.name(pg)
        pages[pg.file]=dict(url=pg.url,vol=pg.v,title=display(untex(name)),name=name,chapter=ch,
            first=chapter['url'],chaptername=chapter['name'],entry=pg.entry,headings=[],id=pg.file,
            prev='',next='',special=pg.special)
        if pg.entry:
            row=b.nodes[pg.entry].row
            pages[pg.file].update(paper=str(row['p']),folio=row['f'])
        for n in pg.walk():
            if not n.tag:continue
            t=n.tag
            assert '<!--from:'+t+'-->' in body and '<!--to:'+t+'-->' in body,t
            if n.kind in heading_types:
                lvl=heading_types.index(n.kind)
                while tree and tree[-1][0]>=lvl:tree.pop()
            label=style(pg.v,n) if n.num else untex(r.meta[t])
            tags[t]=dict(file=pg.file,url=tagurl(t),link=b.tags[t],up=[a[1] for a in tree],label=label)
            if n.kind in heading_types:
                tree.append((lvl,t))
                if lvl:
                    pages[pg.file]['headings'].append(t)
                    # A long section can fill several HTML pages. Only
                    # the actual book hierarchy belongs in the contents.
                    if lvl==1:
                        chapter['sections'].append(t)
                        pages[chapter['pages'][0]].setdefault('outline',[]).append(dict(tag=t,items=[]))
                    elif lvl==2 and chapter['sections']:
                        pages[chapter['pages'][0]]['outline'][-1]['items'].append(t)
    for pg in b.pages:
        if pg.special=='terms' and not pg.v:
            t=pg.entry
            body=rendered[pg.file].replace('<!--to:'+t+'-->','')+'\n<!--to:'+t+'-->'
            write(target/(pg.file+'.html'),body)
    for v in (0,1):
        ids=[k for k,x in pages.items() if x['vol']==v]
        for i,k in enumerate(ids):
            if i:pages[k]['prev']=ids[i-1]
            if i+1<len(ids):pages[k]['next']=ids[i+1]
    for page in pages.values():
        if 'outline' in page:
            page['moved']=tags[page['outline'][0]['tag']]['file']
    for prev,t in [('i-2-gbh3','GR77'),('i-2-g83d','GF4T'),('i-3-acc15e50','GB4Q')]:
        if prev in pages and tags[t]['file']!=prev:pages[prev]['moved']=tags[t]['file']
    for t,items in r.back.items():
        if items:tags[t]['uses']=items
    data=dict(volumes=vols,pages=pages,tags=tags,routes=reading_routes(b))
    write(out,pack(data))
    # Deep links to the initial annotated reader retain their controls, but
    # share the same original, concise proof, and diagrams with this edition.
    from annotated import sync
    for language in ('zh','en'):
        reader=target.parent/(language+'.html')
        write(reader,sync(text(reader),language,data))
    print('books',len(pages),'pages',len(tags),'stable links;',sum(len(x) for x in r.back.values()),'applications')
    print('text',len(''.join(rendered.values())),'characters with MathML;',len(r.images),'individual illustrations')
    return data
if __name__=='__main__':
    parser=argparse.ArgumentParser(__doc__)
    parser.add_argument('--refresh',action='store_true',help='recheck PDF bytes and regenerate source map')
    compile_books(parser.parse_args().refresh)
