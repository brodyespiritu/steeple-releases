// Pillar Launcher renderer: app catalog, templates, run of show, and the launcher update pill.
const ICONS = {
  present:'<rect x="2.5" y="3.5" width="19" height="13" rx="4"/><path d="M12 16.5v4M8 20.5h8M8.5 10h7"/>',
  live:'<rect x="2" y="6" width="13.5" height="12" rx="4"/><path d="M15.5 10.4l3.9-2.5c.9-.6 2.1.1 2.1 1.2v5.8c0 1.1-1.2 1.8-2.1 1.2l-3.9-2.5z"/>',
  plan:'<rect x="3" y="4.5" width="18" height="16.5" rx="4"/><path d="M8 2.5v4M16 2.5v4M3 10.5h18M8 15.5h.01M12 15.5h.01M16 15.5h.01"/>',
  design:'<path d="M12 2.8 18.6 13 12 19 5.4 13z"/><path d="M12 19v2.7M12 9.5v3.4"/>',
  fig:'<path d="M3 16C6.5 4 12 4 12 12S17.5 20 21 8" fill="none"/><rect x="0.6" y="13.6" width="4.8" height="4.8" rx="1.2"/><rect x="18.6" y="5.6" width="4.8" height="4.8" rx="1.2"/>',
  photo:'<rect x="2.5" y="4" width="19" height="16" rx="4"/><path d="m3 16.8 5-5 4.2 4.2 2.6-2.6 4.6 4.6M16.2 8.6h.01"/>',
  video:'<rect x="2.5" y="5" width="19" height="15.5" rx="4"/><path d="M2.5 10.2h19M8.6 5l2.4 5.2M14.4 5l2.4 5.2"/>',
  sound:'<path d="M5 10v4M9.3 6v12M13.7 8.5v7M18 10.5v3"/>',
  paper:'<path d="M8 2.5h5.6l5.4 5.4V17.5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-11a4 4 0 0 1 4-4z"/><path d="M13.6 2.5v3.4a2 2 0 0 0 2 2H19M8.5 12.5h7M8.5 16.5h4.5"/>',
  sheets:'<rect x="3" y="3.5" width="18" height="17" rx="4"/><path d="M3 10h18M3 14.5h18M10 3.5v17"/>',
  mail:'<rect x="2.5" y="5" width="19" height="14.5" rx="4"/><path d="m3.6 7.6 6.9 5.1a2.5 2.5 0 0 0 3 0l6.9-5.1"/>',
  text:'<path d="M6.5 3.5H17.5A4 4 0 0 1 21.5 7.5V13A4 4 0 0 1 17.5 17H11.5L6.5 21V17A4 4 0 0 1 2.5 13V7.5A4 4 0 0 1 6.5 3.5Z"/><path d="M7.5 8.5h9M7.5 12h5.5"/>',
  drop:'<path d="M2.5 8.5a4 4 0 0 1 4-4h3.3l2.2 2.5h5.5a4 4 0 0 1 4 4v6.5a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4z"/><path d="M12 10.8v5.4M9.6 13.8 12 16.2l2.4-2.4"/>',
  lights:'<path d="M12 2.5a6.5 6.5 0 0 0-3.9 11.7c.6.5 1 1.2 1 2v.8h5.8v-.8c0-.8.4-1.5 1-2A6.5 6.5 0 0 0 12 2.5z"/><path d="M10 20.8h4"/>',
  checkin:'<rect x="3.5" y="3" width="17" height="18" rx="4"/><circle cx="12" cy="10" r="2.7"/><path d="M7.8 17a4.2 4.2 0 0 1 8.4 0"/>',
  sites:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z"/>',
  pillar:'<path d="M4.5 5h15M8 9v8M12 9v8M16 9v8M4.5 20.5h15"/>'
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
  people: sv('<circle cx="6" cy="5.5" r="2.25"/><path d="M2 13c0-2.2 1.8-4 4-4s4 1.8 4 4M10.6 3.6a2.25 2.25 0 1 1 0 4.1M11.8 9.3c1.3.5 2.2 1.8 2.2 3.7"/>'),
  left: sv('<path d="M10 3.5 5.5 8l4.5 4.5"/>'),
  right: sv('<path d="M6 3.5 10.5 8 6 12.5"/>'),
  gear: sv('<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v1.7M8 12.5v1.7M1.8 8h1.7M12.5 8h1.7M3.6 3.6l1.2 1.2M11.2 11.2l1.2 1.2M3.6 12.4l1.2-1.2M11.2 4.8l1.2-1.2"/>')
};

// What each app is. Its state is real: installed copies come from the launcher (src/apps.js, 1.0.6+),
// and the latest version, size, release date and platforms from the published app list (apps.json).
// Apps that aren't in the list yet show as "In development".
const APPS = [
  {desc:"Lyrics, scripture and announcements on the big screen, plus a stage display for the band.",id:'present',name:'Pillar Present',cat:'Worship slides'},
  {desc:"Switch cameras, add lower thirds and stream to YouTube and Facebook at once.",id:'live',name:'Pillar Live',cat:'Streaming'},
  {desc:"Build the order of service and schedule volunteers for every Sunday.",id:'plan',name:'Pillar Plan',cat:'Service planning'},
  {desc:"Sermon series art, slides and social posts from church-ready templates.",id:'design',name:'Pillar Design',cat:'Graphics'},
  {desc:"Design your church website and app screens, then click through them as a prototype.",id:'fig',name:'Pillar Fig',cat:'Interface design'},
  {desc:"Organize, edit and export event photos with presets made for sanctuary light.",id:'photo',name:'Pillar Photo',cat:'Photo editing'},
  {desc:"Turn sermons into short clips for social media, with captions added for you.",id:'video',name:'Pillar Video',cat:'Video editing'},
  {desc:"Record, clean up and publish your sermon as a podcast episode.",id:'sound',name:'Pillar Sound',cat:'Audio & podcasts'},
  {desc:"Write bulletins, sermon notes and letters with print-ready layouts.",id:'paper',name:'Pillar Paper',cat:'Documents'},
  {desc:"Track budgets, attendance and giving with ministry templates built in.",id:'sheets',name:'Pillar Sheets',cat:'Spreadsheets'},
  {desc:"Church office mail, the staff calendar and contacts in one app.",id:'mail',name:'Pillar Mail',cat:'Email & calendar'},
  {desc:"Text groups, answer replies in one shared inbox and schedule reminders.",id:'text',name:'Pillar Text',cat:'Texting'},
  {desc:"Share sermon slides, event photos and service videos with your team, synced to every Mac.",id:'drop',name:'Pillar Drop',cat:'File sharing'}
].map(a => ({...a, ver:null, latest:null, size:null, rel:null, platforms:'', avail:false, task:null}));
const COMING = [
  {desc:"Lighting cues that follow the service automatically.",id:'lights',name:'Pillar Lights',cat:'Lighting',when:'Spring'},
  {desc:"Secure kids check-in with printed name tags.",id:'checkin',name:'Pillar Check-In',cat:'Kids check-in',when:'Summer'},
  {desc:"A church website with your sermon archive built in.",id:'sites',name:'Pillar Sites',cat:'Websites',when:'Fall'}
];
const NOTES = {};   // release notes per app, from the app list
const TEMPLATES = [['Worship slides','present'],['Sermon series art','design'],['Livestream lower third','live'],['Order of service','plan'],['Bulletin','paper'],['Ministry budget','sheets'],['Sanctuary presets','photo'],['Sermon clip','video']];
const RUN = [['8:45 AM','Pre-service loop','present'],['9:00 AM','Livestream','live'],['9:02 AM','Advent candle','present'],['9:05 AM','Worship: O Come, O Come, Emmanuel','present'],['9:25 AM','Scripture: Isaiah 40:1–11','present'],['9:30 AM','Sermon: Waiting in Hope','present'],['10:05 AM','Serving teams','plan']];
const H1 = {launcher:'Apps',templates:'Templates',services:'This Sunday',fonts:'Fonts'};
// Details view content: a longer description and three church-specific features per app.
const INFO = {
  present:{about:"Lay out each Sunday's service from your song library, scripture and uploaded slides, then run it on the sanctuary screens and a stage display for the platform.",
    features:[["Stage display for the band","Current and next slide, a clock, a countdown and messages from the booth."],["Songs from SongSelect","Sign in to SongSelect inside the app, and every song you download joins your library with its copyright and song number for the slides."],["Slides from pictures","Drop in pictures of your slides and their words show on the stage display too."]]},
  live:{about:"Switch between cameras, put a speaker's name or a verse on screen, and send the service to every platform from one window.",
    features:[["Built for volunteers","Big camera buttons and a clear preview that a first-time volunteer can run on Sunday."],["Titles and scripture on screen","Type a speaker's name or a verse and put it over any camera as a lower third."],["Stream everywhere at once","Go live on YouTube, Facebook and your church website at the same time."]]},
  plan:{about:"Lay out each service minute by minute, assign songs and readers, and schedule every team from one calendar. Planning Center data imports, so past services and team rosters come along.",
    features:[["Service order with timings","Drag items into order and see when each one starts and how long the service runs."],["Volunteer scheduling","Send requests to each team, see who accepted and find a sub when someone can't make it."],["Cues for Present and Live","Songs, scripture and lower thirds flow into slides and the stream on their own."]]},
  design:{about:"Make sermon series art, slide backgrounds, bulletin covers and social posts sized for every platform. Canva designs import as PDF, so nothing has to be rebuilt.",
    features:[["Templates for the church year","Series art for Advent, Lent and Easter, plus announcements and event promos."],["One design, every size","Resize a series graphic for slides, Instagram, YouTube and the bulletin in one click."],["Your church's brand kit","Your logo, colors and fonts are ready in every new design."]]},
  fig:{about:"Design your church's website, app screens and sign-up pages with frames, auto layout and components, then click through them as a prototype before anything is built. Sharing on your local network works today; online sharing needs a server of your own.",
    features:[["Church templates","A church website, app screens for sermon notes, events and giving, and an event sign-up page, ready to make your own."],["Every size in one right-click","Social posts, flyers, bulletins, posters and banners, drawn to scale and easy to search."],["Click through before you build","Link screens together and present them, so your team can try the flow first."]]},
  photo:{about:"Bring in photos from Sunday services, baptisms and events, fix tricky sanctuary lighting in one click, and export them sized for slides, print and the web. Lightroom Classic catalogs import with ratings, keywords and collections, and photos stay where they are.",
    features:[["Sanctuary lighting presets","Correct warm stage lights and dim rooms so faces look natural, with presets for baptisms and church events too."],["Albums for every event","Gather each service's photos into an album, then rate and pick the best ones."],["Sizes for every use","Export for worship slides, the projector, the bulletin, the website or an email to families in one click."]]},
  video:{about:"Turn the service recording into short clips sized for Instagram, TikTok and YouTube Shorts, or a full edit for the screens. Captions are made on your Mac, so sermon audio never goes online.",
    features:[["Clips from the sermon","Switch to vertical in one click and drag to reframe the speaker, with templates for sermon clips, announcements and testimonies."],["Captions made on your Mac","Each spoken word is highlighted as it's said, in five caption styles, and any word is easy to fix."],["Clear sermon sound","Take out hum and hiss, and the music drops on its own when someone speaks."]]},
  sound:{about:"Record or import the sermon, clean up the room sound, and publish it as a podcast episode with show notes. Audition sessions open as they are.",
    features:[["One-click cleanup","Reduce sanctuary echo, air-conditioning hum and coughs without an audio engineer."],["Publish to podcast apps","Episodes go to Apple Podcasts and Spotify with artwork from your sermon series."],["Trim to the sermon","Cut the music and announcements from the full service recording in a few clicks."]]},
  paper:{about:"Write the weekly bulletin, sermon notes and letters to your congregation with layouts that print cleanly on any office printer. Word files open and save, so staff keep sharing documents the way they do now.",
    features:[["Bulletin layouts","Weekly bulletins with the order of worship, the week ahead and giving already laid out."],["Sermon note sheets","Note sheets with the passage, a three-point outline, discussion questions and space to write."],["Opens Word documents","Open and save .docx files, so nothing changes for volunteers."]]},
  sheets:{about:"Track ministry budgets, weekly attendance and giving with templates made for churches. Excel files open and save, so your treasurer's spreadsheets keep working.",
    features:[["Ministry budgets","Budget against actual for each ministry, ready for the finance meeting."],["Attendance by service","Log each service's attendance and see the trend across the year."],["Opens Excel files","Open and save the .xlsx files your treasurer already uses."]]},
  mail:{about:"Read and answer the church office's email, keep the staff calendar and look up contacts in one window. Works with Gmail (with an app password), iCloud and most church email hosting; Microsoft 365, Outlook.com and Google sign-in are coming.",
    features:[["One inbox for the office","Conversations, flags, rules and search for every account the office uses."],["The staff calendar","Services, meetings and rehearsals by day, week or month, with invitations."],["Everyone's details","Contacts for staff and volunteers, with their recent mail on each card."]]},
  text:{about:"Text the whole church or one group at a time, answer replies together in a shared inbox, and schedule reminders and welcome texts that wait for quiet hours in each person's time zone. It sends through a built-in test carrier for now: real texting needs an account with a texting provider and carrier registration, and the app's checklist gathers what registration asks for.",
    features:[["Group texts with names filled in","Text a group, a tag or everyone with each person's name filled in, and see the cost before you send."],["One inbox for the staff","Replies land in a shared inbox where conversations are assigned, answered and marked done."],["Opt-outs handled for you","STOP, START and HELP are answered automatically, every consent change is recorded, and opted-out numbers are never texted."]]},
  drop:{about:"Keep every ministry's files in one place, share folders with staff and volunteers, and collect photos from families who don't have an account. Each Mac keeps a folder in step with the team's files.",
    features:[["Shared folders for every team","Share a folder with staff or volunteers as can edit or can view, or send a link with a password and an expiry date."],["Synced to every Mac","A Pillar Drop folder on each Mac stays in step both ways, and keeps syncing from the menu bar."],["Nothing gets lost","Every change keeps the old version, and deleted files can be brought back for 30 days."]]}
};
// Real screenshots per app (files in src/renderer/shots). Apps without real screenshots get no gallery.
const SHOTS = {
  present:[
    {src:'shots/present-1.jpg', cap:'The layout: the whole service in one scroll, with a countdown running'},
    {src:'shots/present-2.jpg', cap:'Scripture lookup, with Psalm 23:1–4 ready to show'},
    {src:'shots/present-3.jpg', cap:'The slide editor, with the song\'s credits on every slide'}
  ],
  paper:[
    {src:'shots/paper-1.jpg', cap:'A Sunday bulletin from the built-in church templates'},
    {src:'shots/paper-2.jpg', cap:'Sermon notes with scripture, the big idea and an outline'},
    {src:'shots/paper-3.jpg', cap:'Church templates: bulletins, sermon notes, letters and minutes'}
  ],
  fig:[
    {src:'shots/fig-1.jpg', cap:'The church website template in the editor'},
    {src:'shots/fig-2.jpg', cap:'Church app screens linked into a prototype'},
    {src:'shots/fig-3.jpg', cap:'Every size in one right-click, drawn to scale'}
  ],
  design:[
    {src:'shots/design-1.jpg', cap:'The Advent series graphic in the editor'},
    {src:'shots/design-2.jpg', cap:'Church templates, blank sizes and your brand kit'},
    {src:'shots/design-3.jpg', cap:'The same design resized for Instagram in one click'}
  ],
  live:[
    {src:'shots/live-1.jpg', cap:'The console on air, with a lower third over the stage camera'},
    {src:'shots/live-2.jpg', cap:'Adding a scripture title'},
    {src:'shots/live-3.jpg', cap:'Streaming to YouTube, Facebook and your own server at once'}
  ],
  sheets:[
    {src:'shots/sheets-1.jpg', cap:'A ministry budget with budget against actual'},
    {src:'shots/sheets-2.jpg', cap:'Church templates for budgets, attendance and giving'},
    {src:'shots/sheets-3.jpg', cap:'Attendance by service, with a four-week average'}
  ],
  photo:[
    {src:'shots/photo-1.jpg', cap:'The Dim Sanctuary preset, with the church presets listed first'},
    {src:'shots/photo-2.jpg', cap:'Before and after, side by side'},
    {src:'shots/photo-3.jpg', cap:'Export sizes for slides, the projector, print and the web'}
  ],
  video:[
    {src:'shots/video-1.jpg', cap:'A vertical sermon clip, with captions made on the Mac'},
    {src:'shots/video-2.jpg', cap:'The mixer, with the sermon cleaned of background noise'},
    {src:'shots/video-3.jpg', cap:'A vertical clip exported and checked, ready to upload'}
  ],
  text:[
    {src:'shots/text-1.jpg', cap:'A prayer request answered from the shared inbox'},
    {src:'shots/text-2.jpg', cap:'A group text to the choir, with each name filled in and the cost shown'},
    {src:'shots/text-3.jpg', cap:'Scheduled and repeating texts for the weeks ahead'}
  ],
  mail:[
    {src:'shots/mail-1.jpg', cap:'The church office inbox, with the order of service open'},
    {src:'shots/mail-2.jpg', cap:'The staff calendar for the first week of Advent'},
    {src:'shots/mail-3.jpg', cap:'A contact card with recent mail'}
  ],
  drop:[
    {src:'shots/drop-1.jpg', cap:'All files, with shared folders for each ministry'},
    {src:'shots/drop-2.jpg', cap:'A sermon slide with comments from the team'},
    {src:'shots/drop-3.jpg', cap:'The Pillar Drop folder, in step on this Mac'}
  ]
};


const S = {section:'launcher',q:'',notify:new Set(),detail:null,shot:0};   // detail: id of the app whose details are open; shot: its gallery position
const bridge = window.steeple;      // set by src/preload.js; absent when the page is opened outside the app
let lu = {status:'idle', version:null, percent:0};
let launcherVersion = '';
let channel = null;   // 'stable' | 'nightly'; stays null on launchers older than 1.0.5, which can't switch
// 1.0.5-nightly.202611300512 → "1.0.5 nightly · Nov 30"
function fmtVersion(v){
  const m = /^(\d+\.\d+\.\d+)-nightly\.(\d{4})(\d{2})(\d{2})/.exec(v || '');
  return m ? `${m[1]} nightly · ${MON[+m[3] - 1]} ${+m[4]}` : v;
}
const isNightlyVersion = v => /-nightly\./.test(v || '');

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt = d => { const [y,m,dd] = d.split('-').map(Number); return `${MON[m-1]} ${dd}, ${y}`; };
const app = id => APPS.find(a => a.id === id);
const hasUpdate = a => !!a.ver && a.ver !== a.latest;
const appIcon = (a, size) => ico(a.id, size, a.task ? a.task.p : null);

const PRODUCT = 'Pillar';
// Two-tone app name: product name in ink, app word in a deepened shade of its icon color.
const nameHtml = x => `<span class="nm-p">${PRODUCT}</span> <span class="nm-a" style="--nc:var(--a-${x.id})">${esc(x.name.slice(PRODUCT.length + 1))}</span>`;
const cardIcon = (a, size) => ico(a.id, size, null);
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
  if (t.real) return `<span class="pbtn" role="img" data-k="p-${a.id}" aria-label="${t.kind === 'install' ? 'Installing' : 'Updating'} ${a.name}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="pg-track" cx="22" cy="22" r="19.5"/><circle class="pg-fill" data-ring="${a.id}" cx="22" cy="22" r="19.5" pathLength="100" stroke-dasharray="${t.p} 100" transform="rotate(-90 22 22)"/></svg></span>`;
  const glyph = t.paused
    ? '<path class="pg-glyph" d="M18.5 15.5v13l10.5-6.5z"/>'
    : '<rect class="pg-glyph" x="16.5" y="15.5" width="4" height="13" rx="1.2"/><rect class="pg-glyph" x="23.5" y="15.5" width="4" height="13" rx="1.2"/>';
  return `<button class="pbtn${t.paused ? ' is-paused' : ''}" data-act="pause" data-id="${a.id}" data-k="p-${a.id}" aria-label="${t.paused ? 'Resume' : 'Pause'} ${a.name} ${what}">
    <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="pg-track" cx="22" cy="22" r="19.5"/><circle class="pg-fill" data-ring="${a.id}" cx="22" cy="22" r="19.5" pathLength="100" stroke-dasharray="${t.p} 100" transform="rotate(-90 22 22)"/>${glyph}</svg>
  </button>`;
}
const soon = a => !a.avail && !a.ver;   // not published yet
function actions(a){
  if (soon(a)) return `${notifyBtn(a)}${SPACER}`;
  if (a.task) return `${progressBtn(a)}${moreBtn(a)}`;
  if (hasUpdate(a)) return `<button class="btn btn-update" data-act="update" data-id="${a.id}" data-k="p-${a.id}" aria-label="Update ${a.name} to ${a.latest}">Update</button>${moreBtn(a)}`;
  if (a.ver) return `<button class="btn btn-open" data-act="open" data-id="${a.id}" data-k="p-${a.id}" aria-label="Open ${a.name}">Open</button>${moreBtn(a)}`;
  return `<button class="btn btn-install" data-act="install" data-id="${a.id}" data-k="p-${a.id}" aria-label="Install ${a.name}${a.size ? `, ${a.size} MB` : ''}">Install</button>${SPACER}`;
}
function meta(a){
  let st = '';
  if (soon(a)) st = '<span class="st">In development</span>';
  else if (a.task) st = `<span class="st st-busy" data-ptext="${a.id}">${ptext(a)}</span>`;
  else if (hasUpdate(a)) st = `<span class="st st-new">Version ${a.latest} available</span>`;
  else if (!a.ver && a.size) st = `<span class="st">${a.size} MB</span>`;
  return esc(a.cat) + st;
}
// Hover design behind each app card: elements from inside the app, drawn in its colour on a 360 × 200 frame
// at the card's right edge. Classes: l = line, f = faint fill, s = stronger fill, k = solid.
const bars = (x0, cy, step, hs, w) => hs.map((h, i) => `M${x0 + i * step} ${cy - h / 2}V${cy + h / 2}`).join('');
const CARD_ART = {
  present: `<rect class="f" x="150" y="26" width="180" height="102" rx="10"/><path class="l" d="M190 64h100M205 80h70M198 96h84"/>
    <rect class="f" x="150" y="140" width="52" height="30" rx="5"/><rect class="l" x="210" y="140" width="52" height="30" rx="5"/><rect class="l" x="270" y="140" width="52" height="30" rx="5"/>
    <rect class="l" x="44" y="58" width="78" height="50" rx="7"/><path class="l" d="M54 74h40M54 86h26M83 108v12M70 120h26"/><circle class="s" cx="108" cy="76" r="7"/>`,
  live: `<rect class="f" x="140" y="24" width="190" height="108" rx="10"/><rect class="s" x="154" y="98" width="104" height="22" rx="5"/><path class="l" d="M162 109h60"/>
    <circle class="k" cx="300" cy="40" r="4.5"/><path class="l" d="M310 40h12M156 36v12h12M314 120v-12h-12"/>
    <rect class="l" x="46" y="40" width="40" height="24" rx="4"/><rect class="l" x="92" y="40" width="40" height="24" rx="4"/><rect class="l" x="46" y="70" width="40" height="24" rx="4"/><rect class="f" x="92" y="70" width="40" height="24" rx="4"/>
    <rect class="f" x="150" y="146" width="44" height="26" rx="7"/><rect class="l" x="202" y="146" width="44" height="26" rx="7"/><rect class="l" x="254" y="146" width="44" height="26" rx="7"/>`,
  plan: `<rect class="f" x="40" y="40" width="112" height="104" rx="10"/><path class="l" d="M40 64h112M66 30v18M126 30v18"/>
    ${[0, 1, 2, 3].map(c => [0, 1, 2].map(r => `<circle class="k" cx="${60 + c * 24}" cy="${84 + r * 20}" r="2.6"/>`).join('')).join('')}
    ${[0, 1, 2, 3].map(r => `<rect class="${r === 1 ? 'f' : 'l'}" x="172" y="${34 + r * 30}" width="160" height="22" rx="6"/><path class="l" d="M180 ${45 + r * 30}h18M208 ${45 + r * 30}h${[70, 92, 56, 80][r]}"/>`).join('')}`,
  fig: `<rect class="f" x="136" y="30" width="60" height="118" rx="9"/><path class="l" d="M146 46h40M146 58h28"/><rect class="l" x="146" y="70" width="40" height="30" rx="4"/><rect class="s" x="146" y="128" width="40" height="10" rx="5"/>
    <rect class="l" x="224" y="30" width="112" height="84" rx="8"/><path class="l" d="M224 46h112"/><rect class="f" x="236" y="56" width="56" height="10" rx="3"/><path class="l" d="M236 76h80M236 86h64"/><rect class="s" x="236" y="96" width="36" height="10" rx="5"/>
    <path class="l" d="M196 70c14 0 14-24 28-24"/><path class="k" d="M220 42l6 4-6 4z"/>
    <path class="l" d="M48 150C62 110 84 110 84 132S106 154 120 114"/><rect class="k" x="42" y="144" width="12" height="12" rx="3"/><rect class="k" x="114" y="108" width="12" height="12" rx="3"/>`,
  design: `<rect class="f" x="132" y="28" width="150" height="112" rx="8"/><circle class="l" cx="180" cy="76" r="24"/><path class="s" d="M214 116 246 62l32 54z"/>
    <path class="l" d="M52 156c40-60 80 20 120-30M52 156l26-40M172 126l24-22"/><circle class="f" cx="52" cy="156" r="4"/><circle class="f" cx="172" cy="126" r="4"/>
    <rect class="f" x="74" y="112" width="8" height="8" rx="2"/><rect class="f" x="192" y="100" width="8" height="8" rx="2"/>
    <circle class="f" cx="310" cy="44" r="9"/><circle class="s" cx="310" cy="70" r="9"/><circle class="k" cx="310" cy="96" r="9"/><circle class="l" cx="310" cy="122" r="9"/>`,
  photo: `<rect class="f" x="150" y="28" width="132" height="92" rx="8"/><path class="l" d="M158 110l30-32 20 20 14-14 36 30"/><circle class="l" cx="256" cy="52" r="8"/>
    <rect class="s" x="150" y="132" width="40" height="28" rx="5"/><rect class="l" x="196" y="132" width="40" height="28" rx="5"/><rect class="l" x="242" y="132" width="40" height="28" rx="5"/>
    <path class="l" d="M40 52h90M40 82h90M40 112h90"/><circle class="f" cx="72" cy="52" r="6"/><circle class="f" cx="106" cy="82" r="6"/><circle class="f" cx="60" cy="112" r="6"/>
    <path class="f" d="M294 122l6-22 6 10 6-34 6 20 6-12 6 38z"/>`,
  video: `<rect class="f" x="270" y="18" width="58" height="98" rx="8"/><path class="l" d="M280 88h38M286 98h26"/>
    <rect class="f" x="40" y="126" width="92" height="18" rx="4"/><rect class="s" x="136" y="126" width="118" height="18" rx="4"/><rect class="f" x="258" y="126" width="70" height="18" rx="4"/>
    <rect class="l" x="40" y="150" width="214" height="20" rx="4"/><path class="l" d="${bars(48, 160, 7, [4, 10, 6, 14, 8, 12, 5, 9, 14, 7, 11, 4, 8, 13, 6, 10, 5, 12, 9, 6, 11, 7, 4, 9, 12, 6, 8, 5, 10], 1)}"/>
    <path class="l" d="M168 112v66"/><path class="k" d="M161 106h14l-7 8z"/>
    <rect class="l" x="40" y="40" width="96" height="62" rx="7"/><path class="l" d="M80 60l18 11-18 11z"/>`,
  sound: `<path class="l" d="${bars(40, 92, 10, [10, 22, 34, 18, 46, 28, 60, 40, 24, 52, 70, 36, 20, 44, 58, 30, 16, 38, 26, 12, 8, 18], 1)}"/>
    <rect class="f" x="290" y="30" width="30" height="50" rx="15"/><path class="l" d="M280 64a25 25 0 0 0 50 0M305 89v18M293 107h24"/>
    <rect class="l" x="40" y="138" width="200" height="32" rx="9"/><circle class="s" cx="58" cy="154" r="9"/><path class="l" d="M76 154h120"/>`,
  paper: `<rect class="l" x="232" y="38" width="104" height="134" rx="8"/>
    <rect class="f" x="150" y="22" width="112" height="144" rx="8"/><path class="l" d="M166 44h60" style="stroke-width:3.4"/><path class="l" d="M166 60h80M166 70h72M166 80h80M166 90h56"/>
    <rect class="s" x="166" y="102" width="80" height="34" rx="4"/><path class="l" d="M166 148h80M166 156h50"/>
    <path class="l" d="M50 60h70M50 76h54M50 92h66"/><path class="l" d="M128 54v44" style="stroke-width:2.2"/>`,
  sheets: `<rect class="f" x="130" y="26" width="196" height="124" rx="8"/><path class="l" d="M130 52h196M130 76h196M130 100h196M130 124h196M168 26v124M220 26v124M272 26v124"/>
    <rect class="s" x="220" y="76" width="52" height="24"/>
    <path class="l" d="M42 150h80"/><rect class="f" x="48" y="112" width="14" height="38" rx="2"/><rect class="f" x="68" y="92" width="14" height="58" rx="2"/><rect class="s" x="88" y="102" width="14" height="48" rx="2"/><rect class="f" x="108" y="74" width="14" height="76" rx="2"/>
    <rect class="l" x="130" y="160" width="196" height="16" rx="5"/><path class="l" d="M140 168h14M164 168h90"/>`,
  text: `<circle class="l" cx="134" cy="47" r="9"/><rect class="l" x="150" y="32" width="118" height="30" rx="15"/><path class="l" d="M165 47h72"/>
    <rect class="f" x="206" y="74" width="128" height="30" rx="15"/><path class="l" d="M221 89h86"/>
    <circle class="l" cx="134" cy="129" r="9"/><rect class="l" x="150" y="114" width="74" height="30" rx="15"/>
    <rect class="l" x="150" y="158" width="184" height="28" rx="14"/><path class="l" d="M166 172h52"/><circle class="k" cx="320" cy="172" r="8"/>`,
  mail: `${[0, 1, 2, 3].map(r => `<rect class="${r === 1 ? 'f' : 'l'}" x="130" y="${28 + r * 32}" width="130" height="26" rx="6"/><circle class="l" cx="143" cy="${41 + r * 32}" r="6"/><path class="l" d="M156 ${37 + r * 32}h${[70, 84, 60, 76][r]}M156 ${45 + r * 32}h${[50, 62, 44, 56][r]}"/>`).join('')}
    <rect class="f" x="272" y="40" width="64" height="46" rx="7"/><path class="l" d="M276 46l28 20 28-20"/>
    <rect class="l" x="272" y="100" width="64" height="56" rx="7"/><path class="l" d="M272 116h64"/>${[0, 1, 2].map(c => [0, 1].map(r => `<circle class="k" cx="${288 + c * 16}" cy="${130 + r * 14}" r="2.4"/>`).join('')).join('')}
    <path class="l" d="M44 70h56M44 86h40"/>`,
  drop: `<path class="f" d="M150 50a8 8 0 0 1 8-8h26l8 9h44a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8h-78a8 8 0 0 1-8-8z"/><path class="l" d="M194 72v24M184 88l10 10 10-10"/>
    <path class="l" d="M252 96a6 6 0 0 1 6-6h18l6 7h30a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6h-54a6 6 0 0 1-6-6z"/>
    <path class="l" d="M60 54a6 6 0 0 1 6-6h34l16 16v66a6 6 0 0 1-6 6H66a6 6 0 0 1-6-6zM100 48v16h16M72 84h32M72 96h32M72 108h20"/>
    <path class="l" d="M288 36a16 16 0 0 1 28-6M318 22v9h-9M316 52a16 16 0 0 1-28 6M286 66v-9h9"/>
    <rect class="l" x="150" y="146" width="120" height="9" rx="4.5"/><rect class="s" x="150" y="146" width="72" height="9" rx="4.5"/>`,
  lights: `<path class="f" d="M143 36 108 176h70zM213 36l-24 140h48zM283 36l-14 140h70z"/>
    <rect class="s" x="130" y="20" width="26" height="16" rx="4"/><rect class="s" x="200" y="20" width="26" height="16" rx="4"/><rect class="s" x="270" y="20" width="26" height="16" rx="4"/>
    <path class="l" d="M46 56v100M72 56v100M98 56v100"/><rect class="f" x="38" y="104" width="16" height="10" rx="3"/><rect class="f" x="64" y="76" width="16" height="10" rx="3"/><rect class="f" x="90" y="124" width="16" height="10" rx="3"/>`,
  checkin: `<rect class="f" x="150" y="40" width="144" height="94" rx="10"/><path class="l" d="M150 62h144M222 40V20M210 20h24"/><circle class="l" cx="182" cy="96" r="16"/><path class="l" d="M208 88h64M208 102h44"/>
    <rect class="l" x="56" y="48" width="24" height="24" rx="3"/><rect class="l" x="98" y="48" width="24" height="24" rx="3"/><rect class="l" x="56" y="90" width="24" height="24" rx="3"/>
    <rect class="k" x="63" y="55" width="10" height="10" rx="1"/><rect class="k" x="105" y="55" width="10" height="10" rx="1"/><rect class="k" x="63" y="97" width="10" height="10" rx="1"/>
    <rect class="k" x="98" y="92" width="6" height="6"/><rect class="k" x="110" y="100" width="6" height="6"/><rect class="k" x="98" y="108" width="6" height="6"/><rect class="k" x="116" y="90" width="6" height="6"/>
    <rect class="l" x="160" y="150" width="124" height="22" rx="6"/>`,
  sites: `<rect class="f" x="120" y="24" width="212" height="146" rx="10"/><path class="l" d="M120 46h212"/><circle class="k" cx="134" cy="35" r="3"/><circle class="k" cx="146" cy="35" r="3"/><circle class="k" cx="158" cy="35" r="3"/><rect class="l" x="174" y="30" width="120" height="10" rx="5"/>
    <rect class="s" x="134" y="58" width="184" height="48" rx="6"/><path class="k" d="M220 72l14 10-14 10z"/>
    <rect class="l" x="134" y="116" width="56" height="42" rx="6"/><rect class="l" x="198" y="116" width="56" height="42" rx="6"/><rect class="l" x="262" y="116" width="56" height="42" rx="6"/>
    <path class="l" d="M44 70h56M44 86h40M44 102h48"/>`
};
// One bold, animated element per app, drawn over its faint design in the app's full colour.
const CARD_ACCENT = {
  present: '<path class="a a-draw" pathLength="100" d="M190 64h100"/>',
  live: '<circle class="a-k a-pulse" cx="300" cy="40" r="4.5"/>',
  plan: '<circle class="a-k a-pulse" cx="318" cy="75" r="4.5"/>',
  design: '<path class="a a-draw" pathLength="100" d="M214 116 246 62l32 54z"/>',
  fig: '<path class="a a-draw" pathLength="100" d="M48 150C62 110 84 110 84 132S106 154 120 114"/>',
  photo: '<rect class="a a-x" style="--dx:92px" x="150" y="132" width="40" height="28" rx="5"/>',
  video: '<g class="a-x" style="--dx:110px"><path class="a" d="M168 112v66"/><path class="a-k" d="M161 106h14l-7 8z"/></g>',
  sound: `<path class="a a-bars" d="${bars(160, 92, 10, [20, 44, 58, 30, 16, 38, 26, 12, 8])}"/>`,
  paper: '<path class="a a-blink" d="M226 84v12"/>',
  sheets: '<rect class="a a-cell" x="220" y="76" width="52" height="24"/>',
  mail: '<path class="a a-draw" pathLength="100" d="M276 46l28 20 28-20"/>',
  text: [172, 187, 202].map((x, i) => `<circle class="a-k a-pulse" style="animation-delay:${i * 0.18}s" cx="${x}" cy="129" r="3.5"/>`).join(''),
  drop: '<rect class="a-k a-fill" x="150" y="146" width="120" height="9" rx="4.5"/>',
  lights: '<path class="a-f a-glow" d="M213 36l-24 140h48z"/><rect class="a-k" x="200" y="20" width="26" height="16" rx="4"/>',
  checkin: '<path class="a a-draw" pathLength="100" d="M258 114l8 8 16-16"/>',
  sites: '<path class="a-k a-pulse" d="M220 72l14 10-14 10z"/>'
};
// Apps without their own drawing: outline stickers of the icon. [x, y, size, rotation]
const ART = [[262, 112, 150, -12], [118, 44, 64, 10], [352, 18, 58, 14], [150, 178, 48, -8]];
const stickerArt = id => ART.map(([x, y, size, r]) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${size / 48}) translate(-32 -30)"><path class="face" d="${SQ}"/><g class="g" transform="translate(14 12) scale(1.5)">${ICONS[id]}</g></g>`).join('');
const artSvg = (cls, inner) => `<svg class="${cls}" viewBox="0 0 360 200"><g transform="rotate(-4 220 100)">${inner}</g></svg>`;
const cardArt = id => `<div class="rc-art" aria-hidden="true">${artSvg('bgd', CARD_ART[id] || stickerArt(id))}${CARD_ACCENT[id] ? artSvg('acc', CARD_ACCENT[id]) : ''}</div>`;
function card(a){
  return `<article class="card rc${a.ver ? '' : ' is-ghost'}" style="--c:var(--a-${a.id})" aria-labelledby="cn-${a.id}">
    ${cardArt(a.id)}
    ${cardIcon(a, 88)}
    <div class="rc-txt">
      <h3 class="c-name" id="cn-${a.id}"><button class="c-link" data-act="detail" data-id="${a.id}" data-k="c-${a.id}">${nameHtml(a)}</button></h3>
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
  return `<article class="card rc is-ghost" style="--c:var(--a-${c.id})" aria-labelledby="cn-${c.id}">
    ${cardArt(c.id)}
    ${ico(c.id, 88, null)}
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
  const more = apps.filter(a => !a.ver && a.avail);
  const later = apps.filter(soon);
  const coming = COMING.filter(hit);
  const ready = APPS.filter(a => hasUpdate(a) && !a.task).length;
  const updAll = `<button class="btn-accent" data-act="updateall" data-k="updall"${ready ? '' : ' disabled'}>${DL}${ready ? 'Update all' : 'Updating…'}</button>`;
  const html = group('upd', 'Updates', updates.map(card), updAll)
    + group('inst', 'Installed', installed.map(card))
    + group('more', 'Get more', more.map(card))
    + group('soon', 'Coming soon', [...later.map(card), ...coming.map(comingCard)]);
  $('#catalog').innerHTML = html || `<div class="empty"><p>No apps match “${esc(S.q.trim())}”.</p><button class="btn btn-open btn-sm" data-act="clear-search" data-k="clear">Clear search</button></div>`;
}
function renderTemplates(){
  $('#tplGrid').innerHTML = TEMPLATES.map(([name, id], i) => {
    const a = app(id), t = a.task;
    let act;
    if (t && t.kind === 'install') act = `<div class="tpl-wait"><span>Installing ${a.name}</span><span class="mono" data-pct="${id}">${Math.floor(t.p)}%</span></div>`;
    else if (a.ver) act = `<button class="btn btn-open" data-act="tpl" data-id="${id}" data-v="${i}" data-k="tp-${i}" aria-label="Use ${name} template">Use template</button>`;
    else if (a.avail) act = `<button class="btn btn-install" data-act="install" data-id="${id}" data-k="tp-${i}">Install ${a.name}</button>`;
    else act = '<span class="chip chip-none">Coming soon</span>';
    return `<article class="card tpl${!a.ver && !t ? ' is-ghost' : ''}">${appIcon(a, 72)}<h3 class="c-name">${name}</h3><p class="c-cat">Opens in ${a.name}</p><div class="c-foot">${act}</div></article>`;
  }).join('');
}
function renderServices(){
  $('#runBody').innerHTML = RUN.map(([time, cue, id], i) => {
    const a = app(id), t = a.task;
    let st, act = '';
    if (a.ver) st = `<span class="chip chip-installed">Ready</span>`;
    else if (t) st = `<span class="chip chip-downloading">Installing <span class="mono" data-pct="${id}">${Math.floor(t.p)}%</span></span>`;
    else if (!a.avail) st = '<span class="chip chip-none">Not available yet</span>';
    else { st = `<span class="chip chip-none">Not installed</span>`; act = `<button class="btn btn-install btn-sm" data-act="install" data-id="${id}" data-k="ro-${i}">Install ${a.name}</button>`; }
    return `<tr><td class="col-time">${time}</td><td class="col-cue">${esc(cue)}</td><td class="col-app"><div class="t-app">${appIcon(a, 28)}<span class="t-name">${nameHtml(a)}</span></div></td><td class="col-status">${st}</td><td class="col-act"><div class="t-acts">${act}</div></td></tr>`;
  }).join('');
}
/* App details */
// Same order as the catalog sections, so previous and next follow what's on screen.
const detailOrder = () => [...APPS.filter(inUpdates), ...APPS.filter(a => a.ver && !inUpdates(a)), ...APPS.filter(a => !a.ver)];
function neighbor(id, step){ const xs = detailOrder(), i = xs.findIndex(x => x.id === id); return xs[(i + step + xs.length) % xs.length]; }
function detailAction(a){
  const k = `dp-${a.id}`;
  if (soon(a)) return notifyBtn(a);
  if (a.task) {
    const what = a.task.kind === 'install' ? 'install' : 'update';
    if (a.task.real) return `<span class="btn btn-prog" role="img" data-k="${k}" aria-label="${a.task.kind === 'install' ? 'Installing' : 'Updating'} ${a.name}"><span class="bp-fill" data-bar="${a.id}" style="width:${a.task.p}%"></span><span class="bp-t" data-ptext="${a.id}">${ptext(a)}</span></span>`;
    return `<button class="btn btn-prog${a.task.paused ? ' is-paused' : ''}" data-act="pause" data-id="${a.id}" data-k="${k}" aria-label="${a.task.paused ? 'Resume' : 'Pause'} ${a.name} ${what}"><span class="bp-fill" data-bar="${a.id}" style="width:${a.task.p}%"></span>${a.task.paused ? UI.play : UI.pause}<span class="bp-t" data-ptext="${a.id}">${ptext(a)}</span></button>`;
  }
  if (hasUpdate(a)) return `<button class="btn btn-update" data-act="update" data-id="${a.id}" data-k="${k}">Update to ${a.latest}</button>`;
  if (a.ver) return `<button class="btn btn-open" data-act="open" data-id="${a.id}" data-k="${k}">Open</button>`;
  return `<button class="btn btn-install" data-act="install" data-id="${a.id}" data-k="${k}">Install${a.size ? ` · ${a.size} MB` : ''}</button>`;
}
function detailMeta(a){
  // Progress lives on the action button, so this line only says what's installed.
  let st;
  if (a.ver) st = `<span class="st">Version ${a.ver} installed</span>`;
  else if (a.avail) st = '<span class="st">Not installed</span>';
  else st = '<span class="st">In development</span>';
  return esc(a.cat) + st;
}
function renderDetail(){
  const a = app(S.detail), info = INFO[a.id], notes = NOTES[a.id];
  const prev = neighbor(a.id, -1), next = neighbor(a.id, 1);
  const gal = galleryHtml(a);
  const more = a.ver || a.task ? `<button class="btn-more" data-act="more" data-id="${a.id}" data-k="dm-${a.id}" aria-label="More for ${a.name}" aria-haspopup="menu" aria-expanded="false">${UI.dots}</button>` : '';
  $('#v-detail').innerHTML = `<div class="dt" style="--c:var(--a-${a.id})">
    <div class="dt-top">
      <p class="eyebrow">App details</p>
      <div class="dt-nav">
        <button class="btn-more" data-act="detail" data-id="${prev.id}" data-k="d-prev" aria-label="Previous app: ${prev.name}">${UI.left}</button>
        <button class="btn-more" data-act="detail" data-id="${next.id}" data-k="d-next" aria-label="Next app: ${next.name}">${UI.right}</button>
        <button class="btn-more" data-act="dclose" data-k="d-close" aria-label="Close app details">${UI.x}</button>
      </div>
    </div>
    <div class="dt-hd">
      ${appIcon(a, 104)}
      <div class="dt-id">
        <h2 class="dt-name" id="dt-name">${nameHtml(a)}</h2>
        <p class="dt-tag">${esc(a.desc)}</p>
        <p class="c-meta">${detailMeta(a)}</p>
      </div>
      <div class="dt-act">${detailAction(a)}${more}</div>
    </div>
    <div class="dt-body${gal ? '' : ' no-gal'}">
      ${gal}
      <div class="dt-info">
      <div>
        <p class="dt-about">${esc(info.about)}</p>
        <h3 class="dt-h">Features</h3>
        <ol class="feats">${info.features.map(([t, d], i) => `<li class="feat"><span class="feat-n mono">0${i + 1}</span><div><h4>${esc(t)}</h4><p>${esc(d)}</p></div></li>`).join('')}</ol>
      </div>
      <section aria-labelledby="dt-rel">
        <h3 class="dt-h" id="dt-rel">Latest release</h3>
        ${a.latest ? `<dl class="stats">
          <div class="stat"><dt>Version</dt><dd>${a.latest}</dd></div>
          <div class="stat"><dt>Released</dt><dd>${a.rel ? fmt(a.rel) : '—'}</dd></div>
          <div class="stat"><dt>Download size</dt><dd>${a.size ? `${a.size} MB` : '—'}</dd></div>
          <div class="stat"><dt>Platforms</dt><dd>${a.platforms || 'Mac'}</dd></div>
        </dl>` : ''}
        ${!a.latest ? '<p class="rn-none">Not released yet.</p>' : notes && notes.v === a.latest ? `<ul class="rnotes">${notes.items.map(n => `<li>${UI.check}<span>${esc(n)}</span></li>`).join('')}</ul>` : '<p class="rn-none">No notes for this release.</p>'}
      </section>
      </div>
    </div>
  </div>`;
}
/* Screenshot gallery in app details */
function galleryHtml(a){
  const xs = SHOTS[a.id];
  if (!xs || !xs.length) return '';
  const i = Math.min(S.shot, xs.length - 1), x = xs[i], multi = xs.length > 1;
  const nav = multi ? `<button class="gal-nav gal-prev" data-act="shot" data-v="-1" data-k="g-prev" aria-label="Previous screenshot">${UI.left}</button><button class="gal-nav gal-next" data-act="shot" data-v="1" data-k="g-next" aria-label="Next screenshot">${UI.right}</button>` : '';
  const thumbs = multi ? `<div class="gal-thumbs">${xs.map((t, j) => `<button class="gal-th" data-act="shot-go" data-v="${j}" data-k="g-t${j}" aria-label="Screenshot ${j + 1}: ${esc(t.cap)}" aria-current="${j === i}"><img src="${t.src}" alt=""></button>`).join('')}</div>` : '';
  return `<section class="gal" aria-label="Screenshots of ${esc(a.name)}">
    <div class="gal-stage"><img class="gal-img" id="galImg" src="${x.src}" alt="${esc(x.cap)}">${nav}</div>
    <p class="gal-cap"><span id="galCap">${esc(x.cap)}</span>${multi ? `<span class="mono" id="galNum">${i + 1} / ${xs.length}</span>` : ''}</p>
    ${thumbs}
  </section>`;
}
// Moves the gallery in place (no re-render, so focus and scroll stay put).
function showShot(i){
  const xs = SHOTS[S.detail];
  if (!xs || xs.length < 2) return;
  S.shot = (i + xs.length) % xs.length;
  const x = xs[S.shot];
  $('#galImg').src = x.src;
  $('#galImg').alt = x.cap;
  $('#galCap').textContent = x.cap;
  $('#galNum').textContent = `${S.shot + 1} / ${xs.length}`;
  $$('.gal-th').forEach((b, j) => b.setAttribute('aria-current', String(j === S.shot)));
}

let detailReturnY = 0;
function openDetail(id){
  if (!S.detail) detailReturnY = window.scrollY;
  const switching = !!S.detail;
  if (S.detail !== id) S.shot = 0;
  S.detail = id;
  render();
  if (!switching) { window.scrollTo(0, 0); $('[data-k="d-close"]').focus({preventScroll:true}); }
}
function closeDetail(){
  const id = S.detail;
  if (!id) return;
  S.detail = null;
  render();
  window.scrollTo(0, detailReturnY);
  const el = $(`[data-k="c-${id}"]`);
  if (el) el.focus({preventScroll:true});
}

function render(){
  const k = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : null;
  const inDetail = S.section === 'launcher' && !!S.detail;
  $('#v-detail').hidden = !inDetail;
  $('#v-launcher').hidden = S.section !== 'launcher' || inDetail;
  $('.head').hidden = inDetail || (S.section === 'fonts' && !!F.open);
  if (inDetail) renderDetail();
  else if (S.section === 'launcher') renderCatalog();
  else if (S.section === 'templates') renderTemplates();
  else if (S.section === 'fonts') renderFonts();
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
function toast(msg, bad){
  const el = $('#toast');
  el.innerHTML = `${bad ? UI.x : UI.check}<span>${esc(msg)}</span>`;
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
function moreMenu(a, inDetail){
  if (a.task) {
    const what = a.task.kind === 'install' ? 'install' : 'update';
    if (a.task.real) return `<button role="menuitem" class="danger" data-act="cancel" data-id="${a.id}">${UI.x}Cancel ${what}</button>`;
    return `<button role="menuitem" data-act="pause" data-id="${a.id}">${a.task.paused ? UI.play + 'Resume' : UI.pause + 'Pause'}</button><hr><button role="menuitem" class="danger" data-act="cancel" data-id="${a.id}">${UI.x}Cancel ${what}</button>`;
  }
  const ok = !!a.ver && !a.task;
  const first = `<button role="menuitem" data-act="open" data-id="${a.id}"${ok ? '' : ' disabled'}>${UI.open}Open</button>`;
  const whatsNew = inDetail ? '' : `<button role="menuitem" data-act="notes" data-id="${a.id}"${NOTES[a.id] ? '' : ' disabled'}>${UI.notes}What's new</button>`;
  return `${first}${whatsNew}<hr><button role="menuitem" class="danger" data-act="remove" data-id="${a.id}"${ok ? '' : ' disabled'}>${UI.trash}Remove</button>`;
}
function accountMenu(){
  const nightly = channel === null ? '' : `<button role="menuitemcheckbox" class="sw-row" aria-checked="${channel === 'nightly'}" data-act="nightly"><span class="sw-t"><b>Nightly builds</b><span>Early features, less tested</span></span><span class="sw" aria-hidden="true"></span></button>`;
  const ver = launcherVersion ? `<hr><div class="who ver" role="presentation"><span class="mono">Pillar Launcher ${fmtVersion(launcherVersion)}</span></div>` : '';
  return `<div class="who" role="presentation"><b>Maria Okafor</b><span>Media director · Ministry plan</span></div><hr><button role="menuitem" data-act="acct">${UI.gear}Account settings</button>${nightly}${ver}`;
}
// Turning nightly on asks first; turning it off is one click.
function openNightlyConsent(){
  dlgReturn = document.activeElement;
  dlg.innerHTML = `<div class="dlg-h"><div><h2 id="dlgTitle">Turn on nightly builds?</h2></div><button class="dlg-x" data-act="dlg-close" aria-label="Close">${UI.x}</button></div>
    <p class="dlg-p">You'll get new launcher features before they're fully tested. Expect the odd bug, and switch back to stable any time from this menu.</p>
    <div class="dlg-f"><button class="btn btn-update" data-act="nightly-on">Turn on</button><button class="btn btn-open" data-act="dlg-close">Cancel</button></div>`;
  scrim.hidden = false;
  dlg.querySelector('[data-act="dlg-close"].btn').focus();
}
function setChannel(next){
  if (!bridge || !bridge.setChannel) return;
  channel = next;
  paintChannel();
  bridge.setChannel(next);
  toast(next === 'nightly' ? 'Nightly builds on' : 'Back on stable builds');
}
// "Nightly" chip by the logo while this launcher is a nightly build.
function paintChannel(){
  let chip = $('#chanChip');
  if (!chip) { chip = document.createElement('span'); chip.id = 'chanChip'; chip.className = 'chan'; chip.textContent = 'Nightly'; $('.logo').appendChild(chip); }
  chip.hidden = !isNightlyVersion(launcherVersion);
}

/* What's new dialog */
const scrim = $('#scrim'), dlg = $('#dlg');
let dlgReturn = null;
function openNotes(a){
  const n = NOTES[a.id];
  dlgReturn = popTrigger || document.activeElement;
  closePop(false);
  dlg.innerHTML = `<div class="dlg-h">${ico(a.id, 52, null)}<div><h2 id="dlgTitle">What's new in ${a.name} ${n.v}</h2><p class="mono">${fmt(a.rel)} · ${a.size} MB</p></div><button class="dlg-x" data-act="dlg-close" aria-label="Close">${UI.x}</button></div>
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
  if (st === 'available' && lu.downgrade) { txt.textContent = 'Stable build available'; btn.textContent = 'Switch'; btn.setAttribute('aria-label', `Switch Pillar Launcher to stable ${lu.version}`); }
  else if (st === 'available') { txt.textContent = 'Update needed'; btn.textContent = 'Update'; btn.setAttribute('aria-label', `Update Pillar Launcher to ${fmtVersion(lu.version)}`); }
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

/* Real installs (launcher 1.0.6 and later): apps in the hosted app list install, open, update and
   remove for real through the main process (src/apps.js). Other apps stay demo-only. */
const realApps = bridge && bridge.apps;
function applyReal(st){
  let changed = false;
  for (const [id, r] of Object.entries(st || {})) {
    const a = app(id);
    if (!a) continue;
    if (!r.available) { if (a.avail) { a.avail = false; changed = true; } continue; }
    if (!a.real) { a.real = true; changed = true; }
    const before = [a.ver, a.latest, a.size, a.rel, a.task && a.task.kind].join('|');
    a.ver = r.installed;
    a.latest = r.version;
    if (r.released) a.rel = r.released;
    if (r.size) a.size = Math.max(1, Math.round(r.size / 1e6));
    a.task = r.task ? {kind: r.task.kind, p: r.task.percent, paused: false, real: true} : null;
    if ([a.ver, a.latest, a.size, a.rel, a.task && a.task.kind].join('|') !== before) changed = true;
  }
  if (changed) render();
  else APPS.forEach(a => { if (a.real && a.task) paint(a); });
}
async function realAct(a, act){
  if (act === 'install' || act === 'update') {
    const r = await realApps.install(a.id);
    if (r.ok) toast(r.kind === 'update' ? `${a.name} updated to ${r.version}` : `${a.name} ${r.version} installed`);
    else if (!r.canceled) toast(r.error, true);
  } else if (act === 'open') {
    const r = await realApps.open(a.id);
    toast(r.ok ? `Opening ${a.name}` : r.error, !r.ok);
  } else if (act === 'remove') {
    const r = await realApps.remove(a.id);
    toast(r.ok ? `${a.name} moved to the Trash` : r.error, !r.ok);
  } else if (act === 'cancel') {
    realApps.cancel(a.id);
    toast(`${a.name} download canceled`);
  }
}

/* Published app list: latest version, size, release date, platforms and release notes per app */
const PLATFORM = {arm64:'Mac with Apple silicon', x64:'Intel Mac'};
async function loadList(){
  try {
    const list = await (await fetch('apps.json', {cache:'no-store'})).json();
    for (const [id, m] of Object.entries(list.apps || {})) {
      const a = app(id);
      if (!a) continue;
      const builds = Object.keys(m.builds || {});
      a.avail = builds.length > 0;
      a.latest = m.version;
      a.rel = m.released || null;
      const b = (m.builds || {})[builds[0]];
      if (b && b.size) a.size = Math.max(1, Math.round(b.size / 1e6));
      a.platforms = builds.map(k => PLATFORM[k] || k).join(' and ');
      if (m.notes && m.notes.length) NOTES[id] = {v: m.version, items: m.notes};
    }
  } catch { /* no list (the bundled copy opened from disk): the launcher's own state still arrives */ }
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
  const REAL_ACTS = {install:'install', update:'update', open:'open', remove:'remove', cancel:'cancel', tpl:'open'};
  if (a && REAL_ACTS[b.dataset.act]) {
    if (a.real) realAct(a, REAL_ACTS[b.dataset.act]);
    else if (a.avail) toast('Update Pillar Launcher to install apps', true);
    return;
  }
  if (fontAct(b)) return;
  switch (b.dataset.act) {
    case 'section':
      S.section = v;
      S.detail = null;
      $$('.tab').forEach(t => t.dataset.v === v ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
      ['launcher','templates','services','fonts'].forEach(s => { $('#v-' + s).hidden = s !== v; });
      $('#h1').textContent = H1[v];
      $('#searchBox').hidden = v !== 'launcher' && v !== 'fonts';
      {
        const fontsN = F.cat && F.cat.fonts.length ? `Search ${F.cat.fonts.length.toLocaleString('en-US')} fonts` : 'Search fonts';
        $('#q').placeholder = v === 'fonts' ? fontsN : 'Search apps';
        $('label[for="q"]').textContent = v === 'fonts' ? fontsN : 'Search apps';
        $('#q').value = v === 'fonts' ? F.q : S.q;
      }
      render(); break;
    case 'clear-search': $('#q').value = ''; S.q = ''; render(); $('#q').focus(); break;
    case 'updateall': {
      const xs = APPS.filter(x => hasUpdate(x) && !x.task);
      xs.forEach(x => realAct(x, 'update'));
      if (xs.length) toast(`Updating ${xs.map(x => x.name).join(' and ')}`);
      render(); break;
    }
    case 'more': openPop(b, moreMenu(a, !!b.closest('#v-detail')), 'menu', `${a.name} options`); break;
    case 'detail': openDetail(id); break;
    case 'dclose': closeDetail(); break;
    case 'shot': showShot(S.shot + Number(v)); break;
    case 'shot-go': showShot(Number(v)); break;
    case 'notes': openNotes(a); break;
    case 'dlg-close': break;
    case 'notify': {
      const c = COMING.find(x => x.id === id) || app(id);
      if (S.notify.has(id)) { S.notify.delete(id); toast(`Notifications off for ${c.name}`); }
      else { S.notify.add(id); toast(`We'll let you know when ${c.name} is ready`); }
      render(); break;
    }
    case 'account': openPop(b, accountMenu(), 'menu', 'Account'); break;
    case 'acct': toast('Account settings open in your browser'); break;
    case 'nightly': if (channel === 'nightly') setChannel('stable'); else openNightlyConsent(); break;
    case 'nightly-on': setChannel('nightly'); break;
    case 'lu':
      if (!bridge) break;
      if (lu.status === 'ready') {
        // The window closes while macOS installs; opening it again early cancels the install. Say so first.
        $('#pillText').textContent = 'Installing · reopens by itself';
        $('#pillBtn').hidden = true;
        toast('Pillar will close and reopen by itself in a minute');
        setTimeout(() => bridge.installUpdate(), 2200);
      }
      else { onUpdateState({...lu, status:'downloading', percent:0}); bridge.downloadUpdate(); }
      break;
  }
});

$('#q').addEventListener('input', e => { if (S.section === 'fonts') fontSearch(e.target.value); else { S.q = e.target.value; render(); } });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!scrim.hidden) { closeDlg(); return; }
    if (!pop.hidden) { closePop(true); return; }
    if (S.detail) { closeDetail(); return; }
  }
  if (S.detail && pop.hidden && scrim.hidden && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !(e.target.closest && e.target.closest('input'))) {
    if ((SHOTS[S.detail] || []).length > 1) { e.preventDefault(); showShot(S.shot + (e.key === 'ArrowLeft' ? -1 : 1)); return; }
    const k = e.key === 'ArrowLeft' ? 'd-prev' : 'd-next';
    openDetail(neighbor(S.detail, e.key === 'ArrowLeft' ? -1 : 1).id);
    $(`[data-k="${k}"]`).focus({preventScroll:true});
    return;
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


/* Background: faint outline stickers of the suite's app icons, scattered behind everything */
// The Pillar community page (questions, ideas and designs). One place to change it, e.g. for a custom domain.
// Opens in the person's default browser: the launcher hands https links with target="_blank" to the system.
const COMMUNITY_URL = 'https://pillar-wiki.broesp13.workers.dev/community/';
(function communityLink(){
  const a = $('#community');
  a.href = COMMUNITY_URL;
  a.insertAdjacentHTML('afterbegin', UI.people);
})();

(function drawBackground(){
  // [app, center x, center y, size, rotation] in a 1440 × 900 frame that covers the window
  const S_ = [['present',300,150,130,-12],['photo',760,92,90,10],['design',1130,175,150,8],['checkin',1430,70,96,-6],
    ['plan',70,390,140,9],['paper',560,470,100,-7],['live',1385,430,124,-10],['sheets',985,575,132,12],
    ['sound',235,725,122,-9],['lights',715,815,112,-14],['video',1265,790,150,7],['sites',40,868,104,12]];
  const g = S_.map(([id, x, y, size, r]) => `<g class="s" style="--c:var(--a-${id})" transform="translate(${x} ${y}) rotate(${r}) scale(${size / 48}) translate(-32 -30)"><path class="face" d="${SQ}"/><g class="g" transform="translate(14 12) scale(1.5)">${ICONS[id]}</g></g>`).join('');
  $('#bg').innerHTML = `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${g}</svg>`;
})();

// The first paint waits briefly for real state, so apps don't flash in the wrong section.
Promise.race([
  Promise.all([loadList(), realApps ? realApps.state().then(applyReal) : null]),
  new Promise(r => setTimeout(r, 1500))
]).then(() => render());
paintPill();
if (bridge) {
  bridge.onUpdateState(onUpdateState);
  bridge.updateState().then(onUpdateState);
  if (bridge.getChannel) bridge.getChannel().then(c => { channel = c; });
  if (realApps) realApps.onState(applyReal);
  bridge.version().then(v => {
    launcherVersion = v;
    paintChannel();
    // After a restart into a new version, say so once.
    try {
      const prev = localStorage.getItem('pillar.launcherVersion');
      if (prev && prev !== v) toast(`Pillar Launcher updated to ${fmtVersion(v)}`);
      localStorage.setItem('pillar.launcherVersion', v);
    } catch (e) { /* storage unavailable: skip the toast */ }
  });
}
