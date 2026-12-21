"""Transclude the annotated readings in the original chapter and in its Tag page."""
from copy import deepcopy
from squares import picture
import briefs, readings_i
from lxml import html, etree
from pathlib import Path
import re

def dump(node):
    return etree.tostring(node,encoding='unicode',method='html',with_tail=False)

class Readings:
    def __init__(self,book,math):
        self.book=book
        self.reader=html.fromstring((Path(__file__).resolve().parents[3]/'assets/anima/zh.html').read_text(encoding="utf8"))
        self.notes={n.get('data-ref'):n for n in self.reader.xpath('//template[@data-ref]')}
        self.modes={}
        self.extras={}
        self.terms={}
        for tag in self.reader.xpath('//*[@data-page or @data-sub]/@id'):
            if tag not in book.tags:continue
            article=self.reader.get_element_by_id(tag)
            proof=article.xpath('./div[@class="a-proof"]')
            if proof:
                node=deepcopy(proof[0])
                node.set("hidden","")
                node.set("data-variants",tag)
                # The first choice always reads directly from the Chinese book.
                first=node.xpath('.//button[@data-mode="intuition"]')[0]
                first.text='原书'
                first.set("data-mode","original")
                for section,body in zip(node.xpath('.//section[@data-step]'),briefs.steps[tag],strict=True):
                    widgets=section.xpath('./div[@data-v="intuition" and figure]')
                    section.text=''
                    for n in list(section):section.remove(n)
                    prose,_,square=body.partition('[[cd:')
                    section.append(html.fromstring('<p>'+briefs.inline(prose,math)+'</p>'))
                    if square:
                        nodeclass='a-square sq-'+square.split(']')[0]
                        section.append(html.fromstring('<div class="'+nodeclass+'"></div>'))
                    for widget in widgets:section.append(widget)
                self.modes[tag]=self.adapt(node)
            blocks=[]
            for child in article:
                if not isinstance(child.tag,str):continue
                if child.get("class") in ("a-break","a-grades","a-uses"):
                    blocks.append(child)
                elif tag in ("G9JJ","G8V6","GRNN") and child.tag=="details":
                    blocks.append(child)
                elif tag in ("G1PT","G6VK") and not child.get("data-summary") and "data-summary" not in child.attrib and child.tag in ("figure","p","details"):
                    blocks.append(child)
            if blocks:
                self.extras[tag]='<div class="b-supplement" data-extra="'+tag+'">'+''.join(self.adapt(deepcopy(c)) for c in blocks)+'</div>'
            words=article.xpath('./header/nav[@data-terms]/a[@data-wiki]|./nav[@data-terms]/a[@data-wiki]')
            if words:
                self.terms[tag]='<nav class="b-vocab" aria-label="相关术语"><span>查词</span>'+''.join(
                    '<a href="'+a.get("href")+'">'+a.text_content().strip()+'</a>' for a in words)+'</nav>'
        assert set(self.modes)=={'G2RX','GP5X','G7QF','G4NW','G7TH'},self.modes.keys()
        for tag in readings_i.steps:
            assert tag in self.book.tags and tag not in self.modes, tag
            self.modes[tag]=self.adapt(html.fromstring(readings_i.render(tag,math)))

    def adapt(self,node):
        for square in node.xpath('.//div[contains(@class,"a-square")]'):
            scene=square.xpath('ancestor::*[@data-scene]/@data-scene')
            tag=square.get("class").split()
            key=scene[0] if scene else tag[-1][3:] if len(tag)>1 else 'thom'
            names={'line':'射影直线的两张仿射坐标卡','thom':'仿射开集与原点的补集沿 W 相交','puncture':'挖去原点的仿射空间的开覆盖',
                   'ok':'各角的基点都映到 [1:1]','point':'无穷远点在交叠上没有原像','cover':'两份相同的仿射坐标卡漏掉无穷远点'}
            square.getparent().replace(square,html.fromstring(picture(key,title=names.get(key,'交换图表'))))
        applied={}
        for a in node.xpath('.//a[@href]'):
            ref=a.get('data-reference','')
            href=a.get('href')
            if not re.match(r'^#G[A-Z0-9]{3}(-use)?$',href):continue
            k=href[1:5]
            if k not in self.book.tags:continue
            if href.endswith('-use'):
                a.set('href',self.book.tags[k]+'-use')
                continue
            a.set('href',self.book.tags[k])
            a.set('data-ref',k)
            a.set('class','b-ref')
            if ref and ref!=k and ref in self.notes:
                content=self.notes[ref].xpath('.//div[@data-for]/p')
                if content:applied[ref]=''.join(dump(p) for p in content)
        # Context paragraphs travel with the exact citation. No network lookup
        # is needed to explain how the four corners of a square were chosen.
        for key,content in applied.items():
            node.append(html.fromstring('<template data-applied="'+key+'">'+content+'</template>'))
        for a in node.xpath('.//template//a[starts-with(@href,"#G")]'):
            key=a.get('href')[1:5]
            if key in self.book.tags:
                a.set('href',self.book.tags[key])
                a.set('data-ref',key)
        return dump(node)
    def attach(self,body):
        for t,extra in self.extras.items():
            if '<!--to:'+t+'-->' not in body:continue
            if t=='G2RX':
                body=body.replace('<details class="b-proof b-long" open id="proof-G2RX"',extra+'<details class="b-proof b-long" open id="proof-G2RX"')
            else:
                body=body.replace('<!--to:'+t+'-->',extra+'<!--to:'+t+'-->')
        for t,nav in self.terms.items():
            if '<!--to:'+t+'-->' in body and t not in ('G3AJ','GZGM'):
                body=body.replace('<!--to:'+t+'-->',nav+'<!--to:'+t+'-->')
        return body
