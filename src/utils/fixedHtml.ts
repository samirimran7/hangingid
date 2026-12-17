import { SOCIAL_ITEMS, SocialPlatform } from '../components/SocialLinks';

export function buildFixedStandaloneHtml(params: {
  name: string;
  title: string;
  tagline: string;
  idPhotoUrl?: string;
  normalPhotoUrl?: string;
  heroPhotoUrl?: string;
  links?: Partial<Record<SocialPlatform, string>>;
}): string {
  const safe = (v: string) =>
    v.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/</g, '\\u003c');

  const idSrc = params.idPhotoUrl?.startsWith('blob:')
    ? 'assets/id.webp'
    : params.idPhotoUrl || 'assets/id.webp';
  const normalSrc = params.normalPhotoUrl?.startsWith('blob:')
    ? 'assets/normal.webp'
    : params.normalPhotoUrl || 'assets/normal.webp';
  const heroSrc = params.heroPhotoUrl?.startsWith('blob:')
    ? 'assets/hero.webp'
    : params.heroPhotoUrl || 'assets/hero.webp';

  const navLinksHtml = SOCIAL_ITEMS.map(
    ({ app, color, path }) =>
      `<a data-app="${app}" style="--c:${color}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><span>${app}</span></a>`
  ).join('\n');

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safe(params.name)}</title>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600&family=Figtree:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{--a:#2f7bff}*{box-sizing:border-box;margin:0}
body{background:#0c0e16;color:#f4f6ff;font:16px/1.5 Figtree,sans-serif;overflow-x:hidden;text-align:center}
#top{height:470px;position:relative;touch-action:pan-y}
svg.rope{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
#strap{fill:none;stroke:var(--a);stroke-width:19}text{fill:#fff;font:600 8.5px Figtree;letter-spacing:1.5px}
#card{position:absolute;left:0;top:0;width:186px;height:276px;background:#f7f5f1;color:#12131a;border-radius:15px;padding:12px;cursor:grab;touch-action:none;user-select:none;transform-origin:50% 0;box-shadow:0 20px 50px #0009}
#card:before{content:"";position:absolute;top:-9px;left:79px;width:28px;height:16px;border-radius:5px;background:#aab}
#card img{width:100%;height:158px;object-fit:contain;background:#f2f3f5;border-radius:10px;margin:6px 0;pointer-events:none}
#card b{display:block;font:600 13px/1.25 Unbounded,sans-serif}
h1{font:600 clamp(32px,9vw,76px)/1.08 Unbounded,sans-serif;padding:0 16px}
.wrap{max-width:1152px;margin:0 auto}
.hero-row,.bio-row{display:flex;flex-direction:column}
.id-slot{order:1;display:flex;flex-direction:column;align-items:center}
.name-slot{order:2}
.photo-slot{order:1;display:flex;flex-direction:column;align-items:center}
.tag-slot{order:2;margin-top:32px;padding:0 24px}
#tag{font:600 clamp(20px,5.2vw,28px)/1.35 Unbounded,sans-serif;max-width:520px;margin:0 auto;color:#f4f6ffe6}
#photo{--r:0px;--x:50%;--y:45%;position:relative;width:min(66vw,250px);aspect-ratio:3/4;margin:24px auto 10px;border-radius:18px;overflow:hidden;cursor:crosshair;touch-action:none}
@media(min-width:768px){
  .wrap{padding:0 32px}
  #top{height:680px}
  #strap{stroke-width:24}text{font-size:10px;letter-spacing:2px}
  #card{width:240px;height:356px;border-radius:18px;padding:16px}
  #card:before{top:-10px;left:104px;width:32px;height:18px}
  #card img{height:208px;margin:8px 0}
  #card b{font-size:15px}
  .hero-row{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,420px);align-items:center;gap:32px}
  .name-slot{order:1;text-align:left;padding-top:32px}
  .name-slot h1{padding:0;font-size:clamp(38px,5vw,66px)}
  .id-slot{order:2}
  .bio-row{margin-top:40px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:48px}
  #photo{margin-top:0;width:100%;max-width:440px;border-radius:24px}
  .tag-slot{margin-top:0;padding:0;text-align:left}
  #tag{margin:0;font-size:clamp(24px,2.7vw,36px);border-left:2px solid color-mix(in srgb,var(--a) 70%,transparent);padding-left:28px}
}
#photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#photo .top{-webkit-mask:radial-gradient(circle var(--r) at var(--x) var(--y),#000 98%,#0000);mask:radial-gradient(circle var(--r) at var(--x) var(--y),#000 98%,#0000)}
#ring{position:absolute;width:calc(var(--r)*2);height:calc(var(--r)*2);left:calc(var(--x) - var(--r));top:calc(var(--y) - var(--r));border:2px solid var(--a);border-radius:50%;box-shadow:0 0 18px var(--a);pointer-events:none}
nav{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;max-width:640px;margin:48px auto;padding:0 16px}
nav a{width:104px;padding:16px 4px 10px;border-radius:26px;background:#171a27;color:inherit;text-decoration:none;font-size:13px;cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s;border:1px solid #ffffff14;-webkit-tap-highlight-color:transparent;user-select:none}
nav svg{display:block;width:32px;height:32px;fill:var(--c);margin:0 auto 8px}
nav a:hover,nav a:focus-visible,nav a:active,nav a.is-lit{transform:translateY(-6px) rotate(-4deg);box-shadow:0 0 28px var(--c);border-color:var(--c)}
#msg{min-height:48px;opacity:.7;padding-bottom:24px}
.r-glow{color:var(--a);text-shadow:0 0 12px var(--a),0 0 28px color-mix(in srgb,var(--a) 75%,transparent)}
</style></head><body>
<main class="wrap">
<section class="hero-row">
<div class="id-slot">
<section id="top" style="width:100%">
<svg class="rope"><path id="strap"/><text dy="3"><textPath href="#strap" id="tp"></textPath></text></svg>
<div id="card"><img src="${safe(idSrc)}" alt="ID photo" draggable="false"><b data-name></b><span id="title"></span></div>
</section>
</div>
<div class="name-slot"><h1 data-name></h1></div>
</section>
<section class="bio-row">
<div class="photo-slot">
<div id="photo"><img src="${safe(normalSrc)}" alt="Me sitting by the water"><img class="top" src="${safe(heroSrc)}" alt=""><i id="ring"></i></div>
<p>Hover or drag on the photo</p>
</div>
<div class="tag-slot"><p id="tag"></p></div>
</section>
<nav>
${navLinksHtml}
</nav><p id="msg"></p>
</main>
<script>
// ===== EDIT YOUR DETAILS HERE =====
const ME={name:"${safe(params.name)}",title:"${safe(params.title)}",tagline:"${safe(params.tagline)}",
links:{Facebook:"${safe(params.links?.Facebook || '')}",Instagram:"${safe(params.links?.Instagram || '')}",Snapchat:"${safe(params.links?.Snapchat || '')}",TikTok:"${safe(params.links?.TikTok || '')}",Discord:"${safe(params.links?.Discord || '')}",Telegram:"${safe(params.links?.Telegram || '')}","Chess.com":"${safe(params.links?.['Chess.com'] || '')}",YouTube:"${safe(params.links?.YouTube || '')}",Reddit:"${safe(params.links?.Reddit || '')}",X:"${safe(params.links?.X || '')}",WhatsApp:"${safe(params.links?.WhatsApp || '')}"}};
// ==================================
const $=s=>document.querySelector(s);
document.title=ME.name;document.querySelectorAll('[data-name]').forEach(e=>{if(e.tagName==='H1'){e.innerHTML=ME.name.replace(/r/gi,m=>'<span class="r-glow">'+m+'</span>')}else{e.textContent=ME.name}});
$('#title').textContent=ME.title;$('#title').style.display=ME.title?'':'none';$('#tag').textContent=ME.tagline;$('#tp').textContent=(ME.title?ME.title+' • '+ME.name+' • ':ME.name+' • ').toUpperCase().repeat(6);
let litT=0,redT=0,abuf=null,asrc=null;const sUrl='/assets/aistudio/fhahahahah_36d36094.mp3',sfx=new Audio(sUrl);sfx.preload='auto';sfx.volume=0.3;sfx.load();const AC=window.AudioContext||window.webkitAudioContext,actx=AC?new AC():null;if(actx){fetch(sUrl).then(r=>r.arrayBuffer()).then(b=>actx.decodeAudioData(b)).then(d=>{abuf=d}).catch(()=>{});const ul=()=>{if(actx.state==='suspended')actx.resume().catch(()=>{})};addEventListener('pointerdown',ul,{passive:true,capture:true});addEventListener('touchstart',ul,{passive:true,capture:true});}const playSfx=()=>{if(actx&&abuf){try{if(actx.state==='suspended')actx.resume().catch(()=>{});if(asrc){try{asrc.stop()}catch{}}const s=actx.createBufferSource(),g=actx.createGain();s.buffer=abuf;g.gain.value=0.3;s.connect(g);g.connect(actx.destination);s.start(0);asrc=s;return}catch{}}try{sfx.currentTime=0;sfx.play().catch(()=>{})}catch{}};
document.querySelectorAll('nav a').forEach(a=>{const u=ME.links[a.dataset.app],lit=()=>{clearTimeout(litT);document.querySelectorAll('nav a.is-lit').forEach(x=>x.classList.remove('is-lit'));a.classList.add('is-lit');litT=setTimeout(()=>a.classList.remove('is-lit'),650)};a.addEventListener('pointerdown',()=>{clearTimeout(litT);document.querySelectorAll('nav a.is-lit').forEach(x=>x.classList.remove('is-lit'));a.classList.add('is-lit')});a.addEventListener('pointerup',lit);a.addEventListener('pointercancel',lit);if(u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.onclick=e=>{playSfx();if(innerWidth<768||matchMedia('(hover:none) and (pointer:coarse)').matches){e.preventDefault();clearTimeout(litT);clearTimeout(redT);document.querySelectorAll('nav a.is-lit').forEach(x=>x.classList.remove('is-lit'));a.classList.add('is-lit');$('#msg').textContent='Opening '+a.dataset.app+'...';redT=setTimeout(()=>{a.classList.remove('is-lit');let f=false;try{f=self!==top}catch{f=true}if(f){const k=document.createElement('a');k.href=u;k.target='_blank';k.rel='noopener noreferrer';document.body.appendChild(k);k.click();k.remove()}else{location.assign(u)}},1000)}}}else{a.tabIndex=0;a.onclick=()=>{playSfx();lit();$('#msg').textContent=a.dataset.app+' link coming soon'}}});

// hanging card (smooth drop-in from top + fixed-timestep interpolated pendulum)
const top_=$('#top'),card=$('#card'),N=12,STEP=1000/60,DROP=900,START_Y=-440,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let L=innerWidth<768?13:17,ax=top_.clientWidth/2,ay=still?0:START_Y,elapsed=still?DROP:0,p=[],pp=[],drag=null,run=false,rest=0,last=performance.now(),acc=0,ang=still?0:.22,pang=ang,angV=0,svx=0,psvx=0;
const normA=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
const pathD=pts=>{let d='M'+pts[0].x.toFixed(2)+' '+pts[0].y.toFixed(2);for(let i=1;i<pts.length-1;i++){d+=' Q'+pts[i].x.toFixed(2)+' '+pts[i].y.toFixed(2)+' '+((pts[i].x+pts[i+1].x)*.5).toFixed(2)+' '+((pts[i].y+pts[i+1].y)*.5).toFixed(2)}return d+' L'+pts[N].x.toFixed(2)+' '+pts[N].y.toFixed(2)};
for(let i=0;i<=N;i++){const x=ax+Math.sin(ang)*i*L,y=ay+Math.cos(ang)*i*L;p.push({x,y,px:x,py:y});pp.push({x,y})}
function draw(al){const ip=p.map((q,i)=>({x:pp[i].x+(q.x-pp[i].x)*al,y:pp[i].y+(q.y-pp[i].y)*al})),a=ip[N],g=pang+normA(ang-pang)*al,hw=(card.offsetWidth||240)*.5;
$('#strap').setAttribute('d',pathD(ip));card.style.transform=\`translate3d(\${(a.x-hw).toFixed(2)}px,\${a.y.toFixed(2)}px,0) rotate(\${g.toFixed(4)}rad)\`}
function step(){for(let i=0;i<=N;i++){pp[i].x=p[i].x;pp[i].y=p[i].y}pang=ang;
if(elapsed<DROP){elapsed=Math.min(DROP,elapsed+STEP);const t=elapsed/DROP,ny=START_Y*Math.pow(1-t,4),dy=ny-ay;ay=ny;for(let i=0;i<=N;i++){p[i].y+=dy;p[i].py+=dy}}
let move=0;for(let i=1;i<=N;i++){const q=p[i];if(drag&&i==N)continue;let vx=(q.x-q.px)*.986,vy=(q.y-q.py)*.986;const s=Math.hypot(vx,vy);if(s>18){vx*=18/s;vy*=18/s}q.px=q.x;q.py=q.y;q.x+=vx;q.y+=vy+.56;move=Math.max(move,s)}
for(let k=0;k<28;k++){for(let i=0;i<N;i++){const a=p[i],b=p[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<=L||!d)continue;const f=(d-L)/d,fa=i==0?0:(drag&&i+1==N?1:.5),fb=1-fa;a.x+=dx*f*fa;a.y+=dy*f*fa;if(!(drag&&i+1==N)){b.x-=dx*f*fb;b.y-=dy*f*fb}}}
const tip=p[N],up=p[N-2],ra=Math.atan2(up.x-tip.x,tip.y-up.y),rvx=tip.x-tip.px;svx+=(rvx-svx)*.25;const ax2=svx-psvx;psvx=svx;const ad=normA(ra-ang);angV=(angV+ad*.16-ax2*.01)*.91;ang=normA(ang+angV);
rest=elapsed>=DROP&&move<.03&&Math.abs(angV)+Math.abs(ad)<.015&&!drag?rest+1:0}
function loop(now){const fm=Math.min(50,Math.max(0,now-last));last=now;acc+=fm;let st=0;while(acc>=STEP&&st<3){step();acc-=STEP;st++}draw(Math.min(1,acc/STEP));if(rest<60)requestAnimationFrame(loop);else{draw(1);run=false}}
function wake(){rest=0;if(!run){run=true;last=performance.now();acc=0;requestAnimationFrame(loop)}}
const to=e=>{const r=top_.getBoundingClientRect(),q=p[N];q.px=q.x;q.py=q.y;q.x=e.clientX-r.left-drag.x;q.y=e.clientY-r.top-drag.y};
card.onpointerdown=e=>{const r=top_.getBoundingClientRect();drag={x:e.clientX-r.left-p[N].x,y:e.clientY-r.top-p[N].y};card.setPointerCapture(e.pointerId);wake()};
card.onpointermove=e=>{if(drag)to(e)};
card.onpointerup=card.onpointercancel=()=>{if(!drag)return;const q=p[N];q.px=q.x-(q.x-q.px)*.5;q.py=q.y-(q.y-q.py)*.5;drag=null;wake()};
addEventListener('resize',()=>{L=innerWidth<768?13:17;ax=top_.clientWidth/2;p[0].x=p[0].px=pp[0].x=ax;p[0].y=p[0].py=pp[0].y=ay;wake()});
draw(1);if(!still)wake();

// hero reveal
const ph=$('#photo');let t={x:0,y:0,r:0},c={x:0,y:0,r:0},on=false;
function loop(){for(const k in c)c[k]+=(t[k]-c[k])*.18;ph.style.setProperty('--x',c.x+'px');ph.style.setProperty('--y',c.y+'px');ph.style.setProperty('--r',Math.max(0,c.r)+'px');$('#ring').style.opacity=c.r>2?1:0;
if(Math.abs(t.r-c.r)+Math.abs(t.x-c.x)+Math.abs(t.y-c.y)>.5)requestAnimationFrame(loop);else on=false}
function aim(e,k){const r=ph.getBoundingClientRect();t={x:e.clientX-r.left,y:e.clientY-r.top,r:r.width*k};if(c.r<1){c.x=t.x;c.y=t.y}if(!on){on=true;loop()}}
ph.onpointermove=e=>aim(e,e.buttons?.32:.2);ph.onpointerdown=e=>aim(e,.32);
ph.onpointerleave=ph.onpointercancel=()=>{t.r=0;if(!on){on=true;loop()}};
</script></body></html>`;
}
