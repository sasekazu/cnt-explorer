// Nearest-neighbor graphene pi tight binding; zone folding for an infinite, ideal CNT.
function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return a;}
export function electronic(n,m){
 if(!Number.isInteger(n)||!Number.isInteger(m)||n<3||n>24||m<0||m>n)throw Error("Invalid chirality");
 const a=Math.sqrt(3)*.142,ax=a,ay=0,bx=a/2,by=1.5*.142;
 const cx=n*ax+m*bx,cy=n*ay+m*by,C=Math.hypot(cx,cy);
 const dr=gcd(2*n+m,2*m+n),N=2*(n*n+n*m+m*m)/dr,T=Math.sqrt(3)*C/dr;
 const ex=cx/C,ey=cy/C,ux=-ey,uy=ex,step=2*Math.PI/C,limit=Math.PI/T;
 const c1=step*(ex*ax+ey*ay),c2=step*(ex*bx+ey*by),t1=ux*ax+uy*ay,t2=ux*bx+uy*by;
 const gamma=2.7,samples=181,binWidth=.04,bins=Math.ceil(3*gamma/binWidth)+1;
 const histogram=new Float64Array(bins),bands=[];
 const energy=(q,k)=>{const p=q*c1+k*t1,r=q*c2+k*t2;return gamma*Math.hypot(1+Math.cos(r)+Math.cos(p-r),-Math.sin(r)+Math.sin(p-r));};
 const kAt=j=>-limit+2*limit*j/(samples-1);
 let minimum=Infinity;
 for(let q=0;q<N;q++){
  const values=Array.from({length:samples},(_,j)=>energy(q,kAt(j)));
  let min=Infinity,minK=0;
  for(let j=0;j<samples;j++){
   const v=values[j];if(v<min){min=v;minK=kAt(j);}
   if(j>0&&j<samples-1&&v<=values[j-1]&&v<=values[j+1]&&(v<values[j-1]||v<values[j+1])){
    let l=kAt(j-1),r=kAt(j+1);
    for(let it=0;it<40;it++){const x=l+(r-l)/3,y=r-(r-l)/3;if(energy(q,x)<energy(q,y))r=y;else l=x;}
    const k=(l+r)/2,e=energy(q,k);if(e<min){min=e;minK=k;}
   }
   // Trapezoidal integration over the axial Brillouin zone.
   const w=(j===0||j===samples-1?.5:1)/(samples-1)/N;
   const x=v/binWidth,lo=Math.floor(x),alpha=x-lo;
   histogram[lo]+=w*(1-alpha);if(lo+1<bins)histogram[lo+1]+=w*alpha;
  }
  minimum=Math.min(minimum,min);bands.push({q,min,minK,values});
 }
 // Reflect the positive-energy DOS; spin included, integral over both bands = 2 states/C.
 const dos=Array.from({length:2*bins-1},(_,j)=>{
  const index=j-(bins-1);let sum=0,norm=0;
  for(let k=-3;k<=3;k++){const w=Math.exp(-.5*(k/1.25)**2);let i=Math.abs(index+k);const count=i===0?2*histogram[0]:(histogram[i]??0);sum+=w*count;norm+=w;}
  return {energy:index*binWidth,density:sum/(norm*binWidth)};
 });
 const metallic=(n-m)%3===0;
 bands.sort((a,b)=>a.min-b.min||a.q-b.q);
 return {n,m,N,T,limit,gap:metallic?0:2*minimum,numericalGap:2*minimum,metallic,bands:bands.slice(0,12).map(b=>({q:b.q,points:[...b.values.map((e,j)=>({k:kAt(j),e})),{k:b.minK,e:b.min}].sort((a,b)=>a.k-b.k)})),dos};
}
