"""Keep old /read/ bookmarks, using the same proofs as the book and Tag."""
import re
from pathlib import Path
from lxml import html, etree

# An entry is a group of *whole* manuscript blocks. The few breaks inside
# a paragraph are at these explicit transitions, not at a formula boundary.
groups={
    'G7TH':((2,6,7),('；将左侧的','。','将左侧的')),
    'G7QF':((2,3,4),('在两张坐标卡上，','','在两张坐标卡上，')),
    'G4NW':((2,4,8),None),
    'G2RX':((2,3),('再因为指标伸展','','再因为指标伸展')),
    'GP5X':((1,2,4),('一般情形下，将','','一般情形下，将')),
}
def dump(n):
    return etree.tostring(n,encoding='unicode',method='html',with_tail=False)

def rebind(edition,tag,chapter):
    part=html.fromstring('<div>'+chapter+'</div>').get_element_by_id('proof-'+tag)
    actions={a.get('data-ref'):a.get('data-reference') for a in part.xpath('.//*[@data-step]//a[@data-reference]')}
    def markup(n,view):
        n.attrib.pop('id',None)
        n.set('data-v',view)
        if view=='brief':n.set('hidden','')
        for a in n.xpath('.//a[@data-ref]'):
            key=a.attrib.pop('data-ref')
            a.set('data-reference',actions.get(key,key));a.set('href','#'+key)
        if n.tag=='figure':
            n.set('class','b-art a-cd')
            for a in n.xpath('a'):a.set('target','_blank');a.set('rel','noopener')
        return dump(n)
    # The demonstration belongs to the bilingual reading template. Pulling it
    # from the last generated chapter would freeze old wording across rebuilds.
    article=html.fromstring(edition).get_element_by_id(tag)
    demos={s.get('data-step'):''.join(dump(w) for w in s.xpath('./div[@data-v="intuition" and figure]'))
           for s in article.xpath('.//section[@data-step]')}
    bounds,breakpoint=groups[tag]
    blocks=[]
    for node in part.xpath('./div[@class="b-argument"]/*'):
        s=markup(node,'intuition')
        if breakpoint and breakpoint[0] in s:
            old,first,second=breakpoint
            s=s.replace(old,first+'</p><p data-v="intuition">'+second,1)
            s1,s2=s.split('</p><p data-v="intuition">',1)
            blocks.extend([s1+'</p>','<p data-v="intuition">'+s2])
        else:blocks.append(s)
    starts=(0,*bounds,len(blocks))
    slots=part.xpath('.//section[@data-step]')
    sections=[]
    for i,slot in enumerate(slots):
        original=''.join(blocks[starts[i]:starts[i+1]])
        assert original and original.count('<p')==original.count('</p>'),tag
        brief=''.join(markup(c,'brief') for c in slot if c.tag in ('p','figure'))
        assert brief,tag
        widget=demos.get(slot.get('data-step'),'')
        name=' id="'+slot.get('id')+'"' if slot.get('id') else ''
        sections.append(f'<section data-step="{i}"{name}>'+original+brief+widget+'</section>')
    pattern=r'(<article [^>]*id="'+tag+r'"[^>]*>.*?<div class="a-reading">).*?(</section>\s*</div>)'
    def replace(m):return m[1]+'\n'+'\n'.join(sections)+'\n</div>'
    edition,n=re.subn(pattern,replace,edition,1,flags=re.S)
    assert n==1,tag
    return edition

def sync(edition,language,records):
    from squares import picture
    root=Path(__file__).resolve().parents[3]/'assets/anima/books'
    if language=='zh':
        for tag in groups:
            chapter=(root/(records['tags'][tag]['file']+'.html')).read_text(encoding='utf8')
            edition=rebind(edition,tag,chapter)
        edition=edition.replace('>直觉版</button>','>原书</button>')
    def diagram(m):
        kind=m[1] or 'thom'
        # A chosen basepoint is only marked in the hypothesis experiment.
        if kind=='line' and 'data-scene="ok"' in edition[max(0,m.start()-300):m.start()]:
            kind='ok'
        title=html.fromstring(m[0]).get('aria-label') or ('交换图表' if language=='zh' else 'Commutative square')
        return picture(kind,language,title).replace('<a class="b-zoom"','<a class="b-zoom" target="_blank" rel="noopener"')
    return re.sub(r'<div class="a-square(?: sq-(\w+))?"[^>]*>.*?</div>',diagram,edition,flags=re.S)
