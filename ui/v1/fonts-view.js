// Fonts section: browse, search and preview the open-licence font catalog (fonts.json, made by
// scripts/build-fonts.js), and install a family with one click into ~/Library/Fonts (launcher 1.0.8 and later).
// The grid is virtualised: only the rows on screen (plus a couple either side) exist, and each card loads its
// preview font from Fontsource's CDN only once it is drawn.
const FCAT = {s:'Sans serif', r:'Serif', d:'Display', h:'Handwriting', m:'Monospace'};
const FFILTERS = [['all','All'],['popular','Popular'],['r','Serif'],['s','Sans serif'],['d','Display'],['h','Handwriting'],['m','Monospace'],['installed','Installed']];
const LICENCES = {'OFL-1.1':'SIL Open Font License 1.1','Apache-2.0':'Apache License 2.0','UFL-1.0':'Ubuntu Font Licence 1.0','CC0-1.0':'CC0 1.0 (public domain)','MIT':'MIT License','Unlicense':'The Unlicense'};
const WEIGHTS = {100:'Thin',200:'Extra light',300:'Light',400:'Regular',500:'Medium',600:'Semibold',700:'Bold',800:'Extra bold',900:'Black'};
const FONT_CARD_H = 196, FONT_GAP = 20, FONT_MIN_W = 290, POPULAR = 300, MAX_LOADS = 6;
const TEXT_ICON = sv('<path d="M3.5 4.5h9M8 4.5v8M6 12.5h4"/>');
const fontsBridge = window.steeple && window.steeple.fonts;
const fontsSupported = !window.steeple || !!fontsBridge;     // launchers before 1.0.8 can't install fonts: no Fonts tab
const F = {cat:null, list:[], filter:'all', q:'', text:'Sunday worship', open:null, installed:new Set(), tasks:{},
  loaded:new Set(), loading:new Set(), queue:[], active:0, key:'', returnY:0};

async function loadFontCatalog(){
  if (F.cat) return;
  try {
    // The launcher has its own copy (also when this page is the built-in one opened from disk); browsers fetch it.
    if (fontsBridge && fontsBridge.catalog) F.cat = await fontsBridge.catalog();
    else { const r = await fetch('fonts.json', {cache:'no-cache'}); if (!r.ok) throw new Error(r.status); F.cat = await r.json(); }
    if (!F.cat || !Array.isArray(F.cat.fonts)) throw new Error('no catalog');
  } catch { F.cat = {fonts:[], count:0, failed:true}; }
  F.byId = new Map(F.cat.fonts.map(x => [x.i, x]));
  const n = F.cat.fonts.length.toLocaleString('en-US');
  if (S.section === 'fonts') { $('#q').placeholder = `Search ${n} fonts`; $('label[for="q"]').textContent = `Search ${n} fonts`; }
}

const defWeight = x => x.w.includes(400) ? 400 : x.w.reduce((b, w) => Math.abs(w - 400) < Math.abs(b - 400) ? w : b, x.w[0]);
const defStyle = x => x.st.includes('normal') ? 'normal' : x.st[0];
function previewUrl(x, w, st){
  if (x.pv) return `https://cdn.jsdelivr.net/fontsource/fonts/${x.i}@latest/${x.pv}-${w}-${st}.woff2`;
  // Families Fontsource doesn't carry: the full file from Google Fonts' repository (same commit the installer uses).
  const file = x.f.find(f => (st === 'italic') === /italic/i.test(f)) || x.f[0];
  return `https://raw.githubusercontent.com/google/fonts/${F.cat.sha}/${x.g}/${encodeURIComponent(file)}`;
}
function loadFace(x, w, st, then){
  const key = `${x.i}:${w}:${st}`;
  if (F.loaded.has(key)) { if (then) then(); return; }
  if (F.loading.has(key)) return;
  F.loading.add(key);
  F.queue.push({x, w, st, key, then});
  pumpFaces();
}
function pumpFaces(){
  while (F.active < MAX_LOADS && F.queue.length) {
    const {x, w, st, key, then} = F.queue.shift();
    F.active++;
    const face = new FontFace(`pv-${x.i}`, `url(${previewUrl(x, w, st)})`, x.pv ? {weight:String(w), style:st} : {weight:'1 1000', style:st});
    face.load().then(f => document.fonts.add(f)).catch(() => {}).finally(() => {
      F.active--; F.loading.delete(key); F.loaded.add(key);
      $$(`[data-pv="${key}"]`).forEach(el => el.classList.add('on'));
      if (then) then();
      pumpFaces();
    });
  }
}

function filterFonts(){
  const q = F.q.trim().toLowerCase();
  F.list = !F.cat ? [] : F.cat.fonts.filter(x =>
    (F.filter === 'all' || (F.filter === 'popular' ? x.p > 0 && x.p <= POPULAR : F.filter === 'installed' ? F.installed.has(x.i) : x.c === F.filter)) &&
    (!q || x.n.toLowerCase().includes(q) || (x.d && x.d.toLowerCase().includes(q))));
  // When searching, the exact name first, then names that start with the search, then the rest (each kept in order).
  if (q) { const rank = x => { const n = x.n.toLowerCase(); return n === q ? 0 : n.startsWith(q) ? 1 : 2; }; F.list = F.list.map((x, k) => [rank(x), k, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(e => e[2]); }
  F.key = '';
}
const stylesText = x => x.v ? 'Variable' : `${x.k} style${x.k === 1 ? '' : 's'}`;
function fontBtn(x, k){
  const t = F.tasks[x.i];
  if (t) return `<button class="btn btn-prog" disabled data-k="${k}"><span class="bp-fill" style="width:${t.percent}%"></span><span class="bp-t">Installing ${t.percent}%</span></button>`;
  if (F.installed.has(x.i)) return `<button class="btn btn-open" data-act="fremove" data-id="${x.i}" data-k="${k}" aria-label="Remove ${esc(x.n)}">Remove</button>`;
  return `<button class="btn btn-install" data-act="finstall" data-id="${x.i}" data-k="${k}" aria-label="Install ${esc(x.n)}">Install</button>`;
}

function renderFonts(){
  const v = $('#v-fonts');
  if (!F.cat) { v.innerHTML = '<p class="f-empty">Loading fonts…</p>'; loadFontCatalog().then(() => { filterFonts(); if (S.section === 'fonts') renderFonts(); }); return; }
  if (F.open) { renderFontDetail(); return; }
  if (!v.querySelector('#fGrid')) {
    v.innerHTML = `<div class="f-bar">
      <div class="f-filters" role="group" aria-label="Filter fonts">${FFILTERS.map(([k, label]) =>
        `<button class="f-chip" data-act="ffilter" data-v="${k}" data-k="ff-${k}" aria-pressed="${F.filter === k}">${label}</button>`).join('')}</div>
      <div class="search f-text"><label for="fText" class="vh">Preview text</label>${TEXT_ICON}
        <input id="fText" type="text" value="${esc(F.text)}" autocomplete="off" spellcheck="false" placeholder="Preview text"></div>
    </div>
    <p class="f-empty" id="fEmpty" hidden></p>
    <div class="f-grid" id="fGrid" role="list" aria-label="Fonts"></div>`;
    $('#fText').addEventListener('input', e => {
      F.text = e.target.value;
      const t = F.text || 'Sunday worship';
      $$('.fc-pv,.fd-pv').forEach(el => { el.textContent = t; });
    });
  } else {
    $$('.f-chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === F.filter)));
  }
  const empty = $('#fEmpty');
  empty.hidden = F.list.length > 0;
  empty.textContent = F.cat.failed ? 'Fonts need an internet connection.' : F.filter === 'installed' && !F.q ? 'No fonts installed from Pillar yet.' : 'No fonts match.';
  paintFontGrid(true);
}

function paintFontGrid(force){
  const g = $('#fGrid');
  if (!g || S.section !== 'fonts' || F.open) return;
  const L = F.list, W = g.clientWidth || 1;
  const cols = Math.max(1, Math.floor((W + FONT_GAP) / (FONT_MIN_W + FONT_GAP)));
  const cw = (W - (cols - 1) * FONT_GAP) / cols, rh = FONT_CARD_H + FONT_GAP;
  const rows = Math.ceil(L.length / cols);
  g.style.height = rows ? `${rows * rh - FONT_GAP}px` : '0px';
  const top = g.getBoundingClientRect().top + window.scrollY;
  const vt = window.scrollY - top, vb = vt + window.innerHeight;
  const r0 = Math.max(0, Math.floor(vt / rh) - 2), r1 = Math.min(rows - 1, Math.ceil(vb / rh) + 2);
  const key = `${r0}:${r1}:${cols}:${Math.round(cw)}:${L.length}:${F.filter}:${F.q}`;
  if (!force && key === F.key) return;
  F.key = key;
  const focused = document.activeElement && g.contains(document.activeElement) ? document.activeElement.dataset.k : null;
  const text = esc(F.text || 'Sunday worship'), from = r0 * cols, to = Math.min(L.length, (r1 + 1) * cols);
  let html = '';
  const shown = new Set();
  for (let n = from; n < to; n++) {
    const x = L[n], w = defWeight(x), st = defStyle(x), pk = `${x.i}:${w}:${st}`;
    shown.add(pk);
    html += `<div class="fc" role="listitem" aria-posinset="${n + 1}" aria-setsize="${L.length}" style="transform:translate(${(n % cols) * (cw + FONT_GAP)}px,${Math.floor(n / cols) * rh}px);width:${cw}px">
      <button class="fc-main" data-act="font" data-id="${x.i}" data-k="f-${x.i}">
        <span class="fc-name">${esc(x.n)}</span>
        <span class="fc-meta">${FCAT[x.c]} · ${stylesText(x)}${F.installed.has(x.i) ? ' · <span class="on">Installed</span>' : ''}</span>
        <span class="fc-pv${F.loaded.has(pk) ? ' on' : ''}" data-pv="${pk}" style="font-family:'pv-${x.i}';font-weight:${w};font-style:${st}">${text}</span>
      </button>
      <div class="fc-act">${fontBtn(x, `fb-${x.i}`)}</div>
    </div>`;
  }
  g.innerHTML = html;
  // Drop queued previews that scrolled away, then queue the visible ones (top first).
  F.queue = F.queue.filter(q => { if (shown.has(q.key)) return true; F.loading.delete(q.key); return false; });
  for (let n = from; n < to; n++) { const x = L[n]; loadFace(x, defWeight(x), defStyle(x)); }
  if (focused) { const el = g.querySelector(`[data-k="${focused}"]`); if (el) el.focus({preventScroll:true}); }
}

function renderFontDetail(){
  const x = F.byId.get(F.open);
  if (!x) { F.open = null; renderFonts(); return; }
  const text = esc(F.text || 'Sunday worship');
  const rows = [];
  for (const st of [...x.st].sort((a, b) => (a === 'italic') - (b === 'italic'))) for (const w of x.w) rows.push([w, st]);
  $('#v-fonts').innerHTML = `<div class="dt fd">
    <div class="dt-top">
      <p class="eyebrow">Font details</p>
      <div class="dt-nav"><button class="btn-more" data-act="fclose" data-k="fd-close" aria-label="Close font details">${UI.x}</button></div>
    </div>
    <div class="fd-hd">
      <div class="dt-id">
        <h2 class="fd-name" id="fd-name"><span class="fd-pv-name" data-pv="${x.i}:${defWeight(x)}:${defStyle(x)}" style="font-family:'pv-${x.i}'">${esc(x.n)}</span></h2>
        <p class="c-meta">${FCAT[x.c]} · ${stylesText(x)}${F.installed.has(x.i) ? ' · <span class="on">Installed</span>' : ''}</p>
      </div>
      <div class="dt-act">${fontBtn(x, `fdb-${x.i}`)}</div>
    </div>
    <div class="dt-body fd-body">
      <ol class="fd-styles" aria-label="Styles">${rows.map(([w, st]) => `<li class="fd-row">
        <span class="fd-w">${WEIGHTS[w] || w}${st === 'italic' ? ' italic' : ''} · ${w}</span>
        <span class="fd-pv" data-pv="${x.i}:${w}:${st}" style="font-family:'pv-${x.i}';font-weight:${w};font-style:${st}">${text}</span>
      </li>`).join('')}</ol>
      <section aria-labelledby="fd-about">
        <h3 class="dt-h" id="fd-about">About</h3>
        <dl class="stats fd-stats">
          ${x.d ? `<div class="stat fd-wide"><dt>Designer</dt><dd>${esc(x.d)}</dd></div>` : ''}
          <div class="stat fd-wide"><dt>Licence</dt><dd>${LICENCES[x.l] || esc(x.l)}</dd></div>
          <div class="stat"><dt>Category</dt><dd>${FCAT[x.c]}</dd></div>
          <div class="stat"><dt>Styles</dt><dd>${stylesText(x)}</dd></div>
          <div class="stat fd-wide"><dt>Source</dt><dd>${x.g ? 'Google Fonts' : 'Fontsource'}</dd></div>
        </dl>
      </section>
    </div>
  </div>`;
  for (const [w, st] of rows) loadFace(x, w, st);
  $$('#v-fonts [data-pv]').forEach(el => { if (F.loaded.has(el.dataset.pv)) el.classList.add('on'); });
}

function openFont(id){
  F.returnY = window.scrollY;
  F.open = id;
  $('.head').hidden = true;
  renderFonts();
  window.scrollTo(0, 0);
  const c = $('[data-k="fd-close"]'); if (c) c.focus({preventScroll:true});
}
function closeFont(){
  const id = F.open;
  F.open = null;
  $('.head').hidden = false;
  $('#v-fonts').innerHTML = '';
  renderFonts();
  window.scrollTo(0, F.returnY);
  paintFontGrid(true);
  const el = $(`[data-k="f-${id}"]`); if (el) el.focus({preventScroll:true});
}

function fontAct(b){
  const id = b.dataset.id, x = id && F.byId && F.byId.get(id);
  switch (b.dataset.act) {
    case 'ffilter': F.filter = b.dataset.v; filterFonts(); renderFonts(); window.scrollTo(0, 0); return true;
    case 'font': if (x) openFont(id); return true;
    case 'fclose': closeFont(); return true;
    case 'finstall':
      if (!x) return true;
      if (!fontsBridge) { toast('Open Pillar Launcher to install fonts', true); return true; }
      F.tasks[id] = {percent:0}; repaintFonts();
      // Apps read fonts when they start (Paper can also rescan from Home › Font), so say when the font shows up.
      fontsBridge.install(id).then(r => toast(r.ok ? `${x.n} installed. Reopen apps that are open to use it.` : r.error, !r.ok));
      return true;
    case 'fremove':
      if (!x || !fontsBridge) return true;
      fontsBridge.remove(id).then(r => toast(r.ok ? `${x.n} removed` : r.error, !r.ok));
      return true;
  }
  return false;
}
function repaintFonts(){
  if (S.section !== 'fonts') return;
  if (F.open) renderFontDetail(); else { if (F.filter === 'installed') filterFonts(); renderFonts(); }
}
function applyFontState(st){
  F.installed = new Set(st.installed || []);
  F.tasks = st.tasks || {};
  repaintFonts();
}
function fontSearch(q){ F.q = q; filterFonts(); renderFonts(); }

let fontFrame = 0;
const onFontScroll = () => { if (!fontFrame) fontFrame = requestAnimationFrame(() => { fontFrame = 0; paintFontGrid(false); }); };
window.addEventListener('scroll', onFontScroll, {passive:true});
window.addEventListener('resize', onFontScroll);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.section === 'fonts' && F.open && pop.hidden && scrim.hidden) { e.preventDefault(); closeFont(); } });
if (!fontsSupported) { const t = document.querySelector('.tab[data-v="fonts"]'); if (t) t.hidden = true; }
if (fontsBridge) { fontsBridge.state().then(applyFontState); fontsBridge.onState(applyFontState); }
