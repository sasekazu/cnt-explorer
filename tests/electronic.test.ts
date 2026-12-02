import { describe,it,expect } from 'vitest';
import { electronic } from '../src/electronic';
describe('zone-folded pi bands',()=>{
 it('finds Dirac crossings for armchair and metallic zigzag tubes',()=>{
  for(const [n,m] of [[8,8],[9,0],[12,6]]){const r=electronic(n,m);expect(r.metallic).toBe(true);expect(r.gap).toBe(0);expect(r.numericalGap).toBeLessThan(1e-6);}
 });
 it('finds a semiconductor gap without using a diameter-only formula',()=>{
  const r=electronic(10,0);expect(r.metallic).toBe(false);expect(r.gap).toBeCloseTo(2*2.7*Math.abs(1+2*Math.cos(7*Math.PI/10)),6);expect(r.N).toBe(20);
 });
 it('conserves DOS spectral weight including spin and has symmetric energies',()=>{
  const r=electronic(10,5);const integral=r.dos.reduce((s,p)=>s+p.density*.04,0);
  expect(integral).toBeCloseTo(2,1);for(let i=0;i<r.dos.length;i++)expect(r.dos[i].density).toBeCloseTo(r.dos[r.dos.length-1-i].density,10);
 });
});
