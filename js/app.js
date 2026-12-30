// Shared helpers and data. No build step: edit and refresh.
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),LONG='January February March April May June July August September October November December'.split(' ');
const yr=s=>{const m=String(s||'').match(/1[2-9]\d\d|20\d\d/g);return m?+m[m.length-1]:null};
const key=s=>{const m=String(s||'').match(/(?:(\d+) )?([A-Z][a-z]{2}) \d{4}/);return (yr(s)||0)*400+(m&&MON.includes(m[2])?MON.indexOf(m[2])*31+(+m[1]||0)+1:0)};
const nice=s=>String(s||'').replace(/ABT/g,'about').replace(/BEF/g,'before').replace(/AFT/g,'after').replace(/\bUng\b/g,'about').replace(/\b([A-Z][a-z]{2})\b(?= \d{4})/g,m=>LONG[MON.indexOf(m)]||m);
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ö/g,'oe');
const ME=2326,MOM=2325,DAD=2321,ME_FAM='M-5';
let P=[],F={},EV=[],DIR=[],COL={},LAST=0,cur='home';
const me=()=>ME,wil=()=>0;
const life=p=>{const b=yr(p.b),d=yr(p.d),q=x=>/AFT/.test(x)?'after ':/BEF/.test(x)?'before ':/ABT/.test(x)?'about ':'',a=/ABT|BEF/.test(p.b)?q(p.b):'',e=q(p.d);return b&&d?(e==='after '?a+b+', alive '+d:a+b+'–'+(e?e:'')+d):b?'born '+a+b:d?(e==='after '?'alive '+d:'died '+e+d):''};
const spouses=p=>p.f.map(f=>F[f]).filter(Boolean).map(f=>({f,o:P[f.h===p.id?f.w:f.h]}));
const kids=p=>[...new Set(p.f.flatMap(f=>F[f]?F[f].c:[]))].map(i=>P[i]);
const par=p=>p.pf&&F[p.pf]?[F[p.pf].h,F[p.pf].w].filter(v=>v!=null).map(i=>P[i]):[];
// links marked probable rest on strong hints, not on a record that states them
const weak=p=>!!(p&&p.pf&&F[p.pf]&&F[p.pf].lv==='probable');
const isLiving=p=>p.n.startsWith('Living');

// Which side of David's family someone is on: 'mom', 'dad' or '' (both, or neither)
const SIDE={};
function sides(){const up=(i,s,seen=new Set)=>{if(seen.has(i))return;seen.add(i);SIDE[i]=SIDE[i]&&SIDE[i]!==s?'':s;par(P[i]).forEach(p=>up(p.id,s,seen))};up(MOM,'mom');up(DAD,'dad');
 for(let n=0;n<16;n++)P.forEach(p=>{if(SIDE[p.id]!=null||p.id===ME)return;let u=p.g==='blood'?par(p).find(x=>SIDE[x.id]):p.g==='spouse'?spouses(p).map(s=>s.o).find(o=>o&&SIDE[o.id]):null;if(u)SIDE[p.id]=SIDE[u.id]})}
const side=p=>p?SIDE[p.id]||'':'';
const rel=p=>!p.r?'':/^(Family of|Dutch family)/.test(p.r)?p.r:'David’s '+p.r[0].toLowerCase()+p.r.slice(1);
const sub=p=>[life(p),rel(p)].filter(x=>x&&x!==p.n&&!p.n.startsWith(x)).join(', ');
const btn=p=>`<a class="row ${side(p)}" href="#/person/${p.id}"><b>${E(p.n)}</b><small>${E(sub(p))}</small></a>`;
const chip=(p,cls='')=>p?`<a class="chip ${side(p)} ${cls}" href="#/person/${p.id}"><b>${E(p.n)}</b><small>${E(life(p))||'&nbsp;'}</small></a>`:`<span class="chip none ${cls}"><b>Not known</b><small>&nbsp;</small></span>`;

/* ---------- home: the fan of ancestors ---------- */
function fan(){
 const small=innerWidth<700,G=small?4:6,R=small?[0,58,112,186,262]:[0,92,172,262,352,440,520],w=R[G]*2+8,cx=w/2,cy=R[G]+4,sz=small?[0,11,12,12,11]:[0,17,15.5,14,12.5,11.5,0];
 const slot={};const fill=(p,g,i)=>{if(!p||g>G)return;slot[g+'-'+i]=p;const f=F[p.pf];if(f){fill(P[f.h],g+1,i*2);fill(P[f.w],g+1,i*2+1)}};fill(P[ME],0,0);
 const pt=(r,a)=>[cx-r*Math.cos(a),cy-r*Math.sin(a)];let s='',defs='';
 for(let g=1;g<=G;g++){const n=2**g;for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n,p=slot[g+'-'+i],r0=R[g-1]||0,r1=R[g],mid=(a+b)/2;if(g===1){}
   const A=pt(r0,a),B=pt(r1,a),C=pt(r1,b),D=pt(r0,b),d=`M${A}L${B}A${r1} ${r1} 0 0 1 ${C}L${D}${r0?`A${r0} ${r0} 0 0 0 ${A}`:''}Z`,sd=i<n/2?'dad':'mom';
   if(!p){s+=`<path class="fs none" d="${d}"/>`;continue}
   const nm=p.id===DAD?['Father']:p.id===MOM?['Mother']:/^David’s/.test(p.n)?['Grandfather']:p.n.replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim().split(' ');const first=nm.slice(0,-1).join(' '),last=nm[nm.length-1];let t='';
   const fit=(x,L)=>x.length*sz[g]*.5>L?(()=>{const q=x.split(' ');let y=q[0];if(y.length*sz[g]*.5>L)y=y.slice(0,Math.floor(L/sz[g]/.5)-1)+'.';return y})():x;
   if(sz[g]){if(g===1){const[x,y]=pt(r1*.7,mid);t=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="${sz[1]}">${nm[0]}</text>`}else if(g===2){const L=(r0+r1)/2*(b-a)*.92,[x,y]=pt((r0+r1)/2+(g===1?6:0),mid);const rot=(mid*180/Math.PI-90);t=`<text transform="translate(${x} ${y}) rotate(${g===1?0:rot})" text-anchor="middle" font-size="${sz[g]}">${first?`<tspan x="0" dy="-.15em">${E(fit(first,L))}</tspan><tspan x="0" dy="1.1em">${E(last)}</tspan>`:`<tspan dy=".35em">${E(last)}</tspan>`}</text>`}
    else{const L=r1-r0-10,[x,y]=pt((r0+r1)/2,mid);let deg=mid*180/Math.PI;if(deg>90)deg-=180;const two=(r0+r1)/2*(b-a)>sz[g]*2.3;t=`<text transform="translate(${x} ${y}) rotate(${deg})" text-anchor="middle" font-size="${sz[g]}">${two?`<tspan x="0" dy="-.15em">${E(fit(first,L))}</tspan><tspan x="0" dy="1.1em">${E(fit(last,L))}</tspan>`:`<tspan dy=".35em">${E(fit(last,L))}</tspan>`}</text>`}}
   s+=`<a class="fa ${sd}" href="#/person/${p.id}" aria-label="${E(p.n)}, ${E(rel(p))}" data-f="${p.id}"><path class="fs g${g}" d="${d}"/>${t}</a>`}}
 const c=small?24:38;s+=`<a href="#/person/${ME}" class="fa" aria-label="David"><circle class="fc" cx="${cx}" cy="${cy}" r="${c}"/><text x="${cx}" y="${cy-(small?7:12)}" text-anchor="middle" font-size="${small?13:17}">David</text></a>`;
 $('fan').innerHTML=`<svg viewBox="0 0 ${w} ${cy+2}" role="group" aria-label="Fan chart of David’s ancestors">${s}</svg>`}
const cap=id=>{const p=P[id];$('fancap').innerHTML=p?`<b>${E(p.n)}</b> ${E([life(p),rel(p)].filter(Boolean).join(', '))}`:$('fancap').dataset.d};

/* ---------- one person ---------- */
function person(id){const p=P[id],v=$('v-person');if(!p||isLiving(p)&&p.g!=='direct'){v.innerHTML=`<div class="wrap page"><h1>Living relative</h1><p>Details of people who may be living are not published here.</p><p><a class="btn" href="#/tree">Go to the family tree</a></p></div>`;return}
 const f=F[p.pf],fa=f?P[f.h]:null,mo=f?P[f.w]:null,gp=x=>{const g=x&&F[x.pf];return g?[P[g.h],P[g.w]]:[null,null]},G=[...gp(fa),...gp(mo)],hasG=G.some(Boolean);
 const fact=(t,d,pl)=>d||pl?`<div><dt>${t}</dt><dd>${E([nice(d),pl].filter(Boolean).join(', '))}</dd></div>`:'';
 const L=p.g==='direct'||p.g==='blood'?lineOf(id):null,ch=L&&L.ch||[],isMe=id===ME;
 let h=`<div class="wrap page pers ${side(p)}">`;
 h+=`<div class="ped">${hasG?`<div class="gen g4"><span class="glab">Grandparents</span>${G.map(x=>chip(x,'s')).join('')}</div>`:''}${fa||mo?`<div class="gen g2"><span class="glab">Parents</span>${chip(fa)}${chip(mo)}</div>`:''}</div>`;
 h+=`<article class="who"><h1>${E(p.n)}</h1>${rel(p)&&!p.n.startsWith(rel(p))?`<p class="rel">${E(rel(p))}${side(p)?`, on his ${side(p)==='mom'?'mother':'father'}’s side`:''}</p>`:''}${p.aka?`<p class="aka">Also written ${E(p.aka.join(', '))}</p>`:''}
  <dl class="facts">${fact('Born',p.b,p.bp)}${spouses(p).map(({f,o})=>f.m||f.mp?fact('Married'+(o&&!isLiving(o)&&p.f.length>1?' '+E(o.n):''),f.m,f.mp):'').join('')}${fact(/AFT/.test(p.d)?'Last seen alive':'Died',(p.d||'').replace('AFT ',''),p.dp)}</dl>
  ${id===IMG_SIG?`<figure><img src="img/claes-signature-1655.jpg" alt="Two handwritten signatures: claes thunis, and below it piere de la broy" width="1240" height="305"><figcaption>His signature, “claes thunis”, on a deed of 5 December 1655. Erfgoed Leiden en Omstreken, 0506, inv. 492.</figcaption></figure>`:''}
  ${p.note?`<p class="note">${E(p.note)}</p>`:''}
  ${f&&f.lv&&(fa||mo)&&f.why?`<div class="proof"><h2>How we know ${p.s==='f'?'her':p.s==='m'?'his':'the'} parents</h2><p><b class="${f.lv}">${f.lv==='probable'?'Probable, not proven.':'Shown by records.'}</b> ${E(f.why)}</p></div>`:''}
  <p class="acts">${ch.length>1&&!isMe?`<a class="btn" href="#/map/${id}">Follow to David on the map</a>`:''}${path(p)?`<a class="btn" href="#/tree/${id}">See in the whole tree</a>`:''}</p></article>`;
 spouses(p).forEach(({f,o})=>{if(!o&&!f.c.length)return;const cs=f.c.map(i=>P[i]),nl=cs.filter(c=>isLiving(c)).length,sh=cs.filter(c=>!isLiving(c));h+=`<section class="fam">${o?`<h2>${p.s==='f'?'Husband':p.s==='m'?'Wife':'Married to'}</h2>${chip(o)}`:''}${f.note?`<p class="aka">${E(f.note)}</p>`:''}${sh.length||nl?`<h2>${sh.length+nl===1?'Child':(sh.length+nl)+' children'}</h2><div class="kids">${sh.map(c=>chip(c)).join('')}</div>${nl?`<p class="aka">${sh.length?'And '+nl+' more who':nl+' who'} may be living, so not named.</p>`:''}`:''}</section>`});
 if(p.os)h+=`<section class="fam"><h2>Also married</h2><p>${E(p.os.join(', '))}</p></section>`;
 const sib=f?f.c.filter(i=>i!==id).map(i=>P[i]).filter(x=>!isLiving(x)):[];if(sib.length)h+=`<section class="fam"><h2>${sib.length===1?'Brother or sister':sib.length+' brothers and sisters'}</h2><div class="kids">${sib.map(c=>chip(c,'s')).join('')}</div></section>`;
 if(ch.length>2)h+=`<section class="fam"><h2>${L.top?'How they are related to David':'The line down to David'}</h2>${(n=>n?`<p class="aka">${n===1?'One step':n+' steps'} in this line ${n===1?'is':'are'} probable rather than proven.</p>`:'')(ch.filter((i,n)=>n>(L.top||0)&&weak(P[i])).length)}${L.top?`<p class="aka">Up to ${E(P[ch[L.top]].n)}, then down to David.</p>`:''}<ol class="line">${ch.map((i,n)=>`<li${n===L.top&&L.top?' class="top"':''}><a href="#/person/${i}">${E(P[i].n)}</a> <small>${E(life(P[i]))}</small>${n>(L.top||0)&&weak(P[i])?' <small class="pb">probably their child</small>':''}</li>`).join('')}</ol></section>`;
 const fs=[...new Set([p.pf,...p.f].filter(x=>x&&F[x]))],ls=[...(p.url||[]),...fs.flatMap(x=>[x,...(F[x].also||[])]).map(src).filter(Boolean),...(p.x?[p.x]:[]),...fs.flatMap(x=>(F[x].src||[]).map(s=>(String(s).match(/https?:\/\/[^\s)]+/)||[])[0]).filter(Boolean))],ss=[...new Set(fs.flatMap(x=>F[x].src||[]))].filter(s=>!/^http/.test(s));
 if(ls.length||ss.length)h+=`<details class="fam"><summary>Where this comes from</summary><ul>${[...new Set(ls)].map(l=>`<li><a href="${E(l)}">${E(l.replace(/^https?:\/\/(www\.)?/,''))}</a></li>`).join('')}${ss.map(s=>`<li>${E(s)}</li>`).join('')}</ul></details>`;
 v.innerHTML=h+'</div>'}
const src=f=>/^M|^NL|^N-[a-z]|^G-/.test(f)?null:/^N-/.test(f)?'https://chortitza.org/NCh/fam'+f.slice(2)+'.htm':/^Ros-/.test(f)?'https://chortitza.org/Rosental/fam'+f.slice(4)+'.html':'https://chortitza.org/Mb/fam'+f+'.htm';
const IMG_SIG=1728;

/* ---------- search, people, timeline ---------- */
function match(q){const t=fold(q).split(/[\s,]+/).filter(Boolean);return P.filter(p=>!isLiving(p)&&t.every(w=>p.z.includes(w))).sort((a,b)=>{const s=x=>t.every(w=>fold(x.n).includes(w))?0:1;return s(a)-s(b)||a.k-b.k})}
let hi=-1;
function hits(){const q=$('q').value.trim(),a=q?match(q):[];hi=-1;$('hits').hidden=!q;$('q').setAttribute('aria-expanded',!!q);
 $('hits').innerHTML=q?(a.slice(0,7).map(btn).join('')+(a.length>7?`<a class="row all" href="#/people?${encodeURIComponent(q)}">See all ${a.length} people</a>`:a.length?'':`<p>Nobody matches “${E(q)}”. Old spellings vary, so try the first few letters, such as “Kla” or “Schoen”.</p>`)):''}
function people(){const q=$('p-q').value.trim(),g=$('f-g').value,s=$('f-s').value,o=$('f-o').value;
 let a=(q?match(q):P.filter(p=>!isLiving(p))).filter(p=>(!g||(g==='mom'||g==='dad'?side(p)===g:p.g===g))&&(!s||p.sn===s));
 if(o==='n')a.sort((x,y)=>x.sn.localeCompare(y.sn)||x.n.localeCompare(y.n));else if(o==='b')a.sort((x,y)=>(key(x.b)||9e9)-(key(y.b)||9e9));else if(!q)a.sort((x,y)=>x.k-y.k);
 $('cnt').textContent=a.length?a.length.toLocaleString()+(a.length===1?' person':' people'):'Nobody matches. Clear the search or pick “Everyone”.';const big=a.length>120&&!people.all;
 $('plist').innerHTML=(big?a.slice(0,120):a).map(btn).join('');$('more').hidden=!big;$('more').textContent='Show all '+a.length.toLocaleString()}
function events(){const g=$('e-g').value,t=$('e-t').value;let c='';
 const a=EV.filter(e=>(!t||e.t===t)&&(g==='a'||e.t==='s'||e.dir)&&(g!=='mom'&&g!=='dad'||e.t==='s'||side(P[e.ids[0]])===g));
 $('evs').innerHTML=a.map(e=>{const d=Math.floor(yr(e.d)/10)*10,h=d!==c?`<h2>${c=d}s</h2>`:'',i=e.ids&&e.ids[0],T=i!=null?'a':'div';return h+`<${T} class="ev ${e.t==='s'?'st':side(P[i])}"${i!=null?` href="#/person/${i}"`:''}><time>${E(nice(e.d))}</time><span>${E(e.x)}</span></${T}>`}).join('')}
function lives(){const L=P.filter(p=>p.g==='direct'&&yr(p.b)).sort((a,b)=>yr(a.b)-yr(b.b)),a0=Math.floor(Math.min(...L.map(p=>yr(p.b)))/50)*50,a1=2020,pc=v=>(v-a0)/(a1-a0)*100;
 $('bars').innerHTML=`<div class="ax" aria-hidden="true">${[1500,1600,1700,1800,1900,2000].filter(v=>v>=a0).map(v=>`<span style="left:${pc(v)}%">${v}</span>`).join('')}</div>`+L.map(p=>{const b=yr(p.b),d=yr(p.d);return`<a class="lf ${side(p)}${d?'':' u'}" href="#/person/${p.id}"><i style="left:${pc(b)}%;width:${pc(d||b+60)-pc(b)}%"></i><span style="${pc(b)>50?`right:${100-pc(b)}%`:`left:${pc(d||b+60)}%`}">${E(p.n)} <small>${E(life(p))}</small></span></a>`}).join('')}

/* ---------- moving between pages ---------- */
const VS=['home','person','tree','map','people','timeline','about'],TT={home:'',tree:'Whole tree',map:'Map',people:'People',timeline:'Timeline',about:'About the research'};
let pend=null;
function route(first){const raw=location.hash.replace(/^#\/?/,''),[pa,qs]=raw.split('?'),[v0,arg]=pa.split('/'),v=VS.includes(v0)?v0:'home',was=cur;cur=v;
 VS.forEach(x=>$('v-'+x).hidden=x!==v);document.querySelectorAll('nav a').forEach(a=>{const on=a.dataset.v===v;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $('hits').hidden=true;if($('dlg').open)$('dlg').close();if(v!=='map'&&mtimer)halt();const id=arg?+arg:null;
 if(v==='home')fan();if(v==='person')person(id);
 if(v==='tree'){if(id!=null&&P[id]&&show(id));else if(was!=='tree'||first){if(hot==null)hot=ME;treeText();draw();if(hot===ME)fitUp();go(hot)}treeText()}
 if(v==='map')mapView(id);if(v==='people'){if(qs){$('p-q').value=decodeURIComponent(qs);$('f-g').value='';$('f-s').value='';people.all=0}people()}if(v==='timeline')events();
 document.title=(v==='person'&&P[id]?P[id].n+' | ':TT[v]?TT[v]+' | ':'')+'The Goerzen family tree';
 if(!first&&v!=='map'){scrollTo(0,0);const f=$('v-'+v).querySelector('h1');if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}}

$('q').addEventListener('input',hits);$('q').addEventListener('focus',()=>{if($('q').value.trim())hits()});
$('q').addEventListener('keydown',e=>{const a=[...$('hits').querySelectorAll('a')];if(e.key==='Escape')$('hits').hidden=true;if((e.key==='ArrowDown'||e.key==='ArrowUp')&&a.length){e.preventDefault();hi=(hi+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.classList.toggle('on',i===hi))}if(e.key==='Enter'&&a.length){e.preventDefault();$('q').blur();location.hash=a[Math.max(0,hi)].getAttribute('href')}});
document.addEventListener('click',e=>{if(!e.target.closest('.find')){$('hits').hidden=true}else if(e.target.closest('#hits a')){$('hits').hidden=true;$('q').value=''}
 if(moved)return;const t=e.target.closest('.tg');if(t)return t.dataset.u?togU(t.dataset.u):t.dataset.d?togD(t.dataset.d):tog(+t.dataset.t);const p=e.target.closest('#svg [data-p]');if(p)location.hash='#/person/'+p.dataset.p});
$('fan').addEventListener('pointerover',e=>{const a=e.target.closest('[data-f]');if(a)cap(a.dataset.f)});$('fan').addEventListener('focusin',e=>{const a=e.target.closest('[data-f]');if(a)cap(a.dataset.f)});$('fan').addEventListener('pointerleave',()=>cap(-1));
['p-q','f-g','f-s','f-o'].forEach(i=>$(i).addEventListener('input',()=>{people.all=0;people()}));['e-g','e-t'].forEach(i=>$(i).onchange=events);$('more').onclick=()=>{people.all=1;people()};
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
$('t-home').onclick=()=>{hot=ME;resetUp();treeText();draw();fitUp();go(ME)};$('t-open').onclick=()=>{allUp();treeText();if(allOpen())zoom=.6;draw();if(!allOpen())fitUp();go(ME)};
document.querySelector('.skip').onclick=e=>{e.preventDefault();const h=$('v-'+cur).querySelector('h1');if(h){h.tabIndex=-1;h.focus()}};
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw&&cur==='home')fan();if((rw<=760)!==small()&&cur==='tree'){resetUp();treeText();if(!(hot!=null&&hot!==ME&&show(hot))){draw();fitUp();go(ME)}}rw=innerWidth});addEventListener('hashchange',()=>route());

const STORY=[["1811","Napoleon’s government makes Frisians register surnames. Tjeerd Roels takes the name Westra"],["5 Dec 1655","Claes Vecht settles the estate of his late daughter Marija with her widower",2526],["31 Mar 1667","Claes Vecht keeps 70 silver ducatons for Antonis Teri, a relative who is going to war at sea",1728],["1895","Anna’s parents move to Gnadental",10],["1900","Anna’s father, Jacob J. Klassen, is chosen as a minister",10],["1914","Wilhelm is drafted into the medical corps and serves with the Red Cross until 1917",0],["23 Oct 1918","Fokje de Vries dies at 30, leaving young children. David’s grandmother is later named after her",1947],["1919","The Klassens flee bandits at night. Anna hides in a ditch; Abram and Maria run until morning",1],["1920","The harvest in Gnadental fails almost completely"],["29 Jan 1922","Wilhelm and Anna marry in secret so as not to endanger their travel plans",0],["3 Feb 1922","They leave for Moscow by train, then travel through Riga",0],["19 Apr 1922","They reach the Driedger family in Heubuden, near Danzig, after three weeks in quarantine",0],["3 Nov 1922","They leave the Driedgers for Antwerp and board the ship Minnedosa",0],["17 Nov 1922","They arrive in Ottawa and travel on to Winnipeg, Gretna and Blumenort",0],["Aug 1923","Anna’s family joins them in Blumenort. Her mother and brother Abram are held back in Germany",10],["1977","Anna writes down the family history, alone after Wilhelm’s death",1],["Sep 1987","Jan and Cornelia Vegt mark 50 years of marriage in Burnaby",1717],["May 1988","Ralph and Hilda Westra mark 50 years of marriage, also in Burnaby",1942]];

const ready=new Promise(r=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',r):r());
Promise.all(['people','families'].map(u=>fetch('data/'+u+'.json?v=202612300733').then(r=>{if(!r.ok)throw Error(u);return r.json()}))).then(x=>ready.then(()=>x)).then(([p,f])=>{P=p;f.forEach(x=>F[x.id]=x);sides();plan();
 P.forEach(p=>{const m=p.n.match(/born (\w+)/);p.sn=/unknown|needed|^David’s|^Living|^David$/.test(p.n)&&!/^Kasper/.test(p.n)?'':m?m[1]:/^Kasper/.test(p.n)?'Kasper':p.n.trim().split(' ').pop();
  const ms=p.f.map(x=>F[x]).filter(Boolean).map(x=>[x.m,x.mp].join(' ')).join(' ');p.z=fold([p.n,(p.aka||[]).join(' '),p.b,p.bp,p.d,p.dp,p.r,p.note,ms].join(' '));if(isLiving(p))return;
  const dir=p.g==='direct'&&p.id!==ME;if(yr(p.b))EV.push({t:'b',d:p.b,x:`${p.n} was born${p.bp?' in '+p.bp:''}`,ids:[p.id],dir});if(yr(p.d))EV.push({t:'d',d:p.d,x:`${p.n} died${p.dp?' in '+p.dp:''}`,ids:[p.id],dir})});
 f.forEach(x=>{if(yr(x.m)&&x.h!=null&&x.w!=null&&!isLiving(P[x.h])&&!isLiving(P[x.w]))EV.push({t:'m',d:x.m,x:`${P[x.h].n} married ${P[x.w].n}${x.mp?' in '+x.mp:''}`,ids:[x.h,x.w],dir:P[x.h].g==='direct'&&P[x.w].g==='direct'})});
 STORY.forEach(([d,x,i])=>EV.push({t:'s',d,x,ids:i!=null?[i]:null}));EV.sort((a,b)=>key(a.d)-key(b.d));
 const sn={};P.forEach(p=>{if(p.sn&&p.sn.length>2)sn[p.sn]=(sn[p.sn]||0)+1});$('f-s').insertAdjacentHTML('beforeend',Object.keys(sn).sort().map(s=>`<option value="${E(s)}">${E(s)} (${sn[s]})</option>`).join(''));
 $('total').textContent=P.filter(p=>!isLiving(p)).length.toLocaleString();if(innerWidth<700)zoom=.8;lives();$('load').hidden=true;route(true)}).catch(e=>{$('load').textContent='The family records did not load. Check your connection and reload the page.';console.error(e)});
