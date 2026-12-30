// The map: pins for a year, or one person's line down to David.
const MV={x:.53,y:.33,k:900},ME_ID=()=>ME;let GEO=null,PL=null,mload=null,LN=null,mY=1895,mtimer=null,raf=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const merc=(la,lo)=>[(lo+180)/360,.5-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))/(2*Math.PI)];
const yf=s=>yr(s)?yr(s)+(key(s)%400)/373:null;
const short=s=>String(s||'').replace(/ \(Kollumerland.*|, Chorti?t?za, South Russia|, (Schlachtin|Borozenko|Yazykovo), South Russia/,m=>/South Russia/.test(m)?', South Russia':'');
// journeys and homes told in Anna's memoir, the obituaries and by David
const TRIP=[[1922.09,'Moscow','Left for Moscow by train'],[1922.2,'Riga','Travelled on through Riga'],[1922.3,'Heubuden, Gross Werder, Prussia','Reached the Driedgers in Heubuden after three weeks in quarantine'],[1922.84,'Antwerp','Sailed from Antwerp on the Minnedosa'],[1922.88,'Ottawa','Arrived in Ottawa'],[1922.9,'Blumenort, West Reserve, Manitoba','Settled in Blumenort'],[1971,'Gretna, Manitoba','Retired to Gretna']];
const EXTRA={'Wilhelm Heinrich Goerzen':TRIP,'Anna Klassen|1900':TRIP,'Jacob J. Klassen':[[1895,'Gnadental, Schlachtin, South Russia','Moved to Gnadental'],[1923.6,'Blumenort, West Reserve, Manitoba','Led the group that settled in Blumenort']],'Johannes (Jan) Vegt|1910':[[1987.7,'Burnaby, British Columbia','Marked 50 years of marriage in Burnaby']],'Cornelia Oostendorp|1914':[[1987.7,'Burnaby, British Columbia','Marked 50 years of marriage in Burnaby']],'Roelf (Ralph) Westra':[[1988.4,'Burnaby, British Columbia','Marked 50 years of marriage in Burnaby']],'Hittje (Hilda Hitje) Tabak':[[1988.4,'Burnaby, British Columbia','Marked 50 years of marriage in Burnaby']]};
const BB='Burnaby, British Columbia',HOME={'Fokje Westra':[1939,[null,'Ee','From Ee (Ie), near Dokkum'],[null,BB,'Her parents marked 50 years of marriage in Burnaby in 1988']],'Johannes Henricus Vegt':[1938,[null,'Den Haag','From The Hague'],[null,BB,'His parents marked 50 years of marriage in Burnaby in 1987']],'David’s grandfather (living)':[1960,[1960,'Chilliwack, British Columbia','Married Emma Klassen in 1960; they moved to Chilliwack']],'David':[9999,[null,'Chilliwack, British Columbia','From Chilliwack']]};
const RG=[['Friesland',52.95,5.3,53.5,6.35],['South Holland',51.7,4,52.35,5],['Netherlands',50.7,3.3,53.6,7.2],['Vistula delta',53.8,18.4,54.5,19.8],['Chortitza colony',47.6,34.7,48.15,35.4],['South Russia',44,30,50.5,40],['Orenburg',51.5,52,53.5,55],['Fraser Valley',48.9,-123.4,49.6,-121.4],['Manitoba',48.9,-101.4,53,-95],['Saskatchewan',48.9,-110,54.5,-101.4],['Ontario',41.6,-84,47,-74],['Canada',41.6,-140,60,-52]];
const title=o=>{const q=o.pls.map(p=>PL[p]);if(q.length>1&&q.some(z=>km(z,q[0])>12)){const g=RG.find(r=>q.every(z=>z[0]>=r[1]&&z[1]>=r[2]&&z[0]<=r[3]&&z[1]<=r[4]));if(g)return g[0]}return null};
const km=(a,b)=>{const r=Math.PI/180,h=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(h))};
function trail(p){if(p.tr)return p.tr;const e=[],ad=(t,pl,x,c)=>{if(t&&PL[pl])e.push({t,pl,x,c,p:p.id})};
 ad(yf(p.b),p.bp,'Born');
 p.f.forEach(i=>{const f=F[i];if(!f)return;const o=P[f.h===p.id?f.w:f.h];ad(yf(f.m),f.mp,'Married'+(o&&!o.n.startsWith('Private')?' '+o.n:''));f.c.forEach(c=>{const k=P[c];if(!k.n.startsWith('Private'))ad(yf(k.b),k.bp,'Child born: '+k.n,c)})});
 const mv=String(p.note||'').match(/(?:[Cc]ame|[Ee]migrated)[^.]*?(?:South Russia|Prussia|Neuendorf)[^.]*? in (1[78]\d\d)/);if(mv)ad(+mv[1]+.5,'South Russia','Moved from Prussia to South Russia');
 (EXTRA[p.n]||EXTRA[p.n+'|'+yr(p.b)]||[]).forEach(([t,pl,x])=>ad(t,pl,x));
 e.sort((a,b)=>a.t-b.t);ad(yf(p.d),p.dp,'Died');
 const o=[];e.forEach(v=>{const q=PL[v.pl],l=o[o.length-1];if(q[2]===2&&l&&km(PL[l.pl],q)<250&&PL[l.pl][2]<2)return;o.push(v)});
 const t0=yr(p.b)||(o[0]?o[0].t-(o[0].x==='Died'?50:25):null),ls=o.length?o[o.length-1].t:t0;
 p.t0=t0;p.t1=yr(p.d)||(t0?Math.max(t0+70,ls+1):null);return p.tr=o}
const at=(p,Y)=>{const e=trail(p);if(p.t0==null||Y<p.t0||Y>p.t1||!e.length)return null;let r=e[0];if(r.t>Y+1&&r.x==='Died')return null;for(const v of e)if(v.t<Y+1)r=v;return r};
const alive=(p,Y)=>{trail(p);return p.t0!=null&&Y>=p.t0&&Y<=p.t1};
// the way down from someone to David; a relative who is not an ancestor goes up to the shared ancestor first
function descent(id){const best={[ME]:[0,0,null]},q=[ME];while(q.length){const c=q.shift(),[w,n]=best[c],k=weak(P[c])?1:0;par(P[c]).forEach(x=>{const b=best[x.id],W=w+k;if(!b||W<b[0]||W===b[0]&&n+1<b[1]){best[x.id]=[W,n+1,c];q.push(x.id)}})}if(!best[id])return null;const o=[id];while(o[o.length-1]!==ME)o.push(best[o[o.length-1]][2]);return o}
function lineOf(id){const p=P[id];if(p.g==='direct')return{ch:descent(id)};if(p.g!=='blood')return null;const up=[id];let c=p;for(let i=0;i<14&&c.g!=='direct';i++){const u=par(c).find(x=>x.g==='direct')||par(c).find(x=>x.g==='blood');if(!u)return null;up.push(u.id);c=u}const d=descent(c.id);return d&&{ch:[...up,...d.slice(1)],top:up.length-1}}
function stops(L){const S=[],{ch,top=0}=L;
 ch.forEach((i,n)=>{const p=P[i],kid=n>=top?P[ch[n+1]]:null,e=trail(p).filter(v=>v.c==null);let a;
  if(n<top)a=e.slice().reverse();else{const kt=kid?(trail(kid)[0]&&trail(kid)[0].x==='Born'?trail(kid)[0].t:HOME[kid.n]&&!yr(kid.b)?HOME[kid.n][0]:Infinity):Infinity;a=e.filter(v=>v.t<=kt);if(n===top&&top)a=a.slice(-1)}
  if(HOME[p.n]&&(!yr(p.b)||p.id===ME))a=HOME[p.n].slice(1).map(([t,pl,x])=>({t,pl,x,p:i}));
  if(!a.length)a=[{t:null,pl:null,x:'No place or date recorded',p:i}];S.push(...a)});
 return S}
function mload_(){return mload||(mload=Promise.all(['data/map.json','data/places.json'].map(u=>fetch(u).then(r=>r.json()))).then(([g,p])=>{PL=p;
  const S=1e6,path=(a,close)=>{const q=new Path2D;for(const r of a){let x=r[0],y=r[1];q.moveTo(x/S,y/S);for(let i=2;i<r.length;i+=2){x+=r[i];y+=r[i+1];q.lineTo(x/S,y/S)}if(close)q.closePath()}return q},set=o=>({land:path(o.land,1),lake:path(o.lake,1),river:path(o.river)});
  GEO={...set(g),border:path(g.border),zones:g.zones.map(z=>({...set(z),b:z.b.map(v=>v/S)}))};
  const ends=P.filter(p=>p.g==='direct'&&p.id!==ME&&!par(p).length&&trail(p).length).sort((a,b)=>(a.t0||9e3)-(b.t0||9e3)),mom=P.find(p=>p.id===MOM).id,G={d:[],m:[]};
  ends.forEach(p=>{const c=descent(p.id);if(c)(c.includes(mom)?G.m:G.d).push(p)});
  const op=a=>a.map(p=>`<option value="${p.id}">${E(p.n)}${life(p)?' ('+E(life(p))+')':''}</option>`).join('');
  $('m-line').insertAdjacentHTML('beforeend',`<optgroup label="Dad’s side, oldest known">${op(G.d)}</optgroup><optgroup label="Mom’s side, oldest known">${op(G.m)}</optgroup><optgroup id="m-oth" label="Chosen from search"></optgroup>`)}))}
let msz=[0,0],lab=[];const cs=n=>{const s=document.createElement('i');s.style.color=`var(${n})`;$('v-map').append(s);const c=getComputedStyle(s).color;s.remove();return c};let COLS=null;
const cols=()=>COLS||(COLS=Object.fromEntries(['sea','land','edge','red','soft','ink'].map(n=>[n,cs('--'+n)])));
const LB=[['Atlantic Ocean',40,-40,0,3e3,1],['Netherlands',52.25,5.75,1500,3e4],['Friesland',53.16,5.65,3e4,9e5],['North Sea',53.6,3.6,6e3,3e5,1],['IJsselmeer',52.75,5.3,4e4,9e5,1],['Prussia (now Poland)',53.75,18.3,2500,4e4],['Vistula delta',54.17,18.86,4e4,9e5],['South Russia (now Ukraine)',48.75,33.2,1500,3e4],['Dnieper',47.66,34.72,3e4,9e5,1],['Manitoba',52.2,-98.6,900,3e4],['Saskatchewan',53.6,-106,900,3e4],['British Columbia',52.8,-123,600,3e4],['Canada',57,-103,0,900],['Siberia',61,85,300,9e3],['Lake Winnipeg',52.3,-97.6,9e3,9e4,1]];
function paint(){raf=0;if(cur!=='map'||!GEO)return;const c=$('mc'),b=$('map'),w=b.clientWidth,h=b.clientHeight,r=Math.min(devicePixelRatio||1,2.5);if(!w)return;if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}
 const g=c.getContext('2d'),C=cols(),k=MV.k;g.setTransform(1,0,0,1,0,0);g.fillStyle=C.sea;g.fillRect(0,0,c.width,c.height);const T=()=>g.setTransform(k*r,0,0,k*r,(w/2-MV.x*k)*r,(h/2-MV.y*k)*r);T();
 const lay=(o,rv)=>{g.fillStyle=C.land;g.fill(o.land,'evenodd');g.fillStyle=C.sea;g.fill(o.lake,'evenodd');g.strokeStyle=C.sea;g.lineWidth=rv/k;g.stroke(o.river)};
 g.lineJoin='round';lay(GEO,k>2500?1.6:.8);
 if(k>6000)for(const z of GEO.zones){const[a,d,e,f]=z.b;if((e-MV.x)*k<-w/2||(a-MV.x)*k>w/2||(f-MV.y)*k<-h/2||(d-MV.y)*k>h/2)continue;g.save();g.setTransform(1,0,0,1,0,0);const X0=Math.ceil(((a-MV.x)*k+w/2)*r)+1,Y0=Math.ceil(((d-MV.y)*k+h/2)*r)+1,X1=Math.floor(((e-MV.x)*k+w/2)*r)-1,Y1=Math.floor(((f-MV.y)*k+h/2)*r)-1;g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.clip();T();g.fillStyle=C.sea;g.fillRect(a,d,e-a,f-d);lay(z,k>3e4?3.5:2);g.restore()}
 g.strokeStyle=C.edge;g.lineWidth=1/k;g.setLineDash([4/k,3/k]);g.stroke(GEO.border);g.setLineDash([]);
 const scr=(la,lo)=>{const m=merc(la,lo);return[(m[0]-MV.x)*k+w/2,(m[1]-MV.y)*k+h/2]};
 g.setTransform(r,0,0,r,0,0);
 let items=[];
 if(LN){const V=LN.S.map((s,i)=>({...s,i})).filter(s=>s.pl);
  for(let j=1;j<V.length;j++){const a=scr(...PL[V[j-1].pl]),d=scr(...PL[V[j].pl]),L=Math.hypot(d[0]-a[0],d[1]-a[1]);if(L<2)continue;const on=V[j].i<=LN.i,mx=(a[0]+d[0])/2+(d[1]-a[1])*.14,my=(a[1]+d[1])/2-Math.abs(d[0]-a[0])*.14;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(mx,my,...d);g.strokeStyle=C.red;g.globalAlpha=on?1:.4;g.lineWidth=on?3:1.5;g.setLineDash(on?[]:[5,5]);g.stroke();
   if(on&&L>46){const t=.55,qx=(1-t)**2*a[0]+2*t*(1-t)*mx+t*t*d[0],qy=(1-t)**2*a[1]+2*t*(1-t)*my+t*t*d[1],an=Math.atan2(d[1]-a[1],d[0]-a[0]);g.setLineDash([]);g.beginPath();g.moveTo(qx+Math.cos(an)*8,qy+Math.sin(an)*8);g.lineTo(qx+Math.cos(an+2.5)*8,qy+Math.sin(an+2.5)*8);g.lineTo(qx+Math.cos(an-2.5)*8,qy+Math.sin(an-2.5)*8);g.fillStyle=C.red;g.fill()}}
  g.globalAlpha=1;g.setLineDash([]);
  items=V.map(s=>({p:P[s.p],pl:s.pl,now:s.i===LN.i,off:s.i>LN.i}))}
 else items=lab;
 const by={};items.forEach(o=>{(by[o.pl]=by[o.pl]||{pl:o.pl,ps:new Set,now:false}).ps.add(o.p);if(o.now)by[o.pl].now=true});
 const cl=[],near=LN?20:30;Object.values(by).map(o=>{const q=scr(...PL[o.pl]);return{...o,x:q[0],y:q[1]}}).filter(o=>o.x>-20&&o.x<w+20&&o.y>-20&&o.y<h+20).sort((a,b)=>b.now-a.now||b.ps.size-a.ps.size).forEach(o=>{const e=cl.find(q=>Math.hypot(q.x-o.x,q.y-o.y)<near);if(e){o.ps.forEach(p=>e.ps.add(p));e.pls.push(o.pl);e.now=e.now||o.now}else cl.push({...o,pls:[o.pl],ps:new Set(o.ps)})});
 CL=cl;const box=[];
 $('pins').innerHTML=cl.map((o,i)=>{const n=o.ps.size,ds=[...o.ps].some(p=>p.g==='direct'),R=Math.min(22,n>1?9+Math.sqrt(n)*1.9:7),ap=PL[o.pl][2]>0;let t=!o.now&&title(o)||short(o.pl).split(',')[0]+(o.pls.length>1&&!LN?' +'+(o.pls.length-1):'');const bw=t.length*7.6+8,L=[o.x+R,o.y-9,o.x+R+bw,o.y+9];
  const ok=(o.now||cl.length<40||k>4000)&&L[2]<w&&!box.some(q=>L[0]<q[2]&&L[2]>q[0]&&L[1]<q[3]&&L[3]>q[1])&&!cl.some((q,j)=>j!==i&&q.x>L[0]-8&&q.x<L[2]&&Math.abs(q.y-o.y)<17);if(ok)box.push(L);
  return`<button class="pn${' '+pinSide(o.ps)}${ap?' v':''}${o.now?' now':''}" data-c="${i}" style="left:${o.x}px;top:${o.y}px;--r:${R}px;z-index:${o.now?3:1}" aria-label="${E(o.pls.map(short).slice(0,3).join('; '))}, ${n} ${n===1?'person':'people'}"><i style="width:${R*2}px;height:${R*2}px">${n>1?n:''}</i>${ok?`<b>${E(t)}</b>`:''}</button>`}).join('');
 g.setTransform(r,0,0,r,0,0);g.textAlign='center';for(const[t,la,lo,k0,k1,wt]of LB){if(k<k0||k>=k1)continue;const[x,y]=scr(la,lo),hw=t.length*4+4;if(box.some(q=>x-hw<q[2]&&x+hw>q[0]&&y-16<q[3]&&y+5>q[1])||cl.some(q=>Math.abs(q.x-x)<hw+22&&Math.abs(q.y-y+6)<24))continue;g.font=(wt?'italic ':'')+'500 15px "Alegreya Sans",system-ui,sans-serif';g.lineWidth=4;g.strokeStyle=wt?C.sea:C.land;g.strokeText(t,x,y);g.fillStyle=C.soft;g.fillText(t,x,y)}}
let CL=[];const ask=()=>{if(!raf)raf=requestAnimationFrame(paint)};
const lim=k=>Math.max($('map').clientWidth*.95||300,Math.min(9e5,k));let fly=0;
function moveTo(x,y,k,slow){cancelAnimationFrame(fly);k=lim(k);if(calm.matches||!slow){Object.assign(MV,{x,y,k});return ask()}
 const a={...MV},w=$('map').clientWidth,d=Math.hypot(x-a.x,y-a.y),k0=Math.min(a.k,k,d>0?w*.7/d:1e9),dip=k0<Math.min(a.k,k)*.8,t0=performance.now(),T=dip?1300:700;
 const f=n=>{const t=Math.min(1,(n-t0)/T),e=t<.5?2*t*t:1-(2-2*t)**2/2,l=(p,q)=>Math.exp(Math.log(p)+(Math.log(q)-Math.log(p))*e);let z=l(a.k,k);if(dip)z*=Math.exp(Math.log(k0/Math.sqrt(a.k*k))*Math.sin(Math.PI*e));MV.k=lim(z);const s=dip?Math.min(1,Math.max(0,(e-.2)/.6)):e;MV.x=a.x+(x-a.x)*s;MV.y=a.y+(y-a.y)*s;paint();if(t<1)fly=requestAnimationFrame(f)};fly=requestAnimationFrame(f)}
function fit(pts,slow,mx=6e4){if(!pts.length)return;const q=pts.map(p=>merc(p[0],p[1])),X=q.map(p=>p[0]),Y=q.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),w=$('map').clientWidth,h=$('map').clientHeight;moveTo((x0+x1)/2,(y0+y1)/2,Math.min(mx,(w-90)/Math.max(x1-x0,1e-7),(h-90)/Math.max(y1-y0,1e-7)),slow)}
const pool=()=>{const g=$('m-who').value;return P.filter(p=>!p.n.startsWith('Private')&&(g==='all'||p.g==='direct'||g==='blood'&&p.g==='blood'))};
function year(Y){mY=Y;$('m-range').value=Y;$('m-yr').textContent=Y;const a=pool().filter(p=>alive(p,Y));lab=[];a.forEach(p=>{const s=at(p,Y);if(s)lab.push({p,pl:s.pl})});
 const w={direct:'direct ancestors',blood:'blood relatives',all:'people'}[$('m-who').value],un=a.length-lab.length;$('m-say').textContent=a.length?`${a.length} ${w} alive${un?`, ${un} with no place we can map`:''}. Tap a pin to see who.`:`No ${w} recorded this early.`;ask()}
function halt(){clearInterval(mtimer);mtimer=null;$('m-play').textContent='Play'}
function step(i,slow=true){const S=LN.S;LN.i=i=Math.max(0,Math.min(S.length-1,i));const s=S[i],p=P[s.p];let y=s.t;for(let j=i;y==null&&j>=0;j--)y=S[j].t;const last=i===S.length-1;if(last)y=2026;y=Math.floor(y||LN.a);$('m-range').value=y;$('m-yr').textContent=last?'Now':y;
 $('m-now').innerHTML=`<div>Stop ${i+1} of ${S.length}${s.t?' · '+Math.floor(s.t):''}</div><a href="#/person/${p.id}">${E(p.n)}</a> <span>${E(p.n.startsWith(rel(p))?'':rel(p))}</span><div>${E(s.x)}${s.pl?(/^(You|From|Her parents|His parents|Married Emma Klassen in|Moved to|Left|Reached|Settled|Arrived|Sailed|Retired|Marked|Led|Travelled)/.test(s.x)?'':', '+E(s.pl)):''}${s.pl&&PL[s.pl][2]?' <small>(approximate spot)</small>':''}</div>`;
 [...$('m-list').querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-current',j===i));$('m-prev').disabled=!i;$('m-next').disabled=last;
 if(last)halt();
 const V=S.slice(0,i+1).filter(q=>q.pl);if(s.pl){const a=V[V.length-2];fit(a?[PL[a.pl],PL[s.pl]]:[PL[s.pl]],slow)}else ask()}
async function follow(id){await mload_();const L=lineOf(id);if(!L||!L.ch)return false;const S=stops(L);halt();const ts=S.map(s=>s.t).filter(Boolean),p=P[id];LN={S,i:0,a:Math.floor(Math.min(...ts,1950)),id};const s=$('m-line');if(![...s.options].some(o=>o.value===String(id)))$('m-oth').innerHTML=`<option value="${id}">${E(p.n)}</option>`;s.value=id;
 $('m-step').hidden=false;$('m-key').hidden=true;$('m-say').hidden=true;$('m-range').min=LN.a;$('m-range').max=2026;$('m-who').disabled=true;
 const n=L.ch.length-1;$('m-t').textContent=p.n+' to David';$('m-sub').textContent=L.top?`Up to ${P[L.ch[L.top]].n}, the ancestor they share, then down to David.`:`${n} ${n===1?'generation':'generations'} from ${p.n.split(' ')[0]} to David.`;
 $('m-list').innerHTML=S.map((s,i)=>`<li><button data-s="${i}"><time>${s.t?Math.floor(s.t):'–'}</time><span><b>${E(P[s.p].n)}</b><small>${E(s.x)}${s.pl&&!/^(You|From|Her parents|His parents|Married Emma Klassen in)/.test(s.x)?' · '+E(short(s.pl)):''}</small></span></button></li>`).join('');step(0,false);const sc=$('m-line').getBoundingClientRect().top+scrollY-document.querySelector('header').offsetHeight-8;if(innerHeight<1000)scrollTo({top:sc,behavior:calm.matches?'auto':'smooth'});return true}
function unfollow(){halt();LN=null;$('m-line').value='';$('m-step').hidden=true;$('m-say').hidden=false;$('m-key').hidden=false;$('m-who').disabled=false;$('m-range').min=1550;year(mY);fit(lab.map(o=>PL[o.pl]),true)}
function mapView(id){mload_().then(async()=>{if(id!=null&&await follow(id))return;if(LN)return ask();const first=!mapView.on;mapView.on=1;year(mY);if(first)fit(lab.map(o=>PL[o.pl]),false)}).catch(e=>{$('m-say').textContent='The map did not load. Reload the page to try again.';console.error(e)})}
$('m-range').oninput=e=>{const v=+e.target.value;halt();if(!LN)return year(v);let i=0;LN.S.forEach((s,j)=>{if(s.t&&Math.floor(s.t)<=v)i=j});if(v>=2026)i=LN.S.length-1;if(i!==LN.i)step(i);if(v<2026){$('m-range').value=v;$('m-yr').textContent=v}};
$('m-play').onclick=()=>{if(mtimer)return halt();$('m-play').textContent='Pause';if(LN){if(LN.i>=LN.S.length-1)step(0);mtimer=setInterval(()=>step(LN.i+1),2300)}else{if(mY>=2026)year(1550);mtimer=setInterval(()=>{if(mY>=2026)return halt();year(mY+1)},130)}};
$('m-line').onchange=e=>{const v=e.target.value;v===''?(unfollow(),history.replaceState(null,'','#/map')):(history.replaceState(null,'','#/map/'+v),follow(+v))};$('m-who').onchange=()=>year(mY);
$('m-go').onchange=e=>{const v=e.target.value;e.target.value='';if(v==='fit')fit((LN?LN.S.filter(s=>s.pl):lab).map(o=>PL[o.pl]),true);else if(v){const[a,b,c,d]=v.split(',').map(Number);fit([[b,a],[d,c]],true,9e5)}};
$('m-prev').onclick=()=>{halt();step(LN.i-1)};$('m-next').onclick=()=>{halt();step(LN.i+1)};$('m-exit').onclick=()=>{unfollow();history.replaceState(null,'','#/map')};$('m-list').onclick=e=>{const b=e.target.closest('[data-s]');if(b){halt();step(+b.dataset.s);$('map').scrollIntoView({block:'center',behavior:calm.matches?'auto':'smooth'})}};
const mz=(f,px,py)=>{const b=$('map'),w=b.clientWidth,h=b.clientHeight;px=px??w/2;py=py??h/2;cancelAnimationFrame(fly);const k=lim(MV.k*f),wx=MV.x+(px-w/2)/MV.k,wy=MV.y+(py-h/2)/MV.k;MV.k=k;MV.x=wx-(px-w/2)/k;MV.y=wy-(py-h/2)/k;ask()};
$('mzi').onclick=()=>mz(1.8);$('mzo').onclick=()=>mz(1/1.8);
{const b=$('map'),pt=new Map;let far=0;const xy=e=>{const r=b.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 b.addEventListener('pointerdown',e=>{if(e.target.closest('#mz'))return;if(!pt.size)far=0;pt.set(e.pointerId,xy(e));cancelAnimationFrame(fly)});
 addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId),n=xy(e);if(pt.size===1){far+=Math.hypot(n[0]-o[0],n[1]-o[1]);MV.x-=(n[0]-o[0])/MV.k;MV.y-=(n[1]-o[1])/MV.k;ask()}else{far=99;const q=[...pt].find(([i])=>i!==e.pointerId)[1],f=Math.hypot(n[0]-q[0],n[1]-q[1])/Math.max(1,Math.hypot(o[0]-q[0],o[1]-q[1]));mz(f,(n[0]+q[0])/2,(n[1]+q[1])/2);MV.x-=(n[0]-o[0])/2/MV.k;MV.y-=(n[1]-o[1])/2/MV.k}pt.set(e.pointerId,n)});
 ['pointerup','pointercancel'].forEach(t=>addEventListener(t,e=>{const had=pt.has(e.pointerId);pt.delete(e.pointerId);if(had&&t==='pointerup'&&far<8&&!pt.size){const n=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pn');if(n)spot(CL[+n.dataset.c])}}));
 b.addEventListener('keydown',e=>{const n=e.target.closest('.pn');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();spot(CL[+n.dataset.c])}});
 b.addEventListener('wheel',e=>{e.preventDefault();mz(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),...xy(e))},{passive:false});
 new ResizeObserver(ask).observe(b)}
const recol=()=>{COLS=null;ask()};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',recol);
function spot(o){if(!o)return;const ps=[...o.ps].sort((a,b)=>a.k-b.k),d=$('dlg'),ap=PL[o.pl][2];halt();
 $('dh').innerHTML=`<div><button class="btn" id="dz">Zoom in here</button><button class="btn" id="dx">Close</button></div><h2 id="dn">${E(o.pls.length>1?title(o)||short(o.pl).split(',')[0]+' and nearby':short(o.pl))}</h2><p>${LN?'On this line':'In '+mY}${ap?'. The spot is approximate.':''}</p>`;
 $('db').innerHTML=(o.pls.length>1?`<p>${E(o.pls.map(x=>short(x).split(',')[0]).filter((x,i,a)=>a.indexOf(x)===i).join(', '))}</p>`:'')+ps.slice(0,150).map(btn).join('')+(ps.length>150?`<p>And ${ps.length-150} more. Zoom in to split them up.</p>`:'');
 if(!d.open)d.showModal();d.scrollTop=0;$('dx').onclick=()=>d.close();$('dz').onclick=()=>{d.close();o.pls.length>1?fit(o.pls.map(x=>PL[x]),true,9e5):moveTo(...merc(...PL[o.pl]),Math.max(MV.k*3,3e4),true)}}

// a pin takes a side's colour when everyone on it is from that side
function pinSide(ps){const s=new Set([...ps].map(side));return s.size===1?[...s][0]:'mix'}
