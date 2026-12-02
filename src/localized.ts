// One maximum matching of the bipartite carbon graph. This is a
// formal Kekulé-like pattern, NOT a calculation of physical bond orders.
// At open ends (or sublattice imbalance) unmatched atoms may remain.
export function localizedBonds(atomCount:number, bonds:{a:number,b:number,seam:boolean}[], closed:boolean):Set<number>{
 const adj=new Map<number,number[]>();
 for(let i=0;i<bonds.length;i++){const e=bonds[i];if(!closed&&e.seam)continue;
  if(!adj.has(e.a))adj.set(e.a,[]);adj.get(e.a)!.push(i);
 }
 const right=new Int32Array(atomCount).fill(-1);
 const visited=new Int32Array(atomCount);let stamp=0;
 function augment(a:number):boolean{
  for(const idx of adj.get(a)??[]){const b=bonds[idx].b;if(visited[b]===stamp)continue;visited[b]=stamp;
   if(right[b]===-1||augment(bonds[right[b]].a)){right[b]=idx;return true;}
  }return false;
 }
 for(const a of adj.keys()){stamp++;augment(a);}
 return new Set(Array.from(right).filter(i=>i>=0));
}
