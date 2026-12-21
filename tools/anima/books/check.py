"""Audit the generated book payloads and all their internal destinations, offline."""
import sys, json, re, collections, argparse
from pathlib import Path
from urllib.parse import urlsplit, urljoin, unquote
from lxml import html
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from mathml import arity, tokens
repo=Path(__file__).resolve().parents[3]
base='/zh/notes/anima-of-geometry/'
def run(dest):
    book=json.loads((repo/'data/anima/books.json').read_text(encoding='utf8'))
    pages=book['pages'];tags=book['tags']
    counts=collections.Counter()
    failures=collections.defaultdict(list)
    found=collections.defaultdict(list)
    anchors={};links=collections.defaultdict(dict)
    def report(k,f):
        failures[k].append(f)
    chapter_proofs={}
    def readings(article,key,tag):
        signatures={}; occurrence=collections.Counter()
        for proof in article.xpath('.//details[@data-owner]'):
            owner=proof.get('data-owner')
            if tag and tag!=owner:continue
            occurrence[owner]+=1
            name=owner+('-'+str(occurrence[owner]) if occurrence[owner]>1 else '')
            if not proof.xpath('./div[@class="b-argument"]/*'):report('empty proof',(key,name))
            panels=proof.xpath('./div[@data-variants]')
            if len(panels)!=1 or panels[0].get('data-variants')!=name:
                report('missing or misplaced proof views',(key,name));continue
            panel=panels[0]
            modes=panel.xpath('.//button/@data-mode')
            if modes not in (['original','graph'],['original','brief','graph']):
                report('proof modes',(key,name,modes))
            steps=panel.xpath('.//*[@data-step]')
            indexes=[str(i) for i in range(len(steps))]
            nodes=panel.xpath('.//button[@data-node]')
            if (len(steps)<2 or [s.get('data-step') for s in steps]!=indexes or
                    {n.get('data-node') for n in nodes}!=set(indexes)):
                report('orphaned step',(key,name))
            for i,n in enumerate(nodes,1):
                if any(not x.isdigit() or not 1<=int(x)<i for x in n.get('data-from','').split()):
                    report('proof dependency',(key,name,i))
            if any(not x.text_content().strip() and not x.xpath('.//img') for x in steps+nodes):
                report('empty step',(key,name))
            signatures[name]=(modes,[(n.get('data-node'),n.get('data-from')) for n in nodes],
                              [x.text_content() for x in nodes+steps],panel.xpath('.//@data-ref'))
            if not tag:
                counts['brief' if 'brief' in modes else 'original and graph']+=1
                counts['graph nodes']+=len(nodes)
                counts['explanations']+=len(steps)
                if name in chapter_proofs:report('duplicate proof key',(key,name))
                chapter_proofs[name]=signatures[name]
        if tag:
            expected={k:v for k,v in chapter_proofs.items() if k.split('-')[0]==tag}
            if signatures!=expected:report('chapter and tag proof views differ',tag)
    def path(key):
        return dest / key.lstrip('/') / 'index.html' if key.endswith('/') else dest/key.lstrip('/')
    def audit(key,tag='',volume=False):
        f=path(key)
        if not f.is_file():
            report('missing',key)
            return
        raw=f.read_bytes()
        dom=html.fromstring(raw)
        ids=dom.xpath('//*[@id]/@id')
        anchors[key]=set(ids)
        if len(ids)!=len(set(ids)):
            report("duplicate ids",(key,[i for i,n in collections.Counter(ids).items() if n>1]))
        root=dom.xpath('//div[contains(@class,"b-edition")]')
        if not root:
            report('edition',key);return
        root=root[0]
        body=root.xpath('.//article[contains(@class,"b-text")]')
        if volume:
            if not root.xpath('.//*[@id="contents"]') or not root.xpath('.//*[@id="routes"]'):report("contents",key)
        elif len(body)!=1 or len(root.xpath('.//dialog'))!=4:
            report("structure",key)
        else:
            article=body[0]
            readings(article,key,tag)
            for aside in article.xpath('.//aside[contains(@class,"b-aside")]'):
                prev=aside.xpath('preceding-sibling::*[not(@class="b-anchor")][1]')
                after=aside.xpath('following-sibling::*[not(@class="b-anchor")][1]')
                if prev and prev[0].tag=='p':
                    ending=prev[0].text_content().rstrip()
                    if ending and ending[-1] not in '。？！.”':
                        report('margin art follows an unfinished phrase',(key,ending[-24:]))
                if after and re.match(r'^[，。；：、？！）]',after[0].text_content().lstrip()):
                    report('punctuation detached by margin art',key)
            codes=article.xpath('.//*[@data-tag]/@data-tag')
            if tag:
                if tag not in codes:report("wrong entry",(key,codes[:2]))
                if not article.xpath('.//h1') and article.xpath('./section | ./header'):report("title",key)
                expected=tags[tag]['file']
                chapter=pages[expected]['url']
                # A proof associated with a numbered object travels with it.
                if 'proof-'+tag in anchors[chapter] and 'proof-'+tag not in anchors[key]:report("missing proof",tag)
                counts['independent']+=1
            else:
                for code in codes:found[code].append(key)
                counts['pages']+=1
                for k,xp in [('formulae','.//math'),('displays','.//div[@class="formula"]'),('proofs','.//details[@data-owner]'),('interactive proofs','.//*[@data-variants]'),('illustrations','.//figure[contains(@class,"b-art")]'),('friends','.//aside[contains(@class,"b-companion")]'),('inline references','.//a[@data-ref]'),('live figures','.//figure[@data-geometry]')]:
                    counts[k]+=len(article.xpath(xp))
                for node in article.iter(*arity,*tokens):
                    if node.tag in arity and len(node)!=arity[node.tag] or node.tag in tokens and len(node):
                        report("invalid MathML structure",(key,node.tag,len(node),node.text_content()[:42]))
                if article.xpath('.//math[not(.//annotation)]'):report('formula without TeX',key)
                for broken in article.xpath('.//merror|.//*[contains(@class,"katex-error")]'):report('invalid formula',(key,broken.text_content()[:80]))
                for bad in re.findall(r'\\(?:begin|end|tag|label|textit|cite|ref|emph|textbf|index|footnote|item|footnotetext)\b|@@\w+@@',' '.join(article.xpath('.//text()[not(parent::annotation)]'))):
                    report("leftover markup",(key,bad))
        for value in root.xpath('.//a/@href | .//img/@src'):
            if value.startswith(('http','mailto:')):continue
            u=urlsplit(urljoin(key,value))
            if not u.path.startswith('/'):continue
            links[unquote(u.path)].setdefault(unquote(u.fragment),key)
    for x in pages.values():audit(x['url'])
    for v in book['volumes']:audit(v['url'],volume=True)
    for tag,meta in tags.items():
        audit(meta['url'],tag)
        expected=pages[meta['file']]['url']
        if found[tag]!=[expected]:report('wrong chapter',(tag,expected,found[tag]))
        for owner,use in meta.get('uses',[]):
            url=urlsplit(use)
            if url.fragment not in anchors.get(url.path,()):report('wrong usage',(owner,use))
            counts['uses']+=1
    for route,items in links.items():
        f=path(route)
        if not f.is_file():
            report('missing route',(route,next(iter(items.values()))));continue
        if not route.endswith('/'):continue
        if not any(items.keys()):continue
        if route not in anchors:anchors[route]=set(html.fromstring(f.read_bytes()).xpath('//*[@id]/@id'))
        for anchor,ref in items.items():
            if anchor and anchor not in anchors[route]:report('missing anchor',(route+'#'+anchor,ref))
    print(dict(counts),len(links),'destinations')
    for k,items in failures.items():print(k,len(items),str(items[:6])[:820])
    if failures:sys.exit(1)
if __name__=='__main__':
    run(Path(sys.argv[1]))
