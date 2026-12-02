// Coordinates in nm. Ideal, unrelaxed graphene lattice.
export const BOND = 0.142;
export function generate(n,m,length){
  if(!Number.isInteger(n)||!Number.isInteger(m)||n<3||n>24||m<0||m>n||!Number.isFinite(length)||length<1||length>8) throw Error("Invalid CNT parameters");
  const b=.142,a=Math.sqrt(3)*b,cx=a*(n+m/2),cy=1.5*b*m,C=Math.hypot(cx,cy),ex=cx/C,ey=cy/C,R=C/(2*Math.PI),eps=1e-8;
  const atoms=[],bonds=[],lookup=new Map();
  const key=(i,j,s)=>`${i},${j},${s}`;
  const project=(i,j,s)=>{const x=a*(i+j/2),y=1.5*b*j+s*b;return [x*ex+y*ey,-x*ey+y*ex]};
  const canonical=(i,j,s)=>{let [u,v]=project(i,j,s);const k=Math.floor((u+eps)/C);i-=k*n;j-=k*m;u-=k*C;if(Math.abs(u)<eps)u=0;return {i,j,s,u,v,k}};
  const corners=[[0,0],[C,0],[0,length],[C,length]].map(([u,v])=>{let x=u*ex-v*ey,y=u*ey+v*ex,j=y/(1.5*b);return [x/a-j/2,j]});
  const imin=Math.floor(Math.min(...corners.map(p=>p[0])))-3,imax=Math.ceil(Math.max(...corners.map(p=>p[0])))+3,jmin=Math.floor(Math.min(...corners.map(p=>p[1])))-3,jmax=Math.ceil(Math.max(...corners.map(p=>p[1])))+3;
  for(let i=imin;i<=imax;i++)for(let j=jmin;j<=jmax;j++)for(let s=0;s<2;s++){
    const p=canonical(i,j,s);
    if(p.k!==0||p.v< -eps||p.v>=length-eps)continue;
    lookup.set(key(i,j,s),atoms.length);atoms.push(p);
  }
  for(let q=0;q<atoms.length;q++){const p=atoms[q];if(p.s!==0)continue;
    for(const [di,dj] of [[0,0],[0,-1],[1,-1]]){
      const t=canonical(p.i+di,p.j+dj,1),r=lookup.get(key(t.i,t.j,1));
      if(r!==undefined)bonds.push({a:q,b:r,seam:t.k!==0});
    }
  }
  return {atoms,bonds,C,R,length,angle:Math.atan2(cy,cx)*180/Math.PI,type:m===0?"Zigzag":m===n?"Armchair":"Chiral",n,m};
}
