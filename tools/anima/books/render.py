"""Render the structure of each Chinese chapter. Navigation lives in Hugo."""
from inlines import *
from study import Readings
import proof_views
import math
heading_types=('chapter','section','subsection','subsubsection','paragraph')
def link_title(t):
    return re.sub(r'\s+',' ',t).strip()
def anchor(k):return f'<span class="b-anchor" id="{k}"></span>'

def reading_blocks(nodes):
    """A TeX margin anchor can fall inside a sentence, even just before a comma.

    Keep the two pieces of text in one paragraph in HTML. Defer the linked
    illustration until the sentence (possibly a displayed formula) is over.
    Chapter tails, full-spread art and section boundaries keep their positions.
    """
    margin=('PageFriend','LongFriend','FolioFriend')
    displays=('math','equation','diagram','bookdiagram','figure','table','booktable')
    stop=('。','！','？','。”','！”','？”','.',r'\end{aligned}')
    i=0
    while i<len(nodes):
        n=nodes[i];i+=1
        if (n.kind!='p' or n.raw.rstrip().endswith(stop) or i>=len(nodes)
            or nodes[i].kind!='friend' or nodes[i].opt not in margin):
            yield n,None
            continue
        aside=nodes[i];i+=1
        tail=None
        if i<len(nodes) and nodes[i].kind=='p':
            tail=nodes[i];i+=1
        yield n,tail
        last=tail or n
        while not last.raw.rstrip().endswith(stop) and i<len(nodes):
            block=nodes[i]
            if block.kind not in displays and not (block.kind=='p' and last.kind in displays):break
            yield block,None
            i+=1
            if block.kind in ('diagram','table','booktable','figure'):break
            last=block
        yield aside,None

class Renderer(Inline):
    def __init__(self,book,formulas):
        super().__init__(book,formulas)
        self.study=Readings(book,formulas)
        self.dials=text(repo/'assets/anima/zh.html').split('id="G5CZ"',1)[1].split('</figure>',1)[0].split('<div class="a-art">',1)[1]
        self.meta={x.tag:self.tags[x.tag]['title']['zh'] for x in book.nodes.values()}
        self.back=defaultdict(list)
        self.usage=Counter()
        self.images={}
        self.captions=set()
        self.tagowner=''
        self.split_from={}
    def tagtitle(self,t):
        if not t:return ''
        n=self.book.nodes[t]
        label=self.meta[t]
        return (esc(style(n.row['v'],n))+'　'+label) if n.num else label
    def name(self,pg):
        if pg.nodes and not pg.nodes[0].tag:return self.prose(pg.nodes[0].raw)
        return self.tagtitle(pg.entry) if pg.entry else esc(pg.title)
    def tag(self,n):
        if not n.tag:return ''
        t=n.tag;row=self.tags[t]
        s=f'<a class="b-tag" title="引用 · Tag {t}" aria-label="引用 Tag {t}" href="{tagurl(t)}#cite">引用</a>'
        return f'<span class="b-loc">{s}</span>'
    def auxiliary(self,n):
        return ''.join(anchor(k) for k in self.book.local[id(n)])
    def diagram(self,n):
        name=svgfile(self.v,n);file=art/name
        start=text(file)[:360]
        w,h=[float(re.search(r'\b'+k+r'="(\d+(?:\.\d+)?)',start)[1]) for k in ('width','height')]
        self.images[name]=(w,h)
        url='/notebook/anima/figures/'+name
        # Unnumbered commutative diagrams carry the actual source for copying.
        tex=''
        if r'\begin{tikzcd}' in n.raw:
            tex=' data-tex="'+esc(n.raw.replace('\r','').replace('\n',' '))+'"'
        if n.tag:
            title=self.number(n,style(self.v,n))+'　'+self.meta[n.tag]
            caption='<figcaption><span>'+title+'</span>'+self.tag(n)+'</figcaption>'
        else:
            caption=''
            title='交换图表' if tex else '原书插图'
        size=f'width="{math.ceil(w)}" height="{math.ceil(h)}" style="--art-size:{round(w/11,2)}em"'
        picture=link(url,f'<img src="{url}" {size} alt="{esc(untex(title))}" decoding="async" loading="lazy">',' class="b-zoom" title="放大原图"')
        import navigation
        if self.v and navigation.key(n)==navigation.unstable:return navigation.overview(self,n,picture)
        if n.tag=='G5CZ':
            picture=('<div class="a-disks" data-disks="full" hidden><div class="a-art">'+
                     self.dials.replace('<figcaption','<div class="b-live-text"').replace('</figcaption>','</div>')+
                     '</div><div class="b-disk-fallback">'+picture+'</div>')
        return '<figure class="b-art"'+self.ident(n)+tex+'>'+caption+picture+'</figure>'
    def companion(self,n):
        here,target,file,words=friend(n)
        body=self.prose(words)
        src=resource(self.v,file);name=names(file)
        group='album' if here=='friend:all' else 'tail' if here.startswith('tail:') else 'aside'
        if group=='album':target_url=base+'read/#album';title='翻看两卷合照'
        else:
            target_url=self.book.get(self.v,target)
            label=self.book.aux[self.v].get(target,('',''))[1]
            title='跟着'+name+'去'+('第 '+label+' 页' if label and label.isnumeric() else '下一处')
        if group=='album':body=title
        return ('<aside class="b-companion b-'+group+'">'+link(target_url,
            f'<img src="{src}" alt="{name}" decoding="async" loading="lazy">'+('<span>'+body+'</span>' if body else ''),
            ' title="'+esc(title)+'" aria-label="'+esc(title)+'"')+'</aside>')
    def ident(self,n):
        if not n.tag:return ''
        return f' id="{n.tag}" data-tag="{n.tag}" data-paper="{n.row["p"]}" data-folio="{esc(n.row["f"])}"'
    def visit(self,n,tail=None):
        s=self.node(n,tail)
        if n.tag and n.kind not in heading_types:
            return '<!--from:'+n.tag+'-->'+s+'<!--to:'+n.tag+'-->'
        return s
    def number(self,n,label):
        if not n.tag:return label
        return link(tagurl(n.tag),label,' class="b-permalink" title="Tag '+n.tag+'"')
    def node(self,n,tail=None):
        k=n.kind;attrs=self.ident(n)
        prefix=self.auxiliary(n)
        if n.tag:
            self.tagowner=n.tag
            if k in heading_types or k in ('lemma','theorem','claim','proposition','corollary'):
                self.assertion=n.tag
        if visual(n):return prefix+self.diagram(n)
        if k=='friend':return prefix+self.companion(n)
        if k in ('itemize','enumerate'):
            if k=='itemize':el='ul'
            else:
                el='ol';attrs+=' type="'+('a' if 'alph' in n.raw else '1' if 'arabic' in n.raw else 'i')+'"'
                if n.raw.startswith('start='):attrs+=f' start="{int(n.raw[6:])}"'
                if "alph*$'$" in n.raw:attrs+=' class="b-prime"'
                if 'arabic' in n.raw:attrs+=' class="b-ordinal"'
            return prefix+f'<{el}{attrs}>'+self.children(n)+f'</{el}>'
        if k=='item':
            text=self.prose(n.raw)
            label='<span class="b-label">'+text+'</span> ' if text else ''
            attrs=' class="b-custom"' if text else ''
            return f'<li{attrs}>'+prefix+label+self.children(n)+'</li>'
        if k in ('math','equation') or k=='booktable' and n.raw.startswith(r'\begin{array}'):
            display='<div class="formula">'+self.math(self.v,n.raw,True)+'</div>'
            if not n.tag:return prefix+display
            if k=='equation':
                return prefix+f'<div class="b-equation"{attrs}>'+display+f'<div class="b-number">{self.number(n,"("+n.num+")")} {self.tag(n)}</div></div>'
        elif k in ('table','booktable'):display=self.table(n.raw)
        if k in ('table','booktable'):
            if not n.tag:return prefix+display
            return prefix+f'<figure class="b-grid"{attrs}><figcaption><span>{self.number(n,self.tagtitle(n.tag))}</span>{self.tag(n)}</figcaption>'+display+'</figure>'
        if k=='p':
            raw=n.raw
            if tail:
                # Old links to either half should land on the whole paragraph.
                prefix+=self.auxiliary(tail)+anchor('p-'+str(self.count+2))
                gap='' if tail.raw.startswith(tuple('，。；：？！、）”')) else ' '
                raw+=gap+tail.raw
            parts=[body for part in raw.split('\n\n') if (body:=self.prose(part))]
            if not parts:return prefix
            # Copy edits can add a paragraph break. Keep later anchors stable.
            self.count+=1
            for idx,val in enumerate(parts):
                spot='p-'+str(self.count)+(f'-{idx+1}' if idx else '')
                for ref in dict.fromkeys(re.findall('data-ref="(G[A-Z0-9]{3})"',val)):
                    at=self.section if self.free_text is n else self.tagowner
                    self.back[ref].append([at,self.page.url+'#'+spot])
                prefix+=f'<p id="{spot}">{val}</p>'
            if tail:self.count+=1
            return prefix
        val=self.prose(n.raw)
        if k=='proof':
            self.proofcount+=1
            owner=self.tagowner
            named=re.search(r'\\[Cc]ref\{([^{}]+)\}',n.raw)
            if named:owner=self.book.labels[self.v,named[1]].tag
            elif owner and self.book.nodes[owner].kind in ('equation','bookdiagram','figure'):
                # A labelled drawing in the discussion preceding a proof
                # need not be the statement being proved.
                owner=self.assertion
            self.tagowner=owner
            body=self.children(n)
            self.tagowner=owner
            key=('proof-'+owner if owner and owner not in self.proofids else 'proof-'+str(self.proofcount))
            self.proofids.add(owner)
            self.instances[owner]+=1
            index=self.instances[owner]
            identity=owner if index==1 else f'{owner}-{index}'
            panel=self.study.modes.get(identity,'')
            if identity in proof_views.readings():
                assert not panel,identity
                panel=proof_views.render(identity,self.v,self.book,self.math,body)
            long=' b-long' if len([a for a in n.children if a.kind=='p' and len(a.raw)>18])>=3 or sum(len(a.raw) for a in n.walk())>510 else ''
            title=val or '证明'
            return (prefix+f'<details class="b-proof{long}" open id="{key}" data-owner="{owner}">'+
                    f'<summary>{title}</summary>'+panel+'<div class="b-argument">'+body+'</div></details>'+f'<!--proved:{owner}-->')
        if k in heading_types:
            level=1 if n is self.page.nodes[0] else min(4,heading_types.index(k)+1)
            label=style(self.v,n) if n.tag else ''
            if n.kind=='chapter' and not n.num:label=''
            if label:val='<span class="b-section-no">'+self.number(n,esc(label))+'</span>'+val
            return prefix+f'<header class="b-head b-{k}"{attrs}><h{level}>{val}</h{level}>'+self.tag(n)+'</header>'
        if k=='hint':
            key='exercise:'+n.opt;num=self.book.labels[self.v,key].num
            return prefix+'<h2 class="b-hint">'+self.ref(key,'习题 '+num+'　'+val+' <small>回到原题</small>')+'</h2>'
        if k not in catalog.kinds:raise ValueError(k)
        title=f'<span class="b-num">{self.number(n,esc(style(self.v,n)))}</span>'
        if val:title+=' '+val
        owner=self.tagowner
        body=self.children(n);self.tagowner=owner
        return (prefix+f'<section class="b-statement b-{k}"{attrs}><div class="b-title"><h3>{title}</h3>'+self.tag(n)+'</div>'+body+'</section>')
    def children(self,n):
        if n.kind!='root':
            out=[]
            for c,tail in reading_blocks(n.children):
                t=self.visit(c,tail)
                if t:out.append(t)
            return '\n'.join(out)
        out=[];stack=[]
        for c,tail in reading_blocks(n.children):
            self.free_text=c
            if c.kind in heading_types:
                if c.tag:self.section=c.tag
                level=heading_types.index(c.kind)
                while stack and stack[-1][0]>=level:out.append('<!--to:'+stack.pop()[1]+'-->')
                if c.tag:
                    stack.append((level,c.tag));out.append('<!--from:'+c.tag+'-->')
            t=self.visit(c,tail)
            if not t:continue
            out.append(t)
        while stack:out.append('<!--to:'+stack.pop()[1]+'-->')
        return '\n'.join(out)
    def glossary(self,pg):
        v=pg.v;i=2 if pg.special=='index' else v
        groups=[];rows=[];letter_seen=set()
        for letter,zh,en,key in self.book.terms[i]:
            if letter and letter not in letter_seen:
                letter_seen.add(letter)
                letter=letter.replace('--','–')
                if groups:rows.append('</ol>')
                k='letter-'+letter[0]
                groups.append(link('#'+k,letter))
                rows.append(f'<h2 id="{k}">{letter}</h2><ol>')
            fr=self.book.aux[v][key][1] if not i==2 else ''
            if not fr:fr=self.idxfolios[key]
            a,b=self.prose(zh),self.prose(en)
            if not i:a,b=b,a
            rows.append('<li>'+link(self.book.get(v,key),'<span>'+a+'</span><span>'+b+'</span><small>'+esc(fr)+'</small>')+'</li>')
        return ('<div class="b-gloss"><nav aria-label="按首字母查找">'+''.join(groups)+'</nav>'+
                '<label>查词<input type="search" placeholder="中文或英文" data-term-filter></label>'+
                '<p hidden data-no-terms>本表未收录这个词。</p>'+'\n'.join(rows)+'</ol></div>')
    def references(self):
        rows=[]
        for key,(abbr,body,p) in self.book.bib[self.v].items():
            url=pdf(self.v)+'#page='+str(p)
            rows.append(f'<li id="{dest_id(key)}"><span>'+link(url,esc(abbr),' title="原书书目"')+'</span> '+esc(body)+'</li>')
        return '<ol class="b-bib" lang="en">'+'\n'.join(rows)+'</ol>'
    def render(self,pg):
        self.page=pg;self.notes=[];self.count=0;self.proofcount=0;self.proofids=set();self.instances=Counter()
        self.section=self.assertion=self.tagowner=pg.entry
        # Preserve established paragraph links when a section moves off the
        # chapter opening onto a page of its own.
        if pg.entry in self.split_from:self.count=self.split_from[pg.entry]
        body=self.children(Node('root',children=pg.nodes))
        # Preserve the author's order, including an example, a named claim
        # or a separate preparatory lemma between a statement and its proof.
        for owner in self.proofids:
            if not owner:continue
            end='<!--to:'+owner+'-->'
            final='<!--proved:'+owner+'-->'
            if end in body and body.rfind(final)>body.index(end):
                body=body.replace(end,'')
                start,rest=body.rsplit(final,1)
                body=start+end+rest
        body=re.sub('<!--proved:.*?-->','',body)
        if not pg.nodes:body='<header class="b-head b-chapter"><h1>'+esc(pg.title)+'</h1></header>'
        if pg.special=='bib':body+=self.references()
        if pg.special in ('index','terms'):
            self.idxfolios={'term:'+k:f for k,f in re.findall(r'\\AGtermPage\{(\d+)\}\{([^}]+)\}',text(dirs[0]/'zhterms.ind'))}
            if self.v:body+='<p>按中文拼音排列，外文起首的术语按原文排列。点击页码可回到正文中相应的段落。</p>'
            body+=self.glossary(pg)
        return self.study.attach((body+self.note_end()).strip())

if __name__=='__main__':
    b=Book(load());r=Renderer(b,Formulas(b.docs))
    pages=[r.render(pg) for pg in b.pages]
    print('size',round(sum(len(x) for x in pages)/1e6,2),max(len(x) for x in pages))
    print('art',len(r.images),'uses',sum(map(len,r.back.values())))
