{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const belt = document.getElementById('belt');
  if (belt) belt.innerHTML += belt.innerHTML;
  const reel = document.getElementById('reel');
  if (reel) reel.innerHTML += reel.innerHTML.replaceAll('<img ', '<img aria-hidden="true" ');
  const glide = (el) => {
    let frame = 0;
    const to = (target) => {
      cancelAnimationFrame(frame);
      const step = () => {
        const a = el.getAnimations()[0];
        if (!a) return;
        const next = a.playbackRate + (target - a.playbackRate) * 0.1;
        const done = Math.abs(target - next) < 0.01;
        a.playbackRate = done ? target : next;
        if (!done) frame = requestAnimationFrame(step);
      };
      step();
    };
    el.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && to(0.15));
    el.addEventListener('pointerleave', () => to(1));
  };
  if (belt) glide(belt);
  if (reel) glide(reel);

  const nav = document.getElementById('nav');
  const progress = document.getElementById('progress');
  let queued = false;
  const onScroll = () => {
    queued = false;
    nav.classList.toggle('solid', scrollY > 30);
    const total = document.documentElement.scrollHeight - innerHeight;
    progress.style.scale = `${total > 0 ? Math.min(scrollY / total, 1) : 0} 1`;
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const drawer = document.getElementById('drawer');
  const burger = document.getElementById('burger');
  const setDrawer = (open) => { drawer.classList.toggle('open', open); drawer.setAttribute('aria-hidden', String(!open)); burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => setDrawer(true));
  document.getElementById('close').addEventListener('click', () => setDrawer(false));
  drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setDrawer(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });

  const tabset = (list, cls) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        panel.hidden = !on;
        panel.classList.toggle('show', false);
        const v = panel.querySelector('video');
        if (v) on && !calm ? v.play().catch(() => {}) : v.pause();
      });
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      void panel.offsetWidth;
      panel.classList.add('show');
    };
    list.addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) { select(t); if (cls === 'tab') t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: calm ? 'auto' : 'smooth' }); } });
    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const t = tabs[(i + d + tabs.length) % tabs.length];
      t.focus();
      select(t);
    });
  };
  const tabsEl = document.getElementById('tabs');
  if (tabsEl) tabset(tabsEl, 'tab');
  const caseEl = document.getElementById('case-list');
  if (caseEl) tabset(caseEl, 'pick');

  const bg = document.getElementById('hero-bg');
  if (bg) {
    const vids = [...bg.querySelectorAll('video')];
    const reelBtns = [];
    let cur = 0;
    const show = (i) => {
      vids.forEach((v, j) => { v.classList.toggle('on', j === i); if (j !== i) { v.pause(); } });
      reelBtns.forEach((b, j) => { b.classList.toggle('on', j === i); b.style.setProperty('--p', j < i ? 1 : 0); b.querySelector('.bar i').style.setProperty('--p', j < i ? 1 : 0); });
      cur = i;
      const v = vids[i];
      v.preload = 'auto';
      v.currentTime = 0;
      if (!calm) v.play().catch(() => {});
      const next = vids[(i + 1) % vids.length];
      next.preload = 'auto';
    };
    vids.forEach((v, i) => {
      v.addEventListener('timeupdate', () => { if (i === cur && v.duration && reelBtns[i]) reelBtns[i].querySelector('.bar i').style.setProperty('--p', v.currentTime / v.duration); });
      v.addEventListener('ended', () => show((i + 1) % vids.length));
    });
    reelBtns.forEach((b, i) => b.addEventListener('click', () => show(i)));
    if (!calm) vids[0].play().catch(() => {});
    new IntersectionObserver(([e]) => { const v = vids[cur]; if (e.isIntersecting && !calm) v.play().catch(() => {}); else v.pause(); }).observe(bg);
  }

  const hf = document.getElementById('hero-form');
  if (hf) {
    const msgL = document.getElementById('h-msg-l');
    const base = msgL.textContent;
    const typeSel = document.getElementById('h-type');
    typeSel.addEventListener('change', () => {
      const opt = typeSel.selectedOptions[0];
      hf.style.setProperty('--hfc', opt.dataset.c);
      hf.querySelectorAll('.hf-more').forEach((m) => {
        const on = m.dataset.for.split(' ').includes(typeSel.value);
        m.classList.toggle('open', on);
        m.inert = !on;
      });
      msgL.textContent = opt.dataset.label || base;
    });
  }

  const CK = 'impulsaforce-consent';
  const readCk = () => { try { const v = JSON.parse(localStorage.getItem(CK)); return v && Date.now() - v.date < 31536000000 ? v : null; } catch { return null; } };
  const ckBox = (cfg) => {
    document.querySelector('.ck')?.remove();
    const cur = readCk() || { analytics: false, marketing: false };
    const el = document.createElement('div');
    el.className = 'ck' + (cfg ? ' cfg' : '');
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-labelledby', 'ck-title');
    el.innerHTML = `<h2 id="ck-title">Cookies</h2>
      <p>Usamos solo lo necesario para que la web funcione. Si lo aceptas, podríamos usar cookies para medir visitas y mejorarla. Más información en la <a href="/cookies/">política de cookies</a>.</p>
      <div class="ck-opts">
        <label class="ck-opt"><span>Necesarias<small>Siempre activas</small></span><span class="ck-sw"><input type="checkbox" checked disabled><span></span></span></label>
        <label class="ck-opt"><span>Analíticas<small>Medir visitas de forma anónima</small></span><span class="ck-sw"><input type="checkbox" data-k="analytics" ${cur.analytics ? 'checked' : ''}><span></span></span></label>
        <label class="ck-opt"><span>Marketing<small>Anuncios y redes sociales</small></span><span class="ck-sw"><input type="checkbox" data-k="marketing" ${cur.marketing ? 'checked' : ''}><span></span></span></label>
      </div>
      <div class="ck-actions"><button type="button" class="ck-reject">Rechazar</button><button type="button" class="ck-accept">Aceptar todas</button><button type="button" class="ck-config">Configurar</button><button type="button" class="ck-save">Guardar mi elección</button></div>`;
    const save = (a, m) => { localStorage.setItem(CK, JSON.stringify({ necessary: true, analytics: a, marketing: m, date: Date.now() })); el.remove(); document.dispatchEvent(new CustomEvent('consent', { detail: readCk() })); };
    el.querySelector('.ck-reject').addEventListener('click', () => save(false, false));
    el.querySelector('.ck-accept').addEventListener('click', () => save(true, true));
    el.querySelector('.ck-config').addEventListener('click', () => el.classList.add('cfg'));
    el.querySelector('.ck-save').addEventListener('click', () => save(el.querySelector('[data-k=analytics]').checked, el.querySelector('[data-k=marketing]').checked));
    document.body.append(el);
  };
  if (!readCk()) ckBox(false);
  document.querySelectorAll('[data-cookie-settings]').forEach((b) => b.addEventListener('click', () => ckBox(true)));

  const sbItems = [...document.querySelectorAll('.sb-item')];
  if (sbItems.length && !calm) {
    const bar = document.querySelector('.steps-bar');
    let ticking = false;
    const paint = () => {
      ticking = false;
      const r = bar.getBoundingClientRect();
      const vh = innerHeight;
      const prog = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.72)));
      sbItems.forEach((el, i) => {
        const local = Math.min(1, Math.max(0, prog * (sbItems.length + 0.6) - i * 1.05));
        const eased = 1 - Math.pow(1 - local, 3);
        el.style.setProperty('--p', eased.toFixed(3));
      });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
    addEventListener('resize', paint);
    paint();
  }

  const phSteps = [...document.querySelectorAll('.ph-step')];
  if (phSteps.length) {
    const phAll = (sel) => [...document.querySelectorAll(sel)];
    const phMedia = phAll('.ph-m'), phIdx = phAll('.ph-idx li'), phCaps = phAll('.ph-cap');
    const phBar = document.querySelector('.ph-bar i');
    let phCur = -1;
    const phSet = (i) => {
      if (i === phCur) return;
      phCur = i;
      [phSteps, phMedia, phIdx, phCaps].forEach((list) => list.forEach((el) => el.classList.toggle('on', +el.dataset.i === i)));
      phMedia.forEach((m) => {
        if (m.tagName !== 'VIDEO') return;
        if (+m.dataset.i === i && !calm && getComputedStyle(m.parentElement).display !== 'none') { m.preload = 'auto'; m.play().catch(() => {}); }
        else m.pause();
      });
      if (phBar) phBar.style.setProperty('--p', (i + 1) / phSteps.length);
    };
    const phIo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) phSet(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
    phSteps.forEach((st) => phIo.observe(st));
    phSet(0);
    if (calm) phSteps.forEach((st) => st.classList.add('on'));
  }

  const phRows = [...document.querySelectorAll('.ph-step')];
  if (phRows.length && !calm) {
    let phTick = false;
    const phPaint = () => {
      phTick = false;
      const vh = innerHeight;
      phRows.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = (vh * 0.92 - r.top) / (r.height + vh * 0.32);
        el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
      });
    };
    addEventListener('scroll', () => { if (!phTick) { phTick = true; requestAnimationFrame(phPaint); } }, { passive: true });
    addEventListener('resize', phPaint);
    phPaint();
  }

  const phr = document.querySelector('.phr');
  if (phr) {
    const tr = phr.querySelector('.phr-track'), cs = [...tr.children], sg = [...phr.querySelectorAll('.phr-seg')];
    const DUR = 5000;
    let cur = -1, timer = null, seen = false, hover = false, manual = false;
    phr.style.setProperty('--dur', DUR + 'ms');
    const left = (i) => cs[i].offsetLeft - cs[0].offsetLeft;
    const mark = (i) => {
      if (i === cur) return; cur = i;
      cs.forEach((c, j) => { c.classList.toggle('on', j === i); const v = c.querySelector('video'); if (v) { if (j === i && seen) v.play().catch(() => {}); else v.pause(); } });
      sg.forEach((s, j) => { s.classList.toggle('on', j === i); s.classList.toggle('done', j < i); const b = s.querySelector('i'); b.style.animation = 'none'; b.offsetWidth; b.style.animation = ''; });
      schedule();
    };
    const go = (i) => { i = (i + cs.length) % cs.length; tr.scrollTo({ left: left(i), behavior: calm ? 'auto' : 'smooth' }); mark(i); };
    const schedule = () => { clearTimeout(timer); if (calm || manual || hover || !seen) return; timer = setTimeout(() => go(cur + 1), DUR); };
    const stop = () => { manual = true; phr.classList.add('manual'); clearTimeout(timer); };
    let st = null;
    tr.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { const x = tr.scrollLeft; let best = 0; cs.forEach((c, j) => { if (Math.abs(left(j) - x) < Math.abs(left(best) - x)) best = j; }); if (tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4 && Math.abs(left(best) - x) > 4) best = cs.length - 1; mark(best); }, 90); }, { passive: true });
    phr.querySelector('.phr-prev').addEventListener('click', () => { stop(); go(cur - 1); });
    phr.querySelector('.phr-next').addEventListener('click', () => { stop(); go(cur + 1); });
    sg.forEach((s, j) => s.addEventListener('click', () => { stop(); go(j); }));
    tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); stop(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(cur - 1); } });
    tr.addEventListener('touchstart', stop, { passive: true });
    tr.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
    let dx = null, sx = 0, moved = false;
    tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; dx = e.clientX; sx = tr.scrollLeft; moved = false; tr.setPointerCapture(e.pointerId); });
    tr.addEventListener('pointermove', (e) => { if (dx === null) return; const d = e.clientX - dx; if (Math.abs(d) > 4) { moved = true; tr.classList.add('drag'); stop(); } tr.scrollLeft = sx - d; });
    const up = () => { if (dx === null) return; dx = null; tr.classList.remove('drag'); if (moved) { const d = tr.scrollLeft - sx; const step = d > 60 ? 1 : d < -60 ? -1 : 0; const near = cs.reduce((b, c, j) => Math.abs(left(j) - sx) < Math.abs(left(b) - sx) ? j : b, 0); cur = -1; go(Math.min(cs.length - 1, Math.max(0, near + step))); } };
    tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up);
    phr.addEventListener('mouseenter', () => { hover = true; phr.classList.add('paused'); clearTimeout(timer); });
    phr.addEventListener('mouseleave', () => { hover = false; phr.classList.remove('paused'); const i = cur; cur = -1; mark(i); });
    new IntersectionObserver(([en]) => { seen = en.isIntersecting; if (seen) { const i = Math.max(0, cur); cur = -1; mark(i); } else { clearTimeout(timer); cs.forEach((c) => c.querySelector('video')?.pause()); } }, { threshold: 0.35 }).observe(phr);
    mark(0);
  }

  const phw = document.querySelector('.phw');
  if (phw) {
    const cards = [...phw.querySelectorAll('.phw-card')], nodes = [...phw.querySelectorAll('.phw-node')];
    const box = phw.querySelector('.phw-path'), svg = box.querySelector('svg'), gold = phw.querySelector('.phw-gold'), runner = phw.querySelector('.phw-runner'), rail = phw.querySelector('.phw-rail');
    const wide = matchMedia('(min-width: 56rem)');
    const L = gold.getTotalLength();
    const at = (x) => { let lo = 0, hi = L; for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2; if (gold.getPointAtLength(mid).x < x) lo = mid; else hi = mid; } return lo / L; };
    const stops = [125, 375, 625, 875].map(at);
    let cur = -1, g = 0, raf = 0, timer = 0, seen = false, hold = false, started = false;
    const place = (f) => {
      const p = gold.getPointAtLength(f * L), r = svg.getBoundingClientRect(), b = box.getBoundingClientRect();
      runner.style.transform = `translate(${p.x / 1000 * r.width + r.left - b.left}px, ${p.y / 120 * r.height + r.top - b.top}px)`;
    };
    const setOn = (i) => {
      cur = i;
      cards.forEach((c, j) => { c.classList.toggle('on', j === i); const v = c.querySelector('video'); if (v) { if (j === i && seen) v.play().catch(() => {}); else v.pause(); } });
      nodes.forEach((n, j) => { n.classList.toggle('on', j === i); n.classList.toggle('lit', j < i); });
    };
    const travel = (to, ms) => {
      cancelAnimationFrame(raf);
      const from = g, t0 = performance.now();
      const step = (t) => {
        const k = calm ? 1 : Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        g = from + (to - from) * e;
        gold.style.strokeDashoffset = (L * (1 - g)).toFixed(1);
        place(g);
        stops.forEach((s, j) => { if (g >= s - 0.002 && to >= from) nodes[j].classList.add('lit'); });
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const go = (i, ms = 1400) => { i = (i + 4) % 4; setOn(i); travel(stops[i], i === 0 && g > stops[0] ? 900 : ms); };
    const loop = () => { clearTimeout(timer); if (calm || hold || !seen || !wide.matches) return; timer = setTimeout(() => { go(cur + 1); loop(); }, 3600); };
    gold.style.transition = 'none';
    gold.style.strokeDasharray = L; gold.style.strokeDashoffset = L;
    cards.forEach((c, j) => {
      c.addEventListener('mouseenter', () => { if (!wide.matches) return; hold = true; clearTimeout(timer); go(j, 700); });
      c.addEventListener('focus', () => { hold = true; clearTimeout(timer); go(j, 700); });
      c.addEventListener('click', () => { hold = true; clearTimeout(timer); go(j, 700); });
    });
    phw.querySelector('.phw-list').addEventListener('mouseleave', () => { if (!wide.matches) return; hold = false; loop(); });
    new IntersectionObserver(([en]) => {
      seen = en.isIntersecting;
      if (!seen) { clearTimeout(timer); cards.forEach((c) => c.querySelector('video')?.pause()); return; }
      if (!wide.matches) return;
      if (!started) { started = true; runner.classList.add('go'); setOn(0); travel(stops[0], 1100); loop(); }
      else { setOn(cur); loop(); }
    }, { threshold: 0.35 }).observe(phw);
    const mob = () => {
      if (wide.matches) return;
      const r = rail.getBoundingClientRect(), mid = innerHeight * 0.55;
      rail.style.setProperty('--p', Math.min(1, Math.max(0, (mid - r.top) / r.height)).toFixed(4));
      let best = -1; cards.forEach((c, j) => { if (c.getBoundingClientRect().top < mid) best = j; });
      if (best !== cur) setOn(best);
    };
    addEventListener('scroll', () => requestAnimationFrame(mob), { passive: true });
    addEventListener('resize', () => { place(g); mob(); });
    mob();
  }

  const phv = document.querySelector('.phv');
  if (phv) {
    const list = phv.querySelector('.phv-list'), rows = [...phv.querySelectorAll('.phv-row')], gold = phv.querySelector('.phv-gold'), rail = phv.querySelector('.phv-rail');
    const L = gold.getTotalLength();
    const at = (y) => { let lo = 0, hi = L; for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2; if (gold.getPointAtLength(mid).y < y) lo = mid; else hi = mid; } return lo / L; };
    const stops = [125, 375, 625, 875].map(at);
    gold.style.strokeDasharray = L;
    const paint = () => {
      const r = list.getBoundingClientRect();
      const p = calm ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.62 - r.top) / r.height));
      gold.style.strokeDashoffset = (L * (1 - p)).toFixed(1);
      rail.style.setProperty('--p', p.toFixed(4));
      const wide = innerWidth >= 896;
      rows.forEach((row, j) => {
        const hit = wide ? p >= stops[j] - 0.01 : row.getBoundingClientRect().top < innerHeight * 0.72;
        if (hit) row.classList.add('in');
      });
    };
    let tk = false;
    addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(() => { tk = false; paint(); }); } }, { passive: true });
    addEventListener('resize', paint);
    paint();
  }

  const pj = document.querySelector('.pj');
  if (pj) {
    const its = [...pj.querySelectorAll('.pj-item')], ims = [...pj.querySelectorAll('.pj-arch img')], cap = pj.querySelector('.pj-cap');
    const DUR = 6000;
    let cur = 0, timer = 0, seen = false, hold = false, over = false;
    pj.style.setProperty('--dur', DUR + 'ms');
    const set = (i) => {
      cur = i;
      its.forEach((x, k) => { x.classList.toggle('on', k === i); x.querySelector('.pj-btn').setAttribute('aria-expanded', k === i); const b = x.querySelector('.pj-bar'); b.style.animation = 'none'; b.offsetWidth; b.style.animation = ''; });
      ims.forEach((x, k) => x.classList.toggle('on', k === i));
      cap.textContent = its[i].querySelector('.pj-num').textContent.replace('.', '') + ' · ' + its[i].querySelector('.pj-t').textContent;
      tick();
    };
    const tick = () => { clearTimeout(timer); if (calm || hold || over || !seen) return; timer = setTimeout(() => set((cur + 1) % its.length), DUR); };
    its.forEach((x, i) => {
      const btn = x.querySelector('.pj-btn');
      btn.addEventListener('click', () => { hold = true; pj.classList.add('hold'); set(i); });
      btn.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) { hold = true; pj.classList.add('hold'); set(i); } });
    });
    pj.addEventListener('mouseenter', () => { over = true; pj.classList.add('paused'); clearTimeout(timer); });
    pj.addEventListener('mouseleave', () => { over = false; pj.classList.remove('paused'); tick(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) set(cur); else clearTimeout(timer); }, { threshold: 0.4 }).observe(pj);
  }

  const pmT = [...document.querySelectorAll('.pm-t')];
  if (pmT.length) {
    const on = (t) => { pmT.forEach((x) => { if (x !== t && x.classList.contains('on')) off(x); }); t.classList.add('on'); if (!calm) t.querySelector('video').play().catch(() => {}); };
    const off = (t) => { t.classList.remove('on'); t.querySelector('video').pause(); };
    pmT.forEach((t) => {
      t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(t); });
      t.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') off(t); });
      t.addEventListener('click', () => { if (matchMedia('(hover: hover)').matches) return; t.classList.contains('on') ? off(t) : on(t); });
    });
  }

  
const stackEl = document.querySelector('.stack:not(:has(> .raw))');
  if (stackEl) {
    const tones = { cream: 'var(--cream)', paper: 'var(--paper)', sage: '#e8ede6' };
    const toneIo = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) stackEl.style.setProperty('--tone', tones[e.target.dataset.tone]); }, { rootMargin: '-45% 0px -45% 0px' });
    stackEl.querySelectorAll('[data-tone]').forEach((s) => toneIo.observe(s));

    const once = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); once.unobserve(e.target); } }, { rootMargin: '0px 0px -12% 0px' });
    stackEl.querySelectorAll('.orn').forEach((o) => once.observe(o));
    stackEl.querySelectorAll('.ed-ph').forEach((p) => { p.classList.add('cv'); once.observe(p); });
    stackEl.querySelectorAll('section h2').forEach((h) => {
      let i = 0;
      const wrap = (node) => {
        [...node.childNodes].forEach((c) => {
          if (c.nodeType === 3) {
            const frag = document.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach((t) => {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.append(' '); return; }
              const w = document.createElement('span'); w.className = 'w';
              const s = document.createElement('span'); s.textContent = t; s.style.setProperty('--i', i++);
              w.append(s); frag.append(w);
            });
            c.replaceWith(frag);
          } else if (c.nodeType === 1 && !c.classList.contains('w')) wrap(c);
        });
      };
      wrap(h);
      h.classList.add('split');
      const io = new IntersectionObserver((es) => { for (const e of es) h.classList.toggle('in', e.isIntersecting); }, { rootMargin: '0px 0px -8% 0px' });
      io.observe(h);
    });

    const mq = document.querySelector('.mq-t');
    if (mq && !calm) {
      let x = 0, boost = 0, dir = -1, lastY = scrollY, half = 0, vis = true;
      const measure = () => { half = mq.firstElementChild.getBoundingClientRect().width; };
      measure(); addEventListener('resize', measure);
      new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(mq);
      addEventListener('scroll', () => { const d = scrollY - lastY; lastY = scrollY; if (d) dir = d > 0 ? -1 : 1; boost = Math.min(boost + Math.abs(d) * 0.12, 14); }, { passive: true });
      const tick = () => {
        if (vis && half) { x += dir * (0.6 + boost); boost *= 0.92; if (x <= -half) x += half; if (x > 0) x -= half; mq.style.transform = `translate3d(${x}px,0,0)`; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm) {
      const cur = document.createElement('div'); cur.className = 'cur'; cur.setAttribute('aria-hidden', 'true'); cur.textContent = 'Ver'; document.body.append(cur);
      stackEl.querySelectorAll('.ed-ph, .case-media').forEach((z) => {
        z.classList.add('cur-zone');
        z.addEventListener('pointerenter', () => cur.classList.add('on'));
        z.addEventListener('pointerleave', () => cur.classList.remove('on'));
      });
      let px = -1, py = -1;
      addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; cur.style.setProperty('--x', px + 'px'); cur.style.setProperty('--y', py + 'px'); }, { passive: true });
      addEventListener('scroll', () => { if (px < 0) return; const el = document.elementFromPoint(px, py); cur.classList.toggle('on', !!(el && el.closest('.cur-zone'))); }, { passive: true });
      document.querySelectorAll('.stack .btn, .cta-band .btn').forEach((b) => {
        b.classList.add('mag');
        b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.25) + 'px'); b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.35) + 'px'); });
        b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
      });
    }
  }

  
const lazyV = [...document.querySelectorAll('video[data-src]:not([data-hover]):not([data-sw])')];
  const saveData = navigator.connection && navigator.connection.saveData;
  if (lazyV.length && !calm && !saveData) {
    const vio = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target: v }) => {
      if (isIntersecting) { if (!v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    }), { rootMargin: '150px 0px' });
    lazyV.forEach((v) => { v.addEventListener('playing', () => v.parentElement.classList.add('playing')); vio.observe(v); });
  }
  const chatIo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); chatIo.unobserve(e.target); } }), { threshold: 0.4 });
  document.querySelectorAll('.cs-chat').forEach((c) => chatIo.observe(c));
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const d = document.getElementById(b.dataset.open);
    if (d && d.showModal) { d.showModal(); history.replaceState(null, '', '#' + d.id); }
  }));
  document.querySelectorAll('.sx-d').forEach((d) => {
    d.querySelector('.sx-x').addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { history.replaceState(null, '', location.pathname); d.querySelectorAll('video').forEach((v) => v.pause()); });
  });
  if (location.hash.startsWith('#sx-')) { const d = document.getElementById(location.hash.slice(1)); if (d && d.showModal) d.showModal(); }

  
document.querySelectorAll('video[data-hover]').forEach((v) => {
    const row = v.closest('a');
    if (calm || !matchMedia('(hover: hover)').matches) return;
    v.addEventListener('playing', () => v.parentElement.classList.add('playing'));
    row.addEventListener('mouseenter', () => { if (!v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {}); });
    row.addEventListener('mouseleave', () => { v.pause(); v.parentElement.classList.remove('playing'); });
  });
  document.querySelectorAll('.sw').forEach((sw) => {
    const figs = [...sw.querySelectorAll('.sw-f')], items = [...sw.querySelectorAll('.sw-i')];
    let seen = false, cur = 0;
    const play = () => { figs.forEach((f, k) => { const v = f.querySelector('video'); if (k === cur && seen && !calm) { if (!v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }); };
    figs.forEach((f) => f.querySelector('video').addEventListener('playing', () => f.classList.add('playing')));
    const set = (i) => { cur = i; figs.forEach((f, k) => f.classList.toggle('on', k === i)); items.forEach((it, k) => { it.classList.toggle('on', k === i); it.querySelector('.sw-b').setAttribute('aria-expanded', k === i); }); play(); };
    items.forEach((it, i) => { const b = it.querySelector('.sw-b'); b.addEventListener('click', () => set(i)); if (matchMedia('(hover: hover)').matches) b.addEventListener('mouseenter', () => set(i)); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }, { threshold: 0.3 }).observe(sw);
  });
  if (!calm) {
    const lxSel = '.sx-c, .sx-more a, .sw-media, .cs-m, .sv-m, .pj-arch, .rv-st, .w2-l li, .kp-i, .dc';
    const lxEls = [...document.querySelectorAll(lxSel)];
    lxEls.forEach((el) => el.classList.add('lx'));
    const lxIo = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const tg = e.target.classList.contains('lx') ? e.target : e.target.querySelector(':scope > .lx');
      (tg || e.target).classList.add('lx-in');
      lxIo.unobserve(e.target);
      e.target.querySelectorAll('[data-to]').forEach((n) => {
        const to = +n.dataset.to, t0 = performance.now(), d = 1400;
        const tick = (t) => { const k = Math.min(1, (t - t0) / d); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      });
    }), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    lxEls.forEach((el) => lxIo.observe(el.matches('.sw-media, .cs-m, .sv-m, .pj-arch') ? el.parentElement : el));
    const ems = [...document.querySelectorAll('.h2b h2 em, .rv-h h2 em, .hr2 h2 em, .pj h2 em, .ph h1 em, .w2 h2 em')];
    const emIo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('em-in'); emIo.unobserve(e.target); } }), { threshold: 0.6 });
    ems.forEach((el) => emIo.observe(el));
    const par = [...document.querySelectorAll('.ph-arch, .pj-art')];
    par.forEach((el) => el.setAttribute('data-par', ''));
    let ticking = false;
    const runPar = () => { ticking = false; const vh = innerHeight; par.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const k = (r.top + r.height / 2 - vh / 2) / vh; el.style.transform = `translate3d(0, ${(k * -28).toFixed(1)}px, 0)`; }); };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(runPar); } }, { passive: true });
    runPar();
  }
  const loops = new IntersectionObserver((es) => es.forEach((e) => {
    e.target.toggleAttribute('data-paused', !e.isIntersecting);
    [...e.target.querySelectorAll('video')].filter((v) => !v.closest('#hero-bg')).forEach((v) => {
      const visible = !v.closest('[hidden]') && (!v.classList.contains('ph-m') || v.classList.contains('on'));
      if (e.isIntersecting && visible && !calm) v.play().catch(() => {}); else v.pause();
    });
  }), { rootMargin: '120px 0px' });
  document.querySelectorAll('[data-loop], .sectors, .cases').forEach((el) => loops.observe(el));

  const count = (el, delay) => {
    const final = (el.dataset.final ||= el.textContent.trim());
    const total = parseInt(final, 10);
    const start = performance.now() + delay;
    el.dataset.run = String(start);
    const tick = (now) => {
      if (el.dataset.run !== String(start)) return;
      const t = Math.min(Math.max((now - start) / 1000, 0), 1);
      el.textContent = t === 1 ? final : Math.round(total * (1 - (1 - t) ** 3));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!calm) {
    let goingUp = false;
    let lastY = scrollY;
    addEventListener('scroll', () => { if (scrollY !== lastY) goingUp = scrollY < lastY; lastY = scrollY; }, { passive: true });
    const leave = new IntersectionObserver((es) => { for (const { isIntersecting, target } of es) if (!isIntersecting) target.dataset.state = 'armed'; });
    const enter = new IntersectionObserver((es) => {
      const arriving = es.filter((e) => e.isIntersecting && e.target.dataset.state === 'armed');
      if (goingUp) arriving.reverse();
      const turns = {};
      for (const { target: el } of arriving) {
        const kind = el.dataset.reveal;
        const turn = Math.min(turns[kind] ?? 0, 5);
        turns[kind] = turn + 1;
        el.style.setProperty('--order', String(turn));
        el.style.setProperty('--dir', goingUp ? '-1' : '1');
        el.dataset.from = goingUp ? 'above' : 'below';
        el.dataset.state = 'in';
        el.querySelectorAll('[data-count]').forEach((n) => count(n, turn * 90 + 150));
      }
    }, { rootMargin: '-6% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => { leave.observe(el); enter.observe(el); });
  }

  document.querySelectorAll('#form, #hero-form').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); e.currentTarget.classList.add('done'); }));
}
