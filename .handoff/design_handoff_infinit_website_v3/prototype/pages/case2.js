(()=>{
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t);},eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,pad=n=>String(n).padStart(2,'0');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const to=y=>KIT2.to?KIT2.to(y):scrollTo({top:y,behavior:'smooth'});
// Vídeo: si falla, es queda el pòster com a imatge.
const vid=(o,fb)=>o.v.addEventListener('error',()=>{const i=document.createElement('img');i.src=fb;i.alt='';o.v.replaceWith(i);o.v=null;},{once:true});
const run=(o,on)=>{const v=o.v;if(!v)return;if(on&&v.paused&&!o.rq){if(!v.getAttribute('src'))v.src=o.src;o.rq=1;v.play().catch(()=>{}).finally(()=>o.rq=0);}else if(!on&&!v.paused)v.pause();};
const C={};
// A · Pel·lícula: cada pla s'obre dins de l'anterior (zoom infinit cap al punt focal f).
C.film=(sec,shots,{Z=3,per=100}={})=>{if(RM)Z=1.15;
 const st=sec.querySelector('.film-s'),L=sec.querySelector('.film-l'),caps=[...sec.querySelectorAll('.fc')],cl2=caps.map(c=>[...c.querySelectorAll('[data-lines]')]),bar=sec.querySelector('.film-p'),cnt=sec.querySelector('[data-cnt]'),cd=sec.querySelector('[data-cd]');
 const N=shots.length,len=N-.35;sec.style.height=`calc(${len*per}vh + 100svh)`;
 const lay=shots.map((s,k)=>{const d=document.createElement('div');d.className='fl'+(k?'':' k0')+(s.fit?' ct':'');if(s.bg)d.style.background=s.bg;
  d.innerHTML=(s.v?`<video muted loop playsinline preload="none" poster="${s.src}"></video>`:s.src?'<img alt="" decoding="async">':'')+'<i></i>';L.appendChild(d);
  const o={d,s,src:s.v,v:d.querySelector('video'),m:d.querySelector('img'),sh:d.lastChild};if(o.v)vid(o,s.src);return o;});
 const ensure=k=>{const o=lay[k];if(o&&o.m&&!o.m.getAttribute('src'))o.m.src=o.s.src;};
 const hue=h=>h==null?'#fff':`oklch(.8 .1 ${h})`;
 bar.innerHTML=shots.map(s=>`<b style="--c:${hue(s.h)}"><i></i></b>`).join('');const sg=[...bar.querySelectorAll('i')];
 const go=k=>to(sec.getBoundingClientRect().top+scrollY+k/len*(sec.offsetHeight-st.offsetHeight)+1);
 bar.addEventListener('click',e=>{const r=bar.getBoundingClientRect();go(Math.min(N-1,Math.floor((e.clientX-r.left)/r.width*N)));});
 let li=-1,pin=false;
 const frame=()=>{requestAnimationFrame(frame);const r=sec.getBoundingClientRect(),H=st.offsetHeight;
  if(r.bottom<0||r.top>innerHeight){lay.forEach(o=>run(o,false));pin=false;return;}
  const q=cl(-r.top/(sec.offsetHeight-H))*len,i=Math.min(N-1,Math.floor(q)),t=q-i,end=i===N-1;
  const e=end?.06*Math.min(1,t/.45):t<.45?.06*t/.45:.06+.94*eio((t-.45)/.55),z=Math.pow(Z,e),W=st.offsetWidth,f=shots[i].f||[.5,.5],ox=f[0]*W,oy=f[1]*H;
  ensure(i);ensure(i+1);ensure(i+2);
  lay.forEach((o,k)=>{const nx=k===i+1&&e>.07,vis=k===i||nx;o.d.style.visibility=vis?'visible':'hidden';run(o,k===i?e<.98:nx&&e>.15);if(!vis)return;
   if(k===i){o.d.style.zIndex=1;o.d.style.transform=`translate3d(${ox*(1-z)}px,${oy*(1-z)}px,0) scale(${z})`;o.d.style.clipPath='none';o.sh.style.opacity=(ss(.3,1,e)*.55).toFixed(3);}
   else{const s=z/Z,c=50*(1-ss(.07,.32,e)),rad=16*(1-ss(.55,1,e))/s;o.d.style.zIndex=2;o.d.style.transform=`translate3d(${ox*(1-s)}px,${oy*(1-s)}px,0) scale(${s})`;o.d.style.clipPath=`inset(${c.toFixed(2)}% round ${rad.toFixed(1)}px)`;o.sh.style.opacity=0;}});
  caps.forEach((c,k)=>{const a=k===i?1-ss(.1,.2,e):0;c.style.opacity=a;c.classList.toggle('on',a>.5);cl2[k].forEach(x=>x.classList.toggle('lin',k===i));});
  sg.forEach((g,k)=>g.style.transform=`scaleX(${cl(q-k)})`);
  const p2=r.top<=1&&r.bottom>=H-1;if(i!==li||(p2&&!pin)){li=i;const s=shots[i];if(cnt)cnt.textContent=(s.ch?s.ch+' · ':'')+pad(i+1)+' / '+pad(N);if(cd)cd.style.background=hue(s.h);if(p2)KIT.setH(s.h==null?'n':s.h);}pin=p2;};
 requestAnimationFrame(frame);};
// B · La marca es munta: idea → marca → color → tipografia → sistema (bento).
C.build=(sec,{steps,tiles,meta})=>{
 const st=sec.querySelector('.bld-s'),art=sec.querySelector('.bld-a'),cb=sec.querySelector('.bld-c'),caps=[...cb.children],cl2=caps.map(c=>[...c.querySelectorAll('[data-lines]')]),tb=sec.querySelector('.bld-tb'),nav=[...sec.querySelectorAll('.bld-n button')],gw=sec.querySelector('.bld-g'),sheet=sec.querySelector('[data-sheet]'),mm=meta&&document.querySelector(meta);
 const N=steps.length,len=N-.3;sec.style.height=`calc(${len*100}vh + 100svh)`;
 const svg=art.querySelector('.ba-grid');let h='';for(let x=100;x<1200;x+=100)h+=`<line x1="${x}" y1="0" x2="${x}" y2="800" pathLength="1"/>`;for(let y=100;y<800;y+=100)h+=`<line x1="0" y1="${y}" x2="1200" y2="${y}" pathLength="1"/>`;
 h+='<line x1="0" y1="0" x2="1200" y2="800" pathLength="1"/><line x1="1200" y1="0" x2="0" y2="800" pathLength="1"/><circle cx="600" cy="400" r="300" pathLength="1"/><circle cx="600" cy="400" r="150" pathLength="1"/>';svg.innerHTML=h;
 const gl=[...svg.children],cp=art.querySelector('.ba-curve path'),cc=[...art.querySelectorAll('.ba-curve circle')],mk=art.querySelector('.ba-mark'),mo={v:mk.querySelector('video')},bands=[...art.querySelectorAll('.ba-col b')],bl=bands.map(b=>b.firstElementChild),ty=art.querySelector('.ba-type'),tyl=[...ty.querySelectorAll('[data-lines]')],mono=ty.querySelector('[data-type]'),mt=mono.textContent,W0=[40,22,14,24];
 if(mo.v){mo.src=mo.v.dataset.src;vid(mo,mo.v.poster);}mono.textContent='';
 const tl=tiles.map(t=>{const d=document.createElement('div');d.className='bt'+(t.cls?' '+t.cls:'');d.innerHTML=t.html?t.html:(t.v?`<video muted loop playsinline preload="none" poster="${t.src}"></video>`:`<img src="${t.src}" alt="${t.c||''}" loading="lazy">`)+(t.c?`<span class="chip lt">${t.c}</span>`:'');gw.appendChild(d);const o={d,t,src:t.v,v:d.querySelector('video')};if(o.v)vid(o,t.src);return o;});
 let A0={x:0,y:0,w:1,h:1},A1=A0,land=true;
 const layout=()=>{const cs=getComputedStyle(st),p=parseFloat(cs.paddingLeft),top=parseFloat(cs.paddingTop),bot=parseFloat(cs.paddingBottom),W=st.clientWidth,H=st.clientHeight,gap=12,x0=p,y0=top,w=W-2*p,hh=H-top-bot;
  land=W>=900&&W/H>1.15;const cols=land?4:2,rows=land?3:6,cw=(w-gap*(cols-1))/cols,rh=(hh-gap*(rows-1))/rows;
  const cell=([c,r,a=1,b=1])=>({x:x0+c*(cw+gap),y:y0+r*(rh+gap),w:a*cw+(a-1)*gap,h:b*rh+(b-1)*gap});
  const fit=(R,ar)=>{let ww=R.w,h2=ww/ar;if(h2>R.h){h2=R.h;ww=h2*ar;}return{x:R.x+(R.w-ww)/2,y:R.y,w:ww,h:h2};};
  if(land){const aw=Math.min(w*.5,hh*.92*1.5);A0={x:x0+(w-aw)/2,y:y0+(hh-aw/1.5)/2,w:aw,h:aw/1.5};}else{A0={x:x0,y:y0+Math.max(0,(hh-w/1.5-170)/2),w:w,h:w/1.5};}
  A1=fit(cell(land?[1,0,2,2]:[0,0,2,2]),1.5);
  Object.assign(art.style,{left:A0.x+'px',top:A0.y+'px',width:A0.w+'px',height:A0.h+'px'});cb.classList.toggle('mob',!land);
  if(land){const cw2=Math.min(cw,A0.x-x0-32)+'px';Object.assign(cb.style,{left:x0+'px',width:cw2,top:'auto',bottom:bot+'px'});Object.assign(tb.style,{display:'',right:p+'px',bottom:bot+'px',width:cw2});}
  else{Object.assign(cb.style,{left:x0+'px',width:w+'px',top:(A0.y+A0.h+22)+'px',bottom:'auto'});tb.style.display='none';}
  if(mm)mm.style.display=land?'none':'';
  // Les peces del bento s'escurcen (o s'amaguen) si toquen el caixetí o el text del pas final.
  const cwv=Math.min(cw,A0.x-x0-32),tbh=land?tb.offsetHeight:0,chh=land?caps[caps.length-1].offsetHeight:0;
  const obs=land?[{x:W-p-cwv,y:H-bot-tbh,w:cwv,h:tbh},{x:x0,y:H-bot-chh,w:cwv,h:chh}]:[];
  tl.forEach(o=>{const c=land?o.t.l:o.t.m;let R=c&&cell(c);if(R)obs.forEach(b=>{if(R.x<b.x+b.w&&R.x+R.w>b.x&&R.y<b.y+b.h&&R.y+R.h>b.y)R.h=b.y-gap-R.y;});if(R&&R.h<70)R=null;
   o.d.style.display=R?'':'none';if(R)Object.assign(o.d.style,{left:R.x+'px',top:R.y+'px',width:R.w+'px',height:R.h+'px'});});};
 const go=j=>to(sec.getBoundingClientRect().top+scrollY+(j+.02)/len*(sec.offsetHeight-st.offsetHeight));
 nav.forEach((b,j)=>b.addEventListener('click',()=>go(j)));
 let lk=-1,pin=false,lm='';
 const frame=()=>{requestAnimationFrame(frame);const r=sec.getBoundingClientRect(),H=st.offsetHeight;if(r.bottom<0||r.top>innerHeight){run(mo,false);tl.forEach(o=>run(o,false));pin=false;return;}
  const P=cl(-r.top/(sec.offsetHeight-H))*len,k=Math.min(N-1,Math.floor(P));
  gl.forEach((l,j)=>l.style.strokeDashoffset=1-ss(j*.025,j*.025+.35,P));
  cp.style.strokeDashoffset=1-ss(1,1.75,P);cc[0].style.transform=`scale(${ss(1,1.1,P)})`;cc[1].style.transform=`scale(${ss(1.68,1.8,P)})`;
  mk.style.clipPath=`inset(${((1-ss(2,2.35,P))*100).toFixed(2)}% 0 0 0)`;run(mo,P>1.9&&P<3.45);
  const x=ss(3.6,4.05,P);bands.forEach((b,j)=>{const a=ss(3+j*.1,3.3+j*.1,P);b.style.transform=`translateY(${((1-a)*101).toFixed(2)}%)`;b.style.width=(j?W0[j]*(1-x):W0[0]+(100-W0[0])*x)+'%';bl[j].style.opacity=1-x;});
  ty.style.opacity=ss(4.02,4.3,P);tyl.forEach(e=>e.classList.toggle('lin',P>4.1));const tx=mt.slice(0,Math.round(ss(4.25,4.8,P)*mt.length));if(tx!==lm){mono.textContent=tx;lm=tx;}
  const f=eio(ss(5,5.5,P));art.style.transform=`translate3d(${(A1.x-A0.x)*f}px,${(A1.y-A0.y)*f}px,0) scale(${1+(A1.w/A0.w-1)*f})`;
  tl.forEach((o,j)=>{const a=ss(5.05+j*.07,5.45+j*.07,P);o.d.style.opacity=a;o.d.style.transform=`translate3d(0,${((1-a)*48).toFixed(1)}px,0) scale(${.96+.04*a})`;run(o,a>.5);});
  cb.style.opacity=land?1:1-ss(5,5.25,P);
  caps.forEach((c,j)=>{c.classList.toggle('on',j===k);cl2[j].forEach(e=>e.classList.toggle('lin',j===k));});
  const p2=r.top<=1&&r.bottom>=H-1;if(k!==lk||(p2&&!pin)){lk=k;nav.forEach((b,j)=>{b.classList.toggle('on',j===k);b.classList.toggle('dn',j<k);});if(sheet)sheet.textContent=`Sheet ${pad(k+1)}/${pad(N)}`;if(p2)KIT.setH(steps[k].h);}pin=p2;};
 layout();addEventListener('resize',layout);document.fonts.ready.then(layout);requestAnimationFrame(frame);};
window.CASE=C;
})();
