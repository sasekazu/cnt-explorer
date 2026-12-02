import { describe,it,expect } from 'vitest';
import {generate} from '../src/model';
import {localizedBonds} from '../src/localized';
describe('formal localized bond pattern',()=>{
 it('finds a maximum rather than greedy matching',()=>{
  const edges=[{a:0,b:2,seam:false},{a:0,b:3,seam:false},{a:1,b:2,seam:false}];
  expect(localizedBonds(4,edges,true).size).toBe(2);
 });
 it('uses disjoint carbon pairs and respects the open seam',()=>{
  for(const [n,m] of [[3,0],[8,8],[10,5],[24,23]])for(const closed of [false,true]){
   const g=generate(n,m,3),match=localizedBonds(g.atoms.length,g.bonds,closed),seen=new Set();
   expect(match.size).toBeGreaterThan(0);
   for(const idx of match){const e=g.bonds[idx];expect(seen.has(e.a)||seen.has(e.b)).toBe(false);expect(closed||!e.seam).toBe(true);seen.add(e.a);seen.add(e.b);}
  }
 });
});
