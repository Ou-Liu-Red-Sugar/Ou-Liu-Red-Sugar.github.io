"""Apply the documented, manuscript-specific Chinese edits just to HTML."""
from collections import defaultdict
from pathlib import Path

def revise(docs):
    from manuscript import catalog
    ledger=Path(__file__).with_suffix('.tsv')
    by_file=defaultdict(list)
    for line in ledger.read_text(encoding='utf-8').splitlines()[1:]:
        source,spot,old,new=line.split('\t')
        # Line numbers are for the human editor. Match the actual clauses
        # even if a TeX edit above them has shifted the line numbers.
        path=source.rsplit(':',1)[0]
        by_file[path].append((source,old,new.replace(' ¶ ','\n\n')))
    for chapter in docs:
        path=catalog.volumes[chapter.v]+'/'+chapter.file+'.tex'
        changes=by_file.pop(path,[])
        if not changes:continue
        found=set()
        for node in chapter.tree.walk():
            if node.kind!='p':continue
            s=' '.join(node.raw.split())
            for source,old,new in changes:
                if old not in s:continue
                if old in found or s.count(old)!=1:
                    raise ValueError('Ambiguous Chinese edit at '+source)
                found.add(old)
                if not hasattr(node,'source_size'):node.source_size=len(node.raw)
                s=s.replace(old,new)
                node.raw=s
        for source,old,_ in changes:
            if old not in found:
                raise ValueError('Reconcile the HTML edit with '+source+' '+old[:55])
    if by_file:raise ValueError('Missing TeX file(s) for '+str(list(by_file)))
    return docs
