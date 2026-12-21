"""Set both sizes of the clickable diagram using the book's TeX preamble."""
import subprocess, json
import fitz
from diagrams import art, prepare
from manuscript import cache, here, text

def layout(page,small):
    bounds=fitz.Rect()
    for kind,box in page.get_bboxlog():
        if kind!='ignore-text':bounds|=box
    bounds+=(-4,-4,4,4)
    points={}
    for link in page.get_links():
        tag=link['uri'].rsplit('/',1)[1]
        box=link['from']
        points[tag]=((box.x0+box.x1)/2-bounds.x0,(box.y0+box.y1)/2-bounds.y0,box.width)
    # The arrow and its superscript are one target. Claims on the same
    # line have disjoint hit areas even when only punctuation separates them.
    boxes={}
    for key,(cx,cy,w) in points.items():
        width=w+(9 if small else 4)
        h=19.9 if small else 15
        if key in ('G4PQ','G6QU','GQ3H','GEHK'):
            h=23 if small else 20
        if key in ('GKZY','GZ6S','G1PT'):
            l,r={'GKZY':('G4PQ','G6QU'),'GZ6S':('G6QU','GQ3H'),'G1PT':('GQ3H','GEHK')}[key]
            x,y,ww=points[l]
            a,b,bb=points[r]
            if small and key=='GZ6S':
                cx,cy,width,h=(x+a)/2+5,(y+b)/2,77,21.3
            else:
                x+=ww/2+(5 if small else 2.2)
                a-=bb/2+(5 if small else 2.2)
                cx,cy,width,h=(x+a)/2,y-1,a-x,21
        if key in ('GWK5','G9SU'):
            if small:
                h=27
            else:
                cx+=4 if key=='GWK5' else -4
                width+=14
                h=24
        if key in ('GB7W','GB4K','GW79') and small:
            h=27
        x=max(0,cx-width/2)
        y=max(0,cy-h/2)
        boxes[key]=fitz.Rect(x,y,min(bounds.width,cx+width/2),min(bounds.height,cy+h/2))
    assert len(boxes)==16
    adjusted={}
    for tag,p in boxes.items():
        assert p.width>9 and p.height>9,(tag,p)
        for key,q in boxes.items():
            if tag!=key:assert (q&p).get_area()<.05,(tag,key,p,q)
        adjusted[tag]=[round(100*i/j,4) for i,j in zip((p.x0,p.y0,p.width,p.height),[bounds.width,bounds.height]*2)]
    page.set_cropbox(bounds)
    return adjusted

def build():
    out=cache/'roadmaps'
    pre=prepare(1,out)
    (out/'roadmap.tex').write_text(pre+text(here/'unstable.tex')+r'\end{document}',encoding='utf-8')
    cmd=['xelatex','-interaction=nonstopmode','-halt-on-error','-no-shell-escape','roadmap.tex']
    run=subprocess.run(cmd,cwd=out,stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
    if run.returncode:raise RuntimeError(run.stdout.decode('utf-8',errors='replace')[-1000:])
    boxes={}
    with fitz.open(out/'roadmap.pdf') as pdf:
        assert len(pdf)==2
        for page,mode in zip(pdf,['wide','compact']):
            boxes[mode]=layout(page,mode=='compact')
            drawing=page.get_svg_image(text_as_path=True)
            assert '<script' not in drawing and 'https://' not in drawing
            (art/('map-unstable-'+mode+'.svg')).write_text(drawing,encoding='utf-8',newline='\n')
    (here/'unstable.json').write_text(json.dumps(boxes,indent=2)+'\n',encoding='utf-8',newline='\n')

if __name__=='__main__':build()
