// The augmentation is row -1. Its objects are F_j, not more copies of X_0.
export function columns(n, goal) {
  const nodes = [], edges = [];
  const key = (j,m) => j+','+m;
  for (let j=0;j<=n;j++) {
    for (let m=-1;m<=j;m++) {
      const id=key(j,m);
      const term=m<0?'F'+j:'X'+m;
      nodes.push({id,j,m,term,missing:j===n && term===goal+n});
      if (m<j && j>0) edges.push({from:key(j-1,m), to:id, kind:m<0?'filtration':'copy'});
      if (m>=0) {
        // m+1 faces including the augmentation when m=0, and m degeneracies.
        edges.push({from:id, to:key(j,m-1), kind:'face', count:m+1});
        if (m>0) edges.push({from:key(j,m-1), to:id, kind:'degeneracy', count:m});
      }
    }
  }
  return {nodes,edges};
}

// In the reverse-inclusion cube, removing one vertex always goes forward.
// Changing the unknown exchanges the punctures without reversing the arrows.
export function cube(n, goal) {
  const nodes=[],edges=[],full=2**(n+1)-1;
  for (let id=full;id>=0;id--) {
    const subset=Array.from({length:n+1},(_,i)=>i).filter(i=>id & (1<<i));
    const term=id?'X'+(subset.length-1):'F'+n;
    nodes.push({id,subset,term,missing:id===(goal==='X'?full:0)});
    for (const [face,i] of subset.entries()) {
      edges.push({from:id,to:id-(1<<i),face});
    }
  }
  return {nodes,edges};
}
