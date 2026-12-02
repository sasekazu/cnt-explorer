import { describe,it,expect } from 'vitest';
import {generate,BOND} from '../src/model';
describe('graphene topology',()=>{
 it('preserves bonds and interior degree for all supported chiralities',()=>{
  for(let n=3;n<=24;n++)for(let m=0;m<=n;m++){
   const g=generate(n,m,3),degree=g.atoms.map(()=>0),seen=new Set();
   for(const e of g.bonds){const p=g.atoms[e.a],q=g.atoms[e.b],d=Math.abs(p.u-q.u);
    expect(Math.hypot(Math.min(d,g.C-d),p.v-q.v)).toBeCloseTo(BOND,8);
    degree[e.a]++;degree[e.b]++;const key=e.a+','+e.b;expect(seen.has(key)).toBe(false);seen.add(key);
   }
   for(let i=0;i<degree.length;i++){expect(degree[i]).toBeLessThanOrEqual(3);if(g.atoms[i].v>.143&&g.atoms[i].v<2.857)expect(degree[i]).toBe(3);}
  }
 }, 30000);
 it('classifies chirality and diameter',()=>{expect(generate(10,0,3).angle).toBeCloseTo(0);expect(generate(8,8,3).angle).toBeCloseTo(30);expect(generate(10,0,3).R*2).toBeCloseTo(Math.sqrt(3)*BOND*10/Math.PI);});
});
