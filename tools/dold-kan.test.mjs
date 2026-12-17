import {test} from "node:test";
import assert from "node:assert/strict";
import {columns, cube} from "../static/notebook/dold-kan-model.mjs";

for(const n of [0,1,2]) {
  test("column "+n+" keeps the filtration maps and copies only the lower rows",()=>{
    const {nodes,edges}=columns(n,"X");
    assert.equal(nodes.length,(n+1)*(n+4)/2);
    assert.equal(edges.filter(e=>e.kind==="filtration").length,n);
    const byId=new Map(nodes.map(p=>[p.id,p]));
    for(const p of nodes) {
      const before=edges.filter(e=>e.to===p.id && e.kind==="copy");
      assert.equal(before.length,Number(p.m>=0 && p.m<p.j));
      if(before.length)assert.equal(byId.get(before[0].from).term,p.term);
      if(p.m>=0){
        const faces=edges.find(e=>e.from===p.id && e.kind==="face");
        assert.equal(faces.count,p.m+1);
        assert.equal(faces.to,p.j+","+(p.m-1));
        const degenerate=edges.find(e=>e.to===p.id && e.kind==="degeneracy");
        assert.equal(degenerate?.count??0,p.m);
      }
    }
  });

  test("both readings of the "+(n+1)+"-cube preserve all arrows and exchange exactly the two punctures",()=>{
    const limit=cube(n,"X"),colimit=cube(n,"F");
    assert.deepEqual(limit.edges,colimit.edges);
    assert.equal(limit.nodes.length,2**(n+1));
    assert.equal(limit.edges.length,(n+1)*2**n);
    for(const goal of ["F","X"]){
      for(const draw of [columns,cube]){
        assert.deepEqual(draw(n,goal).nodes.filter(p=>p.missing).map(p=>p.term),[goal+n]);
      }
    }
    const nodes=new Map(limit.nodes.map(p=>[p.id,p]));
    assert.equal(nodes.size,2**(n+1));
    for(const p of limit.nodes){
      assert.equal(p.term,p.subset.length?"X"+(p.subset.length-1):"F"+n);
      const out=limit.edges.filter(e=>e.from===p.id);
      assert.equal(out.length,p.subset.length);
      for(const edge of out){
        assert.deepEqual(nodes.get(edge.to).subset,p.subset.filter((_,i)=>i!==edge.face));
      }
    }
    if(n===1)assert.deepEqual(limit.edges.filter(e=>e.from===3),[
      {from:3,to:2,face:0},{from:3,to:1,face:1}
    ]);
  });
}
