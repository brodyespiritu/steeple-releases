// Pillar Launcher renderer: app catalog, templates, run of show, and the launcher update pill.
const ICONS = {
  present:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M7 8.5h10M8.5 11.5h7M12 16v4M8 20h8"/>',
  live:'<rect x="2.5" y="6.5" width="13" height="11" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>',
  plan:'<rect x="4" y="4.5" width="16" height="16" rx="2"/><path d="M8 2.5v4M16 2.5v4M4 9.5h16"/>',
  design:'<path d="M12 21v-5.5"/><path d="M5.5 13.5 12 3l6.5 10.5L12 17z"/>',
  photo:'<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/>',
  cut:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7.5 6l2 4M13 6l2 4M18.5 6l2 4"/>',
  sound:'<path d="M7 8.5v7M10.5 5v14M14 8v8M17.5 10v4"/>',
  docs:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  sheets:'<rect x="3.5" y="4" width="17" height="16" rx="1.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4v16"/>',
  lights:'<path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/><path d="M9.5 19h5"/>',
  checkin:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="10" r="2.6"/><path d="M7.5 17a4.5 4.5 0 0 1 9 0"/>',
  sites:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.6 3.5 5.4 3.5 8.5s-1.1 5.9-3.5 8.5c-2.4-2.6-3.5-5.4-3.5-8.5s1.1-5.9 3.5-8.5z"/>',
  pillar:'<path d="M4.5 4.5h15M6.5 7h11M8.5 7v10.5M12 7v10.5M15.5 7v10.5M6.5 17.5h11M4.5 20h15"/>'
};
const SQ = 'M32 6C13.76 6 8 11.76 8 30S13.76 54 32 54S56 48.24 56 30S50.24 6 32 6Z';
function ico(id, size, progress){
  return `<svg class="ico" viewBox="0 0 64 64" style="--c:var(--a-${id});--s:${size}px" aria-hidden="true">
    <path class="stk" d="${SQ}"/><path class="stk" d="${SQ}" transform="translate(0 4)"/>
    <path class="depth" d="${SQ}" transform="translate(0 4)"/>
    <path class="face" d="${SQ}"/>
    <g class="g" transform="translate(14 12) scale(1.5)">${ICONS[id]}</g>
    ${progress != null ? `<path class="ov" d="${SQ}"/><circle class="ring-bg" cx="32" cy="30" r="11"/><circle class="ring" data-ring="${id}" cx="32" cy="30" r="11" pathLength="100" stroke-dasharray="${progress} 100" transform="rotate(-90 32 30)"/>` : ''}
  </svg>`;
}
function icoO(id, size, dashed){
  return `<svg class="ico ico-o${dashed ? ' dash' : ''}" viewBox="0 0 64 64" style="--c:var(--a-${id});--s:${size}px" aria-hidden="true">
    <path class="face" d="${SQ}"/><g class="g" transform="translate(14 12) scale(1.5)">${ICONS[id]}</g></svg>`;
}
const sv = d => `<svg class="ui" viewBox="0 0 16 16" aria-hidden="true">${d}</svg>`;
const UI = {
  dots: sv('<circle cx="3.5" cy="8" r="1.25" fill="currentColor" stroke="none"/><circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none"/><circle cx="12.5" cy="8" r="1.25" fill="currentColor" stroke="none"/>'),
  pause: sv('<path d="M5.5 3.5v9M10.5 3.5v9"/>'),
  play: sv('<path d="M5 3.5v9l7-4.5z"/>'),
  x: sv('<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>'),
  check: sv('<path d="m3.5 8.5 3 3 6-7"/>'),
  bell: sv('<path d="M4 11.5V7.5a4 4 0 0 1 8 0v4l1 1H3z"/><path d="M6.8 14.5h2.4"/>'),
  imp: sv('<path d="M2.5 9.5v3h11v-3"/><path d="M8 2.5v7M5.2 6.8 8 9.6l2.8-2.8"/>'),
  open: sv('<path d="M6.5 3.5h6v6M12.5 3.5l-8 8"/>'),
  notes: sv('<path d="M8 2.5l1.4 3.6 3.6 1.4-3.6 1.4L8 12.5l-1.4-3.6L3 7.5l3.6-1.4z"/>'),
  trash: sv('<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/>'),
  power: sv('<path d="M8 2.5v5M4.8 4.6a4.8 4.8 0 1 0 6.4 0"/>'),
  up: sv('<path d="M8 12.5v-9M4.5 7 8 3.5 11.5 7"/>'),
  down: sv('<path d="M8 3.5v9M4.5 9 8 12.5 11.5 9"/>'),
  updown: sv('<path d="M5.5 6 8 3.5 10.5 6M5.5 10 8 12.5 10.5 10"/>'),
  gear: sv('<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v1.7M8 12.5v1.7M1.8 8h1.7M12.5 8h1.7M3.6 3.6l1.2 1.2M11.2 11.2l1.2 1.2M3.6 12.4l1.2-1.2M11.2 4.8l1.2-1.2"/>')
};

const APPS = [
  {desc:"Lyrics, scripture and announcements on every screen, plus a stage display for the band.",id:'present',name:'Pillar Present',cat:'Worship slides',imp:'Imports ProPresenter libraries',size:412,rel:'2026-11-18',ver:'4.1.2',latest:'4.2.0'},
  {desc:"Switch cameras, add lower thirds and stream to YouTube and Facebook at once.",id:'live',name:'Pillar Live',cat:'Streaming',imp:'Opens vMix presets',size:688,rel:'2026-11-04',ver:null,latest:'2.6.0',task:{kind:'install',p:37,rate:.7,paused:false}},
  {desc:"Build the order of service and schedule volunteers for every Sunday.",id:'plan',name:'Pillar Plan',cat:'Service planning',imp:'Imports from Planning Center',size:164,rel:'2026-11-11',ver:'1.8.0',latest:'1.8.0'},
  {desc:"Sermon series art, slides and social posts from church-ready templates.",id:'design',name:'Pillar Design',cat:'Graphics',imp:'Imports Canva designs as PDF',size:296,rel:'2026-10-28',ver:null,latest:'3.0.4'},
  {desc:"Organize, edit and share event photos with presets made for sanctuary light.",id:'photo',name:'Pillar Photo',cat:'Photo editing',imp:'Reads Lightroom catalogs',size:534,rel:'2026-11-20',ver:'1.9.1',latest:'2.0.0'},
  {desc:"Turn sermons into short clips for social media, with captions added for you.",id:'cut',name:'Pillar Cut',cat:'Video editing',imp:'Opens Premiere Pro XML',size:745,rel:'2026-11-02',ver:null,latest:'0.9.2'},
  {desc:"Record, clean up and publish your sermon as a podcast episode.",id:'sound',name:'Pillar Sound',cat:'Audio & podcasts',imp:'Opens Audition sessions',size:221,rel:'2026-10-21',ver:null,latest:'1.2.0'},
  {desc:"Write bulletins, sermon notes and letters with print-ready layouts.",id:'docs',name:'Pillar Docs',cat:'Documents',imp:'Opens and saves Word files',size:188,rel:'2026-10-14',ver:'5.3.0',latest:'5.3.0'},
  {desc:"Track budgets, attendance and giving with ministry templates built in.",id:'sheets',name:'Pillar Sheets',cat:'Spreadsheets',imp:'Opens and saves Excel files',size:204,rel:'2026-10-14',ver:'5.3.0',latest:'5.3.0'}
];
const COMING = [
  {desc:"Lighting cues that follow the service automatically.",id:'lights',name:'Pillar Lights',cat:'Lighting',when:'Spring'},
  {desc:"Secure kids check-in with printed name tags.",id:'checkin',name:'Pillar Check-In',cat:'Kids check-in',when:'Summer'},
  {desc:"A church website with your sermon archive built in.",id:'sites',name:'Pillar Sites',cat:'Websites',when:'Fall'}
];
const NOTES = {
  present:{v:'4.2.0',items:['Countdown timers on the stage display','Faster song search by CCLI number','Bible versions work offline']},
  photo:{v:'2.0.0',items:['Face groups for event photos','Sanctuary lighting presets','Send edits straight to Design']}
};
const TEMPLATES = [['Worship slides','present'],['Sermon series art','design'],['Livestream lower third','live'],['Order of service','plan'],['Bulletin','docs'],['Ministry budget','sheets'],['Sanctuary presets','photo'],['Sermon clip','cut']];
const RUN = [['8:45 AM','Pre-service loop','present'],['9:00 AM','Livestream','live'],['9:02 AM','Advent candle','present'],['9:05 AM','Worship: O Come, O Come, Emmanuel','present'],['9:25 AM','Scripture: Isaiah 40:1–11','present'],['9:30 AM','Sermon: Waiting in Hope','present'],['10:05 AM','Serving teams','plan']];
const H1 = {launcher:'Apps',templates:'Templates',services:'This Sunday'};

const S = {section:'launcher',q:'',notify:new Set()};
const bridge = window.steeple;      // set by src/preload.js; absent when the page is opened outside the app
let lu = {status:'idle', version:null, percent:0};
let launcherVersion = '';

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt = d => { const [y,m,dd] = d.split('-').map(Number); return `${MON[m-1]} ${dd}, ${y}`; };
const app = id => APPS.find(a => a.id === id);
const hasUpdate = a => !!a.ver && a.ver !== a.latest;
const appIcon = (a, size) => a.task ? ico(a.id, size, a.task.p) : a.ver ? ico(a.id, size, null) : icoO(a.id, size, false);

const PRODUCT = 'Pillar';
// Two-tone app name: product name in ink, app word in a deepened shade of its icon color.
const nameHtml = x => `<span class="nm-p">${PRODUCT}</span> <span class="nm-a" style="--nc:var(--a-${x.id})">${esc(x.name.slice(PRODUCT.length + 1))}</span>`;
const cardIcon = (a, size) => a.ver ? ico(a.id, size, null) : icoO(a.id, size, false);
const DL = '<svg class="ui" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>';
const SPACER = '<span class="more-sp" aria-hidden="true"></span>';

function ptext(a){
  const t = a.task, pct = Math.floor(t.p);
  const verb = t.paused ? 'Paused' : t.kind === 'install' ? 'Installing' : 'Updating';
  return `${verb} · <span class="mono">${pct}%</span>`;
}
const moreBtn = a => `<button class="btn-more" data-act="more" data-id="${a.id}" data-k="m-${a.id}" aria-label="More for ${a.name}" aria-haspopup="menu" aria-expanded="false">${UI.dots}</button>`;

function progressBtn(a){
  const t = a.task, what = t.kind === 'install' ? 'install' : 'update';
  const glyph = t.paused
    ? '<path class="pg-glyph" d="M18.5 15.5v13l10.5-6.5z"/>'
    : '<rect class="pg-glyph" x="16.5" y="15.5" width="4" height="13" rx="1.2"/><rect class="pg-glyph" x="23.5" y="15.5" width="4" height="13" rx="1.2"/>';
  return `<button class="pbtn${t.paused ? ' is-paused' : ''}" data-act="pause" data-id="${a.id}" data-k="p-${a.id}" aria-label="${t.paused ? 'Resume' : 'Pause'} ${a.name} ${what}">
    <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="pg-track" cx="22" cy="22" r="19.5"/><circle class="pg-fill" data-ring="${a.id}" cx="22" cy="22" r="19.5" pathLength="100" stroke-dasharray="${t.p} 100" transform="rotate(-90 22 22)"/>${glyph}</svg>
  </button>`;
}
function actions(a){
  if (a.task) return `${progressBtn(a)}${moreBtn(a)}`;
  if (hasUpdate(a)) return `<button class="btn btn-update" data-act="update" data-id="${a.id}" data-k="p-${a.id}" aria-label="Update ${a.name} to ${a.latest}">Update</button>${moreBtn(a)}`;
  if (a.ver) return `<button class="btn btn-open" data-act="open" data-id="${a.id}" data-k="p-${a.id}" aria-label="Open ${a.name}">Open</button>${moreBtn(a)}`;
  return `<button class="btn btn-install" data-act="install" data-id="${a.id}" data-k="p-${a.id}" aria-label="Install ${a.name}, ${a.size} MB">Install</button>${SPACER}`;
}
function meta(a){
  let st = '';
  if (a.task) st = `<span class="st st-busy" data-ptext="${a.id}">${ptext(a)}</span>`;
  else if (hasUpdate(a)) st = `<span class="st st-new">Version ${a.latest} available</span>`;
  else if (a.running) st = '<span class="st st-run">Open now</span>';
  else if (!a.ver) st = `<span class="st">${a.size} MB</span>`;
  return esc(a.cat) + st;
}
function card(a){
  return `<article class="card rc${a.ver ? '' : ' is-ghost'}" aria-labelledby="cn-${a.id}">
    ${cardIcon(a, 88)}
    <div class="rc-txt">
      <h3 class="c-name" id="cn-${a.id}">${nameHtml(a)}</h3>
      <p class="c-meta">${meta(a)}</p>
      <p class="c-desc">${esc(a.desc)}</p>
    </div>
    <div class="rc-act">${actions(a)}</div>
  </article>`;
}
function notifyBtn(c){
  const on = S.notify.has(c.id);
  return `<button class="btn btn-open${on ? ' is-on' : ''}" data-act="notify" data-id="${c.id}" data-k="n-${c.id}" aria-pressed="${on}" aria-label="Notify me about ${c.name}">${on ? UI.check + 'Notifying' : UI.bell + 'Notify me'}</button>`;
}
function comingCard(c){
  return `<article class="card rc is-ghost" aria-labelledby="cn-${c.id}">
    ${icoO(c.id, 88, true)}
    <div class="rc-txt">
      <h3 class="c-name" id="cn-${c.id}">${nameHtml(c)}</h3>
      <p class="c-meta">${c.cat}<span class="st">${c.when} 2027</span></p>
      <p class="c-desc">${esc(c.desc)}</p>
    </div>
    <div class="rc-act">${notifyBtn(c)}${SPACER}</div>
  </article>`;
}

function matches(text){ const q = S.q.trim().toLowerCase(); return !q || text.toLowerCase().includes(q); }
// An app stays in its section until a running install or update finishes, so cards never jump mid-download.
const inUpdates = a => hasUpdate(a) || !!(a.task && a.task.kind === 'update');
function group(key, title, items, extra){
  if (!items.length) return '';
  return `<section class="grp grp-${key}" aria-labelledby="g-${key}">
    <div class="grp-h"><h2 id="g-${key}">${title}<span class="n">${items.length}</span></h2>${extra || ''}</div>
    <div class="grid">${items.join('')}</div>
  </section>`;
}
function renderCatalog(){
  const hit = x => matches(`${x.name} ${x.cat} ${x.desc}`);
  const apps = APPS.filter(hit);
  const updates = apps.filter(inUpdates);
  const installed = apps.filter(a => a.ver && !inUpdates(a));
  const more = apps.filter(a => !a.ver);
  const coming = COMING.filter(hit);
  const ready = APPS.filter(a => hasUpdate(a) && !a.task).length;
  const updAll = `<button class="btn-accent" data-act="updateall" data-k="updall"${ready ? '' : ' disabled'}>${DL}${ready ? 'Update all' : 'Updating…'}</button>`;
  const html = group('upd', 'Updates', updates.map(card), updAll)
    + group('inst', 'Installed', installed.map(card))
    + group('more', 'Get more', more.map(card))
    + group('soon', 'Coming in 2027', coming.map(comingCard));
  $('#catalog').innerHTML = html || `<div class="empty"><p>No apps match “${esc(S.q.trim())}”.</p><button class="btn btn-open btn-sm" data-act="clear-search" data-k="clear">Clear search</button></div>`;
}
function renderTemplates(){
  $('#tplGrid').innerHTML = TEMPLATES.map(([name, id], i) => {
    const a = app(id), t = a.task;
    let act;
    if (t && t.kind === 'install') act = `<div class="tpl-wait"><span>Installing ${a.name}</span><span class="mono" data-pct="${id}">${Math.floor(t.p)}%</span></div>`;
    else if (a.ver) act = `<button class="btn btn-open" data-act="tpl" data-id="${id}" data-v="${i}" data-k="tp-${i}" aria-label="Use ${name} template">Use template</button>`;
    else act = `<button class="btn btn-install" data-act="install" data-id="${id}" data-k="tp-${i}">Install ${a.name}</button>`;
    return `<article class="card tpl${!a.ver && !t ? ' is-ghost' : ''}">${appIcon(a, 72)}<h3 class="c-name">${name}</h3><p class="c-cat">Opens in ${a.name}</p><div class="c-foot">${act}</div></article>`;
  }).join('');
}
function renderServices(){
  $('#runBody').innerHTML = RUN.map(([time, cue, id], i) => {
    const a = app(id), t = a.task;
    let st, act = '';
    if (a.ver) st = `<span class="chip chip-installed">Ready</span>`;
    else if (t) st = `<span class="chip chip-${t.paused ? 'paused' : 'downloading'}">${t.paused ? 'Paused' : 'Installing'} <span class="mono" data-pct="${id}">${Math.floor(t.p)}%</span></span>`;
    else { st = `<span class="chip chip-none">Not installed</span>`; act = `<button class="btn btn-install btn-sm" data-act="install" data-id="${id}" data-k="ro-${i}">Install ${a.name}</button>`; }
    return `<tr><td class="col-time">${time}</td><td class="col-cue">${esc(cue)}</td><td class="col-app"><div class="t-app">${appIcon(a, 28)}<span class="t-name">${nameHtml(a)}</span></div></td><td class="col-status">${st}</td><td class="col-act"><div class="t-acts">${act}</div></td></tr>`;
  }).join('');
}
function render(){
  const k = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : null;
  if (S.section === 'launcher') renderCatalog();
  else if (S.section === 'templates') renderTemplates();
  else renderServices();
  if (k) { const el = document.querySelector(`[data-k="${k}"]`); if (el && el !== document.activeElement) el.focus({preventScroll:true}); }
  if (!pop.hidden && popTrigger && !document.contains(popTrigger)) {
    const nt = popTrigger.dataset.k && document.querySelector(`[data-k="${popTrigger.dataset.k}"]`);
    if (nt) { popTrigger = nt; nt.setAttribute('aria-expanded', 'true'); } else closePop(false);
  }
}
function paint(a){
  const p = a.task.p;
  $$(`[data-ring="${a.id}"]`).forEach(el => el.setAttribute('stroke-dasharray', `${p} 100`));
  $$(`[data-bar="${a.id}"]`).forEach(el => el.style.width = p + '%');
  $$(`[data-pct="${a.id}"]`).forEach(el => el.textContent = Math.floor(p) + '%');
  $$(`[data-ptext="${a.id}"]`).forEach(el => el.innerHTML = ptext(a));
}

/* Toast */
let toastTimer;
function toast(msg){
  const el = $('#toast');
  el.innerHTML = `${UI.check}<span>${esc(msg)}</span>`;
  el.hidden = true; void el.offsetWidth; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3400);
}

/* Popover menus */
const pop = $('#pop');
let popTrigger = null;
function openPop(trigger, html, role, label){
  if (popTrigger === trigger && !pop.hidden) { closePop(true); return; }
  closePop(false);
  pop.innerHTML = html;
  pop.setAttribute('role', role);
  pop.setAttribute('aria-label', label);
  pop.hidden = false;
  popTrigger = trigger;
  trigger.setAttribute('aria-expanded', 'true');
  const r = trigger.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  let left = Math.min(Math.max(8, r.right - w), window.innerWidth - w - 8);
  let top = r.bottom + 6;
  if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 6);
  pop.style.left = left + 'px'; pop.style.top = top + 'px';
  const first = pop.querySelector('button:not(:disabled)');
  if (first) first.focus({preventScroll:true});
}
function closePop(refocus){
  if (pop.hidden) return;
  pop.hidden = true;
  if (popTrigger) { popTrigger.setAttribute('aria-expanded', 'false'); if (refocus && document.contains(popTrigger)) popTrigger.focus({preventScroll:true}); }
  popTrigger = null;
}
function moreMenu(a){
  if (a.task) {
    const what = a.task.kind === 'install' ? 'install' : 'update';
    return `<button role="menuitem" data-act="pause" data-id="${a.id}">${a.task.paused ? UI.play + 'Resume' : UI.pause + 'Pause'}</button><hr><button role="menuitem" class="danger" data-act="cancel" data-id="${a.id}">${UI.x}Cancel ${what}</button>`;
  }
  const ok = !!a.ver && !a.task;
  const first = a.running
    ? `<button role="menuitem" data-act="quit" data-id="${a.id}">${UI.power}Quit ${a.name}</button>`
    : `<button role="menuitem" data-act="open" data-id="${a.id}"${ok ? '' : ' disabled'}>${UI.open}Open</button>`;
  return `${first}<button role="menuitem" data-act="notes" data-id="${a.id}"${NOTES[a.id] ? '' : ' disabled'}>${UI.notes}What's new</button><hr><button role="menuitem" class="danger" data-act="remove" data-id="${a.id}"${ok ? '' : ' disabled'}>${UI.trash}Remove</button>`;
}
function accountMenu(){
  return `<div class="who" role="presentation"><b>Maria Okafor</b><span>Media director · Ministry plan</span></div><hr><button role="menuitem" data-act="acct">${UI.gear}Account settings</button>${launcherVersion ? `<hr><div class="who ver" role="presentation"><span class="mono">Pillar Launcher ${launcherVersion}</span></div>` : ''}`;
}

/* What's new dialog */
const scrim = $('#scrim'), dlg = $('#dlg');
let dlgReturn = null;
function openNotes(a){
  const n = NOTES[a.id];
  dlgReturn = popTrigger || document.activeElement;
  closePop(false);
  dlg.innerHTML = `<div class="dlg-h">${a.ver ? ico(a.id, 52, null) : icoO(a.id, 52, false)}<div><h2 id="dlgTitle">What's new in ${a.name} ${n.v}</h2><p class="mono">${fmt(a.rel)} · ${a.size} MB</p></div><button class="dlg-x" data-act="dlg-close" aria-label="Close">${UI.x}</button></div>
    <ul class="notes">${n.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <div class="dlg-f">${hasUpdate(a) && !a.task ? `<button class="btn btn-update" data-act="update" data-id="${a.id}">Update to ${a.latest}</button>` : ''}<button class="btn btn-open" data-act="dlg-close">Close</button></div>`;
  scrim.hidden = false;
  dlg.querySelector('.dlg-x').focus();
}
function closeDlg(){
  if (scrim.hidden) return;
  scrim.hidden = true;
  if (dlgReturn && document.contains(dlgReturn)) dlgReturn.focus({preventScroll:true});
  else if (dlgReturn && dlgReturn.dataset && dlgReturn.dataset.k) { const el = document.querySelector(`[data-k="${dlgReturn.dataset.k}"]`); if (el) el.focus({preventScroll:true}); }
  dlgReturn = null;
}

/* App actions */
function startTask(a, kind){
  if (a.task) return;
  a.task = {kind, p:0, rate: kind === 'install' ? 1.3 : 2.5, paused:false};
}
function finish(a){
  const kind = a.task.kind;
  a.ver = a.latest; a.task = null;
  toast(kind === 'install' ? `${a.name} ${a.ver} installed` : `${a.name} updated to ${a.ver}`);
}
function openApp(a){
  if (!a.ver || a.task) return;
  if (a.running) { toast(`${a.name} is already open`); return; }
  a.running = true;
  toast(`Opening ${a.name} ${a.ver}`);
}

/* Launcher self-update pill: shows the state the main process's updater pushes (src/main.js) */
function paintPill(){
  const pill = $('#pill'), txt = $('#pillText'), btn = $('#pillBtn'), bar = $('#pillBar');
  const st = lu.status;
  const show = st === 'available' || st === 'downloading' || st === 'ready' || (st === 'error' && !!lu.version);
  pill.hidden = !show;
  if (!show) return;
  pill.dataset.state = st === 'available' ? 'needed' : st;
  bar.hidden = st !== 'downloading';
  btn.hidden = st === 'downloading';
  if (st === 'available') { txt.textContent = 'Update needed'; btn.textContent = 'Update'; btn.setAttribute('aria-label', `Update Pillar Launcher to ${lu.version}`); }
  else if (st === 'downloading') { const p = Math.floor(lu.percent || 0); txt.textContent = `Downloading ${p}%`; $('#pillFill').style.width = p + '%'; }
  else if (st === 'ready') { txt.textContent = 'Update ready'; btn.textContent = 'Restart'; btn.setAttribute('aria-label', 'Restart Pillar Launcher to finish updating'); }
  else { txt.textContent = 'Update failed'; btn.textContent = 'Retry'; btn.setAttribute('aria-label', 'Retry the Pillar Launcher update'); }
}
function onUpdateState(s){
  const was = lu.status;
  lu = s || lu;
  const lost = document.activeElement === document.body;
  paintPill();
  if (was === 'downloading' && lu.status === 'ready' && lost) $('#pillBtn').focus({preventScroll:true});
}

/* Clicks */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!pop.hidden && !e.target.closest('#pop') && b !== popTrigger) closePop(false);
  if (e.target === scrim) { closeDlg(); return; }
  if (!b || b.disabled) return;
  const id = b.dataset.id, v = b.dataset.v, a = id ? app(id) : null;
  const inPop = !!b.closest('#pop'), inDlg = !!b.closest('#dlg');
  if (inPop && b.dataset.act !== 'notes') closePop(true);
  if (inDlg) closeDlg();
  switch (b.dataset.act) {
    case 'section':
      S.section = v;
      $$('.tab').forEach(t => t.dataset.v === v ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
      ['launcher','templates','services'].forEach(s => { $('#v-' + s).hidden = s !== v; });
      $('#h1').textContent = H1[v];
      $('#searchBox').hidden = v !== 'launcher';
      render(); break;
    case 'clear-search': $('#q').value = ''; S.q = ''; render(); $('#q').focus(); break;
    case 'updateall': {
      const xs = APPS.filter(x => hasUpdate(x) && !x.task);
      xs.forEach(x => startTask(x, 'update'));
      if (xs.length) toast(`Updating ${xs.map(x => x.name).join(' and ')}`);
      render(); break;
    }
    case 'install': startTask(a, 'install'); render(); break;
    case 'update': startTask(a, 'update'); render(); break;
    case 'open': openApp(a); render(); break;
    case 'quit': a.running = false; toast(`${a.name} closed`); render(); break;
    case 'pause': a.task.paused = !a.task.paused; render(); break;
    case 'cancel': {
      const kind = a.task.kind; a.task = null;
      toast(kind === 'install' ? `${a.name} download canceled` : `${a.name} stays on ${a.ver}`);
      render(); break;
    }
    case 'remove': a.ver = null; a.running = false; toast(`${a.name} removed · ${a.size} MB freed`); render(); break;
    case 'more': openPop(b, moreMenu(a), 'menu', `${a.name} options`); break;
    case 'notes': openNotes(a); break;
    case 'dlg-close': break;
    case 'notify': {
      const c = COMING.find(x => x.id === id);
      if (S.notify.has(id)) { S.notify.delete(id); toast(`Notifications off for ${c.name}`); }
      else { S.notify.add(id); toast(`We'll let you know when ${c.name} is ready`); }
      render(); break;
    }
    case 'tpl': {
      const name = TEMPLATES[+v][0];
      a.running = true; toast(`${name} opened in ${a.name}`); break;
    }
    case 'account': openPop(b, accountMenu(), 'menu', 'Account'); break;
    case 'acct': toast('Account settings open in your browser'); break;
    case 'lu':
      if (!bridge) break;
      if (lu.status === 'ready') bridge.installUpdate();
      else { onUpdateState({...lu, status:'downloading', percent:0}); bridge.downloadUpdate(); }
      break;
  }
});

$('#q').addEventListener('input', e => { S.q = e.target.value; render(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!scrim.hidden) { closeDlg(); return; }
    if (!pop.hidden) { closePop(true); return; }
  }
  if (!pop.hidden && pop.contains(document.activeElement) && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End')) {
    e.preventDefault();
    const items = Array.from(pop.querySelectorAll('button:not(:disabled)'));
    let i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') i = (i + 1) % items.length;
    else if (e.key === 'ArrowUp') i = (i - 1 + items.length) % items.length;
    else if (e.key === 'Home') i = 0; else i = items.length - 1;
    items[i].focus();
  }
  if (e.key === 'Tab' && !pop.hidden && pop.contains(document.activeElement)) closePop(false);
  if (e.key === 'Tab' && !scrim.hidden) {
    const f = Array.from(dlg.querySelectorAll('button:not(:disabled)'));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.addEventListener('resize', () => closePop(false));
window.addEventListener('scroll', () => closePop(false), {passive:true});

/* Progress loop: updates rings, bars and labels in place; re-renders only when a state changes */
setInterval(() => {
  let changed = false;
  for (const a of APPS) {
    const t = a.task;
    if (!t || t.paused) continue;
    t.p = Math.min(100, t.p + t.rate);
    if (t.p >= 100) { finish(a); changed = true; } else paint(a);
  }
  if (changed) render();
}, 100);

render();
paintPill();
if (bridge) {
  bridge.onUpdateState(onUpdateState);
  bridge.updateState().then(onUpdateState);
  bridge.version().then(v => {
    launcherVersion = v;
    // After a restart into a new version, say so once.
    try {
      const prev = localStorage.getItem('pillar.launcherVersion');
      if (prev && prev !== v) toast(`Pillar Launcher updated to ${v}`);
      localStorage.setItem('pillar.launcherVersion', v);
    } catch (e) { /* storage unavailable: skip the toast */ }
  });
}
