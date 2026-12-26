/* Draws the site from data.js. You shouldn't need to edit this to add a project.
   Links:  #/study   a tab     #/study/calc   a subject     #/p/tennis   a popup */
(function () {
  const S = window.SITE, $ = id => document.getElementById(id);
  const popup = $('popup');
  const byId = id => S.projects.find(p => p.id === id);
  const tabOf = id => S.tabs.find(t => t.id === id);
  let behind = { tab: S.tabs[0], subject: null };   // the gallery under the popup
  let drawn = '', lastCard = null;

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const galleryHash = g => '#/' + g.tab.id + (g.subject ? '/' + g.subject : '');

  function read() {
    const [a, b] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    if (a === 'p' && byId(b)) return { project: byId(b) };
    const tab = tabOf(a) || S.tabs[0];
    const ok = b === 'recent' ? tab.subjects : S.projects.some(p => p.tab === tab.id && p.subject === b);
    return { tab, subject: b && ok ? b : null };
  }

  function go(hash, state) {
    history.pushState(state || null, '', hash);
    render();
  }

  function link(hash, text, current) {
    const a = el('a', '', text);
    a.href = hash;
    if (current) a.setAttribute('aria-current', 'page');
    a.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (location.hash !== hash) go(hash);
    };
    return a;
  }

  // Counting, with GoatCounter. Anything that happens before its script loads waits in line.
  let waiting = [];
  function track(name, title) {
    if (!S.counter) return;
    if (waiting) waiting.push([name, title]);
    else window.goatcounter.count({ path: name, title: title, event: true });
  }
  function startCounter() {
    if (!S.counter) return;
    // One line for the site, whatever apps add to the end of the link (?fbclid=... and so on).
    const path = location.pathname.replace(/index\.html$/, '');
    window.goatcounter = Object.assign({ title: S.title, path }, window.goatcounter);
    const s = el('script');
    s.async = true;
    s.dataset.goatcounter = 'https://' + S.counter + '.goatcounter.com/count';
    s.src = 'https://gc.zgo.at/count.js';
    s.onload = () => { const w = waiting; waiting = null; w.forEach(x => track(...x)); };
    document.head.append(s);
  }

  function formLink(f, text) {
    const a = el('a', 'form', text);
    a.href = f.link; a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', () => track('form: ' + f.square, 'Clicked ' + f.square));
    return a;
  }

  function card(p) {
    const a = link('#/p/' + p.id, '');
    a.className = 'card';
    a.dataset.id = p.id;
    a.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      lastCard = p.id;
      go('#/p/' + p.id, { fromGallery: true });
    };
    const shot = el('span', 'shot'), img = el('img');
    img.src = 'screenshots/' + p.screenshot;
    img.alt = '';
    img.width = 1280; img.height = 800;
    shot.append(img);
    const info = el('span', 'info');
    info.append(el('span', 'name', p.name));
    const tags = el('span', 'tags');
    if (p.badge) tags.append(el('span', 'tag gold', p.badge));
    if (p.tag) tags.append(el('span', 'tag', p.tag));
    if (p.device) tags.append(el('span', 'tag device', p.device));
    if (tags.firstChild) info.append(tags);
    a.append(shot, info);
    return a;
  }

  function drawGallery() {
    const { tab, subject } = behind, key = galleryHash(behind);
    if (key === drawn) return;
    drawn = key;
    $('tabs').replaceChildren(...S.tabs.map(t => link('#/' + t.id, t.name, t === tab)));
    const squares = el('div', 'squares');
    squares.append(...(S.forms || []).map(f => formLink(f, f.square)));
    $('tabs').append(squares);
    const inTab = S.projects.filter(p => p.tab === tab.id);
    const used = (tab.subjects || []).filter(s => inTab.some(p => p.subject === s.id));
    $('subjects').hidden = !used.length;
    $('subjects').replaceChildren(...(used.length ? [
      link('#/' + tab.id, 'All', !subject),
      link('#/' + tab.id + '/recent', 'Recent', subject === 'recent'),
      ...used.map(s => link('#/' + tab.id + '/' + s.id, s.name, s.id === subject))
    ] : []));
    const show = subject === 'recent'
      ? [...inTab].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      : inTab.filter(p => !subject || p.subject === subject);
    $('grid').replaceChildren(...show.map(card));
  }

  // **bold** and *italics*
  function rich(tag, words) {
    const e = el(tag);
    for (const bit of words.split(/(\*\*.+?\*\*|\*.+?\*)/)) {
      const m = bit.match(/^(\*\*?)(.+?)\1$/);
      e.append(m ? el(m[1] === '**' ? 'strong' : 'em', '', m[2]) : bit);
    }
    return e;
  }

  // Lines that start with a dash become a list; other lines are paragraphs.
  function blocks(words) {
    const out = [];
    for (const line of words.split('\n').map(l => l.trim()).filter(Boolean)) {
      if (!line.startsWith('- ')) { out.push(rich('p', line)); continue; }
      if (!out.length || out[out.length - 1].tagName !== 'UL') out.push(el('ul'));
      out[out.length - 1].append(rich('li', line.slice(2)));
    }
    return out;
  }

  function fill(p) {
    $('p-shot').src = 'screenshots/' + p.screenshot;
    $('p-shot').alt = 'Screenshot of ' + p.name;
    $('p-name').textContent = p.name.replace(/(\d)-(\d)/g, '$1-\u2060$2');   // keeps "1-6" on one line
    const text = (id, v) => { $(id).hidden = !v; return v; };
    if (text('p-badge', p.badge)) $('p-badge').textContent = p.badge;
    if (text('p-tag', p.tag)) $('p-tag').textContent = p.tag;
    if (text('p-device', p.device)) $('p-device').textContent = p.device;
    const parts = [];
    if (p.note) parts.push(el('p', 'note', p.note));
    const course = [p.course && '**Class:** ' + p.course, p.covers && '**Covers:** ' + p.covers].filter(Boolean);
    if (course.length) { const d = el('div', 'course'); d.append(...course.map(t => rich('p', t))); parts.push(d); }
    for (const [title, words] of [
      ['What it is', p.what],
      ['What you can do', p.does],
      [p.tag === 'Game' ? 'How to play' : 'How to use it', p.how],
      [p.tipsTitle || 'Tips', p.tips],
      ['Made from', p.made]
    ]) if (words) {
      const s = el('section');
      s.append(el('h3', '', title), ...blocks(words));
      parts.push(s);
    }
    $('p-details').replaceChildren(...parts);
    $('p-copy').textContent = 'Copy link';
    const o = $('p-open');
    o.textContent = p.link ? 'Open in a new tab' : 'Open';
    o.href = p.link || 'play.html?p=' + p.id;
    o.onclick = () => track('open: ' + p.id, 'Opened ' + p.name);
    if (p.link) { o.target = '_blank'; o.rel = 'noopener'; }
    else { o.removeAttribute('target'); o.removeAttribute('rel'); }
  }

  function render() {
    const r = read();
    if (r.project) {
      const p = r.project;
      if (!drawn) behind = { tab: tabOf(p.tab), subject: null };
      drawGallery();
      fill(p);
      if (!popup.open) { track('popup: ' + p.id, 'Looked at ' + p.name); popup.showModal(); popup.firstElementChild.scrollTop = $('p-details').scrollTop = 0; }
    } else {
      behind = r;
      drawGallery();
      if (popup.open) {
        popup.close();
        const c = lastCard && document.querySelector('.card[data-id="' + lastCard + '"]');
        if (c) c.focus({ preventScroll: true });
      }
    }
    document.title = (r.project ? r.project.name + ' | ' : '') + S.title;
  }

  $('p-copy').onclick = async () => {
    const url = location.href.split(/[?#]/)[0] + location.hash;
    try { await navigator.clipboard.writeText(url); $('p-copy').textContent = 'Copied'; }
    catch (e) { prompt('Copy this link:', url); }
  };

  // Every way of closing ends here, so the address and the back button stay right.
  function close() {
    if (history.state && history.state.fromGallery) history.back();
    else { history.replaceState(null, '', galleryHash(behind)); render(); }
  }
  $('p-close').onclick = close;
  popup.addEventListener('click', e => { if (e.target === popup) close(); });
  popup.addEventListener('cancel', e => { e.preventDefault(); close(); });
  popup.addEventListener('close', () => { if (read().project) close(); });

  $('title').textContent = S.title;
  $('intro').replaceChildren(...S.intro.map(t => el('p', '', t)));
  $('forms').replaceChildren(...(S.forms || []).map(f => formLink(f, f.text)));
  addEventListener('popstate', render);
  render();
  startCounter();
})();
