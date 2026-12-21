"""Typeset the author's original figures and commutative diagrams as vector art."""
import argparse, shutil, subprocess
import fitz
from manuscript import *

art=repo/'static/notebook/anima/figures'
def visual(n):
    return n.kind in ('diagram','bookdiagram','figure') or (n.kind=='table' and r'\miniaxis' in n.raw)
def snippet(n):
    t=n.raw.strip()
    if n.kind=='figure':
        t=t[t.index(r'\begin{tikzpicture}'):t.index(r'\caption{')]
    if n.kind=='bookdiagram' or n.opt=='math':
        t=r'$\displaystyle '+t+'$'
    if r'\miniaxis' in t:
        file=rawfile(0,'main/DivisorsBlowups')
        for a in chapters(0):
            file=rawfile(0,a)
            if r'\providecommand{\miniaxis}' in file:break
        t=file[file.index(r'\providecommand{\miniaxis}'):file.index(r'\begin{center}',file.index(r'\providecommand{\miniaxis}'))]+t
    if r'\begin{minipage}' in t or r'\MotPlate' in t:
        t=r'\begin{minipage}{\linewidth}\centering '+t+r'\end{minipage}'
    return re.sub(r'\n\s*\n', '\n', t.strip())

def key(n):
    return safeid(n.kind+':'+snippet(n))
def svgfile(v,n):
    return f'{v+1}-{key(n)}.svg'
def prepare(v,target):
    d=dirs[v]
    target.mkdir(exist_ok=True)
    (target/'figures').mkdir(exist_ok=True)
    for file in [*(d/'figures').glob('*.tex'),*(d/'figures').glob('*.pdf'),*d.glob('*.sty'),d/'reference.bib']:
        shutil.copyfile(file,target/file.relative_to(d))
    pre=text(d/'main.tex').split(r'\begin{document}')[0]
    pre+=r"""
\newsavebox{\animaart}
\begin{document}
\pagestyle{empty}
\setlength\parindent{0pt}
"""
    return pre

def write(v,collection,again=False):
    target=cache/('art-'+str(v+1))
    body=[prepare(v,target)]
    work={key(n):n for n in collection if again or not (art/svgfile(v,n)).exists()}
    if not work:
        print("No new illustrations",v)
        return
    for i,(k,n) in enumerate(work.items()):
        body.append('\\typeout{ANIMA ART '+str(i+1)+' '+k+'}\n'+r'\begingroup\thispagestyle{empty}\null\vfill\begin{lrbox}{\animaart}'+snippet(n)+r'\end{lrbox}\noindent\makebox[\linewidth][c]{\usebox{\animaart}}\par\vfill\null\endgroup\clearpage')
    body.append(r'\end{document}')
    (target/'art.tex').write_text('\n'.join(body),encoding='utf-8')
    with (target/'tex.log').open('wb') as out:
        p=subprocess.run(["xelatex","-interaction=nonstopmode","-no-shell-escape","-halt-on-error","art.tex"],cwd=target,stdout=out,stderr=out)
    if p.returncode:
        print((target/'tex.log').read_text(encoding='utf-8',errors='replace')[-1050:])
        raise SystemExit(p.returncode)
    with fitz.open(target/'art.pdf') as pdf:
        assert len(pdf)==len(work),(len(pdf),len(work))
        art.mkdir(parents=True,exist_ok=True)
        for page,n in zip(pdf,work.values()):
            # Trim to the vector paths and glyphs. The page itself has no furniture.
            rect=fitz.Rect()
            for tp,box in page.get_bboxlog():
                if tp!='ignore-text':rect|=fitz.Rect(box)
            rect=rect+(-3,-3,3,3)
            if rect.width>580 or rect.height>750 or rect.is_empty:
                print('Check geometry',page.number+1,key(n),str(rect),n.raw[:30])
            page.set_cropbox(rect & page.rect)
            code=page.get_svg_image(text_as_path=True)
            assert '<script' not in code, key(n)
            (art/svgfile(v,n)).write_text(code,encoding='utf-8',newline='\n')
    print(len(work),"figures, volume",v+1)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('vol',type=int,choices=[1,2])
    p.add_argument('--again',action='store_true')
    p.add_argument('--first',type=int)
    opts=p.parse_args()
    v=opts.vol-1
    write(v,[n for d in load() if v==d.v for n in d.tree.walk() if visual(n)][:opts.first],opts.again)
