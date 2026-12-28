// The whole-tree drawing. Wide screens: David at the bottom, ancestors growing upward (js/treeup.js).
// Phones: columns from the oldest generation on the left to David on the right.
let zoom=1,pos={},hot=null,moved=false;const openF=new Set(),openD=new Set(),bx=$('box');
const W=212,GX=52,PX=24;
function plan(){const G={},up=(f,g)=>{if(!F[f]||G[f]!=null)return;G[f]=g;const a=i=>{if(i!=null&&P[i].pf)up(P[i].pf,g+1)};a(F[f].h);DIR.push(f);a(F[f].w)};
 up(ME_FAM,1);LAST=Math.max(...Object.values(G));DIR.forEach(f=>COL[f]=LAST-G[f])}
function draw(){
 if(isUp())return drawUp();
 let y=46;const nodes=[],edges=[];pos={};
 const add=(ps,col,d)=>{const h=ps.reduce((a,p)=>a+(life(p)?37:22),0)+9,n={ps,col,d,x:PX+col*(W+GX),y,h};nodes.push(n);ps.forEach(p=>{if(!pos[p.id])pos[p.id]=n});return n};
 const sub=(p,col)=>{const sp=spouses(p).map(s=>s.o).filter(Boolean),n=add([p,...sp],col,false),k=kids(p);n.p=p;n.k=k.length;n.op=openF.has(p.id);
  if(k.length&&n.op){const y0=y;k.forEach((c,i)=>{const m=sub(c,col+1);edges.push([n,m,0])});y=Math.max(y,y0+n.h+12)}else y+=n.h+12;return n};
 const N={};
 for(const f of DIR){const x=F[f];if(!x)continue;const ps=[x.h,x.w].filter(v=>v!=null).map(i=>P[i]);const n=N[f]=add(ps,COL[f],true);
  const side=[...new Set([...ps.flatMap(p=>kids(p))])].filter(c=>c.g!=='direct'||!c.f.some(k=>DIR.includes(k)));const y0=y,me=side.filter(c=>c.g==='direct'),sib=side.filter(c=>c.g!=='direct'&&!c.n.startsWith('Living')||c.g!=='direct'&&openD.has(f));n.f=f;n.sk=sib.length;n.sop=openD.has(f);
  [...me,...(n.sop?sib:[])].forEach(c=>edges.push([n,sub(c,COL[f]+1),0]));y=Math.max(y,y0+n.h+(n.sk?24:14));}
 for(const f of DIR){const x=F[f];if(!x)continue;for(const i of x.c){const p=P[i];if(p.g!=='direct')continue;const t=p.f.find(k=>N[k]);if(t&&t!==f)edges.push([N[f],N[t],1,p.id])}}
 const cols=Math.max(...nodes.map(n=>n.col)),w=PX*2+(cols+1)*W+cols*GX,h=y+20;
 const ty=(n,id)=>{if(id==null)return n.y+18;let t=n.y+18;for(const p of n.ps){if(p.id===id)return t;t+=life(p)?37:22}return n.y+18};
 const ed=e=>{const[a,b,d,id]=e,x1=a.x+W,y1=a.y+18,x2=b.x,y2=ty(b,id),mx=x2-(d?14:24);return`<path class="e${d?' d '+side(P[id]):''}" d="M${x1} ${y1}H${mx}V${y2}H${x2}"/>`};
 const GN=Array.from({length:LAST+1},(_,i)=>{const g=LAST-i;return ['David','Parents','Grandparents','Great-grandparents','Great-great-grandparents'][g]||(g-2)+'× great-grandparents'});
 let s=GN.map((t,i)=>`<text class="g" x="${PX+i*(W+GX)}" y="26">${t}</text>`).join('')+edges.filter(e=>!e[2]).map(ed).join('')+edges.filter(e=>e[2]).map(ed).join('');
 for(const n of nodes){let t=n.y+20;s+=`<rect class="nd${n.d?' d '+(n.f===ME_FAM?'':side(n.ps[0])):''}" x="${n.x}" y="${n.y}" width="${W}" height="${n.h}" rx="5"/>`;
  n.ps.forEach((p,i)=>{const l=life(p),dn=p.g==='direct',nm=(i&&!n.d?'+ ':'')+p.n,cut=nm.length>26?nm.slice(0,25)+'…':nm;
   if(p.id===hot)s+=`<rect class="hot" x="${n.x+1}" y="${t-17}" width="${W-2}" height="${l?37:22}"/>`;
   s+=`<g class="p${dn?' dn':''}" data-p="${p.id}" tabindex="0" role="button" aria-label="${E(p.n)}"><rect x="${n.x}" y="${t-17}" width="${W}" height="${l?36:22}" fill="transparent"/><text class="n" x="${n.x+10}" y="${t}">${E(cut)}</text>${l?`<text class="y" x="${n.x+10}" y="${t+15}">${E(l)}</text>`:''}</g>`;t+=l?37:22});
  if(n.k)s+=`<g class="tg" data-t="${n.p.id}" tabindex="0" role="button" aria-label="${n.op?'Close':'Open'} ${n.k} children of ${E(n.p.n)}"><circle cx="${n.x+W}" cy="${n.y+18}" r="22" style="fill:transparent"/><circle cx="${n.x+W}" cy="${n.y+18}" r="13"/><text x="${n.x+W}" y="${n.y+23}" text-anchor="middle">${n.op?'−':n.k}</text></g>`}
 for(const n of nodes)if(n.sk)s+=`<g class="tg" data-d="${n.f}" tabindex="0" role="button" aria-label="${n.sop?'Hide':'Show'} ${n.sk} other children"><circle cx="${n.x+W-16}" cy="${n.y+n.h}" r="20" style="fill:transparent"/><circle cx="${n.x+W-16}" cy="${n.y+n.h}" r="12"/><text x="${n.x+W-16}" y="${n.y+n.h+5}" text-anchor="middle">${n.sop?'−':n.sk}</text></g>`;
 const v=$('svg');v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.setAttribute('width',w*zoom);v.setAttribute('height',h*zoom);v.innerHTML=s}
const go=(id,smooth)=>{const n=pos[id],b=$('box');if(!n)return;if(isUp()){b.scrollTo({left:(n.x+W/2)*zoom-b.clientWidth/2,top:id===ME?1e6:(n.y+n.h/2)*zoom-b.clientHeight/2,behavior:smooth?'smooth':'auto'});return}b.scrollTo({left:id===ME?(n.x+W+24)*zoom-b.clientWidth:(n.x+W/2)*zoom-b.clientWidth/2,top:(n.y+n.h/2)*zoom-b.clientHeight/2,behavior:smooth?'smooth':'auto'})};
const setZ=z=>{const b=$('box'),cx=(b.scrollLeft+b.clientWidth/2)/zoom,cy=(b.scrollTop+b.clientHeight/2)/zoom;zoom=Math.min(2,Math.max(.2,z));const v=$('svg'),a=v.getAttribute('viewBox').split(' ');v.setAttribute('width',a[2]*zoom);v.setAttribute('height',a[3]*zoom);b.scrollLeft=cx*zoom-b.clientWidth/2;b.scrollTop=cy*zoom-b.clientHeight/2};
// who has to be open for this person to be visible in the drawing
function path(p){const a=[];let c=p;for(let i=0;i<14;i++){if(c.g==='spouse'||c.g==='inlaw'){const o=spouses(c).map(s=>s.o).find(o=>o&&(o.g==='blood'||o.g==='direct'));if(!o)return null;c=o;if(c.g==='direct')return a}
  if(c.g==='direct')return a;const u=par(c).find(x=>x.g==='blood'||x.g==='direct');if(!u)return null;if(u.g==='direct'){a.fam=c.pf;return a}a.push(u.id);c=u}return null}
function show(id){const p=P[id],a=path(p);if(!a)return false;a.forEach(i=>openF.add(i));if(a.fam){const d=DIR.find(f=>f===a.fam||F[f].h===F[a.fam].h&&F[f].h!=null||F[f].w===F[a.fam].w&&F[f].w!=null);if(d)openD.add(d)}openLine(p);hot=id;if(zoom<.6)zoom=.85;draw();go(id);return true}
// redraw without the thing you tapped jumping away
function keep(id,change){const a=pos[id],x=a.x,y=a.y;change();draw();const b=pos[id];if(b){bx.scrollLeft+=(b.x-x)*zoom;bx.scrollTop+=(b.y-y)*zoom}}
const flip=(set,k)=>set.has(k)?set.delete(k):set.add(k);
function togD(f){keep(F[f].h??F[f].w,()=>flip(openD,f))}
function togU(f){keep(F[f].h??F[f].w,()=>flip(openU,f))}
function tog(i){keep(i,()=>flip(openF,i))}
bx.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('.p,.tg');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dataset.u?togU(g.dataset.u):g.dataset.d?togD(g.dataset.d):g.dataset.t?tog(+g.dataset.t):(location.hash='#/person/'+g.dataset.p)}});
let st=null,pin=null;
bx.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType==='mouse'&&e.button===0)st=[e.clientX,e.clientY,bx.scrollLeft,bx.scrollTop]});
addEventListener('pointermove',e=>{if(!st)return;const dx=e.clientX-st[0],dy=e.clientY-st[1];if(Math.abs(dx)+Math.abs(dy)>5){moved=true;bx.classList.add('drag')}bx.scrollLeft=st[2]-dx;bx.scrollTop=st[3]-dy});
addEventListener('pointerup',()=>{st=null;bx.classList.remove('drag');setTimeout(()=>moved=false)});
const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
bx.addEventListener('touchstart',e=>{if(e.touches.length===2)pin=[dist(e.touches),zoom]},{passive:true});
bx.addEventListener('touchmove',e=>{if(pin&&e.touches.length===2){e.preventDefault();setZ(pin[1]*dist(e.touches)/pin[0])}},{passive:false});
bx.addEventListener('touchend',()=>pin=null);
bx.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZ(zoom*(e.deltaY<0?1.12:.89))}},{passive:false});
$('zi').onclick=()=>setZ(zoom*1.25);$('zo').onclick=()=>setZ(zoom/1.25);
