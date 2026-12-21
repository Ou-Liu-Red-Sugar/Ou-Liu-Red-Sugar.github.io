"""Normalize KaTeX fragments before a browser sees them as native MathML."""
import re
from lxml import etree

arity = {'msub':2,'msup':2,'msubsup':3,'mover':2,'munder':2,
         'munderover':3,'mfrac':2,'mroot':2}
tokens = {'mo','mi','mn','mtext','ms','mspace'}
special = re.compile(r'<mo stretchy="true" minsize=|<m[oi](?: [^>]*)?><m|<mo>⁡</mo></m(?:sub|sup|subsup)>|<m(?:over|under)[^>]*><mi[^>]*>[^<>]+</mi><mo>⁡</mo>')
def local(e):
    return etree.QName(e).localname

def native_math(s):
    if not special.search(s):
        return s
    root=etree.fromstring(s.encode('utf-8'))
    # MathML Core falls back to laying out the children as a plain row if
    # script arity is wrong. KaTeX may append an invisible ApplyFunction
    # after an operator such as "op" in an otherwise complete superscript.
    for e in reversed(list(root.iter())):
        kind=local(e)
        if kind in arity and len(e)!=arity[kind]:
            extra=[item for item in e if local(item)=='mo' and item.text=='⁡']
            for item in extra:e.remove(item)
            if len(e)!=arity[kind]:raise ValueError(('Malformed MathML script',s))
        # Native stretching math operators bind the label to the font's
        # large-operator box instead of the shaft of an extensible arrow.
        # A long non-stretchy arrow puts the axis and its label back together.
        if kind in ('mover','munderover','munder') and local(e[0])=='mo' and e[0].get('minsize'):
            arrow=e[0]
            if arrow.text in ('→','←','⇒','⇐','↪','↠'):
                arrow.text={'→':'⟶','←':'⟵','⇒':'⟹','⇐':'⟸'}.get(arrow.text,arrow.text)
                arrow.set('stretchy','false')
                arrow.attrib.pop('minsize')
                for i,pad in enumerate(list(e)[1:],1):
                    if local(pad)=='mpadded' and len(pad)==1:
                        e.replace(pad,pad[0])
                    if ''.join(e[i].itertext()).strip()=='∼':
                        e[i].set('class','a-equivalence')
        if kind not in tokens or not len(e):continue
        # A token must contain text, never a nested layout tree. For an
        # overset/underset keep the layout; for a symbol keep the operator.
        value=''.join(e.itertext())
        if kind=='mo' and value=='⟶⟶⟶' and local(e[0])=='mstyle':
            # The three parallel face maps of a Cech diagram, not a chain.
            e[:]=[]
            e.text='⇶'
        elif all(local(x) in ('mo','mi','mn','mtext') and not len(x) for x in e) or value=='mod':
            e[:]=[]
            e.text=value
        else:
            e.tag=str(etree.QName(etree.QName(e).namespace,'mrow'))
    return etree.tostring(root,encoding='unicode')
