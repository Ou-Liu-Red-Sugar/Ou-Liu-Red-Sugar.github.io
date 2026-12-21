"""Read the Chinese manuscripts without editing their source trees."""
from dataclasses import dataclass,field
from pathlib import Path
from collections import Counter,defaultdict
from itertools import groupby
import hashlib, json, os, re, sys

here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parent))
import catalog
repo=catalog.repo
cache=Path(os.environ.get("ANIMA_BUILD",str(repo/"tmp"/"anima-full-20261221")))
cache.mkdir(exist_ok=True,parents=True)
text=catalog.text
dirs=[catalog.books/x for x in catalog.volumes]
base="/zh/notes/anima-of-geometry/"
kinds=set(catalog.kinds)
types={'addchap':'chapter','addsec':'section'}
def clean(s):
    return re.sub(r'(?<!\\)((?:\\\\)*)%[^\n]*(?:\n|$)',r'\1',s).replace('\ufeff','')
def group(s,p,optional=False):
    while p<len(s) and s[p].isspace():p+=1
    left,right=('[' ,']') if optional else ('{','}')
    if s[p:p+1]!=left:
        if optional:return '',p
        raise ValueError((p,s[max(0,p-50):p+100]))
    begin=p+1
    level=1;brace=0
    p+=1
    while p<len(s):
        if s[p]=='\\': p+=2;continue
        c=s[p]
        if optional and c=='{':brace+=1
        elif optional and c=='}':brace-=1
        elif not brace:
            if c==left:level+=1
            elif c==right:
                level-=1
                if level==0:return s[begin:p],p+1
        p+=1
    raise ValueError(("Unclosed group",s[begin:begin+120]))
def args(s,p,pattern):
    a=[]
    for code in pattern:
        x,p=group(s,p,code=='?')
        a.append(x)
    return a,p
def macro(s,name,spec,callback):
    pattern=re.compile('\\\\(?:'+name+r')(?![a-zA-Z])\*?')
    out=[];start=0
    while m:=pattern.search(s,start):
        out.append(s[start:m.start()])
        values,start=args(s,m.end(),spec)
        out.append(callback(*values))
    return ''.join(out)+s[start:]
def env(s,p,name):
    token=r'\end{'+name+'}'
    j=s.index(token,p)
    return s[p:j],j+len(token)
def short(s):
    return re.sub(r'\s+',' ',s).strip()
def rawfile(v,f):
    return clean(text(dirs[v]/(f+'.tex')))
def chapters(v):
    return re.findall(r'^\\include\{([^}]+)\}',text(dirs[v]/'main.tex'),re.M)
def safeid(t):
    return hashlib.sha256(t.encode()).hexdigest()[:14]

@dataclass
class Node:
    kind:str
    raw:str=''
    tag:str=''
    opt:str=''
    children:list=field(default_factory=list)
    row:dict=field(default_factory=dict)
    @property
    def num(self):
        return self.row.get('n','')
    def walk(self):
        yield self
        for child in self.children:yield from child.walk()

tokens=re.compile(
    r'(?<!\\)(?:\\(?:chapter|section|addsec|addchap|subsection|subsubsection|paragraph)\*?(?![a-zA-Z])'
    r'|\\(?:begin|end)\{[a-zA-Z*]+\}|\\(?:item|MotPlate|PageFriend|LongFriend|FolioFriend|TailByFolio|ChapterFriend|FriendsTogether|AGexerciseHint|MOTexerciseHint|setcounter)\b'
    r'|\\\[|\$|\n[ \t]*\n+|\\par\b)')
def prepare(v,f,s):
    s=s.replace(r'\text{$(R^{(I)})^\vee\simeq R^I$ 的子线}', r'(R^{(I)})^\vee\simeq R^I\text{ 的子线}')
    if f=='backmatter/PrefaceNotes':
        s=s.replace(r"\begin{minipage}{\linewidth}","").replace(r"\end{minipage}","")
        s=s.replace(r"\hbox to .98\linewidth","")
    if f=='appendix/Norm':
        s=s.split(r"\clearpage")[0]+'\n\n'+r'\FriendsTogether'+'\n\n谢谢你陪我们走到这里。\n\n\\hyperref[tail:pig]{bye / tschüss / 再见}'
    if f.lower().endswith('terminology'):
        s=s.split(r'\newcommand')[0].replace(r'\addchap',r'\addchap')
    s=macro(s,'newcommand|providecommand','!??!',lambda *a:'')
    s=macro(s,'texorpdfstring','!!',lambda a,b:a)
    s=macro(s,'needspace|Needspace|vspace|hspace','!',lambda a:'')
    s=macro(s,'index','?!',lambda *a:'')
    s=macro(s,'zhtermindex','!!!!',lambda *a:r'\TermPoint{}')
    s=macro(s,'pdfbookmark','?!!',lambda *a:'')
    s=macro(s,'markboth','!!',lambda *a:'')
    s=macro(s,'addcontentsline','!!!',lambda *a:'')
    s=re.sub(r'\\(?:leavevmode|noindent|phantomsection|nobreak|medskip|smallskip|clearpage|MOTrefboundary|nopagebreak|qedhere|ignorespaces)\b','',s)
    s=re.sub(r'\\renewcommand\{\\arraystretch\}\{[^}]*\}','',s)
    return s
class Chapter:
    def __init__(self,v,f,rows):
        self.v,self.file,self.rows=v,f,rows
        self.tree=Node('root')
        self.n=0
        self.source=prepare(v,f,rawfile(v,f))
        self.parse()
        actual=[(n.kind,n.tag) for n in self.tree.walk() if n.tag]
        expected=[(x['k'],x['t']) for x in self.rows]
        assert actual==expected,(v,f,len(actual),len(expected),expected[len(actual):][:3])
        self.entry=rows[0]['t']
        self.title=rows[0]['z']
        self.chapter=rows[0]['n']
    def emit(self,kind,raw='',opt='',numbered=False):
        row={}
        if numbered:
            row=self.rows[self.n] if self.n<len(self.rows) else {}
            assert kind==row.get('k'),(self.v,self.file,self.n,kind,raw[:70],str((row.get('k'),row.get('z'),row.get('t')))[:130])
            self.n+=1
        node=Node(kind,raw,row.get('t',''),opt,row=row)
        self.stack[-1].children.append(node)
        return node
    def parse(self):
        s=self.source;p=0;parts=[]
        self.stack=[self.tree]
        def flush():
            val=''.join(parts).strip();parts.clear()
            if val:self.emit("p",val)
        while m:=tokens.search(s,p):
            parts.append(s[p:m.start()])
            item=m[0];p=m.end()
            if item=="$":
                end=s.index('$',p)
                parts.append(s[p-1:end+1])
                p=end+1;continue
            flush()
            if item.startswith('\n') or item==r'\par':continue
            if item==r'\[':
                end=s.index(r'\]',p)
                raw=s[p:end].strip()
                self.emit("diagram" if re.search(r'\\begin\{(?:tikzcd|tikzpicture)\}',raw) else 'math',raw,'math')
                p=end+2;continue
            k=item[1:].rstrip('*')
            if k in {'chapter','section','addsec','addchap','subsection','subsubsection','paragraph'}:
                (opt,title),p=args(s,p,'?!')
                numbered=(not item.endswith('*') or k=='chapter') and k!='subsubsection'
                self.emit(types.get(k,k),title,opt,numbered)
            elif k.startswith('end{'):
                name=k[4:-1]
                if self.stack[-1].kind=='item':self.stack.pop()
                assert self.stack[-1].kind==name,(self.file,name,self.stack[-1].kind)
                self.stack.pop()
            elif k.startswith('begin{'):
                name=k[6:-1]
                if name in ('equation','bookdiagram','booktable','figure','align*','tikzcd','tikzpicture','center','tabular','tabularx'):
                    raw,p=env(s,p,name)
                    if name in ('bookdiagram','booktable'):
                        key,i=group(raw,0);raw=raw[i:].strip()
                        n=self.emit(name,raw,key,True)
                        assert key in n.row['labels'],(key,n.row['labels'])
                    elif name=='figure':
                        n=self.emit('figure',raw,'',True)
                    elif name=='equation':
                        self.emit('equation',raw,'math',True)
                    elif name=='align*':self.emit('math',r'\begin{aligned}'+raw+r'\end{aligned}')
                    elif name in ('tabular','tabularx'):
                        self.emit('table',item+raw+r'\end{'+name+'}')
                    elif name=='center':
                        if r'\begin{tabular' in raw:self.emit('table',raw)
                        elif r'\begin{tikzpicture}' in raw:self.emit('diagram',raw,'text')
                        else:self.emit('p',raw)
                    else:self.emit("diagram",item+raw+r'\end{'+name+'}',"text")
                    continue
                if name not in kinds|{'enumerate','itemize','proof'}:raise ValueError((self.file,item,s[p:p+90]))
                label,p=group(s,p,True)
                self.stack.append(self.emit(name,label,'',name in kinds))
            elif k=='item':
                if self.stack[-1].kind=='item':self.stack.pop()
                assert self.stack[-1].kind in ('enumerate','itemize'),(self.file,self.stack[-1].kind)
                lab,p=group(s,p,True)
                self.stack.append(self.emit('item',lab))
            elif k=='setcounter':
                a,p=args(s,p,'!!')
                assert a[0]=='enumi'
                self.stack[-1].raw='start='+str(int(a[1])+1)
            elif k in ('AGexerciseHint','MOTexerciseHint'):
                (key,title),p=args(s,p,'!!')
                self.emit('hint',title,key)
            elif k=='MotPlate':
                a,p=group(s,p)
                self.emit('diagram',r'\MotPlate{'+a+'}','text')
            elif k in ('LongFriend','PageFriend','FolioFriend','TailByFolio','ChapterFriend','FriendsTogether'):
                fmt={'FolioFriend':'!!!!!','TailByFolio':'!!!','ChapterFriend':'!!!','FriendsTogether':''}.get(k,'?!!!!!')
                a,p=args(s,p,fmt)
                self.emit('friend',json.dumps(a,ensure_ascii=False),k)
            else:raise ValueError((k,self.file))
        parts.append(s[p:]);flush()
        assert len(self.stack)==1,self.file
def load(refresh=False):
    path=cache/'rows.json'
    if refresh or not path.exists():
        rows=catalog.assemble()[0]
        path.write_text(json.dumps(rows,ensure_ascii=False),encoding="utf-8")
    rows=json.loads(text(path))
    from wording import revise
    return revise([Chapter(v,f,list(items)) for (v,f),items in groupby(rows,key=lambda r:(r['v'],r['file']))])
if __name__=='__main__':
    docs=load()
    print(len(docs),Counter(n.kind for a in docs for n in a.tree.walk()))
