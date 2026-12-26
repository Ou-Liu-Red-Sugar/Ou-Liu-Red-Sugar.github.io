"""Presentation layer shared by the two HTML languages; all locations refer to the Chinese books."""
from copy import deepcopy
from html import escape
from pathlib import Path
import json, re

EN = {
    'GZGM':'Intersections and gluing in the same diagram',
    'GQX7':'Pushout',
    'GRNN':'Nisnevich covers',
    'GKDC':'Squaring and taking mth powers',
    'G8V6':'Is it enough to check closed points?',
    'GP44':'Distinguished squares give Nisnevich covers',
    'GMDG':'𝔸¹-local equivalences and 𝔸¹-homotopies',
    'GP5X':'From 𝔸¹-homotopy equivalence to local equivalence',
    'G9JJ':'Is there a path between two units?',
    'GQ3H':'Motivic spaces',
    'G1PT':'Pointed motivic spaces',
    'G3FX':'Affine bundle invariance',
    'G2BE':'Complex Betti realization',
    'G7TH':'Thom spaces',
    'G9RK':'A check in rank one',
    'G3AJ':'How two lines make a sphere',
    'G5CZ':'Two disks and the Riemann sphere',
    'G8MN':'Two circles',
    'G6VK':'Nisnevich squares',
    'GB2H':'Brown–Gersten',
    'G2RX':'Nisnevich squares are motivic pushouts',
    'G9TA':'The Tate object',
    'G6SU':'Suspension and loops',
    'G3BN':'Motivic spheres',
    'G7QF':'The Tate object as a motivic sphere',
    'G4NW':'Punctured affine spaces',
}
KIND={'命题':'Proposition','定义':'Definition','引理':'Lemma','图':'Figure','注':'Remark','推论':'Corollary','习题':'Exercise','例':'Example'}
EN_STMT={
    'G7QF': r'In $\mathsf{H}_*(S)$, $\mathbb{T}_S \simeq S^{2,1}=S^1\wedge\mathbb G_m$.',
    'G4NW': r'For $n\ge1$, $\mathbb A^n\setminus\{0\}\simeq S^{2n-1,n}$ in $\mathsf H_*(S)$, with basepoint $(1,\ldots,1)$. The path $t\mapsto(1,t,\ldots,t)$ joins this point to $(1,0,\ldots,0)$, giving an equivalent pointed object.',
}
PREVIEW={
'GZGM':r'«两条箭头 $f,g:X\rightrightarrows Y$ 的极限留下 $f(x)=g(x)$ 的那些 $x$。余极限把各对 $f(x),g(x)$ 认作同一个元素。¦The limit of $f,g:X\rightrightarrows Y$ keeps the $x$ with $f(x)=g(x)$. The colimit identifies each pair $f(x),g(x)$.»',
'GQX7':r'«从 $X\amalg_A Y$ 映到 $T$，等于给出从 $X,Y$ 到 $T$ 的两个映射和它们在 $A$ 上的相容数据。¦A map from $X\amalg_A Y$ to $T$ amounts to maps out of $X$ and $Y$ together with an identification of their restrictions to $A$.»',
'GRNN':r'«平展族中，每个 $x$ 至少有一个提升 $u$ 满足 $\kappa(x)\to\kappa(u)$ 是同构。¦Every $x$ has at least one lift $u$ along a member of the étale family for which $\kappa(x)\to\kappa(u)$ is an isomorphism.»',
'GKDC':r'«若 $m$ 在域 $k$ 中可逆且 $a\in k^\times$，用 $y\mapsto y^m$ 补上开集漏掉的 $a$ 时，Nisnevich 条件等价于 $a$ 在 $k$ 中有 $m$ 次方根。¦For $a\in k^\times$ and $m$ invertible in $k$, the power map supplies a Nisnevich lift of the missing point $a$ precisely when $a$ has an $m$th root in $k$.»',
'G8V6':r'«在 $\mathbb G_{m,\mathbb R}$ 上，$y\mapsto\pm y^2$ 对每个闭点都给出保持剩余域的提升。泛点呢？¦On $\mathbb G_{m,\mathbb R}$ every closed point has a lift preserving its residue field under one of $y\mapsto\pm y^2$. What happens at the generic point?»',
'GP44':r'«开集里的点沿开浸入提升，闭补上的点沿同构提升，两者都保持剩余域。¦Points in the open lift along the inclusion. On the closed complement they lift along an isomorphism. Both preserve residue fields.»',
'GMDG':r'«一条基本同伦是以 $\mathbb A^1$ 为参数的映射，在 $0,1$ 处取指定值。允许有限条首尾相接。¦An elementary homotopy is a map parametrized by $\mathbb A^1$ with prescribed values at $0,1$. Finite chains are allowed.»',
'GP5X':r'«投影 $F\times\mathbb A^1\to F$ 在局部化后可逆，两个端点截面都成为它的逆。所以一条同伦的两端在局部化后等价。¦The projection $F\times\mathbb A^1\to F$ becomes invertible after localization. Both sections become its inverse, so the ends of a homotopy become equivalent.»',
'G9JJ':r'«给定环中的两个单位 $u,v$，能否用一个可逆多项式把它们连起来？¦Given two units $u,v$ of a ring, can we join them by a polynomial unit?»',
'GQ3H':r'«母题空间是同时满足 Nisnevich 下降和 $\mathbb A^1$-不变性的生象值预层。¦A motivic space is a space-valued presheaf satisfying Nisnevich descent and $\mathbb A^1$-invariance.»',
'G1PT':r'«$\mathsf H_*(S)$ 由 $\mathsf H(S)$ 中的带基点对象组成。遗忘基点的左伴随 $(-)_+$ 添上一个不交基点。¦Objects of $\mathsf H_*(S)$ are pointed objects of $\mathsf H(S)$. Adjoining a disjoint basepoint is left adjoint to forgetting the basepoint.»',
'G3FX':r'«Zariski 局部平凡仿射空间丛的投影是母题等价。¦The projection of a Zariski-locally trivial affine space bundle is a motivic equivalence.»',
'G2BE':r'«在复 Betti 实现下，两种圆周都给出普通圆周。¦Complex Betti realization takes both circles to the ordinary circle.»',
'G7TH':r'«压缩 $\mathbb A^n$ 中原点的补集，或压缩 $\mathbb P^n$ 的无穷远超平面，都得到 $S^{2n,n}$。¦Collapsing the complement of the origin in $\mathbb A^n$ or the hyperplane at infinity in $\mathbb P^n$ gives $S^{2n,n}$.»',
'G9RK':r'$\mathbb A^1/(\mathbb A^1\setminus\{0\})\simeq\mathbb P^1/\infty\simeq S^{2,1}.$',
'G3AJ':r'«令 $t=x/y$、$s=y/x$。两张仿射坐标卡的交叠由 $ts=1$ 给出。¦With $t=x/y$ and $s=y/x$, the overlap of the two affine charts is given by $ts=1$.»',
'G5CZ':r'«单位圆上 $s=1/t=\bar t$。把 $t$ 盘翻面，$i$ 和 $-i$ 相合。两个圆心分别成为南北极。¦On the unit circle $s=1/t=\bar t$. Flipping the $t$-disk aligns $i$ with $-i$. The centers become the poles.»',
'G8MN':r'«一重圆周来自交叠 $(\mathbb G_m,1)$，另一重来自纬悬。¦One circle comes from the overlap $(\mathbb G_m,1)$, the other from suspension.»',
'G6VK':r'«在拉回方块中，$U\to X$ 是开浸入，$V\to X$ 平展且在既约闭补 $(X\setminus U)_{\mathrm{red}}$ 上诱导同构。¦In a pullback square, $U\to X$ is an open immersion and $V\to X$ is étale and induces an isomorphism over $(X\setminus U)_{\mathrm{red}}$.»',
'GB2H':r'«预层是 Nisnevich 层，当且仅当它在空概形上取终对象并把每个 Nisnevich 方块变成拉回方块。¦A presheaf is a Nisnevich sheaf iff its value on the empty scheme is terminal and it takes every Nisnevich square to a pullback.»',
'G2RX':r'«[[G6VK|Nisnevich 方块]]经母题局部化成为推出方块。若基点相容，这个结论在 $\mathsf H_*(S)$ 中也成立。¦A [[G6VK|Nisnevich square]] becomes a pushout after motivic localization. With compatible basepoints this also holds in $\mathsf H_*(S)$.»',
'G9TA':r'«以 $\infty=[1:0]$ 为基点，$\mathbb T_S\simeq(\mathbb P^1_S,\infty)$。¦We have $\mathbb T_S\simeq(\mathbb P^1_S,\infty)$ with basepoint $\infty=[1:0]$.»',
'G6SU':r'«在带基点范畴里，$\Sigma X=S^1\wedge X$，也就是两点沿 $X$ 的推出。¦In the pointed category $\Sigma X=S^1\wedge X$, the pushout of two points along $X$.»',
'G3BN':r'$S^{1,0}=S^1$«，¦, »$S^{1,1}=(\mathbb G_m,1)$«。取二者的缩积便得到 $S^{2,1}$。¦. Their smash product gives $S^{2,1}$.»',
'G7QF':r'$\mathbb T_S\simeq S^1\wedge(\mathbb G_m,1)=S^{2,1}$«。沿整个交叠作推出，最后换回基点 $\infty$。¦. Form the pushout along the entire overlap, then change the basepoint to $\infty$.»',
'G4NW':r'$\mathbb A^n\setminus\{0\}\simeq S^{2n-1,n}$«。两块开集的交叠给出联接。¦. Gluing the two opens gives a join.»',
}
SQUARES={
    'line':(r'$W=\mathbb G_m$',r'$V=\mathbb A_s^1$',r'$U=\mathbb A_t^1$',r'$\mathbb P^1_S$',r'$t\mapsto t^{-1}$',r'$t$',r'$[1:s]$',r'$[t:1]$'),
    'point':(r'$\mathbb G_m$',r'$\mathbb A_s^1$',r'$\mathbb A_t^1$',r'$\mathbb P^1_S$',r'$t\mapsto t^{-1}$',r'$t$',r'$[1:s]$',r'$[t:1]$'),
    'cover':(r'$\mathbb A_t^1$',r'$\mathbb A_t^1$',r'$\mathbb A_t^1$',r'$\mathbb P^1_S$',r'$\mathrm{id}$',r'$\mathrm{id}$',r'$[t:1]$',r'$[t:1]$'),
    'puncture':(r'$X\times Y$',r'$\mathbb A^{n-1}\times Y$',r'$X\times\mathbb A^1$',r'$\mathbb A^n\setminus\{0\}$','','','',''),
    'general':('$W$','$V$','$U$','$X$','','','$p$','$j$'),
}
MARKS={
    'ok':('$1$', '$1$', '$1$', '$[1:1]$'),
    'point':('«无原像¦no lift»','$s=0$','«无原像¦no lift»',r'$\infty$'),
    'cover':('$1$','$1$','$1$',r'«漏掉 $\infty$¦misses $\infty$»'),
}
def square(which,scene=None):
    w,v,u,x,top,l,r,bottom=SQUARES[which]
    if scene:
        ws,vs,us,xs=MARKS[scene]
        w+=f"<small>{ws}</small>"
        v+=f"<small>{vs}</small>"
        u+=f"<small>{us}</small>"
        x+=f"<small>{xs}</small>"
    return f'''<div class="a-square sq-{which}" role="group" aria-label="«交换方块¦Commutative square»">
      <span>{w}</span><span class="a-h">{top}</span><span>{v}</span>
      <span class="a-v">{l}</span><span></span><span class="a-v">{r}</span>
      <span>{u}</span><span class="a-h">{bottom}</span><span>{x}</span></div>'''

def fork(final):
    out=50 if final else 24
    return f'''<svg class="a-fork" aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none">
    <path d="M24 0 V5 H{out} M76 0 V5 H{out} V11 M{out-1.15} 9 L{out} 11 L{out+1.15} 9"/></svg>'''

def typeset(lang, original, before, end, read, excerpt, inline_math, entries):
    zh=lang=="zh"
    tr=lambda a,b:a if zh else b
    select=lambda s:re.sub(r'«([^«»¦]*)¦([^«»¦]*)»',lambda m:tr(m[1],m[2]),s,flags=re.S)
    meta=deepcopy(original)
    if zh:
        # Make the ambient category explicit for readers entering at this Tag.
        before=before.replace(r'\G_m',r'\mathbb G_m')
        before=before.replace(r'各挖去原点，沿 $\mathbb G_m$ 按',r'各挖去原点，剩下的部分就是乘法群 $\mathbb G_m$。沿这两份乘法群按')
        note=meta['G8MN']['text'].replace('沿两点粘成了圆周','沿两点粘了起来。在生象里取推出，也叫作同伦推出，得到的是圆周')
    else:
        before,last=read("volume-one.en.tex").split("@@NOTE@@")
        note,end=last.split("@@TAIL@@")
        for t,o in meta.items():
            o['title']=EN[t]
            o['vol']='Vol. I' if o['vol']=='卷一' else 'Vol. II'
            o['book']='Algebraic Geometry' if o['vol']=='Vol. I' else 'Motivic Homotopy Theory'
            o['name']=o['name'].replace(o['name'].split()[0],KIND.get(o['name'].split()[0],o['name'].split()[0]))
            o['text']=EN_STMT.get(t,'')
            o['proof']=''
    def langproof(s):
        if not zh:
            s=s.replace("Proposition 1.4.6",'[[G7QF]]')
            s=s.replace('§1.3.6','[[GZGM@circle|§1.3.6]]')
            for ref,num in [('§2.5',91),('§3.1.6',120)]:
                s=s.replace(ref,f'<a target="_blank" rel="noopener" href="/papers/notes/AG-zh.pdf#page={num}">{ref}</a>')
        return s
    src=read('reader.html')
    for partial in ['gluing','covers','paths','punctured','volume-one','references','thom','pointed','agent','album','previews','experiment']:
        chunk=read(partial+'.html')
        if partial=='experiment':
            for name,key in [('line','ok'),('point','point'),('cover','cover')]:
                chunk=chunk.replace('{{square-'+name+'}}',square(name,key))
        src=src.replace('{{'+partial+'}}',chunk)
    src=src.replace('{{begin}}',langproof(excerpt(before.split('@@DISCS@@')[0]))).replace('{{after}}',excerpt(before.split('@@DISCS@@')[1]))
    src=src.replace('{{note}}',langproof(excerpt(note))).replace("{{tail}}",langproof(excerpt(end)))
    src=src.replace('href="#G7QF">命题 1.4.6','href="#G7QF" data-reference="G7QF" data-no-preview>命题 1.4.6')
    for t,item in meta.items():
        src=src.replace('{{statement:'+t+'}}',excerpt(item["text"]))
    src,count=re.subn(r'(\{\{modes\}\}.*?<div class="a-reading">.*?</section>\s*</div>)',r'<div class="a-proof">\1</div>',src,flags=re.S)
    assert count==src.count('data-proof-page')
    src=src.replace('<div class="a-map" data-graph hidden>', '''<div class="a-map" data-graph hidden>
      <div class="a-muted"><span data-graph-hint>«点一个节点，查看对应的证明步骤。¦Select a node to read the corresponding step.»</span><button type="button" data-collapse-step hidden>«收起这一步¦Hide this step»</button></div>''')
    src=src.replace("{{modes}}",'''<div class="a-switch"><strong>«证明¦Proof»</strong><div class="a-options" role="group" aria-label="«证明读法¦Proof view»">
       <button data-mode="intuition" aria-pressed="true">«直觉版¦Intuition»</button>
       <button data-mode="brief" aria-pressed="false">«简洁版¦Concise»</button>
       <button data-mode="graph" aria-pressed="false">«有向图¦Graph»</button>
    </div></div>''')
    for name in SQUARES:
        src=src.replace('{{square-'+name+'}}',square(name))
    src=src.replace('{{merge}}',fork(False)).replace('{{finish}}',fork(True))
    src=select(src).replace('%LANG%',lang).replace('%OTHER%',tr("en","zh"))
    def preview(key,t,body='',title=''):
        info=meta[t]
        heading=title or info['title']
        context=tr('此处用法','Application') if body else tr('所引条目','Entry')
        ref=select(PREVIEW[t])
        action=tr('读这一条','Open entry')
        place=f"{info['vol']} · {info['name']} · Tag {t}"
        if body:
            ref=f'<details class="a-cited"><summary>{tr("所引陈述","View statement")} · {info["name"]}</summary><p>{ref}</p></details>'
        else:
            ref='<p>'+ref+'</p>'
        return f'''<template data-ref="{key}" data-tag="{t}"><header class="reference-heading">
          <div class="reference-label">{context} · {place}</div>
          <h2 data-reference-title tabindex="-1">{heading}</h2></header>
          <div class="prose a-ref" data-for="{key}">{body}{ref}</div>
          <a href="#{t}" class="reference-open">{action}</a></template>'''
    src=re.sub(r'<template data-use="([\w-]+)" data-target="(G\w{3})"(?: data-title="([^"]+)")?>(.*?)</template>',
               lambda m:preview(m[1],m[2],m[4],m[3]),src,flags=re.S)
    src=src.replace('<!--SOURCES-->','\n'.join(preview(t,t) for t in meta)+'\n<!--SOURCES-->')
    def cite(m):
        tag,key,label=m.groups()
        text=label or meta[tag]["name"]
        before=after=''
        if lang=='zh':
            # Keep Chinese and the numeric part of a cross-reference apart.
            if (not label or text.startswith('$')) and re.search(r'[\u3400-\u9fff]$',m.string[:m.start()]):
                before=' '
            if (re.search(r'[\dA-Za-z$]$',text) and re.match(r'[\u3400-\u9fff]',m.string[m.end():])):
                after=' '
        return before+f'<a href="#{tag}" data-reference="{key or tag}" data-no-preview aria-haspopup="dialog">{text}</a>'+after
    src=re.sub(r'\[\[(G[A-Z0-9]{3})(?:@([\w-]+))?(?:\|([^\]]+))?\]\]',cite,src)
    contents=json.loads((Path(__file__).resolve().parents[2]/"data/anima/books.json").read_text(encoding="utf-8"))
    def trail(t):
        obj=meta[t]
        item=contents["tags"][t]
        copy=f'<a href="#{t}" class="tag">{tr("复制精读链接","Copy link")}</a>'
        if not zh:
            return (f'<a href="/en/notes/anima-of-geometry/tags/#{t}" class="a-index-link">{obj["vol"]} · {obj["name"]}</a> '
                f'<a href="{item["url"]}#cite" hreflang="zh">(Cite)</a> '+copy)
        volume=contents["volumes"][contents["pages"][item["file"]]["vol"]]
        path=[f'<a href="{volume["url"]}">{volume["short"]}</a>']
        for code in item['up']:
            up=contents["tags"][code]
            path.append(f'<a href="{up["link"]}">{up["label"]}</a>')
        path.append(f'<a href="{item["link"]}" title="在正文中读">{item["label"]}</a>')
        return ('<span class="a-lineage">'+"".join(path)+'</span>'
            f'<a href="{item["url"]}#cite" class="a-cite-link" title="引用 Tag {t}">(引用)</a> '+copy)
    src=src.replace('<a class="tag" href="#G5CZ">Tag G5CZ</a>',
        '<span class="meta">'+trail("G5CZ")+'</span>')
    def head(m):
        t=m[1]
        obj=meta[t]
        which='h2' if m[2] else 'h1'
        folio=tr(f"原书 {obj['page']} 页",f"Chinese PDF · p. {obj['page']}")
        return f'''<header class="heading">
        <div class="meta">{trail(t)}
        <a href="{obj["href"]}" class="page" hreflang="zh" target="_blank" rel="noopener">{folio} ↗</a></div>
        <{which}>{obj['title']}</{which}></header>'''
    src=re.sub(r'\{\{head:(G[A-Z0-9]{3})(:sub)?\}\}',head,src)
    if lang=="zh":
        # A Chinese sentence may cross a citation whose label starts with
        # a Latin proper name. Keep the space outside the clickable label.
        src=re.sub(r'(?<=[\u3400-\u9fff])(?=<a [^>]+>[a-zA-ZÀ-ž])',' ',src)
        src=re.sub(r'([a-zA-ZÀ-ž]</a>)(?=[\u3400-\u9fff])',r'\1 ',src)
    for token in ['«','»','[[G','{{head','{{square','{{modes','@@','{{statement']: assert token not in src,token
    src=inline_math(src)
    # At narrow widths keep the last punctuation mark attached to its formula.
    src=re.sub(r'(<math\b[^>]*>(?:(?!</math>).)*?</math>)([，。！？、；：,.?!])',
               r'<span class="a-atom">\1\2</span>',src)
    # The reader's dialog already displays a Wiki excerpt. Inside that
    # dialog, keep article links navigable without opening a second dialog.
    def wiki_excerpt(markup):
        return re.sub(r' data-reference="wiki-[^"]+" data-no-preview aria-haspopup="dialog"',
                      ' data-no-preview', markup)

    def wiki_section(entry, slot):
        # Follow the figure positions in the bilingual manuscript. A single
        # marker can introduce several figures, just as in wiki/section-parts.
        blocks = wiki_excerpt(entry["body"][slot][lang]).split("<!--wiki-diagram-->")
        figures = entry["diagrams"].get(str(slot), [])
        if len(blocks) == 1:
            return blocks[0]
        parts = [blocks[0]]
        for i, block in enumerate(blocks[1:]):
            for figure in (figures if len(blocks) == 2 else [figures[i]]):
                src = escape(figure["svg"][lang])
                alt = escape(figure.get("alt", {}).get(lang, tr("图示", "Diagram")))
                width = round(figure["w"][lang] / 9.4, 2)
                caption = figure.get("caption", {}).get(lang)
                parts.append(f'<figure class="a-wiki-art"><img src="{src}" alt="{alt}" style="width:{width}em" decoding="async">')
                if caption:
                    parts.append(f'<figcaption>{wiki_excerpt(caption)}</figcaption>')
                parts.append("</figure>")
            parts.append(block)
        return "".join(parts)

    # Applications use the same paragraphs and displays as the Wiki margin.
    templates=[]
    for t,obj in meta.items():
        src=src.replace(f'class="tag" href="#{t}"',f'href="#{t}" class="tag"')
        name=tr('复制永久链接','Copy permanent link')+' · Tag '+t
        src=src.replace(f'href="#{t}" class="tag"',f'href="/{lang}/notes/anima-of-geometry/read/#{t}" class="tag" title="{name}" aria-label="{name}"')
        links=[]
        for key,entry in entries.items():
            for use in entry["uses"]:
                if use["tag"]!=t:
                    continue
                if use["step"]:
                    article=src.split(f'id="{t}"',1)[1].split('</article>',1)[0]
                    assert f'data-step="{use["step"]-1}"' in article,(t,key,use["step"])
                word=entry["title"][lang]
                handle=f"term-{t}-{key}"
                url=f"/{lang}/wiki/{key}/"
                links.append(f'<a data-wiki="{key}" data-no-preview href="{url}" data-reference="{handle}" aria-haspopup="dialog">{word}</a>')
                templates.append(f'''<template data-ref="{handle}" data-wiki="{key}" data-tag="{t}">
                  <header class="reference-heading"><div class="reference-label">Wiki · {obj["name"]}</div>
                  <h2 data-reference-title tabindex="-1">{word}</h2></header>
                  <div class="prose a-ref m-preview" data-for="{handle}">{wiki_excerpt(use["note"][lang])}
                  <details class="a-cited"><summary>{tr("定义和例子","Definition and examples")}</summary>
                  {wiki_section(entry, 1)}{wiki_section(entry, 2)}</details></div>
                  <a class="reference-open" href="{url}">{tr("去 Wiki 读完整词条","Read the Wiki entry")}</a></template>''')
        if links:
            vocab='<nav class="a-terms" data-terms="'+t+'" aria-label="'+tr("这段用到的词","Terms in this passage")+' · '+t+'"><a href="/'+lang+'/wiki/">Wiki</a>'+''.join(links)+'</nav>'
            if f'<!--terms:{t}-->' in src:
                src=src.replace(f'<!--terms:{t}-->',vocab)
            elif t=="G5CZ":
                src=src.replace('  <div class="a-after-disks">',vocab+'  <div class="a-after-disks">')
            else:
                anchor=f'/{lang}/notes/anima-of-geometry/read/#{t}" class="tag"'
                start=src.index(anchor)
                end_pos=src.index('</header>',start)
                src=src[:end_pos]+vocab+src[end_pos:]
    src=src.replace('<!--SOURCES-->','\n'.join(templates)+'\n<!--SOURCES-->')
    assert all(src.count('id="'+t+'"')==1 for t in meta)
    assert not set(re.findall(r'href="#(G[A-Z0-9]{3})',src))-set(meta)
    handles = re.findall(r'data-ref="([^"]+)"', src)
    duplicates = {key for key in handles if handles.count(key) > 1}
    if duplicates:
        raise ValueError(f"Ambiguous reference previews: {duplicates}")
    missing = set(re.findall(r'data-reference="([^"]+)"', src)) - set(handles)
    if missing:
        raise ValueError(f"Missing reference previews: {missing}")
    payload=json.dumps(meta,ensure_ascii=False).replace('<',r'\u003c')
    return src.replace('<!--SOURCES-->','<script type="application/json" id="a-sources">'+payload+'</script>')
