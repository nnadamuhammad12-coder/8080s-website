const ART='/assets/design/';
// ---- Research diagrams: analytical linework, stippled material, dashed callouts into a zoom box, layer labels ----
const FONT='font-family="Helvetica Neue,Helvetica,Arial,sans-serif"';
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
let uid=0;
// stipple: random dots clipped to a shape, denser towards one side (bias 0 = even)
function stipple(d,box,n,bias=0,biasDir=[1,0]){const id='c'+(++uid);let dots='';const [x,y,w,h]=box;
  for(let i=0;i<n;i++){let u=rnd(),v=rnd();if(bias){const t=biasDir[0]?u:v;if(rnd()>Math.pow(biasDir[0]>0||biasDir[1]>0?t:1-t,bias)){i--;continue;}}
    dots+=`<circle cx="${(x+u*w).toFixed(1)}" cy="${(y+v*h).toFixed(1)}" r="${(.35+rnd()*.45).toFixed(2)}"/>`;}
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" fill="currentColor" opacity=".85">${dots}</g>`;}
const ln=(d,w=1,o=1,dash='')=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" opacity="${o}" ${dash?`stroke-dasharray="${dash}"`:''} stroke-linecap="round" stroke-linejoin="round"/>`;
const tx=(x,y,t,s=8,o=1,a='start')=>`<text x="${x}" y="${y}" font-size="${s}" ${FONT} fill="currentColor" opacity="${o}" text-anchor="${a}">${t}</text>`;
const mark=(x,y)=>`<rect x="${x-2}" y="${y-2}" width="4" height="4" fill="currentColor"/>`;
const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),l=4;return ln(`M${x1} ${y1}L${x2} ${y2}`,.7)+`<path d="M${x2-l*Math.cos(a-.5)} ${y2-l*Math.sin(a-.5)}L${x2} ${y2}L${x2-l*Math.cos(a+.5)} ${y2-l*Math.sin(a+.5)}" fill="none" stroke="currentColor" stroke-width=".7"/>`;};
const svg=(label,body)=>`<svg viewBox="0 0 330 168" role="img" aria-label="${label}">${body}</svg>`;
const NOTES={
ceramics:svg('Diagram: the glazed vessel in elevation, with a callout into its wall: raw clay inside, glaze outside. Below, a bar: 29.7% below the national poverty line.',
  ln('M18 112c-4-22-2-38 6-48 10-4 24-4 32 0 6 8 8 26 4 48z',1.3)+ln('M24 64c8 4 24 4 32 0',.8,.7)+
  ln('M50 84h16v20H50z',.7,1,'2 2')+ln('M66 84L130 20M66 104L130 116',.6,.7,'2 2')+
  
  stipple('M168 20C178 50 178 86 168 116H262C252 86 252 50 262 20Z',[160,20,110,96],900,1.6,[1,0])+
  ln('M168 20C178 50 178 86 168 116',1.4)+ln('M262 20C252 86 252 50 262 116',.1,0)+ln('M262 20C252 50 252 86 262 116',2.6)+
  ln('M270 20C260 50 260 86 270 116',.9)+tx(140,14,'inner — raw clay',7.5)+tx(316,14,'outer — glaze',7.5,1,'end')+
  arrow(150,60,163,60)+arrow(296,60,276,60)+tx(130,128,'glazed vessel — wall section',7.5,.8)+
  stipple('M18 150h89.7v10H18z',[18,150,90,10],320)+
  ln('M107.7 146v18',.8)+tx(18,144,'29.7% — below the national poverty line',8))
};
// ---- Content: groups of pieces. Add a piece to a group, or a new group (e.g. Digital art), and it slots in. ----
const V='villa/',NM='Bayt al-<i class="nm" aria-hidden="true">xxxx</i>',PL='Villa, Cairo–Alexandria Desert Road';
const sheet=(id,file,cap,desc='')=>({id,sheet:V+file+'.webp',w:3200,h:2263,alt:'Villa, '+cap,caption:[NM,cap,PL],desc});
const board=(n,cap,desc='')=>({id:'villa-furniture-'+n,sheet:V+'boards-'+n+'.webp',w:3200,h:2262,alt:'Villa furniture board, '+cap,caption:[NM,cap,'Furniture and art'],desc});
const groups=[
 {id:'villa',name:NM,label:'Villa',pieces:[
  {id:'villa-film',hls:V+'d5/index.m3u8',w:1920,h:1080,poster:V+'d5-poster.webp',alt:'Fly-through of the villa, rendered in D5',caption:[NM,'fly-through',PL],desc:'A courtyard villa on the Cairo–Alexandria Desert Road, drawn from Islamic and Ottoman houses. Rendered in D5.'},
  {id:'villa-walkthrough',video:V+'walkthrough.mp4',w:1280,h:720,poster:V+'walkthrough-poster.webp',alt:'Walkthrough of the villa',caption:[NM,'walkthrough',PL],desc:'From the entrance, through the gallery, into the courtyard.'},
  board(1,'key pieces','Minotti, Poliform, Promemoria, Fendi Casa, Ceccotti.'),board(2,'rugs and tables'),board(3,'vases, tapestries, art'),board(4,'sofas and lounge chairs'),
  board(5,'beds, cabinets, dining'),board(6,'objects, tiles, textiles'),board(7,'sculpture and antiquities'),
  sheet('villa-site','site-plan','site plan'),sheet('villa-basement','basement-plan','basement plan'),
  sheet('villa-ground','ground-floor-plan','ground floor plan','Every room on the ground floor opens onto the central courtyard.'),
  sheet('villa-first','first-floor-plan','first floor plan'),sheet('villa-roof','roof-plan','roof plan'),
  sheet('villa-south','south-elevation','south elevation'),sheet('villa-north','north-elevation','north elevation'),
  sheet('villa-east','east-elevation','east elevation'),sheet('villa-west','west-elevation','west elevation'),
  sheet('villa-section-a','section-a-a','section A–A'),sheet('villa-section-b','section-b-b','section B–B'),sheet('villa-section-c','section-c-c','section C–C')]},
 {id:'kinetic-structure',name:'kinetic structure',pieces:[
  {id:'kinetic-assembly',video:'kinetic/assembly.mp4',w:744,h:698,poster:'kinetic/assembly-poster.webp',alt:'The kinetic structure assembling, layer by layer, in Rhino',caption:['kinetic structure','assembly','Rhino, 3D printed, motorised'],desc:'A moving facade after the Al Bahr Towers, built up part by part.'},
  {id:'kinetic-closed',wide:1,photo:'kinetic/model-closed.webp',w:1280,h:720,alt:'The kinetic facade closed',caption:['kinetic structure','closed',''],desc:''},
  {id:'kinetic-opening',wide:1,photo:'kinetic/model-opening.webp',w:1280,h:720,alt:'The kinetic facade opening',caption:['kinetic structure','opening',''],desc:''},
  {id:'kinetic-open',wide:1,photo:'kinetic/model-open.webp',w:1280,h:720,alt:'The kinetic facade open',caption:['kinetic structure','open',''],desc:''},
  {id:'kinetic-street',wide:1,photo:'kinetic/street.webp',w:1920,h:1080,alt:'The building on its street',caption:['kinetic structure','on the street',''],desc:''},
  {id:'kinetic-facade',wide:1,photo:'kinetic/facade.webp',w:1920,h:1080,alt:'The moving facade up close',caption:['kinetic structure','the facade',''],desc:''},
  {id:'kinetic-inside',wide:1,photo:'kinetic/inside.webp',w:1920,h:1080,alt:'Inside, behind the moving facade',caption:['kinetic structure','inside',''],desc:''}]}
];
// A piece is a photo, a drawing sheet (opens full size), an mp4 film, or a streamed (HLS) film.
const media=(p,gi,pi)=>{const lazy=gi||pi?'loading="lazy"':'';
  if(p.video||p.hls)return `<figure class="photo wide"><video width="${p.w}" height="${p.h}" ${p.video?`src="${ART}${p.video}"`:`data-hls="${ART}${p.hls}"`} poster="${ART}${p.poster}" muted playsinline loop controls preload="none" aria-label="${p.alt}"></video></figure>`;
  if(p.reel){const im=p.reel.map(s=>`<img src="${ART}${s}" alt="" draggable="false">`).join('');return `<figure class="photo wide"><div class="dreel" role="img" aria-label="${p.alt}"><div class="dreel-track">${im}${im}</div></div></figure>`;}
  if(p.sheet)return `<figure class="photo wide"><a href="${ART}${p.sheet}" target="_blank" rel="noopener" aria-label="Open ${p.caption[1]} full size"><img src="${ART}${p.sheet}" alt="${p.alt}" width="${p.w}" height="${p.h}" ${lazy}></a></figure>`;
  return `<figure class="photo${p.wide?' wide':''}"><img src="${ART}${p.photo}" alt="${p.alt}" width="${p.w}" height="${p.h}" ${lazy}></figure>`;};
let hlsLib;
function loadHls(){return hlsLib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='/vendor/hls.light.min.js';s.onload=()=>ok(window.Hls);s.onerror=no;document.head.appendChild(s);});}
async function prepare(v){if(!v.dataset.hls||v.dataset.ready)return;v.dataset.ready='1';const u=v.dataset.hls;
  if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=u;return;}
  try{const Hls=await loadHls();if(Hls&&Hls.isSupported()){const h=new Hls({enableWorker:false});h.loadSource(u);h.attachMedia(v);}}catch{}}
// Only a film that is actually on screen plays (desktop and phone); the rest pause.
function films(){}
const fio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&e.intersectionRatio>.5){prepare(v).then(()=>v.play().catch(()=>{}));}else if(!v.paused)v.pause();}),{threshold:[0,.5,.8]});
const label={plan:'plan',section:'section a—a',elevation:'elevation'};
const fig=(p,k)=>`<figure><img src="${ART}sketch/${p.sketch}-${k}.png" alt="${label[k]} sketch" style="width:${p.sk[k]}px" loading="lazy"><figcaption>${label[k]}</figcaption></figure>`;
const stage=document.getElementById('stage'),nav=document.getElementById('groups');
stage.innerHTML=groups.map((g,gi)=>`<section class="group${g.pieces.length<2?' single':''}" style="--half:${Math.max(26,g.pieces.length*7+14)}px" id="${g.id}" data-g="${gi}" aria-label="${g.label||g.name}"><h2>${g.name}</h2>
  <div class="track">${g.pieces.map((p,pi)=>`<article class="piece" id="${p.id}" data-g="${gi}" data-p="${pi}" aria-label="${p.alt||''}">
    <div class="set"><div class="sk left">${p.sk?fig(p,'plan')+fig(p,'section'):''}</div>
      ${media(p,gi,pi)}
      <div class="sk right"></div></div>
    <div class="m"><div class="mnote">${NOTES[p.note]||''}</div><strong>${p.caption[0]}</strong>${p.desc}</div></article>`).join('')}</div>
  <button class="side prev" aria-label="Previous piece"><span class="i">‹</span><span class="t">back</span></button>
  <button class="side next" aria-label="Next piece"><span class="t">next</span><span class="i">›</span></button>
  <div class="dots${g.pieces.length<2?' single':''}">${g.pieces.map((p,pi)=>`<button aria-label="Show ${p.caption[1]||'piece'}" data-p="${pi}"></button>`).join('')}</div></section>`).join('');
stage.querySelectorAll('video').forEach(v=>fio.observe(v));
nav.innerHTML=groups.map(g=>`<a href="#${g.id}" data-id="${g.id}">${g.name}</a>`).join('');
// Sliding model reel: a steady 55 px a second, paused on hover.
stage.querySelectorAll('.dreel-track').forEach(tr=>{const sp=()=>{const w=tr.scrollWidth/2;if(w>0)tr.style.animationDuration=(w/55)+'s';};tr.querySelectorAll('img').forEach(i=>i.addEventListener('load',sp));sp();});
let cur={g:-1,p:0},sound=false,audio;const along=groups.map(()=>0);
function tick(f=460){if(!sound)return;try{audio??=new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.setValueAtTime(.025,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.065);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.07);}catch{}}
function show(gi,pi){if(cur.g===gi&&cur.p===pi)return;cur={g:gi,p:pi};along[gi]=pi;const g=groups[gi],p=g.pieces[pi];
  nav.querySelectorAll('a').forEach((a,k)=>a.setAttribute('aria-current',String(k===gi)));
  const c=document.getElementById('caption');c.innerHTML='<strong></strong><span></span><br><span></span><br><i class="sig" role="img" aria-label="Muhammad Nada, signature"></i>';c.querySelector('strong').innerHTML=p.caption[0];c.querySelectorAll('span').forEach((s,k)=>s.textContent=p.caption[k+1]);
  document.getElementById('desc').textContent=p.desc;document.getElementById('note').innerHTML=NOTES[p.note]||'';
  document.getElementById('counter').textContent=`${pi+1} / ${g.pieces.length}`;
  const sec=stage.querySelector(`.group[data-g="${gi}"]`);sec.querySelector('.prev').disabled=pi===0;sec.querySelector('.next').disabled=pi===g.pieces.length-1;
  sec.querySelectorAll('.dots button').forEach((b,k)=>b.setAttribute('aria-current',String(k===pi)));
  history.replaceState(null,'','#'+p.id);films();tick(520);}
// Which group is in view (vertical), and which piece within it (horizontal).
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.55){const gi=+e.target.dataset.g;show(gi,along[gi]);}}),{root:stage,threshold:[.55]});
stage.querySelectorAll('.group').forEach(s=>vio.observe(s));
stage.querySelectorAll('.track').forEach(t=>{const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const gi=+e.target.dataset.g,pi=+e.target.dataset.p;along[gi]=pi;if(cur.g===gi)show(gi,pi);}}),{root:t,threshold:[.6]});t.querySelectorAll('.piece').forEach(p=>hio.observe(p));});
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const goGroup=gi=>{gi=Math.max(0,Math.min(groups.length-1,gi));stage.querySelector(`.group[data-g="${gi}"]`).scrollIntoView({behavior:smooth()});};
const goPiece=(gi,pi)=>{const g=groups[gi];pi=Math.max(0,Math.min(g.pieces.length-1,pi));const t=stage.querySelector(`.group[data-g="${gi}"] .track`);t.scrollTo({left:pi*t.clientWidth,behavior:smooth()});};
stage.querySelectorAll('.group').forEach(s=>{const gi=+s.dataset.g;s.querySelector('.prev').onclick=()=>goPiece(gi,along[gi]-1);s.querySelector('.next').onclick=()=>goPiece(gi,along[gi]+1);s.querySelectorAll('.dots button').forEach(b=>b.onclick=()=>goPiece(gi,+b.dataset.p));});
nav.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();goGroup(groups.findIndex(g=>g.id===a.dataset.id));});
addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'){e.preventDefault();goPiece(cur.g,cur.p+1);}else if(e.key==='ArrowLeft'){e.preventDefault();goPiece(cur.g,cur.p-1);}
  else if(e.key==='ArrowDown'||e.key==='PageDown'){e.preventDefault();goGroup(cur.g+1);}else if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();goGroup(cur.g-1);}});
// Themes are shared with the rest of the site.
function setTheme(t){document.body.dataset.theme=t;document.querySelectorAll('.theme [data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===t)));try{localStorage.setItem('nada-theme',t);}catch{}}
document.querySelectorAll('.theme [data-theme]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.theme);tick();});
try{const s=localStorage.getItem('nada-theme'),t=s==='green'?'blue':s;if(['blue','yellow','red','light'].includes(t))setTheme(t);}catch{}
document.getElementById('shadow').onclick=e=>{const off=document.body.classList.toggle('no-shadow');e.currentTarget.setAttribute('aria-pressed',String(!off));};
document.getElementById('sound').onclick=e=>{sound=!sound;e.currentTarget.setAttribute('aria-pressed',String(sound));e.currentTarget.querySelector('small').textContent=sound?'sound on':'sound off';tick();};
// Open on the piece or group named in the address, if any.
const h=location.hash.slice(1);let sg=groups.findIndex(g=>g.id===h),sp=0;
if(sg<0)groups.forEach((g,gi)=>g.pieces.forEach((p,pi)=>{if(p.id===h){sg=gi;sp=pi;}}));
if(sg<0){sg=0;sp=0;}
requestAnimationFrame(()=>{if(sg>0)stage.querySelector(`.group[data-g="${sg}"]`).scrollIntoView();if(sp>0){const t=stage.querySelector(`.group[data-g="${sg}"] .track`);t.scrollLeft=sp*t.clientWidth;}show(sg,sp);});
