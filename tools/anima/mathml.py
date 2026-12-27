"""Normalize KaTeX fragments before a browser sees them as native MathML."""
import re
import unicodedata
from lxml import etree

arity = {'msub':2,'msup':2,'msubsup':3,'mover':2,'munder':2,
         'munderover':3,'mfrac':2,'mroot':2}
tokens = {'mo','mi','mn','mtext','ms','mspace'}
special = re.compile(r'<mo stretchy="true" minsize=|<m[oi](?: [^>]*)?><m|<mo>⁡</mo></m(?:sub|sup|subsup)>|<m(?:over|under)[^>]*><mi[^>]*>[^<>]+</mi><mo>⁡</mo>')
accent = re.compile(r'<mo>[ˇ^~ˊ]</mo></mover>|<mo stretchy="true">\^</mo></mover>')

def local(e):
    return etree.QName(e).localname

def blackboard_number(match):
    # Preserve the distinction in text selection too, including multi-digit runs.
    digits=''.join(chr(0x1D7D8+int(n)) for n in match[1])
    return f'<mn class="a-blackboard">{digits}</mn>'

def native_math(s):
    # For \not\sim_0 KaTeX puts the combining slash before the whole
    # subscript. It can disappear or cross out the preceding operand.
    # Keep the slash on the operator and the original TeX in <annotation>.
    if '\u0338' in s:
        s=re.sub(r'<mi mathvariant="normal">\u0338</mi>(<m(?:sub|sup|subsup)>)(<mo>[^<>])</mo>',
                 r'\1\2'+'\u0338</mo>',s)
        s=re.sub(r'<mo>[^<>]\u0338</mo>',lambda m: unicodedata.normalize('NFC',m[0]),s)
    # KaTeX emits a colon and equals separately for literal :=. Treat them
    # as the single definition relation, even when the display wraps.
    s=s.replace('<mo>:</mo><mo>=</mo>','<mo>≔</mo>')
    # Greek Delta has no double-struck code point. Only use the TeX glyph
    # for explicit \mathbb{\Delta}, not for a diagonal map or a simplex.
    # Leave the TeX annotation intact for Copy for Agent.
    s=s.replace('<mi mathvariant="double-struck">Δ</mi>',
                '<mi class="a-blackboard" mathvariant="double-struck">Δ</mi>')
    s=re.sub(r'<mn mathvariant="double-struck">([0-9]+)</mn>',blackboard_number,s)
    if not special.search(s) and not accent.search(s):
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
        # Short TeX accents use the spacing marks in STIX Two Math. Bound
        # the accent by the ink (about .52–.68em above its own baseline)
        # so WebKit cannot stretch a caron or leave a second ascent below it.
        if kind=='mover' and e.get('accent')=='true' and local(e[1])=='mo':
            mark=e[1]
            wide=mark.get('stretchy')=='true'
            if not wide and mark.text in ('ˇ','^','~','ˊ'):
                mark.text={'^':'ˆ','~':'˜'}.get(mark.text,mark.text)
                mark.set('stretchy','false')
                pad=e.makeelement(str(etree.QName(etree.QName(e).namespace,'mpadded')),
                    {'class':'a-accent','height':'.245em','depth':'0',
                     'voffset':'-.445em','lspace':'0' if local(e[0])=='mtext' else '.058em'})
                e.replace(mark,pad)
                pad.append(mark)
            elif wide and mark.text=='^':
                # STIX has a horizontal assembly for the combining hat.
                # The ASCII caret is a tall, stand-alone symbol in Chromium.
                mark.text='\u0302'
                base=e[0]
                box=e.makeelement(str(etree.QName(etree.QName(e).namespace,'mrow')),
                                  {'class':'a-hat-base'})
                e.replace(base,box)
                box.append(base)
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
