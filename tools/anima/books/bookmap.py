"""Locate each numbered object, marginal companion, index record and source."""
from manuscript import *
import fitz
titles=['函子式代数几何','母题同伦论']
volumes=['卷一','卷二']
prefixes=['i','ii']
def tagurl(t):return base+'tag/'+t+'/'
def home(v):return base+prefixes[v]+'/'
def pdf(v):return '/papers/notes/'+catalog.volumes[v]+'.pdf'
def style(v,n):
    if n.kind=='chapter':
        if not n.num:return volumes[v]
        return '第 '+n.num+' 章' if n.num.isdigit() else '附录 '+n.num
    if n.kind in ('section','subsection','paragraph'):return n.num
    return (catalog.kinds[n.kind][0]+' '+n.num).strip()

def keyname(d):
    return d.chapter.lower() if d.chapter else {'preface':'preface','prefacenotes':'postscript','exercisehints':'hints','terminology':'terms','notation':'notation'}[d.file.split('/')[-1].lower()]
def chapter_parts(d):
    # The chapter's introduction is a whole reading page. Each numbered
    # section starts another, and long sections split only between blocks.
    size=0;batch=[]
    for n in d.tree.children:
        heading=n.kind=='section' and n.tag
        sub=n.kind in ('subsection','subsubsection','paragraph')
        statement=n.tag and n.kind not in catalog.extra
        if (heading and batch) or (sub and (size>13000 or n.tag=='GC8U')) or (statement and size>23300):
            yield batch
            size=0;batch=[]
        batch.append(n)
        size+=sum(getattr(c,'source_size',len(c.raw)) for c in n.walk())
    if batch:yield batch

@dataclass
class Page:
    v:int
    slug:str
    title:str
    nodes:list=field(default_factory=list)
    chapter:str=''
    entry:str=''
    special:str=''
    @property
    def url(self):return home(self.v)+self.slug+'/'
    @property
    def file(self):return prefixes[self.v]+'-'+self.slug.replace('/','-')
    def walk(self):
        for n in self.nodes:yield from n.walk()

def read_pages(docs):
    for d in docs:
        v=d.v
        if d.file.split('/')[-1] in ('Terminology','notation'):
            yield Page(v,'bibliography','参考文献',special='bib')
            if v:yield Page(v,'terms','中英术语索引',special='terms')
        for j,nodes in enumerate(chapter_parts(d)):
            first=nodes[0]
            section=first if first.tag else next((n for n in nodes if n.tag),None)
            slug=keyname(d)
            if j:slug+='/'+(first.tag.lower() if first.tag else safeid(first.raw)[:8])
            title=d.title if not j else (first.raw if not first.tag else (style(v,first)+' '+first.row['z']).strip())
            yield Page(v,slug,title,nodes,d.entry,section.tag if section else '',('terms' if slug=='terms' else ''))
        if d.file=='backmatter/Terminology':yield Page(v,'index','中文术语索引',special='index')

def auxiliary(v):
    labels={}
    for f in ['main',*chapters(v)]:
        for line in text(dirs[v]/(f+'.aux')).splitlines():
            if not line.startswith(r'\newlabel{') or '@cref}' in line:continue
            (key,fields),_=args(line,len(r'\newlabel'),'!!')
            (num,folio),_=args(fields,0,'!!')
            labels[key]=(num.strip('{}'),folio)
    return labels

def bibliography(v):
    # Use the final Biber ordering from the same build; preserve the printed
    # labels (including disambiguating letters), rather than restyling the list.
    keys=re.findall(r'\\entry\{([^}]+)\}',text(dirs[v]/'main.bbl'))
    rows={}
    with fitz.open(repo/'static/papers/notes'/(catalog.volumes[v]+'.pdf')) as doc:
        dest=doc.resolve_names()
        page_ids=[dest['cite.0@'+k]['page'] for k in keys]
        for p in sorted(set(page_ids)):
            lines=doc[p].get_text().splitlines()[:-1]
            starts=[j for j,t in enumerate(lines) if re.fullmatch(r'\[[^]]{1,17}\]',t)]
            current=[k for k,page in zip(keys,page_ids) if page==p]
            assert len(current)==len(starts)
            for j,(key,pos) in enumerate(zip(current,starts)):
                last=starts[j+1] if j+1<len(starts) else len(lines)
                detail=''
                for s in lines[pos+1:last]:
                    if detail and not detail.endswith(('/', '-', '.', '~','_','‐')):detail+=' '
                    elif detail.endswith('.') and not re.search(r'(?:https?://|10\.|arXiv: )\S+\.$',detail):detail+=' '
                    detail+=s
                rows[key]=(lines[pos][1:-1],detail,p+1)
    return rows

def terms(v):
    path='main/terminology' if v else 'backmatter/Terminology'
    for line in rawfile(v,path).splitlines():
        if v and line.startswith(r'\TermRow'):
            (letter,zh,en,key),_=args(line,len(r'\TermRow'),'!!!!')
        elif not v and r'\AGtermref{' in line and '&' in line:
            letter,en,zh,last=map(str.strip,line.split('&'))
            key=re.search(r'\\AGtermref\{([^}]+)\}',last)[1]
        else:continue
        yield re.sub(r'\\TermLetter\{([A-Za-z-]+)\}',r'\1',letter),zh,en,key
def term_points():
    points=[]
    for f in chapters(0):macro(rawfile(0,f),'zhtermindex','!!!!',lambda *x:points.append(x) or '')
    return points
def chinese_index():
    points=term_points()
    prev=''
    for serial,folio in re.findall(r'\\AGtermPage\{(\d+)\}\{([^}]+)\}',text(dirs[0]/'zhterms.ind')):
        spelling,_,zh,en=points[int(serial)-1]
        letter=spelling[0].upper()
        yield letter if letter!=prev else '',zh,en,'term:'+serial
        prev=letter

def friend(n):
    a=json.loads(n.raw)
    if n.opt=='FriendsTogether':return 'friend:all','friend:marks','farewell.png',''
    if n.opt in ('ChapterFriend','TailByFolio'):
        return 'tail:'+a[0],'tail:'+a[1],'tail-'+a[0]+'.png',''
    if n.opt=='FolioFriend':return 'friend:'+a[0],'friend:'+a[1],a[2],''
    return 'friend:'+a[1],'friend:'+a[2],a[3],a[5]
def dest_id(key):return 'r-'+safeid(key)
class Book:
    def __init__(self,docs):
        self.docs=docs
        self.pages=list(read_pages(docs))
        self.tags={};self.nodes={};self.links={};self.labels={}
        self.local=defaultdict(list)
        self.aux=list(map(auxiliary,(0,1)))
        self.bib=list(map(bibliography,(0,1)))
        self.terms=[list(terms(0)),list(terms(1)),list(chinese_index())]
        for pg in self.pages:
            for n in pg.walk():
                if not n.tag:continue
                self.tags[n.tag]=pg.url+'#'+n.tag
                self.nodes[n.tag]=n
                for key in n.row['labels']:
                    self.links[pg.v,key]=self.tags[n.tag]
                    self.labels[pg.v,key]=n
        assert len(self.tags)==sum(len(d.rows) for d in docs)
        serial=0
        for pg in self.pages:
            v=pg.v
            def target(k,n=None):
                if (v,k) in self.links:return
                if n:self.local[id(n)].append(dest_id(k))
                self.links[v,k]=pg.url+('#'+dest_id(k) if n else '')
            if pg.special=='index':target('ch:zh-term-index')
            if pg.special=='terms' and v:target('lex:terms')
            for n in pg.walk():
                if n.kind=='friend':
                    key=friend(n)[0];target(key,n)
                    if key.startswith('tail:'):target('friend:'+key.replace(':','-'),n)
                    if key=='friend:all':target('tail:photo',n)
                elif n.kind=='hint':target('hint:'+n.opt,n)
                for k in re.findall(r'\\label\{([^}]+)\}',n.raw):target(k,n)
                for k in re.findall(r'\\TermAnchor\{([^}]+)\}',n.raw):target('lex:'+k,n)
                for _ in range(n.raw.count(r'\TermPoint{}')):
                    serial+=1;target('term:'+str(serial),n)
        assert serial==len(self.terms[2]),serial
        for i,records in enumerate(self.terms):
            for _,_,_,key in records:assert (i%2,key) in self.links,key
    def get(self,v,key):
        return self.links[v,key]
if __name__=='__main__':
    book=Book(load())
    print(len(book.pages),len(book.tags),len(book.links),[len(x) for x in book.terms])
    for v in (0,1):
        missing=set()
        for pg in book.pages:
            if pg.v!=v:continue
            for n in pg.walk():
                if n.kind=='friend':missing.add(friend(n)[1])
                for t in re.findall(r'\\(?:Cref|ref|BookRef|pageref)\*?\{([^}]+)\}|\\hyperref\[(.*?)\]',n.raw):missing.update(k.strip() for k in ''.join(t).split(','))
        print(v,[k for k in missing if (v,k) not in book.links])
