import { electronic } from './electronic';
import { t } from './i18n';
type Result=ReturnType<typeof electronic>;
let current:Result|undefined;
const byId=(id:string)=>document.getElementById(id)!;
const ns='http://www.w3.org/2000/svg';
function add(parent:SVGElement,name:string,attrs:Record<string,string|number>,text?:string){const el=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;parent.appendChild(el);return el;}
const left=52,right=324,top=12,bottom=204;
function setup(id:string,range:number,xMax:number,xLabel:string,kind:'band'|'dos',gap:number){
 const svg=document.getElementById(id) as unknown as SVGSVGElement;svg.replaceChildren();
 const defs=add(svg,'defs',{}),clip=add(defs,'clipPath',{id:id+'-clip'});add(clip,'rect',{x:left,y:top,width:right-left,height:bottom-top});
 const xMin=kind==='band'?-xMax:0;
 const X=(x:number)=>left+(x-xMin)/(xMax-xMin)*(right-left),Y=(e:number)=>top+(range-e)/(2*range)*(bottom-top);
 add(svg,'rect',{x:left,y:top,width:right-left,height:bottom-top,fill:'#0c1521'});
 if(gap>1e-8){const hi=Math.min(range,gap/2);add(svg,'rect',{x:left,y:Y(hi),width:right-left,height:Y(-hi)-Y(hi),fill:'#e3ab55','fill-opacity':.1});}
 for(let j=0;j<=4;j++){const e=range-j*range/2,y=Y(e);add(svg,'line',{x1:left,x2:right,y1:y,y2:y,stroke:'#304155','stroke-width':.65});add(svg,'text',{x:left-7,y:y+3.5,'text-anchor':'end',class:'plot-tick'},Number(e.toFixed(2)).toString());}
 for(let j=0;j<=4;j++){const v=xMin+(xMax-xMin)*j/4,x=X(v);add(svg,'line',{x1:x,x2:x,y1:top,y2:bottom,stroke:'#304155','stroke-width':.65});add(svg,'text',{x,y:bottom+16,'text-anchor':'middle',class:'plot-tick'},Number(v.toPrecision(3)).toString());}
 add(svg,'path',{d:'M'+left+' '+top+'V'+bottom+'H'+right,stroke:'#8296aa',fill:'none'});
 add(svg,'line',{x1:left,x2:right,y1:Y(0),y2:Y(0),stroke:'#d7e4f0','stroke-dasharray':'4 4','stroke-opacity':.8});
 add(svg,'text',{x:(left+right)/2,y:239,'text-anchor':'middle',class:'plot-label'},xLabel);
 add(svg,'text',{transform:'translate(13 '+((top+bottom)/2)+') rotate(-90)','text-anchor':'middle',class:'plot-label'},t('axisEnergy'));
 const plot=add(svg,'g',{'clip-path':'url(#'+id+'-clip)'});
 return {plot,X,Y};
}
const path=(points:{x:number,y:number}[])=>points.map((p,i)=>(i?'L':'M')+p.x.toFixed(2)+' '+p.y.toFixed(2)).join('');
export function renderElectronic(){
 if(!current)return;const g=current;
 const range=Number((byId('energy-window') as HTMLInputElement).value);
 byId('energy-window-label').textContent='±'+range+' eV';byId('electronic-kind').textContent=t(g.metallic?'metal':'semi');
 byId('electronic-kind').className=g.metallic?'is-metal':'is-semi';byId('electronic-gap').textContent=g.gap.toFixed(3)+' eV';byId('electronic-explanation').textContent=t(g.metallic?'metalNote':'semiNote');
 const band=setup('band-plot',range,g.limit,t('axisK'),'band',g.gap);
 for(const b of g.bands)for(const sign of [1,-1])add(band.plot,'path',{d:path(b.points.map(p=>({x:band.X(p.k),y:band.Y(sign*p.e)}))),stroke:sign===1?'#61c7f9':'#ffb270','stroke-width':1.15,'stroke-opacity':.8,fill:'none'});
 const visible=g.dos.filter(p=>Math.abs(p.energy)<=range+.04);
 const max=Math.max(.1,...visible.map(p=>p.density))*1.08;
 const dos=setup('dos-plot',range,max,t('axisDos'),'dos',g.gap);
 const coords=visible.map(p=>({x:dos.X(p.density),y:dos.Y(p.energy)}));
 if(coords.length){add(dos.plot,'path',{d:path([{x:dos.X(0),y:coords[0].y},...coords,{x:dos.X(0),y:coords[coords.length-1].y}])+'Z',fill:'#62d6bb','fill-opacity':.19});add(dos.plot,'path',{d:path(coords),stroke:'#62d6bb','stroke-width':1.6,fill:'none'});}
}
export function updateElectronic(n:number,m:number){if(current?.n===n&&current?.m===m)return;current=electronic(n,m);renderElectronic();}
byId('energy-window').addEventListener('input',renderElectronic);
