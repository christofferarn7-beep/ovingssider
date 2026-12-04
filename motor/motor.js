/* Øvingssider: motoren.
   Bygger hele siden fra EMNE (emne.js). BILDER legges inn av byggeskriptet, og EKSTRA kommer fra ekstra.js.
   Når du lager et nytt emne, trenger du ikke endre denne fila. Se FREDRICK.md. */
(function () {
  'use strict';
  const E = typeof EMNE !== 'undefined' ? EMNE : window.EMNE;
  const BILD = typeof BILDER !== 'undefined' ? BILDER : {};
  const EKS = typeof EKSTRA !== 'undefined' ? EKSTRA : {};
  const app = document.getElementById('app');
  if (!app) return;
  if (!E) { app.textContent = 'Fant ikke innholdet til siden.'; return; }

  /* ---------- Hjelpere ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const val = (v, a) => typeof v === 'function' ? v(a) : v;
  const img = n => BILD[n] || n;
  const optAttr = o => esc(JSON.stringify(o || {}));
  const tagCls = f => ({ gronn: ' green', rosa: ' pink', gul: ' amber' }[f] || '');
  const bgCls = f => ({ rosa: ' l1', fiolett: ' l2', gronn: ' l3', gul: ' l4' }[f] || '');
  const statisk = svg => String(svg || '').replace(/ tabindex="0" role="button" aria-label="[^"]*"/g, '');
  const lower = s => String(s || '').toLowerCase();
  const API = { esc: esc, fmt: fmt, shuffle: shuffle, pick: pick, reduce: reduce, bilde: img, $: $, $$: $$ };

  const MAL = E.mal || [], N = MAL.length;
  const TERMS = E.begreper || [], GROUPS = E.grupper || {}, DELER = E.deler || [];
  const PROVE = E.provetype === 'prove';
  const FS_TID = (E.fagsamtale && E.fagsamtale.tid) || 120;
  const L = {
    fs: PROVE ? 'Spørsmål' : 'Fagsamtale',
    fsTittel: PROVE ? 'Øv på spørsmålene' : 'Fagsamtale',
    hero: PROVE ? 'Øv til prøven' : 'Øv til fagsamtalen',
    hvor: PROVE ? 'på prøven' : 'på fagsamtalen'
  };
  const termById = id => TERMS.find(t => t.id === id);
  const KEY = E.lagring || ('ovingssider.' + (E.slug || 'emne') + '.v1');
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
  const fresh = () => { S.goals = S.goals || {}; S.terms = S.terms || {}; S.fs = S.fs || {}; S.quiz = S.quiz || {}; };
  fresh();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* lagring er ikke tilgjengelig */ } };
  const RATES = ['Usikker', 'Nesten', 'Kan det'];
  const rateBtns = (cur, attrs) => RATES.map((t, v) => '<button data-v="' + v + '" ' + (attrs || '') + ' aria-pressed="' + (cur === v) + '">' + t + '</button>').join('');
  function maskTerm(t, text) {
    let stem = lower(t.ord).replace(/(er|r|e)$/, '');
    if (stem.length < 4) stem = lower(t.ord);
    const re = new RegExp(stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-zæøå-]*', 'gi');
    return esc(text).replace(re, '___');
  }

  /* ---------- Sider og snarveier ---------- */
  const VIEWS = ['start'].concat(TERMS.length ? ['begreper'] : [], DELER.map(d => d.id), ['fagsamtale', 'quiz']);
  const NAVN = { start: 'Start', begreper: 'Begreper', fagsamtale: L.fs, quiz: 'Quiz' };
  DELER.forEach(d => { NAVN[d.id] = d.navn || d.tittel; });
  const slugify = s => lower(s).replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function eachBlock(list, fn) {
    (list || []).forEach(b => { fn(b); if (b.type === 'kolonner') (b.kolonner || []).forEach(col => eachBlock([].concat(col), fn)); });
  }
  const ALIAS = {};
  DELER.forEach(d => eachBlock(d.blokker, b => {
    if (b.type !== 'figur') return;
    (b.figurer || []).forEach(f => { const a = slugify(f.navn); if (a && VIEWS.indexOf(a) < 0 && !ALIAS[a]) ALIAS[a] = [d.id, { figur: f.id }]; });
  }));
  Object.keys(E.alias || {}).forEach(k => { ALIAS[k] = E.alias[k]; });

  const LOGO = '<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5" fill="#ffd3e0" stroke="#ffffff" stroke-width="2"/><path d="M11 12.5h16a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-8l-5.5 4.5v-4.5H11a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3z" fill="#7b5cd6"/><path d="M14.5 19l3 3 6-6" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  app.innerHTML =
    '<header class="top"><div class="wrap brand">' + (E.logo || LOGO) + '<div><p class="brand-name">' + esc(E.tittel) + '</p><p class="brand-sub">' + esc(E.undertittel || (PROVE ? 'Øvingsside til prøven' : 'Øvingsside til fagsamtalen')) + '</p></div></div></header>' +
    '<nav class="nav" aria-label="Deler av siden"><div class="wrap nav-in">' + VIEWS.map(v => '<a href="#' + v + '" data-go="' + v + '" data-v="' + v + '">' + esc(NAVN[v]) + '</a>').join('') + '</div></nav>' +
    '<main>' + VIEWS.map(v => '<section class="view" id="v-' + v + '" hidden></section>').join('') + '</main>' +
    '<footer><div class="wrap"><p>Ingen innlogging, og siden sender ingenting noe sted. Det du krysser av, lagres bare i nettleseren på denne enheten.' + (E.oversikt === false ? '' : ' <a href="../">Se alle øvingssidene</a>.') + '</p><button class="btn ghost" id="reset">Nullstill fremgangen</button></div></footer>';

  /* ---------- Navigasjon ---------- */
  const INIT = {}, ON = {}, inited = {};
  let pend = null;
  function parse() {
    const h = (location.hash || '').replace(/^#/, '');
    if (VIEWS.indexOf(h) >= 0) return [h, {}];
    if (ALIAS[h]) return [ALIAS[h][0], ALIAS[h][1] || {}];
    return ['start', {}];
  }
  function show(v, opt) {
    opt = opt || {};
    VIEWS.forEach(x => { const el = document.getElementById('v-' + x); if (el) el.hidden = x !== v; });
    $$('.nav a').forEach(a => { if (a.dataset.v === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const nin = $('.nav-in'), na = $('.nav a[data-v="' + v + '"]');
    if (nin && na && (na.offsetLeft < nin.scrollLeft || na.offsetLeft + na.offsetWidth > nin.scrollLeft + nin.clientWidth)) nin.scrollLeft = na.offsetLeft - 16;
    if (!inited[v] && INIT[v]) { inited[v] = true; INIT[v](); }
    let target = null;
    if (ON[v]) target = ON[v](opt) || null;
    const anker = opt.anker || opt.anchor;
    if (anker) target = document.getElementById(anker) || target;
    if (target) setTimeout(() => target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 40);
    else window.scrollTo(0, 0);
  }
  function go(v, opt) {
    opt = opt || {};
    if (location.hash === '#' + v) { show(v, opt); return; }
    pend = { v: v, opt: opt };
    try { location.hash = v; } catch (e) { pend = null; show(v, opt); return; }
    setTimeout(() => { if (pend && pend.v === v) { pend = null; show(v, opt); } }, 80);
  }
  window.addEventListener('hashchange', () => {
    const r = parse();
    const o = pend && pend.v === r[0] ? pend.opt : r[1];
    pend = null;
    show(r[0], o);
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    e.preventDefault();
    let opt = {};
    try { opt = JSON.parse(b.getAttribute('data-opt') || '{}'); } catch (err) { opt = {}; }
    go(b.getAttribute('data-go'), opt);
  });

  /* ---------- Start ---------- */
  function goalLinks(g, i) {
    const l = (g.lenker || []).slice();
    if (g.begreper && TERMS.length && !l.some(x => x[1] === 'begreper')) l.unshift(['Begrepskort', 'begreper']);
    l.push([L.fs, 'fagsamtale', { mal: i + 1 }]);
    return l;
  }
  function renderStats() {
    const kan = TERMS.filter(t => S.terms[t.id] === 'kan').length;
    const fsDone = MAL.filter((g, i) => S.fs[i] != null).length;
    const ok = MAL.filter((g, i) => S.goals[i + 1] === 2).length;
    const st = (b, s) => '<div class="stat"><b>' + b + '</b><span>' + s + '</span></div>';
    $('#stats').innerHTML = st(ok + ' av ' + N, 'mål du kan') + (TERMS.length ? st(kan + ' av ' + TERMS.length, 'begreper du kan') : '') + st(fsDone + ' av ' + N, 'spørsmål øvd');
  }
  function renderGoals() {
    $('#goals').innerHTML = MAL.map((g, i) => {
      const r = S.goals[i + 1];
      return '<li class="goal" data-r="' + (r == null ? '' : r) + '"><span class="goal-n">' + (i + 1) + '</span><span class="goal-t">' + fmt(g.tekst) + '</span>' +
        '<span class="goal-links">' + goalLinks(g, i).map(l => '<button data-go="' + esc(l[1]) + '" data-opt="' + optAttr(l[2]) + '">' + esc(l[0]) + '</button>').join('') + '</span>' +
        '<span class="rate" role="group" aria-label="Hvor godt kan du mål ' + (i + 1) + '?">' + rateBtns(r, 'data-goal="' + (i + 1) + '"') + '</span></li>';
    }).join('');
  }
  function snarveier(sn) {
    const liste = sn.liste || [];
    return '<div class="specimens' + (sn.form === 'rund' ? '' : ' flat') + '" role="group" aria-label="Snarveier">' + liste.map(s => {
      const pic = s.bilde ? '<img src="' + img(s.bilde) + '" alt="">' : s.svg ? statisk(val(s.svg)) : '';
      return '<button class="spec" data-go="' + esc(s.gaa) + '" data-opt="' + optAttr(s.valg) + '"><span class="lens">' + pic + '</span><span class="spec-name">' + esc(s.navn) + '</span></button>';
    }).join('') + '</div>';
  }
  INIT.start = () => {
    const st = E.start || {}, sn = st.snarveier && st.snarveier.liste && st.snarveier.liste.length ? st.snarveier : null;
    const ingress = st.ingress || ('Her øver du på de ' + N + ' tingene du skal kunne. ' + (TERMS.length ? 'Øv på begrepene, tren på å svare høyt og ta en quiz.' : 'Tren på å svare høyt og ta en quiz.'));
    $('#v-start').innerHTML = '<div class="band pink"><div class="wrap hero-grid' + (sn ? '' : ' solo') + '"><div><h1>' + esc(st.overskrift || L.hero) + '</h1><p class="lead">' + fmt(ingress) + '</p>' +
      '<div class="row mt"><button class="btn" data-go="fagsamtale">Øv på de ' + N + ' spørsmålene</button><button class="btn ghost" data-go="quiz">Ta en quiz</button></div></div>' + (sn ? snarveier(sn) : '') + '</div></div>' +
      '<div class="band"><div class="wrap"><h2>De ' + N + ' tingene du skal kunne</h2><p class="sub">Dette er det du kan få ' + L.hvor + '. Vurder deg selv, og øv mest der du er usikker.</p><div class="stats" id="stats"></div><ol class="goals" id="goals"></ol></div></div>';
    $('#goals').addEventListener('click', e => {
      const b = e.target.closest('.rate button');
      if (!b) return;
      const g = b.dataset.goal, v = +b.dataset.v;
      S.goals[g] = S.goals[g] === v ? null : v;
      save(); renderGoals(); renderStats();
    });
  };
  ON.start = () => { renderGoals(); renderStats(); };

  /* ---------- Begreper ---------- */
  let tOrder = [], tIdx = 0, tDir = 'ord', tFilter = 'alle', tFlip = false;
  const BEGREP_MAL = MAL.findIndex(g => g.begreper);
  function tPool() { return TERMS.filter(t => tFilter === 'alle' ? true : tFilter === 'ov' ? S.terms[t.id] === 'ov' : t.gruppe === tFilter); }
  function tBuild(shuf) { const p = tPool(); tOrder = (shuf ? shuffle(p) : p).map(t => t.id); tIdx = 0; setFlip(false, true); renderCard(); }
  function setFlip(on, instant) {
    const fc = $('#fc');
    tFlip = on;
    if (instant) { fc.classList.add('noanim'); fc.classList.toggle('flip', on); void fc.offsetWidth; fc.classList.remove('noanim'); }
    else fc.classList.toggle('flip', on);
  }
  function renderCard() {
    const n = tOrder.length, kan = TERMS.filter(t => S.terms[t.id] === 'kan').length;
    if (!n) {
      $('#fcf').innerHTML = '<p class="fc-term">Ingen kort</p><p class="fc-hint">' + (tFilter === 'ov' ? 'Du har ikke markert noen ord med «Øv mer» ennå.' : 'Velg et annet utvalg.') + '</p>';
      $('#fcb').innerHTML = '';
      $('#tcount').textContent = 'Du kan ' + kan + ' av ' + TERMS.length + ' ord.';
      return;
    }
    const t = termById(tOrder[tIdx]);
    const tag = GROUPS[t.gruppe] ? '<span class="tag">' + esc(GROUPS[t.gruppe]) + '</span>' : '';
    const stt = S.terms[t.id] === 'kan' ? ' <span class="tag green">Kan</span>' : S.terms[t.id] === 'ov' ? ' <span class="tag amber">Øv mer</span>' : '';
    const defHtml = '<p class="fc-def">' + fmt(t.forklaring) + '</p>' + (t.merk ? '<p class="fc-note">' + fmt(t.merk) + '</p>' : '') + (t.eksempel ? '<p class="fc-ex"><b>Brukt i en setning:</b> ' + fmt(t.eksempel) + '</p>' : '');
    if (tDir === 'ord') {
      $('#fcf').innerHTML = '<div>' + tag + stt + '</div><p class="fc-term">' + esc(t.ord) + '</p><p class="fc-hint">Forklar ordet høyt. Trykk på kortet for å snu det.</p>';
      $('#fcb').innerHTML = '<p class="fc-term" style="font-size:28px">' + esc(t.ord) + '</p>' + defHtml;
    } else {
      $('#fcf').innerHTML = '<div>' + tag + stt + '</div><p class="fc-hint"><b>Hvilket ord forklares her?</b></p><p class="fc-def">' + maskTerm(t, t.forklaring) + '</p>';
      $('#fcb').innerHTML = '<p class="fc-term">' + esc(t.ord) + '</p>' + defHtml;
    }
    $('#tcount').textContent = 'Kort ' + (tIdx + 1) + ' av ' + n + '. Du kan ' + kan + ' av ' + TERMS.length + ' ord.';
  }
  function tStep(d) { if (!tOrder.length) return; tIdx = (tIdx + d + tOrder.length) % tOrder.length; setFlip(false, true); renderCard(); }
  function tJudge(v) {
    if (!tOrder.length) return;
    S.terms[tOrder[tIdx]] = v; save();
    if (tFilter === 'ov' && v === 'kan') { tOrder.splice(tIdx, 1); if (tIdx >= tOrder.length) tIdx = 0; setFlip(false, true); renderCard(); return; }
    tStep(1);
  }
  function renderTList() {
    const q = lower(($('#tsearch').value || '').trim());
    const list = TERMS.filter(t => !q || lower(t.ord + ' ' + t.forklaring).indexOf(q) >= 0);
    $('#tlist').innerHTML = list.length ? list.map(t => {
      const s = S.terms[t.id];
      return '<li class="titem"><h3><span class="dot' + (s ? ' ' + s : '') + '" aria-hidden="true"></span>' + esc(t.ord) + '</h3><p>' + fmt(t.forklaring) + '</p>' + (t.merk ? '<p class="small">' + fmt(t.merk) + '</p>' : '') + '</li>';
    }).join('') : '<li class="empty">Fant ingen ord som passer.</li>';
  }
  INIT.begreper = () => {
    const groups = Object.keys(GROUPS).filter(g => TERMS.some(t => t.gruppe === g));
    $('#v-begreper').innerHTML = '<div class="band"><div class="wrap">' +
      '<div class="head-row"><h1>Begreper</h1><div class="seg" id="tmode" role="group" aria-label="Visning"><button data-m="kort" aria-pressed="true">Kort</button><button data-m="liste" aria-pressed="false">Ordliste</button></div></div>' +
      '<p class="sub">' + (BEGREP_MAL >= 0 ? 'Mål ' + (BEGREP_MAL + 1) + '. ' : '') + 'Ordene fra begrepslisten. Forklar ordet høyt før du snur kortet, og bruk det gjerne i en setning.</p>' +
      '<div id="tcards"><div class="fc-tools">' +
      '<div class="seg" id="tdir" role="group" aria-label="Retning"><button data-d="ord" aria-pressed="true">Ord → forklaring</button><button data-d="forkl" aria-pressed="false">Forklaring → ord</button></div>' +
      '<span class="row" style="gap:8px"><label class="inline" for="tfilter">Vis</label><select id="tfilter"><option value="alle">Alle ordene</option><option value="ov">Ord jeg må øve mer på</option>' +
      (groups.length > 1 ? groups.map(g => '<option value="' + esc(g) + '">' + esc(GROUPS[g]) + '</option>').join('') : '') + '</select></span>' +
      '<button class="btn quiet" id="tshuffle">Stokk kortene</button></div>' +
      '<p class="fc-count" id="tcount" aria-live="polite"></p>' +
      '<div class="fc-wrap"><div class="fc" id="fc" role="button" tabindex="0" aria-label="Kort. Trykk for å snu."><div class="fc-inner"><div class="fc-face fc-front" id="fcf"></div><div class="fc-face fc-back" id="fcb"></div></div></div></div>' +
      '<div class="fc-ctrl nav3"><button class="btn ghost" id="tprev" aria-label="Forrige kort">←<span class="hide-s"> Forrige</span></button><button class="btn" id="tflip">Snu kortet</button><button class="btn ghost" id="tnext" aria-label="Neste kort"><span class="hide-s">Neste </span>→</button></div>' +
      '<div class="fc-ctrl"><button class="btn warn grow" id="tov">Øv mer</button><button class="btn good grow" id="tkan">Kunne det</button></div></div>' +
      '<div id="tlistwrap" hidden><input type="search" id="tsearch" class="mt" placeholder="Søk etter et ord" aria-label="Søk etter et ord"><ul class="tlist" id="tlist"></ul></div>' +
      '</div></div>';
    $('#tmode').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#tmode button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const list = b.dataset.m === 'liste';
      $('#tcards').hidden = list; $('#tlistwrap').hidden = !list;
      if (list) renderTList(); else renderCard();
    });
    $('#tdir').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#tdir button').forEach(x => x.setAttribute('aria-pressed', x === b));
      tDir = b.dataset.d; setFlip(false, true); renderCard();
    });
    $('#tfilter').addEventListener('change', e => { tFilter = e.target.value; tBuild(false); });
    $('#tshuffle').addEventListener('click', () => tBuild(true));
    const flip = () => { if (tOrder.length) setFlip(!tFlip); };
    $('#fc').addEventListener('click', flip);
    $('#fc').addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
      else if (e.key === 'ArrowRight') tStep(1);
      else if (e.key === 'ArrowLeft') tStep(-1);
    });
    $('#tflip').addEventListener('click', flip);
    $('#tnext').addEventListener('click', () => tStep(1));
    $('#tprev').addEventListener('click', () => tStep(-1));
    $('#tkan').addEventListener('click', () => tJudge('kan'));
    $('#tov').addEventListener('click', () => tJudge('ov'));
    $('#tsearch').addEventListener('input', renderTList);
    tBuild(false);
  };
  ON.begreper = () => { renderCard(); if (!$('#tlistwrap').hidden) renderTList(); };

  /* ---------- Blokker i delene ---------- */
  const REG = [];
  const reg = b => { REG.push(b); return REG.length - 1; };
  const head = (b, inner, noText) => (b.tittel ? (inner ? '<h3>' : '<h2>') + esc(b.tittel) + (inner ? '</h3>' : '</h2>') : '') +
    (!noText && b.tekst ? '<p class="' + (inner ? 'small mt' : 'sub') + '">' + fmt(b.tekst) + '</p>' : '');
  function punkter(list, stil) {
    const item = (p, sep) => Array.isArray(p) ? '<b>' + esc(p[0]) + '</b>' + sep + fmt(p[1]) : fmt(p);
    if (stil === 'strek') return '<ul class="ph">' + list.map(p => '<li>' + item(p, '') + '</li>').join('') + '</ul>';
    if (stil === 'gronn') return '<ul class="dolist">' + list.map(p => '<li>' + item(p, ' ') + '</li>').join('') + '</ul>';
    return '<ul class="tips">' + list.map(p => '<li>' + (Array.isArray(p) ? '<b>' + esc(p[0]) + ':</b> ' + fmt(p[1]) : fmt(p)) + '</li>').join('') + '</ul>';
  }
  const BLOKK = {};
  BLOKK.tekst = (b, inner) => {
    const ps = [].concat(b.tekst || []);
    if (b.stil === 'merknad') return '<div class="callout">' + (b.tittel ? '<b>' + esc(b.tittel) + '</b>' : '') + ps.map(p => '<p>' + fmt(p) + '</p>').join('') + (b.punkter ? punkter(b.punkter) : '') + '</div>';
    return head(b, inner, true) + ps.map(p => '<p class="' + (inner ? 'mt' : 'mt lead2') + '">' + fmt(p) + '</p>').join('') + (b.punkter ? punkter(b.punkter, b.stil) : '') +
      (b.kilde ? '<p class="source">Kilde: <a href="' + esc(b.kilde[1]) + '">' + esc(b.kilde[0]) + '</a>.</p>' : '');
  };
  BLOKK.kort = (b, inner) => {
    const items = b.kort || [];
    const merke = c => c.merke ? '<span class="tag' + tagCls(c.merkefarge) + '">' + esc(c.merke) + '</span>' : '';
    if (b.piler) {
      const pil = t => '<div class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' + (t ? '<span>' + esc(t) + '</span>' : '') + '</div>';
      const cols = items.map((c, i) => (i ? 'auto ' : '') + 'minmax(0,1fr)').join(' ');
      return head(b, inner) + '<div class="lines" style="--cols:' + cols + '">' + items.map((c, i) => (i ? pil((b.piltekst || [])[i - 1]) : '') +
        '<div class="line-card' + bgCls(c.farge) + '">' + merke(c) + '<h3>' + esc(c.tittel) + '</h3>' + (c.tekst ? '<p>' + fmt(c.tekst) + '</p>' : '') + (c.nederst ? '<p class="when">' + fmt(c.nederst) + '</p>' : '') + '</div>').join('') + '</div>';
    }
    return head(b, inner) + '<div class="icells">' + items.map(c => '<div class="icell' + (c.ikon ? '' : ' noicon') + '">' + (c.ikon ? '<span class="icon">' + val(c.ikon, c) + '</span>' : '') +
      merke(c) + '<h3>' + esc(c.tittel) + '</h3>' + (c.tekst ? '<p>' + fmt(c.tekst) + '</p>' : '') + '</div>').join('') + '</div>';
  };
  BLOKK.trinn = (b, inner) => head(b, inner) + '<ol class="steps">' + (b.trinn || []).map((s, i) => {
    const t = Array.isArray(s) ? s[0] : s.tittel, x = Array.isArray(s) ? s[1] : s.tekst;
    return '<li><span class="n">' + (i + 1) + '</span><h3>' + esc(t) + '</h3>' + (x ? '<p>' + fmt(x) + '</p>' : '') + '</li>';
  }).join('') + '</ol>';
  BLOKK.tabell = (b, inner) => {
    const k = b.kolonner || [];
    return head(b, inner) + '<div class="tblwrap"><table class="mvt"><thead><tr>' + k.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
      (b.rader || []).map(r => '<tr><th>' + fmt(r[0]) + '</th>' + r.slice(1).map((c, i) => '<td data-l="' + esc(k[i + 1] || '') + '">' + fmt(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  };
  BLOKK.sporsmal = (b, inner) => head(b, inner) + '<div class="mt">' + (b.liste || []).map(x => '<details class="qa"><summary>' + fmt(x[0]) + '</summary><p>' + fmt(x[1]) + '</p></details>').join('') + '</div>';
  BLOKK.kolonner = (b, inner) => head(b, inner) + '<div class="grid2 mt">' + (b.kolonner || []).map(col => '<div class="stackcol">' + [].concat(col).map(x => blockHtml(x, true)).join('') + '</div>').join('') + '</div>';
  BLOKK.rekkefolge = (b, inner) => head(b, inner) + '<div data-blokk="rekkefolge" data-reg="' + reg(b) + '"></div>';
  BLOKK.figur = (b, inner) => head(b, inner) + '<div data-blokk="figur" data-reg="' + reg(b) + '"></div>';
  BLOKK.egen = (b, inner) => head(b, inner) + '<div class="egen" data-blokk="egen" data-reg="' + reg(b) + '"></div>';
  BLOKK.sjekktabell = (b, inner) => {
    const v = b.verdier || ['Ja', 'Nei'];
    return head(b, inner) + '<div data-blokk="sjekktabell" data-reg="' + reg(b) + '"><p class="small mt">Trykk på rutene for å velge ' + esc(v[0]) + ' eller ' + esc(v[1]) + '. Sjekk når du er ferdig.</p>' +
      '<div class="tblwrap"><table class="ctable"></table></div><div class="row mt"><button class="btn" data-ccheck>Sjekk svarene</button><button class="btn ghost" data-cfasit>Vis fasit</button><button class="btn quiet" data-creset>Tøm</button></div>' +
      '<p class="fs-score" aria-live="polite" data-cres></p><ul class="notes" hidden data-cnotes></ul></div>';
  };
  BLOKK.bilde = (b, inner) => {
    const pts = b.punkter || [], W = b.bredde || 100, H = b.hoyde || 100;
    const pic = (b.bilde ? '<img class="bimg" src="' + img(b.bilde) + '" alt="' + esc(b.alt || b.tittel || '') + '">' : statisk(val(b.svg, b))) +
      pts.map((p, i) => '<span class="badge" style="left:' + (p.x / W * 100).toFixed(2) + '%;top:' + (p.y / H * 100).toFixed(2) + '%">' + (i + 1) + '</span>').join('');
    return head(b, inner) + '<div class="abx"><div class="scope' + (b.bilde ? ' figscope' : '') + '"><div class="stage static"' + (b.maksbredde ? ' style="max-width:' + b.maksbredde + 'px;margin:0 auto"' : '') + '>' + pic + '</div></div><div>' +
      (b.overskrift ? '<h3>' + esc(b.overskrift) + '</h3>' : '') + (pts.length ? '<ol class="numlist mt">' + pts.map((p, i) => '<li><span class="n">' + (i + 1) + '</span><p>' + (p.tittel ? '<b>' + esc(p.tittel) + '</b> ' : '') + fmt(p.tekst || '') + '</p></li>').join('') + '</ol>' : '') +
      (b.merknad ? '<div class="callout mt"><b>' + esc(b.merknad.tittel) + '</b><p>' + fmt(b.merknad.tekst) + '</p></div>' : '') + '</div></div>';
  };
  function blockHtml(b, inner) {
    const f = BLOKK[b.type];
    if (!f) return '';
    let h = f(b, inner);
    if (inner && b.kort) h = '<div class="card' + (b.kort === 'tint' ? ' tint' : '') + '"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>' + h + '</div>';
    return h;
  }
  function renderDel(d) {
    const el = $('#v-' + d.id);
    const bands = [];
    let cur = { id: null, tint: false, parts: ['<h1>' + esc(d.tittel || d.navn) + '</h1>' + (d.ingress ? '<p class="sub">' + fmt(d.ingress) + '</p>' : '')] };
    bands.push(cur);
    let tint = false;
    (d.blokker || []).forEach((b, k) => {
      if (k > 0 && !b.fortsett) {
        tint = b.bakgrunn ? b.bakgrunn === 'tint' : !tint;
        cur = { id: b.id, tint: tint, parts: [] };
        bands.push(cur);
        cur.parts.push(blockHtml(b, false));
      } else {
        cur.parts.push('<div class="' + (b.tittel ? 'sec' : 'blk') + '"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>' + blockHtml(b, false) + '</div>');
      }
    });
    el.innerHTML = bands.map(bd => '<div class="band' + (bd.tint ? ' tint' : '') + '"' + (bd.id ? ' id="' + esc(bd.id) + '"' : '') + '><div class="wrap">' + bd.parts.join('') + '</div></div>').join('');
    $$('[data-blokk]', el).forEach(x => {
      const b = REG[+x.dataset.reg], t = x.dataset.blokk;
      try {
        if (t === 'figur') WIDGETS.push(figWidget(x, b, d.id));
        else if (t === 'rekkefolge') seqGame(x, b.steg || []);
        else if (t === 'sjekktabell') sjekkTabell(x, b);
        else if (t === 'egen') {
          if (typeof EKS[b.navn] === 'function') EKS[b.navn](x, API, b);
          else x.innerHTML = '<p class="small">Mangler blokken «' + esc(b.navn) + '» i ekstra.js.</p>';
        }
      } catch (err) {
        x.innerHTML = '<p class="small">Noe gikk galt her.</p>';
        if (window.console) console.error(err);
      }
    });
  }
  DELER.forEach(d => {
    INIT[d.id] = () => renderDel(d);
    ON[d.id] = opt => {
      if (!opt.figur) return null;
      const w = WIDGETS.find(x => x.del === d.id && x.has(opt.figur));
      if (!w) return null;
      w.setFig(opt.figur);
      const band = w.el.closest('.band');
      return band && band.previousElementSibling ? (w.el.closest('.sec') || band) : null;
    };
  });

  /* ---------- Figur: trykk på delene, test deg selv ---------- */
  const WIDGETS = [];
  function figShape(s, hitLayer) {
    const line = !!s.line;
    const a = hitLayer ? (line ? ' fill="none" stroke="transparent" stroke-width="18"' : ' fill="transparent" stroke="transparent" stroke-width="12"') + ' class="hit"' : ' class="hl' + (line ? ' line' : '') + '"';
    if (s.t === 'path') return '<path d="' + esc(s.d) + '"' + (s.eo ? ' fill-rule="evenodd"' : '') + a + '/>';
    if (s.t === 'poly') return '<polygon points="' + esc(s.p) + '"' + a + '/>';
    if (s.t === 'ell') return '<ellipse cx="' + s.x + '" cy="' + s.y + '" rx="' + s.rx + '" ry="' + s.ry + '"' + a + '/>';
    if (s.t === 'rect') return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="' + (s.r || 0) + '"' + a + '/>';
    if (s.t === 'dot') return '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + (hitLayer ? Math.max(11, s.r + 6) : s.r + 2) + '"' + a + '/>';
    return '';
  }
  function figWidget(root, b, delId) {
    const figs = b.figurer || [];
    const st = { f: figs[0], mode: 'utforsk', sel: null, test: null, flash: null, zoom: false };
    root.innerHTML = '<div class="row mt figtools">' + (figs.length > 1 ? '<div class="seg" data-ftabs role="group" aria-label="Velg figur">' + figs.map(f => '<button data-f="' + esc(f.id) + '" aria-pressed="false">' + esc(f.navn) + '</button>').join('') + '</div>' : '') +
      '<div class="seg" data-fmode role="group" aria-label="Velg modus"><button data-m="utforsk" aria-pressed="true">Utforsk</button><button data-m="test" aria-pressed="false">Test deg</button></div></div>' +
      '<div class="explorer"><div class="scope"><div class="stage"></div></div><div class="panel" aria-live="polite"></div></div>' +
      '<div class="grid2 mt fnotes" hidden></div><div class="card tint mt ftegn" hidden></div>';
    const stage = $('.stage', root), panel = $('.panel', root), scope = $('.scope', root), explorer = $('.explorer', root);
    const partOf = id => st.f.deler.find(p => p.id === id);
    const isWide = f => !!f.bilde && f.bredde / f.hoyde > 1.3;
    const def = p => p.bestemt || lower(p.navn);
    function pins(f) {
      let k = 0;
      return f.deler.map(p => p.pin ? '<button class="pin" data-part="' + esc(p.id) + '" style="left:' + (p.pin[0] / f.bredde * 100).toFixed(2) + '%;top:' + (p.pin[1] / f.hoyde * 100).toFixed(2) + '%" aria-label="' + esc(p.navn) + '">' + (++k) + '</button>' : '').join('');
    }
    function pekere(f) {
      const r = (Math.max(f.bredde, f.hoyde) / 110).toFixed(1);
      return f.deler.filter(p => p.pin && p.peker).map(p => '<g class="hs-line"><line x1="' + p.pin[0] + '" y1="' + p.pin[1] + '" x2="' + p.peker[0] + '" y2="' + p.peker[1] + '"/><circle cx="' + p.peker[0] + '" cy="' + p.peker[1] + '" r="' + r + '"/></g>').join('');
    }
    function stageHtml() {
      const f = st.f;
      if (f.bilde) {
        let ov = (f.demp || []).map(d => '<rect class="dimr" x="' + d[0] + '" y="' + d[1] + '" width="' + d[2] + '" height="' + d[3] + '"/>').join('') + pekere(f);
        f.deler.forEach(p => {
          if (!p.former || !p.former.length) return;
          ov += '<g class="part" data-part="' + esc(p.id) + '"' + (p.pin ? '' : ' tabindex="0" role="button" aria-label="' + esc(p.navn) + '"') + '>' + p.former.map(s => figShape(s, false)).join('') + p.former.map(s => figShape(s, true)).join('') + '</g>';
        });
        if (st.mode === 'test') ov += '<g class="cover">' + (f.dekk || []).map(c => '<rect x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '" rx="4"/><text x="' + (c[0] + c[2] / 2) + '" y="' + (c[1] + c[3] / 2) + '" style="font-size:' + Math.round(Math.min(30, c[3] * 0.6)) + 'px">?</text>').join('') + '</g>';
        return '<div class="figwrap"><img src="' + img(f.bilde) + '" alt="' + esc(f.alt || f.navn) + '" width="' + f.bredde + '" height="' + f.hoyde + '"><svg class="figov" viewBox="0 0 ' + f.bredde + ' ' + f.hoyde + '" aria-label="' + esc(f.navn) + '">' + ov + '</svg>' + pins(f) + '</div>' +
          (isWide(f) ? '<div class="row mt zoomrow"><button class="btn quiet" data-zoom>' + (st.zoom ? 'Mindre figur' : 'Større figur') + '</button></div>' : '');
      }
      const hasPins = f.deler.some(p => p.pin) && f.bredde && f.hoyde;
      return '<div class="figwrap">' + val(f.svg, f) + (hasPins ? '<svg class="figov pekere" viewBox="0 0 ' + f.bredde + ' ' + f.hoyde + '" aria-hidden="true">' + pekere(f) + '</svg>' + pins(f) : '') + '</div>';
    }
    function applySel() {
      const drawn = !st.f.bilde, fl = st.flash;
      $$('.part, .pin', stage).forEach(g => {
        const id = g.getAttribute('data-part'), isF = !!fl && fl.id === id;
        g.classList.toggle('on', (id === st.sel && !isF) || (drawn && isF && g.classList.contains('part')));
        g.classList.toggle('ok', isF && fl.ok);
        g.classList.toggle('bad', isF && !fl.ok);
      });
      stage.classList.toggle('dim', drawn && !!(st.sel || fl) && !!$('.part', stage));
    }
    function renderStage() {
      const f = st.f;
      explorer.classList.toggle('wide', isWide(f));
      scope.classList.toggle('figscope', !!f.bilde);
      scope.classList.toggle('zoom', isWide(f) && st.zoom);
      stage.style.maxWidth = f.maksbredde ? f.maksbredde + 'px' : '';
      stage.style.margin = f.maksbredde ? '0 auto' : '';
      stage.innerHTML = stageHtml();
      if (isWide(f) && st.zoom) {
        const fx = f.fokus != null ? f.fokus : f.bredde / 2, wrap = $('.figwrap', stage);
        const w = wrap ? wrap.getBoundingClientRect().width : 780;
        scope.scrollLeft = Math.max(0, fx / f.bredde * w - scope.clientWidth / 2);
      }
      applySel();
    }
    const partInfo = p => '<div><h3>' + esc(p.navn) + '</h3><p class="mt">' + fmt(p.forklaring) + '</p></div>' + (p.rettelse ? '<p class="fc-note">' + fmt(p.rettelse) + '</p>' : '') + (p.sammenheng ? '<p class="think"><b>Sammenheng</b>' + fmt(p.sammenheng) + '</p>' : '');
    function renderPanel() {
      if (st.mode === 'test') { renderTest(); return; }
      const f = st.f, p = st.sel && partOf(st.sel);
      let h;
      if (p) h = partInfo(p) + '<div><button class="btn quiet" data-clear>Vis hele figuren</button></div>';
      else h = '<h3>' + esc(f.navn) + '</h3>' + (f.intro ? '<p>' + fmt(f.intro) + '</p>' : '') + (f.mangler ? '<p class="lacks"><b>' + esc(f.manglerTittel || 'Har ikke') + ':</b> ' + fmt(f.mangler) + '</p>' : '') + '<p class="small">Trykk på en del, eller velg her:</p>';
      h += '<div class="partchips">' + f.deler.map(x => '<button data-p="' + esc(x.id) + '" aria-pressed="' + (st.sel === x.id) + '">' + esc(x.navn) + '</button>').join('') + '</div>';
      panel.innerHTML = h;
    }
    function startTest() {
      st.test = { q: shuffle(st.f.deler.map(p => p.id)).map((id, i) => ({ id: id, type: i % 2 && st.f.deler.length > 1 ? 'navn' : 'finn' })), i: 0, score: 0, miss: false, fb: '' };
      st.sel = null; st.flash = null;
    }
    const nextBtn = () => '<div class="row"><button class="btn" data-next>Neste</button></div>';
    function renderTest() {
      const f = st.f;
      if (!st.test) startTest();
      const T = st.test, n = T.q.length;
      if (T.i >= n) {
        st.sel = null; st.flash = null; applySel();
        const msg = T.score === n ? 'Alt riktig! Kan du forklare hva hver del gjør, også?' : T.score >= n - 1 ? 'Veldig bra! Øv litt på delen du bommet på.' : 'Bruk «Utforsk» litt til, og prøv igjen.';
        panel.innerHTML = '<h3>Ferdig med ' + esc(f.bestemt || lower(f.navn)) + '</h3><p class="qz-score">' + T.score + ' av ' + n + '</p><p>riktige på første forsøk. ' + msg + '</p><div class="row"><button class="btn" data-retest>Prøv igjen</button><button class="btn ghost" data-mode="utforsk">Utforsk</button></div>';
        return;
      }
      const q = T.q[T.i], p = partOf(q.id);
      let h = '<div class="qz-top"><span>Del ' + (T.i + 1) + ' av ' + n + '</span><span>' + T.score + ' riktige</span></div><div class="progress"><i style="width:' + (T.i / n * 100) + '%"></i></div>';
      if (q.type === 'finn') {
        h += '<p class="test-q">Trykk på: <b>' + esc(p.navn) + '</b>' + (f.bestemt ? ' i ' + esc(f.bestemt) : '') + '</p>' + (T.fb || '<p class="small">Trykk på delen i figuren.</p>');
      } else {
        if (!q.opts) q.opts = shuffle([p].concat(shuffle(f.deler.filter(x => x.id !== p.id)).slice(0, 3)));
        h += '<p class="test-q">Hva heter delen som er markert?</p><div class="opts">' + q.opts.map(o => {
          const cls = q.ans ? (o.id === q.id ? ' right' : o.id === q.ans ? ' wrong' : '') : '';
          return '<button class="opt' + cls + '" data-o="' + esc(o.id) + '"' + (q.ans ? ' disabled' : '') + '>' + esc(o.navn) + '</button>';
        }).join('') + '</div>' + (T.fb || '');
        st.sel = q.id;
      }
      panel.innerHTML = h;
      applySel();
    }
    function testFind(id) {
      const T = st.test, q = T && T.q[T.i];
      if (!q || q.type !== 'finn' || q.solved) return;
      const p = partOf(q.id);
      if (id === q.id) {
        q.solved = true;
        if (!T.miss) T.score++;
        st.flash = { id: id, ok: true };
        T.fb = '<p class="fb ok">Riktig! ' + fmt(p.forklaring) + '</p>' + nextBtn();
      } else {
        T.miss = true;
        const w = partOf(id);
        T.fb = '<p class="fb no">Det der var ' + esc(w ? def(w) : 'noe annet') + '. Prøv igjen.</p>';
        st.flash = { id: id, ok: false };
        setTimeout(() => { if (st.test === T && T.q[T.i] === q && !q.solved && st.flash && !st.flash.ok) { st.flash = null; applySel(); } }, 900);
      }
      renderTest();
    }
    function testPick(id) {
      const T = st.test, q = T && T.q[T.i];
      if (!q || q.ans) return;
      q.ans = id;
      const p = partOf(q.id);
      if (id === q.id) { T.score++; T.fb = '<p class="fb ok">Riktig! ' + fmt(p.forklaring) + '</p>' + nextBtn(); }
      else T.fb = '<p class="fb no">Det der er ' + esc(def(p)) + '. ' + fmt(p.forklaring) + '</p>' + nextBtn();
      renderTest();
    }
    function renderNotes() {
      const f = st.f, m = f.merknader || {}, el = $('.fnotes', root), cards = [];
      if (m.ord && m.ord.length) cards.push('<div class="card"><h3>' + esc(m.tittel || 'Ord på figuren') + '</h3><ul class="tips">' + m.ord.map(w => '<li>«' + esc(w[0]) + '» betyr ' + fmt(w[1]) + '</li>').join('') + '</ul></div>');
      (m.kort || []).forEach(k => cards.push('<div class="card"><h3>' + esc(k.tittel) + '</h3><p class="mt">' + fmt(k.tekst) + '</p></div>'));
      el.hidden = !cards.length;
      el.innerHTML = cards.join('');
      const t = $('.ftegn', root);
      t.hidden = !f.tegn;
      t.innerHTML = f.tegn ? '<h3>Tegn ' + esc(f.bestemt || lower(f.navn)) + ' selv</h3><p class="mt">Tegn på et ark uten å se på figuren, og sett navn på delene.' + (typeof f.tegn === 'string' ? ' ' + fmt(f.tegn) : '') + '</p><p class="small mt">Kryss av det du fikk med:</p><div class="checklist cols">' +
        f.deler.map(p => '<label><input type="checkbox"> <span>' + esc(p.navn) + '</span></label>').join('') + '<label><input type="checkbox"> <span>Kan forklare hva hver del gjør</span></label></div>' : '';
    }
    function setButtons() {
      $$('[data-fmode] button', root).forEach(x => x.setAttribute('aria-pressed', x.dataset.m === st.mode));
      $$('[data-ftabs] button', root).forEach(x => x.setAttribute('aria-pressed', x.dataset.f === st.f.id));
    }
    function setFig(id) {
      const f = figs.find(x => x.id === id);
      if (!f) return;
      st.f = f; st.sel = null; st.test = null; st.flash = null;
      setButtons(); renderStage(); renderPanel(); renderNotes();
    }
    function setMode(m) { st.mode = m; st.sel = null; st.test = null; st.flash = null; setButtons(); renderStage(); renderPanel(); }
    function stagePick(id) {
      if (st.mode === 'test') { const T = st.test; if (id && T && T.q[T.i] && T.q[T.i].type === 'finn') testFind(id); return; }
      st.sel = id && id !== st.sel ? id : null;
      applySel(); renderPanel();
    }
    root.addEventListener('click', e => {
      const t = e.target;
      const tb = t.closest('[data-ftabs] button'); if (tb) { setFig(tb.dataset.f); return; }
      const mb = t.closest('[data-fmode] button'); if (mb) { setMode(mb.dataset.m); return; }
      if (t.closest('[data-zoom]')) { st.zoom = !st.zoom; renderStage(); return; }
      if (stage.contains(t)) {
        if (t.closest('.zoomrow')) return;
        const g = t.closest('.part, .pin');
        stagePick(g ? g.getAttribute('data-part') : null);
        return;
      }
      const b = t.closest('button');
      if (!b || !panel.contains(b)) return;
      if (b.hasAttribute('data-p')) { st.sel = b.dataset.p === st.sel ? null : b.dataset.p; applySel(); renderPanel(); }
      else if (b.hasAttribute('data-clear')) { st.sel = null; applySel(); renderPanel(); }
      else if (b.hasAttribute('data-o')) testPick(b.dataset.o);
      else if (b.hasAttribute('data-next')) { const T = st.test; T.i++; T.miss = false; T.fb = ''; st.sel = null; st.flash = null; renderTest(); }
      else if (b.hasAttribute('data-retest')) { startTest(); renderTest(); }
      else if (b.hasAttribute('data-mode')) setMode(b.dataset.mode);
    });
    stage.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const g = e.target.closest('.part');
      if (g) { e.preventDefault(); stagePick(g.getAttribute('data-part')); }
    });
    setFig(figs[0].id);
    return { el: root, del: delId, has: id => figs.some(f => f.id === id), setFig: setFig };
  }

  /* ---------- Rekkefølge ---------- */
  function seqGame(el, steps) {
    const st = { pool: [], ans: [], checked: false };
    function reset() {
      const n = steps.length;
      let p;
      do { p = shuffle(Array.from({ length: n }, (x, i) => i)); } while (n > 1 && p.every((v, i) => v === i));
      st.pool = p; st.ans = []; st.checked = false; render();
    }
    function render() {
      const n = steps.length, right = st.ans.filter((v, i) => v === i).length;
      let h = '<div class="seq"><div><h3>Velg neste steg</h3>' + (st.pool.length ? '<ol>' + st.pool.map(i => '<li><button class="step" data-i="' + i + '"><span class="n" aria-hidden="true">+</span><span>' + fmt(steps[i]) + '</span></button></li>').join('') + '</ol>' : '<p class="empty">Alle stegene er plassert.</p>') + '</div>' +
        '<div class="answer"><h3>Din rekkefølge</h3>' + (st.ans.length ? '<ol>' + st.ans.map((i, k) => '<li><button class="step' + (st.checked ? (i === k ? ' right' : ' wrong') : '') + '" data-a="' + k + '"' + (st.checked ? ' disabled' : '') + '><span class="n">' + (k + 1) + '</span><span>' + fmt(steps[i]) + '</span></button></li>').join('') + '</ol>' : '<p class="empty">Trykk på stegene i den rekkefølgen du tror de skjer. Trykk på et steg her for å flytte det tilbake.</p>') + '</div></div>';
      h += '<div class="row mt">' + (st.checked ? '<button class="btn" data-again>Prøv igjen</button>' + (right < n ? '<button class="btn ghost" data-show>Vis riktig rekkefølge</button>' : '') : '<button class="btn" data-check' + (st.pool.length ? ' disabled' : '') + '>Sjekk rekkefølgen</button><button class="btn ghost" data-again>Start på nytt</button>') + '</div>';
      h += '<p class="fs-score" aria-live="polite">' + (st.checked ? (right === n ? 'Alt riktig! Klarer du å forklare hvert steg med egne ord?' : right + ' av ' + n + ' steg står på riktig plass. De grønne er riktige.') : '') + '</p>';
      el.innerHTML = h;
    }
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-i')) { const i = +b.dataset.i; st.pool = st.pool.filter(x => x !== i); st.ans.push(i); render(); }
      else if (b.hasAttribute('data-a') && !st.checked) { const k = +b.dataset.a; st.pool.push(st.ans[k]); st.ans.splice(k, 1); render(); }
      else if (b.hasAttribute('data-check')) { st.checked = true; render(); }
      else if (b.hasAttribute('data-again')) reset();
      else if (b.hasAttribute('data-show')) { st.ans = steps.map((x, i) => i); st.pool = []; st.checked = true; render(); }
    });
    reset();
  }

  /* ---------- Sjekktabell (Ja/Nei) ---------- */
  function sjekkTabell(root, b) {
    const cols = b.kolonner || [], V = b.verdier || ['Ja', 'Nei'];
    const rows = (b.rader || []).map(r => Array.isArray(r) ? { navn: r[0], svar: r[1], forklaring: r[2] } : r);
    const table = $('table', root);
    let ct = {};
    function render() {
      table.innerHTML = '<thead><tr><th></th>' + cols.map(c => '<th scope="col">' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map((r, ri) => '<tr><th scope="row">' + esc(r.navn) + '</th>' + cols.map((c, ci) => {
          const k = ri + '-' + ci, s = ct[k];
          return '<td><button class="cbtn" data-k="' + k + '" data-s="' + (s == null ? '' : s) + '" aria-label="' + esc(r.navn + ', ' + String(c).replace(/­/g, '')) + '">' + (s === 1 ? esc(V[0]) : s === 0 ? esc(V[1]) : '?') + '</button></td>';
        }).join('') + '</tr>').join('') + '</tbody>';
    }
    function check(all) {
      let right = 0, empty = 0;
      const total = rows.length * cols.length, bad = {};
      rows.forEach((r, ri) => r.svar.forEach((v, ci) => {
        const k = ri + '-' + ci;
        if (all) ct[k] = v;
        const s = ct[k];
        if (s == null) { empty++; return; }
        if (s === v) right++; else bad[ri] = true;
      }));
      render();
      rows.forEach((r, ri) => r.svar.forEach((v, ci) => {
        const k = ri + '-' + ci, s = ct[k], btn = $('.cbtn[data-k="' + k + '"]', root);
        if (btn && s != null) btn.classList.add(s === v ? 'right' : 'wrong');
      }));
      $('[data-cres]', root).textContent = all ? 'Her er fasiten.' : right + ' av ' + total + ' riktige.' + (empty ? ' ' + empty + ' ruter er tomme.' : right === total ? ' Alt riktig!' : '');
      const notes = all ? [] : rows.filter((r, ri) => bad[ri] && r.forklaring);
      const nl = $('[data-cnotes]', root);
      nl.hidden = !notes.length;
      nl.innerHTML = notes.map(r => '<li><b>' + esc(r.navn) + ':</b> ' + fmt(r.forklaring) + '</li>').join('');
    }
    root.addEventListener('click', e => {
      const c = e.target.closest('.cbtn');
      if (c) {
        const k = c.dataset.k, s = ct[k];
        ct[k] = s == null ? 1 : s === 1 ? 0 : null;
        if (ct[k] == null) delete ct[k];
        c.dataset.s = ct[k] == null ? '' : ct[k];
        c.textContent = ct[k] === 1 ? V[0] : ct[k] === 0 ? V[1] : '?';
        c.classList.remove('right', 'wrong');
        return;
      }
      if (e.target.closest('[data-ccheck]')) check(false);
      else if (e.target.closest('[data-cfasit]')) check(true);
      else if (e.target.closest('[data-creset]')) { ct = {}; render(); $('[data-cres]', root).textContent = ''; $('[data-cnotes]', root).hidden = true; }
    });
    render();
  }

  /* ---------- Fagsamtale: ett spørsmål per mål ---------- */
  let fsIdx = 0, fsChecks = [], fsShown = { p: false, a: false }, fsTerm = null, fsTermShown = false, fsInfo = null, fsTimer = null, fsLeft = FS_TID;
  const mmss = s => Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  function stopTimer() { if (fsTimer) clearInterval(fsTimer); fsTimer = null; fsLeft = FS_TID; }
  const timerTxt = () => fsTimer ? mmss(fsLeft) + ' – stopp' : fsLeft <= 0 ? 'Tiden er ute' : 'Tidtaker ' + mmss(FS_TID);
  function fsOpen(i) { fsIdx = Math.max(0, Math.min(N - 1, i)); fsChecks = []; fsShown = { p: false, a: false }; fsInfo = null; stopTimer(); renderFs(); }
  function termDrill() {
    if (!fsTerm || !termById(fsTerm)) fsTerm = pick(TERMS).id;
    const t = termById(fsTerm), s = S.terms[t.id];
    let h = '<div class="fs-box"><h3>Trekk et ord fra begrepslisten</h3><p class="drill">' + esc(t.ord) + '</p><p class="small">Forklar ordet høyt, og bruk det i en setning.</p>' +
      '<div class="fs-actions mt"><button class="btn" data-tshow>' + (fsTermShown ? 'Skjul forklaringen' : 'Vis forklaringen') + '</button><button class="btn ghost" data-tnew>Nytt ord</button></div>';
    if (fsTermShown) h += '<p class="mt">' + fmt(t.forklaring) + '</p>' + (t.merk ? '<p class="fc-note mt">' + fmt(t.merk) + '</p>' : '') + (t.eksempel ? '<p class="fc-ex mt"><b>Brukt i en setning:</b> ' + fmt(t.eksempel) + '</p>' : '');
    h += '<div class="rate" role="group" aria-label="Kunne du ordet?"><button data-tv="ov" data-v="1" aria-pressed="' + (s === 'ov') + '">Øv mer</button><button data-tv="kan" data-v="2" aria-pressed="' + (s === 'kan') + '">Kunne det</button></div></div>';
    return h;
  }
  function renderFs() {
    const g = MAL[fsIdx], r = S.fs[fsIdx], pts = g.stikkord || [];
    let h = '<p class="small"><b>Spørsmål ' + (fsIdx + 1) + ' av ' + N + '</b></p><p class="fs-q">' + fmt(g.sporsmal || g.tekst) + '</p>';
    if (g.begreper && TERMS.length) h += termDrill();
    h += '<div class="fs-actions"><button class="btn quiet timer' + (fsLeft <= 0 ? ' done' : '') + '" data-timer>' + timerTxt() + '</button>' +
      (pts.length ? '<button class="btn" data-points>' + (fsShown.p ? 'Skjul stikkord' : 'Vis stikkord') + '</button>' : '') +
      (g.svar ? '<button class="btn ghost" data-answer>' + (fsShown.a ? 'Skjul eksempelsvar' : 'Vis eksempelsvar') + '</button>' : '') + '</div>';
    if (fsShown.p) {
      const got = fsChecks.filter(Boolean).length;
      h += '<div class="fs-box"><h3>Fikk du med dette?</h3><div class="checklist">' + pts.map((p, k) => '<label><input type="checkbox" data-pk="' + k + '"' + (fsChecks[k] ? ' checked' : '') + '> <span>' + fmt(p) + '</span></label>').join('') + '</div><p class="fs-score">Du fikk med ' + got + ' av ' + pts.length + ' stikkord.</p></div>';
    }
    if (fsShown.a) h += '<div class="fs-box"><h3>Eksempel på et godt svar</h3>' + [].concat(g.svar).map(p => '<p>' + fmt(p) + '</p>').join('') + '<p class="small mt">Si det med dine egne ord. Det er forståelsen som teller.</p></div>';
    const fo = (g.fagord || []).filter(id => termById(id));
    if (fo.length) {
      const ti = fsInfo && termById(fsInfo);
      h += '<div class="fs-box"><h3>Fagord du kan bruke</h3><div class="termchips">' + fo.map(id => '<button data-term="' + esc(id) + '" aria-pressed="' + (fsInfo === id) + '">' + esc(termById(id).ord) + '</button>').join('') + '</div>' +
        (ti ? '<p class="mt"><b>' + esc(ti.ord) + ':</b> ' + fmt(ti.forklaring) + '</p>' : '<p class="small mt">Trykk på et ord for å se forklaringen.</p>') + '</div>';
    }
    h += '<div><p class="small">Hvordan gikk det?</p><div class="rate" data-fsrate role="group" aria-label="Hvordan gikk det?">' + rateBtns(r) + '</div></div>';
    $('#fscard').innerHTML = h;
    renderFsAll();
  }
  function renderFsAll() {
    $('#fsall').innerHTML = '<h2>De ' + N + ' spørsmålene</h2><ul>' + MAL.map((g, i) => {
      const r = S.fs[i], cls = r === 2 ? ' kan' : r != null ? ' ov' : '';
      return '<li><button data-fsq="' + i + '"' + (i === fsIdx ? ' aria-current="true"' : '') + '><span class="fsn">' + (i + 1) + '</span><span>' + fmt(g.tekst) + '</span><span class="dot' + cls + '" aria-hidden="true"></span></button></li>';
    }).join('') + '</ul><p class="small mt">Grønn prikk betyr at du har svart «Kan det».</p>';
  }
  INIT.fagsamtale = () => {
    const tips = E.fagsamtale && E.fagsamtale.tips ? ' ' + E.fagsamtale.tips : '';
    $('#v-fagsamtale').innerHTML = '<div class="band"><div class="wrap"><h1>' + esc(L.fsTittel) + '</h1><p class="sub">Dette er de ' + N + ' tingene du skal kunne. ' +
      (PROVE ? 'Svar høyt eller skriv svaret ned, og sjekk stikkordene etterpå.' : 'Svar høyt, gjerne til en makker som leser spørsmålet og krysser av stikkordene. Bruk fagordene.') + esc(tips) + '</p>' +
      '<div class="fs-tools"><button class="btn" id="fsdraw">Trekk et tilfeldig spørsmål</button></div><div class="fs-layout"><div class="fs-card" id="fscard" aria-live="polite"></div><div class="fs-all" id="fsall"></div></div></div></div>';
    $('#fsdraw').addEventListener('click', () => { let i = Math.floor(Math.random() * N); if (N > 1) while (i === fsIdx) i = Math.floor(Math.random() * N); fsOpen(i); });
    $('#fscard').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-timer')) {
        if (fsTimer) { stopTimer(); renderFs(); return; }
        fsLeft = FS_TID;
        fsTimer = setInterval(() => {
          fsLeft--;
          const t = $('[data-timer]');
          if (fsLeft <= 0) { clearInterval(fsTimer); fsTimer = null; fsLeft = 0; if (t) { t.textContent = timerTxt(); t.classList.add('done'); } return; }
          if (t) t.textContent = timerTxt();
        }, 1000);
        b.textContent = timerTxt(); b.classList.remove('done');
      } else if (b.hasAttribute('data-points')) { fsShown.p = !fsShown.p; renderFs(); }
      else if (b.hasAttribute('data-answer')) { fsShown.a = !fsShown.a; renderFs(); }
      else if (b.hasAttribute('data-term')) { fsInfo = fsInfo === b.dataset.term ? null : b.dataset.term; renderFs(); }
      else if (b.closest('[data-fsrate]')) { const v = +b.dataset.v; S.fs[fsIdx] = S.fs[fsIdx] === v ? null : v; if (S.fs[fsIdx] == null) delete S.fs[fsIdx]; save(); renderFs(); }
      else if (b.hasAttribute('data-tshow')) { fsTermShown = !fsTermShown; renderFs(); }
      else if (b.hasAttribute('data-tnew')) { let t = pick(TERMS).id; if (TERMS.length > 1) while (t === fsTerm) t = pick(TERMS).id; fsTerm = t; fsTermShown = false; renderFs(); }
      else if (b.hasAttribute('data-tv')) { S.terms[fsTerm] = b.dataset.tv; save(); renderFs(); }
    });
    $('#fscard').addEventListener('change', e => {
      const c = e.target.closest('input[data-pk]');
      if (!c) return;
      fsChecks[+c.dataset.pk] = c.checked;
      const s = $('#fscard .fs-score');
      if (s) s.textContent = 'Du fikk med ' + fsChecks.filter(Boolean).length + ' av ' + (MAL[fsIdx].stikkord || []).length + ' stikkord.';
    });
    $('#fsall').addEventListener('click', e => {
      const b = e.target.closest('[data-fsq]');
      if (!b) return;
      fsOpen(+b.dataset.fsq);
      if (window.innerWidth < 1000) $('#fscard').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
    renderFs();
  };
  ON.fagsamtale = opt => { const m = opt.mal || opt.goal; if (m) fsOpen(m - 1); else renderFs(); return null; };

  /* ---------- Quiz: sortert etter målene ---------- */
  let qz = null, qzGoal = 0;
  const quizOf = i => (MAL[i].quiz || []).map(a => ({ g: i + 1, q: a[0], o: a[1], e: a[2] || '' }));
  const hasQuiz = i => (MAL[i].begreper && TERMS.length >= 4) || (MAL[i].quiz || []).length > 0;
  function termQuestions(n) {
    if (TERMS.length < 4) return [];
    const gi = BEGREP_MAL >= 0 ? BEGREP_MAL + 1 : 1;
    return shuffle(TERMS).slice(0, n).map(t => {
      const same = shuffle(TERMS.filter(x => x.id !== t.id && x.gruppe === t.gruppe)), other = shuffle(TERMS.filter(x => x.id !== t.id && x.gruppe !== t.gruppe));
      return { g: gi, q: 'Hvilket ord fra begrepslisten passer til forklaringen?', def: maskTerm(t, t.forklaring), o: [t.ord].concat(same.concat(other).slice(0, 3).map(x => x.ord)), e: t.eksempel || '' };
    });
  }
  const bestKey = () => qzGoal ? 'g' + qzGoal : 'alle';
  function qzStart(list) {
    let pool;
    if (list) pool = list;
    else if (qzGoal && MAL[qzGoal - 1].begreper) pool = termQuestions(10);
    else if (qzGoal) pool = shuffle(quizOf(qzGoal - 1)).slice(0, 10);
    else {
      const all = []; MAL.forEach((g, i) => { all.push.apply(all, quizOf(i)); });
      const tq = BEGREP_MAL >= 0 ? termQuestions(2) : [];
      pool = shuffle(tq.concat(shuffle(all).slice(0, 10 - tq.length)));
    }
    qz = { list: pool, i: 0, score: 0, wrong: [], ans: null, opts: null, retry: !!list };
    renderBest(); renderQz();
  }
  function renderBest() { const b = S.quiz[bestKey()]; $('#qzbest').textContent = b ? 'Ditt beste resultat her: ' + b + ' riktige.' : ''; }
  function renderQz() {
    const el = $('#qz'), n = qz.list.length;
    if (!n) { el.innerHTML = '<p>Her er det ingen spørsmål ennå.</p>'; return; }
    if (qz.i >= n) {
      const pct = qz.score / n;
      const msg = pct === 1 ? 'Alt riktig! Sterkt.' : pct >= 0.8 ? 'Veldig bra! Les forklaringene på det du bommet på.' : pct >= 0.5 ? 'Godt jobbet. Øv litt mer på det du var usikker på.' : 'Dette trenger du å øve mer på. Les gjennom og prøv igjen.';
      if (!qz.retry) {
        const prev = S.quiz[bestKey()], pv = prev ? parseInt(prev, 10) : -1;
        if (qz.score > pv) { S.quiz[bestKey()] = qz.score + ' av ' + n; save(); }
      }
      el.innerHTML = '<p class="qz-top"><span>Ferdig!</span></p><p class="qz-score">' + qz.score + ' av ' + n + '</p><p>' + msg + '</p>' +
        (qz.wrong.length ? '<h3 class="mt">Dette bommet du på</h3><ul class="review">' + qz.wrong.map(w => '<li><b>' + fmt(w.q) + '</b>' + (w.def ? '<span class="small">«' + w.def + '»</span><br>' : '') + 'Riktig svar: ' + esc(w.o[0]) + '. ' + fmt(w.e) + '</li>').join('') + '</ul>' : '') +
        '<div class="row"><button class="btn" data-new>Ny runde</button>' + (qz.wrong.length ? '<button class="btn ghost" data-retry>Øv på de du bommet på</button>' : '') + '</div>';
      renderBest();
      return;
    }
    const q = qz.list[qz.i];
    if (!qz.opts) qz.opts = shuffle(q.o.map((t, k) => ({ t: t, ok: k === 0 })));
    let h = '<div class="qz-top"><span>Spørsmål ' + (qz.i + 1) + ' av ' + n + ' (mål ' + q.g + ')</span><span>' + qz.score + ' riktige</span></div><div class="progress"><i style="width:' + (qz.i / n * 100) + '%"></i></div>' +
      '<p class="qz-q">' + fmt(q.q) + '</p>' + (q.def ? '<p class="fc-def defbox">' + q.def + '</p>' : '') + '<div class="opts">' + qz.opts.map((o, k) => {
        const cls = qz.ans == null ? '' : o.ok ? ' right' : k === qz.ans ? ' wrong' : '';
        return '<button class="opt' + cls + '" data-k="' + k + '"' + (qz.ans == null ? '' : ' disabled') + '>' + fmt(o.t) + '</button>';
      }).join('') + '</div>';
    if (qz.ans != null) {
      const ok = qz.opts[qz.ans].ok;
      h += '<p class="fb ' + (ok ? 'ok' : 'no') + '">' + (ok ? 'Riktig! ' : 'Ikke helt. Riktig svar er: ' + esc(q.o[0]) + '. ') + fmt(q.e) + '</p><div class="row"><button class="btn" data-next>' + (qz.i + 1 < n ? 'Neste spørsmål' : 'Se resultatet') + '</button></div>';
    }
    el.innerHTML = h;
  }
  INIT.quiz = () => {
    $('#v-quiz').innerHTML = '<div class="band"><div class="wrap"><h1>Quiz</h1><p class="sub">Alle spørsmålene hører til de ' + N + ' målene. Velg hva du vil øve på.</p>' +
      '<div class="fs-tools"><label class="inline" for="qzgoal">Mål</label><select id="qzgoal"></select><button class="btn quiet" id="qznew">Ny runde</button></div><p class="small mt" id="qzbest"></p><div class="qz-card" id="qz" aria-live="polite"></div></div></div>';
    $('#qzgoal').innerHTML = '<option value="0">Alle målene (blandet)</option>' + MAL.map((g, i) => hasQuiz(i) ? '<option value="' + (i + 1) + '">' + (i + 1) + '. ' + esc(g.kort || g.tekst) + '</option>' : '').join('');
    $('#qzgoal').addEventListener('change', e => { qzGoal = +e.target.value; qzStart(); });
    $('#qznew').addEventListener('click', () => qzStart());
    $('#qz').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-k') && qz.ans == null) {
        qz.ans = +b.dataset.k;
        if (qz.opts[qz.ans].ok) qz.score++; else qz.wrong.push(qz.list[qz.i]);
        renderQz();
        const nb = $('#qz [data-next]'); if (nb) nb.focus({ preventScroll: true });
      } else if (b.hasAttribute('data-next')) { qz.i++; qz.ans = null; qz.opts = null; renderQz(); }
      else if (b.hasAttribute('data-new')) qzStart();
      else if (b.hasAttribute('data-retry')) qzStart(shuffle(qz.wrong));
    });
    qzStart();
  };
  ON.quiz = () => null;

  /* ---------- Nullstill ---------- */
  let resetArm = null;
  $('#reset').addEventListener('click', () => {
    const b = $('#reset');
    if (!resetArm) { b.textContent = 'Trykk igjen for å nullstille'; resetArm = setTimeout(() => { resetArm = null; b.textContent = 'Nullstill fremgangen'; }, 4000); return; }
    clearTimeout(resetArm); resetArm = null;
    S = {}; fresh(); save();
    b.textContent = 'Fremgangen er nullstilt';
    setTimeout(() => { b.textContent = 'Nullstill fremgangen'; }, 2500);
    const r = parse(); show(r[0], {});
  });

  const r0 = parse();
  show(r0[0], r0[1]);
})();
