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
    const reelBtns = [...document.querySelectorAll('#hero-reel button')];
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
      v.addEventListener('timeupdate', () => { if (i === cur && v.duration) reelBtns[i].querySelector('.bar i').style.setProperty('--p', v.currentTime / v.duration); });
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
    hf.querySelectorAll('input[name="type"]').forEach((r) => r.addEventListener('change', () => {
      hf.style.setProperty('--hfc', r.parentElement.style.getPropertyValue('--c'));
      hf.querySelectorAll('.hf-more').forEach((m) => {
        const on = m.dataset.for.split(' ').includes(r.value);
        m.classList.toggle('open', on);
        m.inert = !on;
      });
      msgL.textContent = r.dataset.label || base;
    }));
  }

    const hashTab = location.hash.startsWith('#tab-') && document.querySelector(location.hash + '[role="tab"]');
  if (hashTab) { hashTab.click(); hashTab.closest('section')?.scrollIntoView(); }
  const toTop = document.getElementById('to-top');
  if (toTop) toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }));

  const loops = new IntersectionObserver((es) => es.forEach((e) => {
    e.target.toggleAttribute('data-paused', !e.isIntersecting);
    [...e.target.querySelectorAll('video')].filter((v) => !v.closest('#hero-bg')).forEach((v) => {
      const visible = !v.closest('[hidden]');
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
