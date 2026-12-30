// Draws the whole tree: David at the bottom, each generation a row above the last.
// Phones start with fewer generations open and carry the row name inside each box.
const small=()=>innerWidth<=760,START=()=>small()?1:3,HEAD=19,openU=new Set(),GAPX=22,GAPY=58,PER=6,GUTTER=()=>small()?16:196; // GUTTER leaves room for the row names
const genOf=f=>LAST-COL[f];
const famOf=id=>DIR.find(f=>F[f].h===id||F[f].w===id);
function resetUp(){openU.clear();openD.clear();openF.clear();DIR.forEach(f=>{if(genOf(f)<=START())openU.add(f)})}
const allOpen=()=>DIR.every(f=>openU.has(f));
function allUp(){if(allOpen())resetUp();else DIR.forEach(f=>openU.add(f))}
function treeText(){$('t-open').textContent=allOpen()?'Show fewer ancestors':'Show every ancestor';
 document.querySelector('.tools p').textContent=small()?'Tap a number above a couple to see their parents, or below for their other children. Dashed lines are probable, not proven.':'David is at the bottom. A number above a couple opens their ancestors; a number below opens their other children. Dashed lines are probable, not proven. Drag to move.'}
// make sure the row someone sits in is on show
function openLine(p){const o=p.g==='spouse'?spouses(p).map(s=>s.o).find(x=>x&&(x.g==='blood'||x.g==='direct')):p,L=o&&lineOf(o.id);if(!L||!L.ch)return;L.ch.slice(L.top||0).forEach(i=>{const f=famOf(i);if(f)openU.add(f)});if(L.top){const f=famOf(L.ch[L.top]);if(f)openD.add(f)}}
// how many direct ancestors stand above a couple
const aboveFams=f=>{const S=new Set,up=g=>[F[g].h,F[g].w].forEach(i=>{const q=i!=null&&P[i].pf;if(q&&F[q]&&!S.has(q)){S.add(q);up(q)}});up(f);return[...S]};
const above=f=>aboveFams(f).reduce((n,q)=>n+(F[q].h!=null)+(F[q].w!=null),0);
const rowName=g=>['David','Parents','Grandparents','Great-grandparents','Great-great-grandparents'][g]||(g-2)+'× great-grandparents';

/* A block is a set of boxes with, for each row, the span it covers, so blocks can be packed side by side. */
const LH=p=>life(p)?37:22;
const one=(o,row)=>{const h=o.ps.reduce((a,p)=>a+LH(p),0)+9+(o.fam&&small()?HEAD:0),b={...o,row,x:0,h};return{b:[b],e:[],s:{[row]:[0,W]},a:W/2,n:b}};
const shift=(B,d)=>{B.b.forEach(b=>b.x+=d);for(const r in B.s){B.s[r][0]+=d;B.s[r][1]+=d}B.a+=d;return B};
const clash=(A,B)=>{let d=-1e9;for(const r in A.s)if(B.s[r])d=Math.max(d,A.s[r][1]+GAPX-B.s[r][0]);return d};
const join=(A,B)=>{const s={...A.s};for(const r in B.s)s[r]=s[r]?[Math.min(s[r][0],B.s[r][0]),Math.max(s[r][1],B.s[r][1])]:B.s[r];return{b:[...A.b,...B.b],e:[...A.e,...B.e],s,a:A.a,n:A.n}};
const beside=(A,B)=>join(A,shift(B,Math.max(0,clash(A,B))));
// brothers, sisters and cousins: closed ones share a list, opened ones get their own box and children
function group(list,row,from){const shut=list.filter(p=>!(openF.has(p.id)&&kids(p).length)),out=[];for(let i=0;i<shut.length;i+=PER)out.push(one({ps:shut.slice(i,i+PER),list:true},row));list.filter(p=>!shut.includes(p)).forEach(p=>out.push(down(p,row)));out.forEach(B=>B.up=from);return out}
function down(p,row){const N=one({ps:[p,...spouses(p).map(s=>s.o).filter(Boolean)],own:p},row),G=group(kids(p),row-1);let K=G[0];const tops=G.map(g=>g.n);for(const g of G.slice(1))K=beside(K,g);const sp=K.s[row-1];shift(N,(sp[0]+sp[1])/2-N.a);const R=join(N,K);tops.forEach(t=>R.e.push({a:N.n,b:t}));return R}
function others(f){const x=F[f];return[...new Set([x.h,x.w].filter(v=>v!=null).flatMap(i=>kids(P[i])))].filter(c=>c.g!=='direct'&&!isLiving(c))}
function up(f,ps,row){
 const N=one({ps,fam:f,dir:true},row),h=f?F[f].h:null,w=f?F[f].w:null,open=f?openU.has(f):true;
 const get=i=>{const q=i!=null&&P[i].pf;return open&&q&&F[q]&&DIR.includes(q)?q:null},qh=f?get(h):ME_FAM,qw=f?get(w):null;
 // this row: the husband's brothers and sisters, the couple, the wife's
 let L=null;const side1=qh&&openD.has(qh)?group(others(qh),row):[],side2=qw&&openD.has(qw)?group(others(qw),row):[];
 for(const g of side1)L=L?beside(L,g):g;if(L){const M=shift(N,Math.max(0,clash(L,N)));L={...join(L,M),a:M.a,n:M.n}}else L=N;for(const g of side2)L=beside(L,g);
 const mk=q=>up(q,[F[q].h,F[q].w].filter(v=>v!=null).map(i=>P[i]),row+1),A=qh?mk(qh):null,B=qw?mk(qw):null;
 const mid=(X,Y)=>{const d=clash(X,Y);return d>0?shift(Y,d):Y};let R;
 if(A&&B){shift(B,Math.max(0,clash(A,B)));if(B.a<A.a+W)shift(B,A.a+W-B.a);shift(L,(A.a+B.a)/2-L.a);mid(A,L);mid(L,B);R=join(join(L,A),B)}
 else if(A||B){const U=A||B;shift(L,U.a-L.a);mid(U,L);R=join(L,U)}else R=L;
 if(A){R.e.push({a:A.n,b:L.n,at:f&&w!=null&&h!=null?.27:.5,d:P[f?h:ME]});side1.forEach(g=>R.e.push({a:A.n,b:g.n}))}
 if(B){R.e.push({a:B.n,b:L.n,at:h!=null?.73:.5,d:P[w]});side2.forEach(g=>R.e.push({a:B.n,b:g.n}))}
 return R}

// shorten a name to the width it has, measured in the tree's own font
const pen=document.createElement('canvas').getContext('2d');let penFont='';
function fitName(n,w){if(!penFont){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('class','n');$('svg').append(t);const c=getComputedStyle(t);penFont=`${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;t.remove()}pen.font=penFont;if(pen.measureText(n).width<=w)return n;while(n&&pen.measureText(n+'…').width>w)n=n.slice(0,-1);return n.trimEnd()+'…'}
let upBox=[0,0];
function draw(){
 if(!openU.size)resetUp();pos={};const T=up(null,[P[ME]],0),rows=[...new Set(T.b.map(b=>b.row))].sort((a,b)=>b-a),x0=Math.min(...T.b.map(b=>b.x)),RY={};let y=42;
 for(const r of rows){RY[r]=y;y+=Math.max(...T.b.filter(b=>b.row===r).map(b=>b.h))+GAPY}
 T.b.forEach(b=>{b.x+=GUTTER()-x0;b.y=RY[b.row]});const w=Math.max(...T.b.map(b=>b.x+W))+(small()?16:PX),h=y-GAPY+26;upBox=[w,h];
 let s='';const line=e=>{const x1=e.a.x+W/2,y1=e.a.y+e.a.h,x2=e.b.x+W*(e.at||.5),y2=e.b.y,m=y2-(e.at?26:18);return`<path class="e${e.d?' d '+side(e.d)+(weak(e.d)?' pb':''):''}" d="M${x1} ${y1}V${m}H${x2}V${y2}"/>`};
 s+=T.e.filter(e=>!e.d).map(line).join('')+T.e.filter(e=>e.d).map(line).join('');
 const dot=(cx,cy,attr,label,t)=>`<g class="tg" ${attr} tabindex="0" role="button" aria-label="${E(label)}"><circle cx="${cx}" cy="${cy}" r="${small()?28:20}" style="fill:transparent"/><circle cx="${cx}" cy="${cy}" r="${small()?16:13}"/><text x="${cx}" y="${cy+5}" text-anchor="middle">${t}</text></g>`;
 let tg='';
 const LIFT=small()?18:15;
 for(const b of T.b){const head=b.fam&&small();let t=b.y+20+(head?HEAD:0);const sd=b.dir?(b.fam===ME_FAM||!b.fam?'':side(b.ps[0])):'';s+=`<rect class="${b.dir?'nd d '+sd:'bx'}" x="${b.x}" y="${b.y}" width="${W}" height="${b.h}" rx="4"/>`+(head?`<text class="y" x="${b.x+10}" y="${b.y+17}">${rowName(b.row)}</text>`:'');
  b.ps.forEach((p,i)=>{if(!pos[p.id])pos[p.id]=b;const sp=b.list||b.dir?spouses(p).map(q=>q.o).filter(o=>o&&!b.ps.includes(o)):[];sp.forEach(o=>{if(!pos[o.id])pos[o.id]=b});const l=life(p),k=b.list?kids(p).length:0,nm=(i&&!b.dir&&!b.list?'+ ':'')+p.n,cut=fitName(nm,W-(k||(!l&&i===b.ps.length-1&&(b.own||b.fam&&others(b.fam).length))?42:18));
   if(p.id===hot||sp.some(o=>o.id===hot))s+=`<rect class="hot" x="${b.x+1}" y="${t-17}" width="${W-2}" height="${LH(p)}"/>`;
   s+=`<g class="p" data-p="${p.id}" tabindex="0" role="button" aria-label="${E(p.n)}"><title>${E(p.n)}</title><rect x="${b.x}" y="${t-17}" width="${W}" height="${LH(p)-1}" fill="transparent"/><text class="n" x="${b.x+10}" y="${t}">${E(cut)}</text>${l?`<text class="y" x="${b.x+10}" y="${t+15}">${E(l)}</text>`:''}</g>`;
   if(k)tg+=dot(b.x+W-15,t+(l?1:-6),`data-t="${p.id}"`,`Open ${k} children of ${p.n}`,k);t+=LH(p)});
  if(b.own)tg+=dot(b.x+W-15,b.y+b.h,`data-t="${b.own.id}"`,`Close the children of ${b.own.n}`,'−');
  if(b.fam){const n=above(b.fam),on=openU.has(b.fam);if(n&&(!on||b.row>START()))tg+=dot(b.x+W/2,b.y-LIFT,`data-u="${b.fam}"`,on?'Hide these ancestors':`Show ${n} earlier ancestors`,on?'−':n);const k=others(b.fam).length;if(k)tg+=dot(b.x+W-15,b.y+b.h,`data-d="${b.fam}"`,(openD.has(b.fam)?'Hide ':'Show ')+k+' other children',openD.has(b.fam)?'−':k)}}
 s+=tg+`<g class="rl" id="rl">${rows.filter(r=>r>0&&!small()).map(r=>`<text x="14" y="${RY[r]-14}">${rowName(r)}</text>`).join('')}</g>`;
 const v=$('svg');v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.setAttribute('width',w*zoom);v.setAttribute('height',h*zoom);v.innerHTML=s;labels()}
// row names stay at the left edge while the tree slides
function labels(){const r=$('rl');if(r)r.setAttribute('transform',`translate(${bx.scrollLeft/zoom} 0)`)}
bx.addEventListener('scroll',labels,{passive:true});
function fitUp(){zoom=Math.min(1.1,Math.max(small()?.8:.6,Math.min((bx.clientWidth-8)/upBox[0],(bx.clientHeight-8)/upBox[1])));const v=$('svg');v.setAttribute('width',upBox[0]*zoom);v.setAttribute('height',upBox[1]*zoom);labels()}
