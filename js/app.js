{
// ---------- storage ----------
const KEY = 'passo.italian.v1';
const DAY = 864e5;
const defaults = () => ({
  v: 1, created: Date.now(),
  cards: {},            // id -> FSRS state
  opened: { 'a1-01': true }, // units whose cards are in the review queue
  cando: {},            // unit id -> true when the learner ticks the can-do
  log: {},              // 'YYYY-MM-DD' -> { rev, neu, sec, passive, spoke }
  suspended: {},
  custom: [],           // [{ n, it, en }]
  settings: { newPerDay: 20, retention: 0.9, rate: 0.9, voice: '', typing: false, goal: 60 }
});
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); }
catch (e) { S = defaults(); }
S.settings = Object.assign(defaults().settings, S.settings);
let saveOk = true;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); saveOk = true; }
  catch (e) { if (saveOk) toast('Could not save progress in this browser. Use More → Backup.'); saveOk = false; }
}
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lines = t => (t || '').trim().split('\n').filter(Boolean).map(l => l.split('|').map(x => x.trim()));
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayLog = () => (S.log[dayKey()] ||= { rev: 0, neu: 0, sec: 0, passive: 0, spoke: 0 });
const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return +d; };
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); }
const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>';
const STOP = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';

// ---------- catalog ----------
// Card types: read (Italian -> meaning), say (meaning -> Italian aloud),
// listen (audio -> understand + repeat), speak (sentence meaning -> Italian aloud).
let CAT = [], BY = {};
function buildCatalog() {
  CAT = [];
  UNITS.forEach(u => {
    const v = lines(u.vocab), s = lines(u.sentences);
    v.forEach(([it, en], i) => CAT.push({ id: `${u.id}-v${i}-r`, t: 'read', it, en, u: u.id, word: true }));
    s.forEach(([it, en], i) => CAT.push({ id: `${u.id}-s${i}-l`, t: 'listen', it, en, u: u.id }));
    v.forEach(([it, en], i) => CAT.push({ id: `${u.id}-v${i}-p`, t: 'say', it, en, u: u.id, word: true }));
    s.forEach(([it, en], i) => CAT.push({ id: `${u.id}-s${i}-p`, t: 'speak', it, en, u: u.id }));
  });
  S.custom.forEach(c => {
    CAT.push({ id: `my-${c.n}-r`, t: 'read', it: c.it, en: c.en, u: 'my', word: true });
    CAT.push({ id: `my-${c.n}-p`, t: 'say', it: c.it, en: c.en, u: 'my', word: true });
  });
  BY = Object.fromEntries(CAT.map(c => [c.id, c]));
}
buildCatalog();
const isOpen = c => c.u === 'my' || S.opened[c.u];
const active = c => !S.suspended[c.id];
const status = c => {
  const st = S.cards[c.id];
  if (!st) return 'new';
  if (st.s >= 21) return 'mastered';
  if (st.lastGrade === 1) return 'learning';
  return 'known';
};
function dueCards(until = Date.now()) {
  return CAT.filter(c => active(c) && S.cards[c.id] && S.cards[c.id].due <= until).sort((a, b) => S.cards[a.id].due - S.cards[b.id].due);
}
function newLeft() { return Math.max(0, S.settings.newPerDay - todayLog().neu); }
function newCards(n) { return n <= 0 ? [] : CAT.filter(c => active(c) && isOpen(c) && !S.cards[c.id]).slice(0, n); }
function unitStats(uid) {
  const cs = CAT.filter(c => c.u === uid);
  const seen = cs.filter(c => S.cards[c.id]).length, mastered = cs.filter(c => status(c) === 'mastered').length;
  return { total: cs.length, seen, mastered, pSeen: cs.length ? seen / cs.length : 0, pMas: cs.length ? mastered / cs.length : 0 };
}
const unitDone = u => S.cando[u.id] && unitStats(u.id).pSeen >= 0.8;

// ---------- speech ----------
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices().filter(v => /^it/i.test(v.lang)); } catch (e) { voices = []; } }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const clean = t => t.replace(/^[A-Z][\w ]{0,20}:\s*/, '').replace(/\(.*?\)/g, '').replace(/"/g, '');
function say(text, rate) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) { toast('Speech is not available in this browser'); return res(); }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean(text));
    u.lang = 'it-IT'; u.rate = rate || S.settings.rate;
    const v = voices.find(v => v.name === S.settings.voice) || voices[0];
    if (v) u.voice = v;
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = fin; u.onerror = fin;
    setTimeout(fin, 2000 + text.length * 180); // safety net: some browsers never fire onend
    speechSynthesis.speak(u);
  });
}
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---------- recorder (for speaking practice; AI feedback can plug in here later) ----------
const Rec = {
  mr: null, url: null, chunks: [],
  async start(onStop) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chunks = []; this.mr = new MediaRecorder(stream);
      this.mr.ondataavailable = e => this.chunks.push(e.data);
      this.mr.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        if (this.url) URL.revokeObjectURL(this.url);
        this.url = URL.createObjectURL(new Blob(this.chunks, { type: this.mr.mimeType }));
        todayLog().spoke++; save(); onStop && onStop(this.url);
      };
      this.mr.start(); return true;
    } catch (e) { toast('Microphone not available here. Say it aloud anyway.'); return false; }
  },
  stop() { if (this.mr && this.mr.state === 'recording') this.mr.stop(); }
};

// ---------- active-time tracking ----------
let lastAct = Date.now();
['pointerdown', 'keydown', 'scroll'].forEach(e => addEventListener(e, () => lastAct = Date.now(), { passive: true }));
setInterval(() => {
  if (document.visibilityState === 'visible' && Date.now() - lastAct < 90e3) { todayLog().sec += 15; save(); }
}, 15e3);

// ---------- views ----------
const app = $('#app');
const views = {};
function route() {
  window.speechSynthesis?.cancel();
  shadowRun = false;
  const h = location.hash.slice(1) || 'today';
  let v = h.startsWith('unit-') ? 'unit' : h;
  if (!views[v]) v = 'today';
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === v || (v === 'unit' && a.dataset.v === 'lessons')));
  views[v](h);
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

function streak() {
  let n = 0; const d = new Date();
  const act = k => { const l = S.log[k]; return l && (l.rev > 0 || l.sec >= 300); };
  if (!act(dayKey(d))) d.setDate(d.getDate() - 1);
  while (act(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function nextUnit() { return UNITS.find(u => !unitDone(u)) || UNITS[UNITS.length - 1]; }
function levelProgress(lv) {
  const ids = UNITS.filter(u => u.level === lv).map(u => u.id);
  if (!ids.length) return 0;
  const cs = CAT.filter(c => ids.includes(c.u));
  // Half credit for seen cards, full credit for mastered ones.
  return cs.reduce((a, c) => a + (status(c) === 'mastered' ? 1 : S.cards[c.id] ? 0.5 : 0), 0) / cs.length;
}

views.today = () => {
  const due = dueCards(endOfToday()).length, nl = Math.min(newLeft(), newCards(999).length), L = todayLog();
  const mins = Math.round(L.sec / 60), u = nextUnit(), us = unitStats(u.id), idx = UNITS.indexOf(u) + 1;
  const hr = new Date().getHours(), greet = hr < 13 ? 'Buongiorno' : hr < 18 ? 'Buon pomeriggio' : 'Buonasera';
  const a1 = levelProgress('A1');
  app.innerHTML = `
  <section class="band">
    <p>${greet} · today's reviews</p>
    <div class="row" style="align-items:flex-end;gap:20px">
      <div class="big">${due + nl}</div>
      <p style="padding-bottom:8px">${due} due · ${nl} new<br>${streak()} day streak</p>
    </div>
    <div class="row" style="margin-top:16px">
      <a class="btn" href="#review">${due + nl ? 'Start review' : 'Nothing due, practise anyway'}</a>
      <a class="btn ghost" href="#unit-${u.id}">Lesson ${idx}</a>
    </div>
    <p style="margin-top:20px">A1 progress · ${Math.round(a1 * 100)}%</p>
    <div class="bar"><i style="width:${a1 * 100}%"></i></div>
  </section>
  <div class="grid">
    <a class="card" href="#unit-${u.id}" style="color:inherit;text-decoration:none">
      <span class="tag sun">Next lesson · ${u.level} unit ${idx}</span>
      <h3 style="margin-top:12px">${esc(u.title)}</h3>
      <p class="muted small">${esc(u.can)}</p>
      <div class="bar"><i style="width:${us.pSeen * 100}%"></i></div>
      <p class="small muted">${us.seen} of ${us.total} cards started${S.opened[u.id] ? '' : ' · open the lesson to unlock its cards'}</p>
    </a>
    <div class="card">
      <h3>Study time today</h3>
      <div class="stat">${mins}<span class="small muted"> / ${S.settings.goal} min</span></div>
      <div class="bar" style="margin-top:12px"><i style="width:${Math.min(100, mins / S.settings.goal * 100)}%"></i></div>
      <p class="small muted">Counted automatically while you use the app</p>
    </div>
    <div class="card">
      <h3>Passive listening and watching</h3>
      <div class="stat">${L.passive}<span class="small muted"> min today</span></div>
      <div class="row" style="margin-top:12px">${[15, 30, 60].map(m => `<button class="btn sm ghost" data-p="${m}">+${m} min</button>`).join('')}</div>
      <p class="small muted">Log podcasts, videos and series in Italian. Ideas under More.</p>
    </div>
  </div>`;
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { todayLog().passive += +b.dataset.p; save(); toast(`Logged ${b.dataset.p} minutes`); views.today(); });
};

views.lessons = () => {
  app.innerHTML = `<h1 style="margin-top:24px">Lessons</h1>
  <p class="muted">Read and listen first, then the unit's words and phrases join your reviews. Go in any order.</p>
  ${['A1'].map(lv => `<h2>${lv} · ${esc(LEVELS.find(l => l.id === lv).name)}</h2><div class="units">${UNITS.filter(u => u.level === lv).map((u, i) => {
    const st = unitStats(u.id), done = unitDone(u);
    return `<a class="unit ${done ? 'done' : ''}" href="#unit-${u.id}"><div class="n">${i + 1}</div>
      <div><h3>${esc(u.title)}</h3><div class="bar"><i style="width:${st.pSeen * 100}%"></i></div></div>
      <span class="tag ${done ? 'ok' : S.opened[u.id] ? 'sun' : ''}">${done ? 'Done' : S.opened[u.id] ? Math.round(st.pSeen * 100) + '%' : 'New'}</span></a>`;
  }).join('')}</div>`).join('')}
  <h2>Coming next: A2</h2><p class="muted">The A2 pack (past habits, future, pronouns, longer stories) will be added as new units here. Your progress carries over.</p>`;
};

let shadowRun = false;
views.unit = h => {
  const u = UNITS.find(x => 'unit-' + x.id === h);
  if (!u) return views.lessons();
  const st = unitStats(u.id), idx = UNITS.indexOf(u) + 1;
  const T = lines(u.text.lines), V = lines(u.vocab), P = lines(u.sentences);
  const playBtn = (txt, cls = 'sm') => `<button class="icon ${cls}" data-say="${esc(txt)}" aria-label="Play">${PLAY}</button>`;
  app.innerHTML = `
  <section class="band">
    <p>${u.level} · Unit ${idx} of ${UNITS.length}</p>
    <h1>${esc(u.title)}</h1>
    <p>${esc(u.can)}</p>
    <div class="row" style="margin-top:16px">
      ${S.opened[u.id] ? `<a class="btn" href="#review">Review cards</a>` : `<button class="btn" id="open">Add ${st.total} cards to my reviews</button>`}
      <span>${st.seen}/${st.total} started · ${st.mastered} mastered</span>
    </div>
  </section>

  <h2>1 · Read and listen: ${esc(u.text.title)}</h2>
  <p class="muted small">Tap a line to see its translation. Shadowing: the app says each line, then pauses so you repeat it out loud.</p>
  <div class="row">
    <button class="btn blue sm" id="all">${PLAY} Play all</button>
    <button class="btn sm" id="shadow">Shadow</button>
    <label class="check small" style="margin:0"><input type="checkbox" id="tr"> Show translations</label>
  </div>
  <div class="lines hide-en" id="text">${T.map(([it, en], i) => `<div class="line" data-i="${i}">${playBtn(it)}<div><div class="it">${esc(it)}</div><div class="en">${esc(en)}</div></div></div>`).join('')}</div>

  <h2>2 · How it works</h2>
  <ul class="gram">${u.grammar.map(g => `<li>${g}</li>`).join('')}</ul>

  <h2>3 · Words (${V.length})</h2>
  <table><tbody>${V.map(([it, en]) => `<tr><td style="width:44px">${playBtn(it)}</td><td><b>${esc(it)}</b></td><td class="muted">${esc(en)}</td></tr>`).join('')}</tbody></table>

  <h2>4 · Key phrases</h2>
  <div class="lines">${P.map(([it, en]) => `<div class="line">${playBtn(it)}<div><div class="it">${esc(it)}</div><div class="en">${esc(en)}</div></div></div>`).join('')}</div>

  <h2>5 · Speak</h2>
  <p class="muted small">Answer each task out loud in Italian. Record yourself, listen back, and compare with the phrases above. Aim for 30 to 60 seconds each.</p>
  ${u.speak.map((p, i) => `<div class="prompt"><b>${i + 1}. ${esc(p)}</b><div class="row"><button class="btn sm blue" data-rec="${i}">Record</button><audio controls hidden data-au="${i}"></audio></div></div>`).join('')}

  <h2>6 · Check yourself</h2>
  <div class="card"><label class="check"><input type="checkbox" id="cando" ${S.cando[u.id] ? 'checked' : ''}> ${esc(u.can)}</label>
  <p class="small muted">Tick this when you can do the speaking tasks without looking. The unit counts as done once this is ticked and 80% of its cards are started.</p></div>
  <div class="row" style="margin-top:20px">${idx > 1 ? `<a class="btn ghost" href="#unit-${UNITS[idx - 2].id}">Previous unit</a>` : ''}${idx < UNITS.length ? `<a class="btn ghost" href="#unit-${UNITS[idx].id}">Next unit</a>` : ''}</div>`;

  app.querySelectorAll('[data-say]').forEach(b => b.onclick = e => { e.stopPropagation(); say(b.dataset.say); });
  app.querySelectorAll('#text .line').forEach(l => l.onclick = () => l.classList.toggle('reveal'));
  $('#tr').onchange = e => $('#text').classList.toggle('hide-en', !e.target.checked);
  const run = async (gap) => {
    if (shadowRun) { shadowRun = false; window.speechSynthesis?.cancel(); return; }
    shadowRun = true;
    const ls = [...app.querySelectorAll('#text .line')];
    for (let i = 0; i < T.length && shadowRun; i++) {
      ls.forEach(x => x.classList.toggle('now', x === ls[i]));
      ls[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
      const t0 = Date.now(); await say(T[i][0]);
      if (gap && shadowRun) await wait((Date.now() - t0) * 1.3 + 700);
      else await wait(300);
    }
    ls.forEach(x => x.classList.remove('now')); shadowRun = false;
  };
  $('#all').onclick = () => run(false);
  $('#shadow').onclick = () => run(true);
  const ob = $('#open'); if (ob) ob.onclick = () => { S.opened[u.id] = true; save(); toast('Cards added. They appear as new cards in Review.'); views.unit(h); };
  $('#cando').onchange = e => { S.cando[u.id] = e.target.checked; save(); };
  app.querySelectorAll('[data-rec]').forEach(b => b.onclick = async () => {
    if (b.dataset.on) { Rec.stop(); b.textContent = 'Record again'; delete b.dataset.on; return; }
    const au = app.querySelector(`[data-au="${b.dataset.rec}"]`);
    if (await Rec.start(url => { au.src = url; au.hidden = false; })) { b.dataset.on = 1; b.textContent = 'Stop'; }
  });
};

// ---------- review session ----------
let Q = [], cur = null, shown = false;
const norm = s => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[.,!?;:"«»]/g, '').replace(/\s+/g, ' ').trim();
const noAcc = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, "'");
function checkTyped(typed, it) {
  const t = norm(typed), opts = [it, ...it.split('/')].map(norm);
  if (!t) return '';
  if (opts.includes(t)) return '<span class="right">Correct</span>';
  if (opts.map(noAcc).includes(noAcc(t))) return '<span class="right">Correct, check the accents</span>';
  return `<span class="wrong">You wrote: ${esc(typed)}</span>`;
}
function buildQueue() {
  const due = dueCards(), neu = newCards(newLeft());
  Q = []; let n = 0;
  due.forEach((c, i) => { Q.push(c); if (i % 3 === 2 && n < neu.length) Q.push(neu[n++]); });
  while (n < neu.length) Q.push(neu[n++]);
}
views.review = () => { buildQueue(); nextCard(); };
function nextCard() {
  // learning cards that come due again during the session
  const now = Date.now();
  dueCards(now).forEach(c => { if (!Q.includes(c) && c !== cur) Q.push(c); });
  cur = Q.shift(); shown = false;
  if (!cur) {
    const soon = CAT.filter(c => S.cards[c.id] && S.cards[c.id].due < now + 20 * 6e4 && S.cards[c.id].due > now).length;
    const more = newCards(999).length, unopened = UNITS.find(u => !S.opened[u.id]);
    app.innerHTML = `<div class="review"><div class="flash"><div class="q">Finito</div>
      <p class="muted">${soon ? `${soon} card${soon > 1 ? 's' : ''} you missed will come back in a few minutes.` : 'No more cards due right now.'}</p>
      <div class="row" style="justify-content:center">
        ${soon ? '<button class="btn" id="again">Check again</button>' : ''}
        ${more && !newLeft() ? '<button class="btn ghost" id="extra">10 more new cards</button>' : ''}
        ${!more && unopened ? `<a class="btn" href="#unit-${unopened.id}">Open the next lesson</a>` : ''}
        <a class="btn ghost" href="#today">Back to today</a></div></div></div>`;
    const a = $('#again'); if (a) a.onclick = () => views.review();
    const x = $('#extra'); if (x) x.onclick = () => { todayLog().neu -= 10; save(); views.review(); };
    return;
  }
  renderCard();
}
function renderCard() {
  const c = cur, st = S.cards[c.id], isNew = !st, left = Q.length + 1;
  const labels = { read: 'What does it mean?', say: 'Say it in Italian, out loud', listen: 'Listen. Repeat it, then check', speak: 'Say it in Italian, out loud' };
  const front = c.t === 'read' ? `<div class="q">${esc(c.it)}</div><button class="icon" id="pl" aria-label="Play">${PLAY}</button>`
    : c.t === 'listen' ? `<button class="icon" id="pl" aria-label="Play" style="width:72px;height:72px">${PLAY}</button><button class="btn ghost sm" id="slow">Slower</button>`
    : `<div class="q">${esc(c.en)}</div>${S.settings.typing ? '<input type="text" id="ty" placeholder="Type it in Italian (optional)" autocomplete="off" autocapitalize="off" spellcheck="false" style="max-width:420px">' : ''}`;
  const back = c.t === 'read' ? `<div class="a">${esc(c.en)}</div>`
    : `<div class="a">${esc(c.it)}</div>${c.t === 'listen' ? `<div class="muted">${esc(c.en)}</div>` : ''}<div id="tyres"></div><button class="icon" id="pl2" aria-label="Play">${PLAY}</button>`;
  const pv = FSRS.preview(st, Date.now(), S.settings.retention);
  app.innerHTML = `<div class="review">
    <div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="kind">${isNew ? '<b>New</b> · ' : ''}${labels[c.t]}</span><span class="muted small">${left} left</span></div>
    <div class="flash">${front}<div id="back" hidden style="display:contents"></div></div>
    <div id="act"><button class="btn blue" id="show" style="width:100%;margin-top:16px">Show answer</button></div>
    <p class="small muted" style="margin-top:16px">${esc(UNITS.find(u => u.id === c.u)?.title || 'My cards')} · <kbd>Space</kbd> shows, <kbd>1</kbd> to <kbd>4</kbd> rate</p></div>`;
  const pl = $('#pl'); if (pl) pl.onclick = () => say(c.it);
  const sl = $('#slow'); if (sl) sl.onclick = () => say(c.it, 0.65);
  if (c.t === 'listen') say(c.it);
  const ty = $('#ty'); if (ty) { ty.focus(); ty.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); reveal(); } }; }
  $('#show').onclick = reveal;
  function reveal() {
    if (shown) return; shown = true;
    const b = $('#back'); b.innerHTML = back; b.hidden = false;
    if (ty) $('#tyres').innerHTML = checkTyped(ty.value, c.it);
    const p2 = $('#pl2'); if (p2) p2.onclick = () => say(c.it);
    if (c.t !== 'read') say(c.it);
    $('#act').innerHTML = `<div class="grades">${['Again', 'Hard', 'Good', 'Easy'].map((g, i) => `<button class="g${i + 1}" data-g="${i + 1}">${g}<small>${pv[i]}</small></button>`).join('')}</div>`;
    app.querySelectorAll('[data-g]').forEach(x => x.onclick = () => rate(+x.dataset.g));
  }
}
function rate(g) {
  const c = cur, was = S.cards[c.id], now = Date.now();
  S.cards[c.id] = FSRS.review(was, g, now, S.settings.retention);
  const L = todayLog(); L.rev++; if (!was) L.neu++;
  if (c.t === 'say' || c.t === 'speak' || c.t === 'listen') L.spoke++;
  save();
  if (g === 1) Q.splice(Math.min(Q.length, 4), 0, c); // see it again soon in this session
  nextCard();
}
addEventListener('keydown', e => {
  if (!cur || !location.hash.startsWith('#review') || e.target.id === 'ty' && e.key !== 'Enter') return;
  if (e.key === ' ' && !shown) { e.preventDefault(); $('#show') && $('#show').click(); }
  else if (shown && /^[1-4]$/.test(e.key)) rate(+e.key);
});

// ---------- words ----------
views.words = () => {
  const words = CAT.filter(c => c.t === 'read');
  app.innerHTML = `<h1 style="margin-top:24px">Words</h1>
  <p class="muted">Everything in the course plus your own cards. Suspend what you don't need.</p>
  <div class="card"><h3>Add your own card</h3>
    <div class="grid" style="margin-top:0"><div><label for="nit">Italian</label><input type="text" id="nit" autocomplete="off"></div>
    <div><label for="nen">Meaning</label><input type="text" id="nen" autocomplete="off"></div></div>
    <button class="btn" id="add" style="margin-top:12px">Add card</button></div>
  <input type="text" class="search" id="q" placeholder="Search Italian or English">
  <div id="wl"></div>`;
  const draw = () => {
    const q = norm($('#q').value || '');
    const rows = words.filter(c => !q || norm(c.it).includes(q) || norm(c.en).includes(q)).slice(0, 400);
    $('#wl').innerHTML = `<p class="small muted">${rows.length} shown</p><table><tbody>${rows.map(c => {
      const s = status(c), say = BY[c.id.replace(/-r$/, '-p')], ss = say ? status(say) : s;
      const lbl = { new: 'New', learning: 'Learning', known: 'Known', mastered: 'Mastered' };
      return `<tr><td style="width:44px"><button class="icon sm" data-say="${esc(c.it)}" aria-label="Play">${PLAY}</button></td>
        <td><b>${esc(c.it)}</b><div class="small muted">${esc(c.en)}</div></td>
        <td><span class="tag ${s === 'mastered' ? 'ok' : ''}" title="recognise">${lbl[s]}</span> <span class="tag ${ss === 'mastered' ? 'ok' : ''}" title="say">${lbl[ss]}</span></td>
        <td><button class="btn sm ghost" data-sus="${c.id}">${S.suspended[c.id] ? 'Resume' : 'Suspend'}</button>${c.u === 'my' ? ` <button class="btn sm ghost" data-del="${c.id}">Delete</button>` : ''}</td></tr>`;
    }).join('')}</tbody></table>`;
    $('#wl').querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
    $('#wl').querySelectorAll('[data-sus]').forEach(b => b.onclick = () => {
      const r = b.dataset.sus, p = r.replace(/-r$/, '-p'), on = !S.suspended[r];
      [r, p].forEach(id => on ? S.suspended[id] = true : delete S.suspended[id]); save(); draw();
    });
    $('#wl').querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const n = +b.dataset.del.split('-')[1]; S.custom = S.custom.filter(x => x.n !== n);
      delete S.cards[`my-${n}-r`]; delete S.cards[`my-${n}-p`]; save(); buildCatalog(); views.words();
    });
  };
  $('#q').oninput = draw;
  $('#add').onclick = () => {
    const it = $('#nit').value.trim(), en = $('#nen').value.trim();
    if (!it || !en) return toast('Fill in both fields');
    const n = S.custom.reduce((m, x) => Math.max(m, x.n), 0) + 1;
    S.custom.push({ n, it, en }); save(); buildCatalog(); toast('Added. It will show up in Review.'); views.words();
  };
  draw();
};

// ---------- progress ----------
views.progress = () => {
  const days = [...Array(30)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 29 + i); return S.log[dayKey(d)] || { sec: 0, passive: 0 }; });
  const max = Math.max(60, ...days.map(d => d.sec / 60 + d.passive));
  const tot = Object.values(S.log).reduce((a, l) => ({ sec: a.sec + l.sec, passive: a.passive + l.passive, rev: a.rev + l.rev, spoke: a.spoke + l.spoke }), { sec: 0, passive: 0, rev: 0, spoke: 0 });
  const words = CAT.filter(c => c.t === 'read' && S.cards[c.id] && status(c) !== 'learning').length;
  const said = CAT.filter(c => (c.t === 'say' || c.t === 'speak') && S.cards[c.id] && status(c) !== 'learning').length;
  const mastered = CAT.filter(c => status(c) === 'mastered').length;
  const hours = (tot.sec / 3600 + tot.passive / 60);
  const intense = tot.sec / 3600;
  const curLv = LEVELS.find(l => intense < l.hours) || LEVELS[LEVELS.length - 1];
  app.innerHTML = `<h1 style="margin-top:24px">Progress</h1>
  <div class="stats">
    <div class="card"><div class="stat">${words}</div><div class="muted small">words you recognise</div></div>
    <div class="card"><div class="stat">${said}</div><div class="muted small">words and phrases you can say</div></div>
    <div class="card"><div class="stat">${mastered}</div><div class="muted small">cards mastered (3+ weeks)</div></div>
    <div class="card"><div class="stat">${intense.toFixed(1)}<span class="small"> h</span></div><div class="muted small">focused study · ${(tot.passive / 60).toFixed(1)} h passive</div></div>
    <div class="card"><div class="stat">${streak()}</div><div class="muted small">day streak</div></div>
    <div class="card"><div class="stat">${tot.spoke}</div><div class="muted small">times you spoke out loud</div></div>
  </div>
  <h2>Last 30 days</h2>
  <p class="small muted">Blue: focused study. Yellow: passive input. Minutes per day.</p>
  <div class="week">${days.map(d => `<div style="display:flex;flex-direction:column;justify-content:flex-end;height:100%"><i class="p" style="height:${d.passive / max * 100}%"></i><i style="height:${d.sec / 60 / max * 100}%"></i></div>`).join('')}</div>
  <h2>Road to B2</h2>
  <p class="small muted">Hours are rough estimates of focused study for each level. At an hour a day plus passive input, B2 in 18 to 20 months is realistic.</p>
  <div class="ladder">${LEVELS.map(l => {
    const p = UNITS.some(u => u.level === l.id) ? levelProgress(l.id) : 0;
    return `<div class="lvl ${l === curLv ? 'cur' : ''}"><div><div class="id">${l.id}</div><div class="small muted">${l.hours} h</div></div>
      <div><b>${esc(l.name)}</b> <span class="small muted">· months ${l.months}</span>
      <ul class="small">${l.can.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
      <p class="small muted" style="margin:.3em 0">${esc(l.plan)}</p>
      ${UNITS.some(u => u.level === l.id) ? `<div class="bar"><i style="width:${p * 100}%"></i></div><p class="small muted" style="margin:.3em 0">${Math.round(p * 100)}% of course cards</p>` : '<span class="tag">Content coming</span>'}</div></div>`;
  }).join('')}</div>
  <h2>A1 units</h2>
  <div class="units">${UNITS.map((u, i) => { const st = unitStats(u.id); return `<a class="unit ${unitDone(u) ? 'done' : ''}" href="#unit-${u.id}"><div class="n">${i + 1}</div><div><b>${esc(u.title)}</b><div class="bar" style="margin-top:6px"><i class="m" style="width:${st.pMas * 100}%"></i><i style="width:${(st.pSeen - st.pMas) * 100}%"></i></div></div><span class="tag">${S.cando[u.id] ? 'Can do' : ''}${st.mastered}/${st.total}</span></a>`; }).join('')}</div>`;
};

// ---------- more: settings, backup, resources ----------
views.more = () => {
  const s = S.settings;
  app.innerHTML = `<h1 style="margin-top:24px">More</h1>
  <div class="grid">
  <div class="card"><h3>Study settings</h3>
    <label for="npd">New cards per day</label><input type="number" id="npd" min="0" max="100" value="${s.newPerDay}">
    <label for="goal">Daily study goal (minutes)</label><input type="number" id="goal" min="10" max="300" value="${s.goal}">
    <label for="ret">Target recall</label><select id="ret">${[0.8, 0.85, 0.9, 0.95].map(r => `<option value="${r}" ${r === s.retention ? 'selected' : ''}>${r * 100}% ${r === 0.9 ? '(recommended)' : r > 0.9 ? '(more reviews)' : '(fewer reviews)'}</option>`).join('')}</select>
    <label class="check" style="margin-top:16px"><input type="checkbox" id="typ" ${s.typing ? 'checked' : ''}> Type answers on "say it" cards</label>
  </div>
  <div class="card"><h3>Voice</h3>
    <label for="voice">Italian voice</label><select id="voice"><option value="">Default</option>${voices.map(v => `<option ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
    <p class="small muted">${voices.length ? voices.length + ' Italian voices found on this device.' : 'No Italian voice found yet. On Android install Italian in Google text-to-speech; on iPhone add it under Settings, Accessibility, Spoken Content, Voices.'}</p>
    <label for="rate">Speed: <span id="rv">${s.rate}</span></label><input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${s.rate}" style="width:100%">
    <button class="btn sm blue" id="test" style="margin-top:12px">${PLAY} Test: Buongiorno, come stai?</button>
  </div>
  <div class="card"><h3>Backup</h3>
    <p class="small muted">Progress lives only in this browser. Copy a backup now and then, and paste it to restore or move to another device.</p>
    <div class="row"><button class="btn sm" id="exp">Copy backup</button><button class="btn sm ghost" id="dl">Download file</button></div>
    <label for="imp">Restore from backup</label><textarea id="imp" placeholder="Paste backup text here"></textarea>
    <div class="row" style="margin-top:12px"><button class="btn sm ghost" id="doimp">Restore</button><button class="btn sm ghost" id="reset" style="color:var(--tom2)">Reset all progress</button></div>
  </div>
  <div class="card"><h3>Install on your phone</h3>
    <p class="small">Android (Chrome): menu, then <b>Install app</b> or <b>Add to Home screen</b>. iPhone (Safari): Share, then <b>Add to Home Screen</b>. After the first visit it works offline.</p>
    <h3 style="margin-top:16px">Coming later</h3><p class="small muted">AI conversation partner and pronunciation feedback on your recordings. A2 to B2 content packs.</p></div>
  </div>
  <h2>Free passive input</h2>
  <p class="small muted">Suggestions for listening and watching. Log the minutes on the Today screen.</p>
  <div class="grid">${RESOURCES.map(r => `<a class="card" href="${r.url}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><span class="tag sun">${r.level}</span><h3 style="margin-top:8px">${esc(r.name)}</h3><p class="small muted" style="margin:0">${esc(r.what)}</p></a>`).join('')}</div>`;
  const set = (k, v) => { S.settings[k] = v; save(); };
  $('#npd').onchange = e => set('newPerDay', Math.max(0, +e.target.value || 0));
  $('#goal').onchange = e => set('goal', Math.max(10, +e.target.value || 60));
  $('#ret').onchange = e => set('retention', +e.target.value);
  $('#typ').onchange = e => set('typing', e.target.checked);
  $('#voice').onchange = e => set('voice', e.target.value);
  $('#rate').oninput = e => { set('rate', +e.target.value); $('#rv').textContent = e.target.value; };
  $('#test').onclick = () => say('Buongiorno, come stai?');
  const data = () => JSON.stringify(S);
  $('#exp').onclick = async () => { try { await navigator.clipboard.writeText(data()); toast('Backup copied'); } catch (e) { $('#imp').value = data(); toast('Copy blocked: the backup is in the box, copy it from there'); } };
  $('#dl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data()], { type: 'application/json' })); a.download = `passo-backup-${dayKey()}.json`; a.click(); };
  $('#doimp').onclick = () => confirmBox('Replace your current progress with this backup?', () => {
    try { const d = JSON.parse($('#imp').value); if (!d.cards || !d.settings) throw 0; S = Object.assign(defaults(), d); save(); buildCatalog(); toast('Restored'); location.hash = '#today'; route(); }
    catch (e) { toast('That does not look like a Passo backup'); }
  });
  $('#reset').onclick = () => confirmBox('Delete all progress on this device? This cannot be undone.', () => { S = defaults(); save(); buildCatalog(); location.hash = '#today'; route(); });
};
function confirmBox(msg, yes) {
  const d = document.createElement('div'); d.className = 'dialog';
  d.innerHTML = `<div><p><b>${esc(msg)}</b></p><div class="row"><button class="btn" id="cy">Yes</button><button class="btn ghost" id="cn">Cancel</button></div></div>`;
  document.body.append(d);
  d.querySelector('#cn').onclick = () => d.remove();
  d.querySelector('#cy').onclick = () => { d.remove(); yes(); };
}

// ---------- boot ----------
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
route();
}
