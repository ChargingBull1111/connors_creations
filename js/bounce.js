/* The title: sized to fill the wall, and its letters hop away from the pointer and spring back. */
(function () {
  const h1 = document.getElementById('title'), top = document.querySelector('.top'), popup = document.getElementById('popup');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, text = h1.textContent;
  // Screen readers get the whole title; the separate letters are only for show.
  h1.setAttribute('aria-label', text); h1.innerHTML = '';
  text.split(' ').forEach((word, i) => {
    if (i) h1.append(' ');
    const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
    for (const ch of word) { const l = document.createElement('span'); l.className = 'l'; l.textContent = ch; w.append(l); }
    h1.append(w);
  });
  const words = [...h1.children], letters = [...h1.querySelectorAll('.l')].map(el => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, bx: 0, by: 0 }));
  function measure() {
    letters.forEach(o => { o.el.style.transform = ''; });
    h1.style.setProperty('--fit', '100px');
    const wide = words.map(w => w.offsetWidth), room = top.clientWidth * .88, oneLine = wide.reduce((a, b) => a + b, 0) + 25 * (wide.length - 1);
    h1.style.setProperty('--fit', Math.floor(top.clientWidth > 720 ? Math.min(205, room / oneLine * 100) : Math.min(110, room * .84 / Math.max(...wide) * 100)) + 'px');
    const t = top.getBoundingClientRect();
    letters.forEach(o => { const r = o.el.getBoundingClientRect(); o.bx = r.left - t.left + r.width / 2; o.by = r.top - t.top + r.height / 2; });
  }
  measure(); document.fonts.ready.then(measure); document.fonts.addEventListener('loadingdone', measure); addEventListener('resize', measure);
  if (calm) return;
  let mx = -1e4, my = -1e4;
  const at = e => { mx = e.clientX; my = e.clientY; }, away = () => { mx = my = -1e4; };
  top.addEventListener('pointermove', at); top.addEventListener('pointerleave', away); top.addEventListener('pointercancel', away);
  top.addEventListener('pointerup', e => { if (e.pointerType === 'touch') away(); });
  // A click or tap knocks every letter outward.
  top.addEventListener('click', e => { const t = top.getBoundingClientRect(); letters.forEach(o => { const dx = o.bx - e.clientX + t.left, dy = o.by - e.clientY + t.top, d = Math.hypot(dx, dy) || 1, f = 1500 * Math.exp(-d / 320); o.vx += dx / d * f; o.vy += dy / d * f - f * .35; o.vr += dx / d * f * .14; }); });
  let last = performance.now();
  requestAnimationFrame(function tick(now) {
    const dt = Math.min(.03, Math.max(.001, (now - last) / 1000)); last = now;
    if (scrollY < top.offsetHeight && !popup.open) {
      const t = top.getBoundingClientRect(), x = mx - t.left, y = my - t.top;
      letters.forEach(o => {
        const dx = o.bx - x, push = Math.max(0, 1 - Math.hypot(dx, (o.by - y) * .7) / 150);
        o.vx += (-o.x * 210 - o.vx * 11) * dt; o.vy += ((-push * 46 - o.y) * 210 - o.vy * 11) * dt; o.vr += ((push * Math.sign(dx) * 9 - o.r) * 210 - o.vr * 11) * dt;
        o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt;
        const q = Math.max(-.16, Math.min(.16, o.vy / 2600));
        o.el.style.transform = Math.abs(o.x) + Math.abs(o.y) + Math.abs(o.vy) < .05 ? '' : 'translate(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px) rotate(' + o.r.toFixed(2) + 'deg) scale(' + (1 - Math.abs(q) * .5).toFixed(3) + ',' + (1 + Math.abs(q)).toFixed(3) + ')';
      });
    }
    requestAnimationFrame(tick);
  });
})();
