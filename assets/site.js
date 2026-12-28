const STATIC=location.search.includes('static');const $=id=>document.getElementById(id);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);count(e.target)}}),{threshold:.12});
document.querySelectorAll('[data-r]').forEach(el=>STATIC?el.classList.add('in'):io.observe(el));
function count(el){el.querySelectorAll('[data-count]').forEach(b=>{const t=+b.dataset.count,s=b.dataset.suf||'';const t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/1700),e=1-Math.pow(1-p,3);b.textContent=Math.round(t*e)+s;if(p<1)requestAnimationFrame(f)})(t0)})}

/* títulos palabra a palabra */
function splitEl(el){let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='wd';const x=document.createElement('span');x.textContent=t;x.style.setProperty('--i',i++);w.append(x);f.append(w)});c.replaceWith(f)}else walk(c)})};walk(el);el.classList.add('split')}
document.querySelectorAll('h1[data-r],h2[data-r],.cta h2').forEach(h=>{splitEl(h);h.removeAttribute('data-r');h.style.opacity=1;if(h.closest('.hero'))h.style.setProperty('--base','250ms');STATIC?h.classList.add('in'):io.observe(h)});
document.querySelectorAll('.chk li').forEach((l,i)=>l.style.setProperty('--i',i));
document.querySelectorAll('[data-c]:not(.clip),.tag').forEach(el=>STATIC?el.classList.add('in'):io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){[...e.target.querySelectorAll(':scope>.clip')].forEach((c,i)=>{c.style.transitionDelay=c.querySelector('img').style.transitionDelay=(i%3)*120+'ms';c.classList.add('in')});cio.unobserve(e.target)}}),{threshold:.15});
new Set([...document.querySelectorAll('.clip')].map(c=>c.parentElement)).forEach(p=>STATIC?p.querySelectorAll(':scope>.clip').forEach(c=>c.classList.add('in')):cio.observe(p));
/* barra de progreso y parallax */
const prog=document.getElementById('prog'),kpI=document.querySelector('.kp>img'),whyI=document.querySelector('.why .im img');
function onScroll(){const h=document.documentElement.scrollHeight-innerHeight;if(prog)prog.style.transform=`scaleX(${h>0?scrollY/h:0})`;
 [[kpI,.18],[whyI,.12]].forEach(([im,k])=>{if(!im)return;const r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;im.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-k}px)`})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* inclinación suave de tarjetas */
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.sc').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`translateY(-8px) rotateX(${-y*6}deg) rotateY(${x*6}deg)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
/* botones magnéticos */
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.b-gold,.play').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.25}px`});b.addEventListener('mouseleave',()=>b.style.translate='')});

const hd=document.getElementById('hd'),tt=document.getElementById('totop');
addEventListener('scroll',()=>{hd.classList.toggle('sh',scrollY>60);tt.classList.toggle('on',scrollY>800)},{passive:true});

if($('bgv')){const vs=[...document.querySelectorAll('#bgv video')],cb=[...document.querySelectorAll('#ctrl button')];let vi=0,vt;
function showV(i){vi=i;vs.forEach((v,k)=>{if(k==i){if(!v.src)v.src=v.dataset.src;v.currentTime=0;v.play().catch(()=>{});v.classList.add('on')}else{v.classList.remove('on');setTimeout(()=>v.pause(),1500)}});cb.forEach((b,k)=>b.classList.toggle('on',k==i));clearTimeout(vt);if(!STATIC)vt=setTimeout(()=>showV((vi+1)%vs.length),8000)}
cb.forEach((b,i)=>b.addEventListener('click',()=>showV(i)));showV(0);}

document.querySelectorAll('canvas.net').forEach(cv=>{const ctx=cv.getContext('2d'),N=+(cv.dataset.n||80);let W,H,P=[],mx=-999,my=-999,vis=true;
 function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}size();addEventListener('resize',size);
 for(let i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.5+.6});
 cv.parentElement.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
 cv.parentElement.addEventListener('mouseleave',()=>{mx=my=-999});
 new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(cv);
 (function loop(){requestAnimationFrame(loop);if(!vis)return;ctx.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
  for(let i=0;i<N;i++){const a=P[i];for(let j=i+1;j<N;j++){const b=P[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<19600){ctx.strokeStyle=`rgba(166,130,74,${(1-d/19600)*.4})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
  const dm=(a.x-mx)**2+(a.y-my)**2;if(dm<40000){ctx.strokeStyle=`rgba(220,199,160,${(1-dm/40000)*.6})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mx,my);ctx.stroke()}
  ctx.fillStyle='rgba(220,199,160,.85)';ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,7);ctx.fill()}})()});

if($('play')){const mod=document.getElementById('mod'),mv=document.getElementById('mv');
document.getElementById('play').onclick=()=>{if(!mv.src)mv.src=mv.dataset.src;mod.classList.add('on');mv.play().catch(()=>{})};
const close=()=>{mod.classList.remove('on');mv.pause()};document.getElementById('cls').onclick=close;mod.onclick=e=>{if(e.target===mod)close()};addEventListener('keydown',e=>{if(e.key=='Escape')close()});}

if($('msgs')){const DEMOS=[
 {t:'Asistente de tu empresa',c:[['u','Hola, ¿tenéis hueco el jueves por la tarde?'],['a','¡Hola! Sí, el jueves tenemos libre a las 17:00 y a las 18:30. ¿Cuál te reservo?<div class="slots"><span>17:00</span><span>18:30</span></div>'],['u','A las 18:30, por favor.'],['a','Hecho ✓ Te he enviado la confirmación por correo.']]},
 {t:'Tu bandeja de entrada',c:[['s','NUEVO CORREO · Laura Gómez'],['u','«¿Hacéis envíos a Canarias y cuánto tardan?»'],['a','Te dejo la respuesta preparada:<div class="doc">Hola, Laura: sí, enviamos a Canarias en 3-5 días…</div>'],['u','Perfecto, envíala.'],['a','Enviada ✓']]},
 {t:'Tu ayudante de oficina',c:[['s','HA LLEGADO UNA FACTURA'],['a','He leído la factura de tu proveedor:<div class="doc">Factura 2026-114 · vence el 15/01</div>'],['a','La he guardado en tu carpeta de enero y te recordaré pagarla el día 14.'],['u','Genial, gracias.']]},
 {t:'Tu negocio en datos',c:[['u','¿Cómo han ido las ventas este mes?'],['a','Mejor que el mes pasado. Aquí lo tienes:<div class="bars"><i style="height:45%"></i><i style="height:60%"></i><i style="height:52%"></i><i style="height:78%"></i><i style="height:92%"></i></div><small>Últimos 5 meses · este mes en dorado</small>'],['u','¿Qué es lo que más se vende?'],['a','Tu producto estrella sigue siendo el mismo, y los pedidos online han crecido.']]},
 {t:'Tu ayudante de contenido',c:[['u','Escríbeme un post para Instagram sobre la oferta de enero.'],['a','Aquí tienes una propuesta:<div class="doc">✨ Empieza el año con un 20 % menos en…</div>'],['u','Hazlo un poco más cercano.'],['a','Hecho ✓ Te dejo tres versiones para elegir.']]}];
const box=document.getElementById('msgs'),ttl=document.getElementById('ph-t'),ub=[...document.querySelectorAll('#uses button')];let token=0,auto=true;const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function play(i){const my=++token;ub.forEach((b,k)=>b.classList.toggle('on',k==i));ttl.textContent=DEMOS[i].t;box.innerHTML='';
 for(const [who,t] of DEMOS[i].c){if(my!==token)return;if(who=='a'&&!STATIC){const ty=document.createElement('div');ty.className='m a typing show';ty.innerHTML='<i></i><i></i><i></i>';box.append(ty);await wait(1000);ty.remove();if(my!==token)return}
  const m=document.createElement('div');m.className='m '+(who=='s'?'sys':who);m.innerHTML=t;box.append(m);await wait(30);m.classList.add('show');await wait(STATIC?0:1300)}
 if(STATIC)return;await wait(3500);if(my===token&&auto)play((i+1)%DEMOS.length)}
ub.forEach((b,i)=>b.addEventListener('click',()=>{auto=false;play(i)}));
if(STATIC)play(0);else{let s=false;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!s){s=true;play(0)}},{threshold:.3}).observe(box)}
}

const hdr=$('hd'),bur=document.querySelector('.burger');
if(bur){bur.addEventListener('click',()=>{const o=hdr.classList.toggle('open');bur.setAttribute('aria-expanded',o)});hdr.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>hdr.classList.remove('open')))}
const toc=document.querySelectorAll('.legal-toc a');
if(toc.length){const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)toc.forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});document.querySelectorAll('.legal-doc section[id]').forEach(s=>sio.observe(s))}
const cf=$('cform');
if(cf){cf.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>s.classList.toggle('has',!!s.value)));const st=$('ct-st'),okb=$('f-ok'),oke=cf.querySelector('.ok-err'),btn=cf.querySelector('button[type=submit]');
 const chk=el=>{const f=el.closest('.fld');if(!f)return true;const v=el.value.trim();const good=!el.required||(el.type=='email'?/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v):!!v);f.classList.toggle('bad',!good);return good};
 cf.querySelectorAll('input,select,textarea').forEach(el=>el.addEventListener(el.tagName=='SELECT'?'change':'input',()=>{if(el.closest('.fld.bad'))chk(el);if(el===okb)oke.classList.toggle('on',!okb.checked)}));
 cf.addEventListener('submit',async e=>{e.preventDefault();st.textContent='';st.className='ct-st';
  let good=true,first=null;cf.querySelectorAll('.fld [required]').forEach(el=>{if(!chk(el)){good=false;first=first||el}});
  if(!okb.checked){oke.classList.add('on');good=false;first=first||okb}
  if(!good){first.focus();return}
  if(cf.botcheck.checked)return;
  const key=cf.dataset.key;
  if(!key){st.textContent='El envío se activará en cuanto conectemos el correo de Impulsaforce.';st.classList.add('warn');return}
  btn.disabled=true;btn.classList.add('load');
  try{const d=Object.fromEntries(new FormData(cf));delete d.botcheck;
   const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,access_key:key,subject:'Nueva solicitud desde la web: '+(d.necesidad||''),from_name:'Web de Impulsaforce',replyto:d.email})});
   const j=await r.json();if(!j.success)throw 0;cf.classList.add('sent');cf.reset();cf.querySelectorAll('select').forEach(s=>s.classList.remove('has'))}
  catch(_){st.textContent='No hemos podido enviarlo. Inténtalo de nuevo en unos minutos.';st.classList.add('err')}
  finally{btn.disabled=false;btn.classList.remove('load')}})}
