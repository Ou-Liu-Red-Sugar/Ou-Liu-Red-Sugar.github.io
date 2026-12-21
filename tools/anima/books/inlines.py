"""HTML for the prose, cross-references, citations and marginal notes."""
import html,shutil,unicodedata
from bookmap import *
from formulas import Formulas
from diagrams import visual,svgfile,art
def esc(s):return html.escape(str(s),quote=True)
def link(url,label,attr=''):return f'<a href="{esc(url)}"{attr}>{label}</a>'
def punct(t):
    return esc(t.replace('---','—').replace('--','–').replace('~','\u00a0').replace(chr(96)*2,'“').replace("''",'”'))
def untex(s):
    return short(html.unescape(re.sub('<[^>]+>','',re.sub('<annotation .+?</annotation>','',s))))
def resource(v,file):
    path=dirs[v]/'figures'/file
    if not v:path=path.parent/'friends'/file
    if not path.exists():raise FileNotFoundError(path)
    root=repo/'static/notebook/anima'
    if path.suffix=='.pdf':
        dest=root/'friends'/(path.stem+'.svg');dest.parent.mkdir(exist_ok=True)
        if not dest.exists():
            with fitz.open(path) as doc:dest.write_text(doc[0].get_svg_image(),encoding='utf8',newline='\n')
    elif (root/file).exists() and (root/file).read_bytes()==path.read_bytes():dest=root/file
    elif file=='farewell.png' and (root/('two.png' if v else 'one.png')).read_bytes()==path.read_bytes():
        dest=root/('two.png' if v else 'one.png')
    else:
        dest=root/'friends'/(str(v+1)+'-'+file);dest.parent.mkdir(exist_ok=True)
        if not dest.exists() or dest.read_bytes()!=path.read_bytes():shutil.copyfile(path,dest)
    return '/'+dest.relative_to(repo/'static').as_posix()
def names(file):
    key=Path(file).stem.replace('google-pig','pig')
    for s,name in [('feibi','菲比啾比'),('nuonuo','弗糯糯'),('jiunuo','啾糯糯'),('fish','大肥鱼'),('dragon','大肥龙'),('hajimi','哈基米'),('pig','谷歌猪'),('shu','黍'),('xi','夕'),('nian','年'),('guga','咕嘎')]:
        if s in key.split('-'):return name
    return '合照' if file=='farewell.png' else '章末的书签'
def smallfriend(v,file):
    return f'<img class="b-friend-mini" decoding="async" src="{resource(v,file)}" alt="{esc(names(file))}">'
patterns={
    'label':'!', 'TermAnchor':'!', 'TermPoint':'!', 'Cref':'!', 'ref':'!', 'BookRef':'!', 'pageref':'!', 'hyperref':'?!',
    'cite':'??!', 'href':'!!', 'footnote':'!', 'color':'!', 'makebox':'??!', 'raisebox':'!??!', 'shortstack':'?!',
    'emph':'!', 'textbf':'!', 'textnormal':'!', 'textit':'!', 'XeTeXLinkBox':'!', 'PhotoName':'!!','FriendArt':'?!',
    'FriendLink':'!!!', 'FriendPage':'!', 'v':'!', 'TermLetter':'!'
}
marks={'quad':'　','qquad':'　　','hfil':'　','nopp':'','S':'§','ss':'ß','l':'ł','ae':'æ','O':'Ø','LaTeX':'LaTeX',
    'newline':'<br>','enspace':' ',',':' ',' ':' ','\\':'<br>', **dict.fromkeys(
    'normalfont centering sffamily bfseries itshape small normalsize begingroup endgroup'.split(),'')}
accents={'"':'\u0308',"'":'\u0301',chr(96):'\u0300','v':'\u030c'}
pattern=re.compile(r'\$|[{}]|\\([a-zA-Z]+|.)\*?',re.S)
class Inline:
    def __init__(self,book,formulas):
        self.book=book
        self.math=formulas
        self.tags=json.loads(text(repo/'data/anima/tags.json'))
        self.page=None
    @property
    def v(self):return self.page.v
    def ref(self,key,custom='',simple=False):
        label=self.book.labels.get((self.v,key))
        if custom:txt=custom
        elif label:
            txt=(label.num if simple else style(self.v,label))
            if not txt or label.kind=='chapter' and not label.num:txt=self.tags[label.tag]['title']['zh']
        else:txt=self.book.aux[self.v][key][0]
        attr=' class="b-ref"'
        if label and not key.startswith('exercise:'):
            attr=f' class="b-ref" data-ref="{label.tag}"'
        if key.startswith('hint:'):attr=' class="b-hint-link"'
        return link(self.book.get(self.v,key),txt,attr)
    def cite(self,before,after,keys):
        if not after:before,after='',before
        items=[]
        for key in keys.split(','):
            k=key.strip()
            label,_,_=self.book.bib[self.v][k]
            items.append(link(home(self.v)+'bibliography/#'+dest_id(k),esc(label),' class="b-cite" data-ref="'+dest_id(k)+'"'))
        return '〔'+(self.prose(before)+' ' if before else '')+'，'.join(items)+('，'+self.prose(after) if after else '')+'〕'
    def handle(self,k,a):
        if k in ('TermAnchor','TermPoint','label','color'):return ''
        v=self.v
        if k in ('Cref','ref','BookRef'):return '、'.join(self.ref(key.strip(),simple=k=='ref') for key in a[0].split(','))
        if k=='pageref':return esc(self.book.aux[v][a[0]][1])
        if k=='hyperref':return self.ref(a[0],self.prose(a[1]))
        if k=='cite':return self.cite(*a)
        if k=='href':
            assert a[0].startswith(('http://','https://'))
            return link(a[0],self.prose(a[1]),' class="b-ext" rel="noopener"')
        if k in ('makebox','raisebox','textnormal','XeTeXLinkBox','shortstack','TermLetter'):return self.prose(a[-1])
        if k in ('emph','textbf','textit'):
            kind={'emph':'em','textbf':'strong','textit':'i'}[k]
            return '<'+kind+'>'+self.prose(a[0])+'</'+kind+'>'
        if k=='footnote':
            j=len(self.notes)+1;self.notes.append(self.prose(a[0]))
            return f'<sup class="b-foot"><a href="#note-{j}" id="mark-{j}" data-ref="note-{j}" aria-label="注 {j}">{j}</a></sup>'
        if k=='PhotoName':return self.ref('friend:'+a[0],esc(a[1]))
        if k=='FriendPage':return '第 '+esc(self.book.aux[v]['friend:'+a[0]][1])+' 页'
        if k=='FriendLink':return self.ref('friend:'+a[0],smallfriend(v,a[1]))
        if k=='FriendArt':return smallfriend(v,a[1])
        raise ValueError((k,a))
    def prose(self,t):
        t=short(t)
        if t==r'\makebox[\linewidth]{':return ''
        p=0;out=[]
        while m:=pattern.search(t,p):
            out.append(punct(t[p:m.start()]))
            p=m.end()
            if m[0]=='$':
                q=t.index('$',p)
                symbol=self.math(self.v,t[p:q])
                p=q+1
                mark=re.match(r'[，。、；：？！）】」》]+',t[p:])
                if mark:
                    symbol=f'<span class="a-atom">{symbol}{mark[0]}</span>'
                    p+=len(mark[0])
                out.append(symbol)
                continue
            if m[0] in '{}':continue
            k=m[1]
            if k in marks:
                out.append(marks[k])
                if k=='\\' and t[p:p+1]=='[':_,p=group(t,p,True)
                elif k.isalpha() and t[p:p+1]==' ':p+=1
            elif k in accents:
                if t[p:p+1]=='{':s,p=group(t,p)
                else:s=t[p:p+1];p+=1
                out.append(unicodedata.normalize('NFC',s+accents[k]))
            elif k in patterns:
                a,p=args(t,p,patterns[k])
                out.append(self.handle(k,a))
            else:raise ValueError((self.page.slug,k,t[max(0,p-40):p+60]))
        return (''.join(out)+punct(t[p:])).strip()
    def table(self,t):
        start=re.search(r'\\begin\{(tabularx?)\}',t)
        _,i=args(t,start.end(),'!!' if start[1]=='tabularx' else '!')
        t=t[i:t.index(r'\end{tabular',i)]
        t=macro(t,'shortstack','?!',lambda _,x:x.replace('\\\\','\\newline '))
        t=re.sub(r'\\(?:toprule|bottomrule|midrule|addlinespace)(?:\[.*?\])?','',t)
        rows=[];row=[];parts=[];p=0
        for m in re.finditer(r'\$[^$]*\$|\\\\(?:\[[^]]+\])?|&',t):
            if m[0].startswith('$'):continue
            row.append(t[p:m.start()].strip());p=m.end()
            if m[0]!='&':rows.append(row);row=[]
        if t[p:].strip() or row:rows.append(row+[t[p:].strip()])
        widths=[]
        for i,row in enumerate(rows):
            cells=[];width=0
            for c in row:
                span=1;tag='th' if i==0 else 'td'
                if c.startswith(r'\multicolumn'):
                    (span,_,body),end=args(c,len(r'\multicolumn'),'!!!')
                    span=int(span);c=body+c[end:]
                    if len(row)==1:tag='th'
                width+=span
                attr=(' colspan="'+str(span)+'"' if span!=1 else '')
                cells.append(f'<{tag}{attr}>'+self.prose(c)+f'</{tag}>')
            parts.append('<tr>'+''.join(cells)+'</tr>');widths.append(width)
        assert len(set(widths))==1,(self.page.slug,widths)
        return '<div class="b-table" tabindex="0" role="region" aria-label="表格"><table><tbody>'+''.join(parts)+'</tbody></table></div>'
    def note_end(self):
        if not self.notes:return ''
        return '<aside class="b-notes"><h2>注释</h2><ol>'+''.join(f'<li id="note-{i}">{txt} <a href="#mark-{i}" aria-label="回正文">↩</a></li>' for i,txt in enumerate(self.notes,1))+'</ol></aside>'
if __name__=='__main__':
    b=Book(load());r=Inline(b,Formulas(b.docs))
    for pg in b.pages:
        r.page=pg;r.notes=[]
        for n in pg.walk():
            if visual(n) or n.kind in ('math','equation','itemize','enumerate'):continue
            if n.kind=='friend':r.prose(friend(n)[3]);resource(pg.v,friend(n)[2])
            elif n.kind in ('table','booktable'):
                if not n.raw.startswith(r'\begin{array}'):r.table(n.raw)
            else:r.prose(n.raw)
        if pg.special in ('terms','index'):
            for _,zh,en,k in b.terms[2 if pg.special=='index' else pg.v]:
                r.prose(zh);r.prose(en)
    print(len(b.pages),'pages read')
