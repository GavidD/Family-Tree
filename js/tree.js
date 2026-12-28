// Moving around the whole tree: opening branches, dragging, zooming. js/treeup.js does the drawing.
let zoom=1,pos={},hot=null,moved=false;const openF=new Set(),openD=new Set(),bx=$('box');
const W=212,PX=24;
function plan(){const G={},up=(f,g)=>{if(!F[f]||G[f]!=null)return;G[f]=g;const a=i=>{if(i!=null&&P[i].pf)up(P[i].pf,g+1)};a(F[f].h);DIR.push(f);a(F[f].w)};
 up(ME_FAM,1);LAST=Math.max(...Object.values(G));DIR.forEach(f=>COL[f]=LAST-G[f])}
const go=(id,smooth)=>{const n=pos[id],b=$('box');if(!n)return;b.scrollTo({left:(n.x+W/2)*zoom-b.clientWidth/2,top:id===ME?1e6:(n.y+n.h/2)*zoom-b.clientHeight/2,behavior:smooth?'smooth':'auto'})};
const setZ=z=>{const b=$('box'),cx=(b.scrollLeft+b.clientWidth/2)/zoom,cy=(b.scrollTop+b.clientHeight/2)/zoom;zoom=Math.min(2,Math.max(.2,z));const v=$('svg'),a=v.getAttribute('viewBox').split(' ');v.setAttribute('width',a[2]*zoom);v.setAttribute('height',a[3]*zoom);b.scrollLeft=cx*zoom-b.clientWidth/2;b.scrollTop=cy*zoom-b.clientHeight/2};
// who has to be open for this person to be visible in the drawing
function path(p){const a=[];let c=p;for(let i=0;i<14;i++){if(c.g==='spouse'||c.g==='inlaw'){const o=spouses(c).map(s=>s.o).find(o=>o&&(o.g==='blood'||o.g==='direct'));if(!o)return null;c=o;if(c.g==='direct')return a}
  if(c.g==='direct')return a;const u=par(c).find(x=>x.g==='blood'||x.g==='direct');if(!u)return null;if(u.g==='direct'){a.fam=c.pf;return a}a.push(u.id);c=u}return null}
function show(id){const p=P[id],a=path(p);if(!a)return false;a.forEach(i=>openF.add(i));if(a.fam){const d=DIR.find(f=>f===a.fam||F[f].h===F[a.fam].h&&F[f].h!=null||F[f].w===F[a.fam].w&&F[f].w!=null);if(d)openD.add(d)}openLine(p);hot=id;if(zoom<.6)zoom=.85;draw();go(id);return true}
// redraw without the thing you tapped jumping away
function keep(id,change){const a=pos[id],x=a.x,y=a.y;change();draw();const b=pos[id];if(b){bx.scrollLeft+=(b.x-x)*zoom;bx.scrollTop+=(b.y-y)*zoom}}
const flip=(set,k)=>set.has(k)?set.delete(k):set.add(k);
function togD(f){keep(F[f].h??F[f].w,()=>flip(openD,f))}
function togU(f){const on=openU.has(f),i=F[f].h??F[f].w;keep(i,()=>{if(on)aboveFams(f).concat(f).forEach(q=>openU.delete(q));else openU.add(f)});treeText();
 // slide down so the newly opened parents are in view, with the couple you tapped below them
 if(!on){const n=pos[i],top=Math.min(...[F[f].h,F[f].w].flatMap(v=>v!=null&&P[v].pf&&F[P[v].pf]?[F[P[v].pf].h,F[P[v].pf].w]:[]).filter(v=>v!=null&&pos[v]).map(v=>pos[v].y));if(top<1e9)bx.scrollTo({left:(n.x+W/2)*zoom-bx.clientWidth/2,top:Math.min(bx.scrollTop,(top-60)*zoom),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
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
