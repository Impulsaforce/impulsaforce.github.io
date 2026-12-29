const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,STATIC=location.search.includes('static')||RM;const $=id=>document.getElementById(id);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);count(e.target)}}),{threshold:0,rootMargin:'0px 0px -6% 0px'});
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
let tk=false;addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;onScroll()})}},{passive:true});onScroll();
const hd=document.getElementById('hd'),tt=document.getElementById('totop');
addEventListener('scroll',()=>{hd.classList.toggle('sh',scrollY>60);tt.classList.toggle('on',scrollY>800)},{passive:true});

if($('bgv')){const vs=[...document.querySelectorAll('#bgv video')],cb=[...document.querySelectorAll('#ctrl button:not(.pz)')],pz=document.getElementById('pz');let vi=0,vt,paused=RM;
function showV(i){vi=i;vs.forEach((v,k)=>{if(k==i){if(!v.src)v.src=v.dataset.src;v.currentTime=0;if(!paused)v.play().catch(()=>{});v.classList.add('on')}else{v.classList.remove('on');setTimeout(()=>v.pause(),1500)}});cb.forEach((b,k)=>b.classList.toggle('on',k==i));clearTimeout(vt);if(!STATIC&&!paused)vt=setTimeout(()=>showV((vi+1)%vs.length),8000)}
cb.forEach((b,i)=>b.addEventListener('click',()=>showV(i)));
function setP(x){paused=x;pz.setAttribute('aria-pressed',x);pz.setAttribute('aria-label',x?'Reproducir vídeo':'Pausar vídeo');pz.classList.toggle('off',x);const v=vs[vi];if(x){v.pause();clearTimeout(vt)}else{v.play().catch(()=>{});showV(vi)}}
pz.addEventListener('click',()=>setP(!paused));if(RM){vs[0].removeAttribute('autoplay');vs[0].pause();setP(true)}showV(0);}

document.querySelectorAll('canvas.net').forEach(cv=>{const ctx=cv.getContext('2d'),N=Math.round(+(cv.dataset.n||80)*.45);let W,H,P=[],vis=true;
 function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}size();addEventListener('resize',()=>{size();if(RM)draw()});
 for(let i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,r:Math.random()*1.1+.5});
 function draw(){ctx.clearRect(0,0,W,H);for(let i=0;i<N;i++){const a=P[i];for(let j=i+1;j<N;j++){const b=P[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<22500){ctx.strokeStyle=`rgba(232,220,196,${(1-d/22500)*.18})`;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
  ctx.fillStyle='rgba(232,220,196,.45)';ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,7);ctx.fill()}}
 if(RM){draw();return}
 new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(cv);
 (function loop(){requestAnimationFrame(loop);if(!vis||document.hidden)return;for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}draw()})()});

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
 for(const [who,t] of DEMOS[i].c){if(my!==token)return;if(who=='a'&&!STATIC){const ty=document.createElement('div');ty.className='m a typing show';ty.innerHTML='<i></i><i></i><i></i>';box.append(ty);await wait(650);ty.remove();if(my!==token)return}
  const m=document.createElement('div');m.className='m '+(who=='s'?'sys':who);m.innerHTML=t;box.append(m);await wait(30);m.classList.add('show');await wait(STATIC?0:850)}
 if(STATIC)return;await wait(2600);if(my===token&&auto)play((i+1)%DEMOS.length)}
ub.forEach((b,i)=>b.addEventListener('click',()=>{auto=false;play(i)}));
if(STATIC)play(0);else{let s=false;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!s){s=true;play(0)}},{threshold:.3}).observe(box)}
}

const hdr=$('hd'),bur=document.querySelector('.burger');
if(bur){bur.addEventListener('click',()=>{const o=hdr.classList.toggle('open');bur.setAttribute('aria-expanded',o)});hdr.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>hdr.classList.remove('open')))}
const navA=[...document.querySelectorAll('.menu a')],secs=['servicios','sectores','nosotros','contacto'].map(i=>$(i)).filter(Boolean).sort((a,b)=>a.compareDocumentPosition(b)&2?1:-1);
if(secs.length){const spy=()=>{let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});navA.forEach(a=>a.classList.toggle('on',cur?a.getAttribute('href')=='/#'+cur:a.getAttribute('href')=='/'))};let st=false;addEventListener('scroll',()=>{if(!st){st=true;requestAnimationFrame(()=>{st=false;spy()})}},{passive:true});spy()}
const mc=$('mcta'),hero=$('hero'),cto=$('contacto');
if(mc&&hero){const upd=()=>{const past=hero.getBoundingClientRect().bottom<0,near=cto&&cto.getBoundingClientRect().top<innerHeight;mc.classList.toggle('on',past&&!near)};let ut=false;addEventListener('scroll',()=>{if(!ut){ut=true;requestAnimationFrame(()=>{ut=false;upd()})}},{passive:true});upd()}else if(mc)mc.remove();
const ctS=$('contacto');
function toCt(smooth){const hh=($('hd')||{offsetHeight:0}).offsetHeight,box=ctS.querySelector('.w')||ctS,r=box.getBoundingClientRect(),vh=innerHeight-hh;let y=scrollY+r.top-hh-Math.max(16,(vh-r.height)/2);scrollTo({top:Math.max(0,y),behavior:smooth&&!RM?'smooth':'auto'})}
if(ctS){document.querySelectorAll('a[href$="#contacto"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toCt(true);history.replaceState(null,'','#contacto')}));if(location.hash=='#contacto')addEventListener('load',()=>setTimeout(()=>toCt(false),60))}
const toc=document.querySelectorAll('.legal-toc a');
if(toc.length){const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)toc.forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});document.querySelectorAll('.legal-doc section[id]').forEach(s=>sio.observe(s))}
const cf=$('cform');
if(cf){const st=$('ct-st'),okb=$('f-ok'),oke=cf.querySelector('.ok-err'),btn=cf.querySelector('button[type=submit]'),need=$('f-need'),nm=$('f-name'),back=$('ct-back'),pn=$('ct-pn'),chip=$('ct-chip'),bar=cf.querySelector('.ct-bar i'),lis=document.querySelectorAll('.ct-steps li'),steps=cf.querySelectorAll('.ct-step');
 const ct=$('f-contact'),ctMsg=ct.closest('.fld').querySelector('small'),emOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),telOk=v=>/^\+?[\d\s().-]+$/.test(v)&&v.replace(/\D/g,'').length>=9&&v.replace(/\D/g,'').length<=15;
 const kind=v=>v.includes('@')||/[a-z]/i.test(v)?'email':'tel';
 const chk=el=>{const f=el.closest('.fld');if(!f)return true;const v=el.value.trim();let good=!el.required||!!v;
  if(el===ct){if(!v){good=false;ctMsg.textContent='Déjanos un email o un teléfono para responderte.'}else if(kind(v)=='email'){good=emOk(v);ctMsg.textContent='Revisa el email: parece que le falta algo (ej. nombre@empresa.com).'}else{good=telOk(v);ctMsg.textContent='Revisa el teléfono: debe tener al menos 9 cifras.'}}
  f.classList.toggle('bad',!good);return good};
 let cur=1,top=0;
 const ev=n=>{if(n>top){top=n;window.ifEv&&ifEv('formulario_paso',{paso:n,servicio:need.value||''})}};
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){ev(1);io.disconnect()}},{threshold:.4});io.observe(cf)}
 const go=(n,focus=true)=>{if(n===cur)return;cf.classList.toggle('bk',n<cur);cur=n;
  steps.forEach(s=>{s.classList.remove('on');if(+s.dataset.s===n){void s.offsetWidth;s.classList.add('on')}});
  ev(n);pn.textContent='Paso '+n+' de 3';back.hidden=n===1;bar.style.width=[12,50,85][n-1]+'%';
  lis.forEach((l,i)=>{l.classList.toggle('on',i===n-1);l.classList.toggle('done',i<n-1)});
  const r=cf.getBoundingClientRect();if(r.top<0)window.scrollBy({top:r.top-90,behavior:'smooth'});
  if(focus){const inp=cf.querySelector('.ct-step.on input');if(inp)setTimeout(()=>inp.focus({preventScroll:true}),380)}};
 const pick=(v,from)=>{need.value=v;const o=[...cf.querySelectorAll('.ct-opt')].find(x=>x.dataset.o===v);cf.querySelectorAll('.ct-opt').forEach(x=>x.classList.toggle('sel',x===o));
  chip.hidden=!!o;if(!o)chip.querySelector('b').textContent=v;
  if(from)setTimeout(()=>go(2),360);else{cur=0;go(2,false)}};
 cf.querySelectorAll('.ct-opt').forEach(o=>o.addEventListener('click',()=>pick(o.dataset.o,true)));
 back.addEventListener('click',()=>go(cur-1));
 chip.querySelector('[data-go]').addEventListener('click',()=>go(1));
 cf.querySelector('.ct-next').addEventListener('click',()=>{if(chk(nm))go(3);else nm.focus()});
 nm.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(chk(nm))go(3)}});
 $('f-company').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(chk(nm))go(3);else nm.focus()}});
 ct.addEventListener('input',()=>{const k=kind(ct.value.trim());ct.inputMode=k=='email'?'email':'text';ct.autocomplete=k=='email'?'email':'tel'});
 cf.querySelectorAll('input').forEach(el=>el.addEventListener('input',()=>{if(el.closest('.fld.bad'))chk(el);if(el===okb)oke.classList.toggle('on',!okb.checked)}));
 document.querySelectorAll('[data-need]').forEach(a=>a.addEventListener('click',()=>pick(a.dataset.need,false)));
 cf.addEventListener('submit',async e=>{e.preventDefault();st.textContent='';st.className='ct-st';
  if(!need.value){go(1);return}
  if(!chk(nm)){go(2);return}
  let good=chk(ct),first=good?null:ct;
  if(!okb.checked){oke.classList.add('on');good=false;first=first||okb}
  if(!good){first.focus();return}
  if(cf.botcheck.checked)return;
  const key=cf.dataset.key;
  if(!key){st.textContent='El envío se activará en cuanto conectemos el correo de Impulsaforce.';st.classList.add('warn');return}
  btn.disabled=true;btn.classList.add('load');
  try{const d=Object.fromEntries(new FormData(cf));delete d.botcheck;const cv=(d.contacto||'').trim();if(kind(cv)=='email')d.email=cv;else d.telefono=cv;delete d.contacto;
   const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,access_key:key,subject:'Nueva solicitud desde la web: '+(d.necesidad||''),from_name:'Web de Impulsaforce',replyto:d.email||undefined})});
   const j=await r.json();if(!j.success)throw 0;window.ifEv&&ifEv('generate_lead',{servicio:d.necesidad||''});
   const n=(d.nombre||'').trim().split(/\s+/)[0];$('ct-nm').textContent=n?', '+n:'';cf.classList.add('sent');lis.forEach(l=>{l.classList.remove('on');l.classList.add('done')});cf.reset()}
  catch(_){st.textContent='No hemos podido enviarlo. Inténtalo de nuevo en unos minutos.';st.classList.add('err')}
  finally{btn.disabled=false;btn.classList.remove('load')}})}

const GA='G-5SGG0S3TE2',GTM='GTM-5DNKPM69',CK='if-cookies',SECN={hd:'cabecera',top:'barra superior',ft:'pie',mcta:'barra móvil'};
let gaOn=false,ckBox=null,ck=null;try{ck=localStorage.getItem(CK)}catch(_){}
function gaLoad(){if(gaOn||!(GA||GTM)||(location.hostname!='impulsaforce.github.io'&&!location.search.includes('gatest')))return;gaOn=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());const add=u=>{const s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s)};if(GTM){dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});add('https://www.googletagmanager.com/gtm.js?id='+GTM)}else{gtag('config',GA);add('https://www.googletagmanager.com/gtag/js?id='+GA)}}
window.ifEv=(n,p)=>{if(!gaOn)return;if(GTM)dataLayer.push(Object.assign({event:n},p||{}));else gtag('event',n,p||{})};
function ckSet(v){const was=ck;ck=v;try{localStorage.setItem(CK,v)}catch(_){}if(ckBox)ckBox.classList.remove('on');if(v=='si')gaLoad();else if(was=='si'){const h=location.hostname;document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(k=>/^_ga/.test(k)).forEach(k=>['',';domain='+h,';domain=.'+h].forEach(d=>document.cookie=k+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d));location.reload()}}
function ckShow(){if(!ckBox){ckBox=document.createElement('div');ckBox.className='ck';ckBox.setAttribute('role','dialog');ckBox.setAttribute('aria-label','Cookies');ckBox.innerHTML='<p><b>Esta web usa cookies</b>Usamos cookies propias y de terceros para analizar cómo se usa la web y mejorar tu experiencia. Puedes aceptarlas o rechazarlas. <a href="/cookies/">Más información</a></p><div><button type="button" class="btn" data-ck="no">Rechazar</button><button type="button" class="btn b-gold" data-ck="si">Aceptar</button></div>';ckBox.addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(b)ckSet(b.dataset.ck)});document.body.appendChild(ckBox)}requestAnimationFrame(()=>requestAnimationFrame(()=>ckBox.classList.add('on')))}
if(ck=='si'){window.requestIdleCallback?requestIdleCallback(gaLoad,{timeout:3000}):setTimeout(gaLoad,1500)}else if(!ck&&!location.search.includes('static'))setTimeout(ckShow,1200);
document.querySelectorAll('[data-ck-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();ckShow()}));
document.addEventListener('click',e=>{if(!gaOn)return;const el=e.target.closest('a,button,summary');if(!el||el.closest('.ck'))return;let t=(el.dataset.ev||el.getAttribute('aria-label')||el.textContent||'').replace(/\s+/g,' ').trim().slice(0,80);const hd=el.querySelector('h2,h3,h4,strong');if(hd)t=hd.textContent.replace(/\s+/g,' ').trim();const s=el.closest('section[id],header,footer,.mcta,.top');const k=s?(s.id||s.className.split(' ')[0]):'';const sc=SECN[k]||k||'otros';ifEv('clic_boton',{boton:t,seccion:sc,clave:sc+' · '+t,destino:el.getAttribute('href')||''})},true);

(()=>{if(!('IntersectionObserver' in window))return;const rm=matchMedia('(prefers-reduced-motion:reduce)');document.querySelectorAll('#servicios .cards,#sectores .secs').forEach(c=>{const items=[...c.children],n=items.length,pad=k=>String(k).padStart(2,'0');c.classList.add('car');const nav=document.createElement('div');nav.className='cnav';nav.innerHTML='<span class="cnum"><b>01</b> / '+pad(n)+'</span><span class="cbar"><i></i></span><button type="button" class="cbtn" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" class="cbtn" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>';c.after(nav);const b=nav.querySelector('b'),bar=nav.querySelector('.cbar i'),[pv,nx]=nav.querySelectorAll('button');let cur=-1;const set=i=>{if(i===cur)return;cur=i;items.forEach((e,k)=>e.classList.toggle('cur',k===i));b.textContent=pad(i+1);bar.style.transform='scaleX('+(i+1)/n+')';pv.disabled=i===0;nx.disabled=i===n-1};const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)set(items.indexOf(e.target))}),{root:c,threshold:.75});items.forEach(e=>io.observe(e));new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){items.forEach(e=>e.classList.add('in'));o.disconnect()}},{threshold:.15}).observe(c);const go=d=>{const t=items[Math.max(0,Math.min(n-1,cur+d))];c.scrollTo({left:t.offsetLeft-(c.clientWidth-t.offsetWidth)/2,behavior:rm.matches?'auto':'smooth'})};pv.addEventListener('click',()=>go(-1));nx.addEventListener('click',()=>go(1));set(0)})})();
addEventListener('load',()=>setTimeout(()=>document.querySelectorAll('video[data-poster]').forEach(v=>{v.poster=v.dataset.poster}),1200));

(()=>{const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(fine&&!calm){
  document.querySelectorAll(".sc").forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--sx',e.clientX-r.left+'px');c.style.setProperty('--sy',e.clientY-r.top+'px')}));
  document.querySelectorAll(".sc").forEach(c=>c.addEventListener('pointerleave',()=>{c.style.removeProperty('--sx');c.style.removeProperty('--sy')}));
  document.querySelectorAll('.hero .btn,.hd .btn,.ct-form button[type=submit],.faq-h .btn').forEach(b=>{const M=10;
   b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.translate=(x*M*2).toFixed(1)+'px '+(y*M).toFixed(1)+'px'});
   b.addEventListener('pointerleave',()=>{b.style.translate=''})})}
 const menu=document.querySelector('.menu'),bur=document.querySelector('.burger');if(!menu)return;
 const links=[...menu.querySelectorAll('a')],ind=document.createElement('span');ind.className='mind';ind.setAttribute('aria-hidden','true');menu.appendChild(ind);menu.classList.add('mi-on');
 const desk=()=>!bur||getComputedStyle(bur).display==='none';
 const to=a=>{if(!a||!desk()){ind.style.opacity=0;return}const m=menu.getBoundingClientRect(),r=a.getBoundingClientRect();ind.style.width=r.width+'px';ind.style.transform='translateX('+(r.left-m.left)+'px)';ind.style.opacity=1};
 const home=()=>to(links.find(a=>a.classList.contains('on')));
 links.forEach(a=>{a.addEventListener('pointerenter',()=>to(a));new MutationObserver(home).observe(a,{attributes:true,attributeFilter:['class']})});
 menu.addEventListener('pointerleave',home);addEventListener('resize',home);document.fonts&&document.fonts.ready.then(home);setTimeout(home,300)})();
;(()=>{const h=document.getElementById('hd');if(h)h.classList.toggle('sh',scrollY>60)})();
