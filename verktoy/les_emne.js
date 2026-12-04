#!/usr/bin/env node
/* Leser ett emne og sjekker at alt henger sammen.
   Bruk:  node verktoy/les_emne.js emner/<emne> [--figurer]
   Skriver JSON: { slug, meta, feil, advarsler, bilder, figurer }
   «feil» stopper bygget. «advarsler» bør du se på, men de stopper ikke bygget. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.resolve(process.argv[2] || '.');
const slug = path.basename(dir);
const out = { slug: slug, meta: {}, feil: [], advarsler: [], bilder: [] };
const feil = m => out.feil.push(m), adv = m => out.advarsler.push(m);
function done() { process.stdout.write(JSON.stringify(out)); process.exit(0); }

const ctx = { console: { log() {}, warn() {}, error() {} } };
ctx.window = ctx;
vm.createContext(ctx);
let E;
try {
  vm.runInContext('var BILDER = {}; var EKSTRA = {};', ctx);
  for (const f of ['ekstra.js', 'emne.js']) {
    const p = path.join(dir, f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: p });
    else if (f === 'emne.js') feil('Fant ikke ' + path.relative(process.cwd(), p) + '.');
  }
  E = vm.runInContext('typeof EMNE !== "undefined" ? EMNE : undefined', ctx);
} catch (e) {
  feil('JavaScript-feil i emnet: ' + String(e && e.stack ? e.stack.split('\n').slice(0, 4).join(' | ') : e));
}
const EKS = vm.runInContext('EKSTRA', ctx) || {};
if (!E) { if (!out.feil.length) feil('emne.js må lage en variabel som heter EMNE.'); done(); }

const isStr = s => typeof s === 'string' && s.trim().length > 0;
const isArr = a => Array.isArray(a);
const isNum = n => typeof n === 'number' && isFinite(n);
const call = (v, a, hvor) => {
  if (typeof v !== 'function') return v;
  try { return v(a); } catch (e) { feil(hvor + ': funksjonen ga en feil: ' + e.message); return ''; }
};

/* ---------- meta ---------- */
out.meta = {
  tittel: E.tittel || slug, beskrivelse: E.beskrivelse || '', dato: E.dato || '', skjul: !!E.skjul,
  provetype: E.provetype || 'fagsamtale', mal: isArr(E.mal) ? E.mal.length : 0, begreper: isArr(E.begreper) ? E.begreper.length : 0
};
if (!isStr(E.tittel)) feil('EMNE.tittel mangler.');
if (!isStr(E.beskrivelse)) adv('EMNE.beskrivelse mangler. Den vises på forsiden med alle øvingssidene.');
if (E.dato && !/^\d{4}-\d{2}-\d{2}$/.test(E.dato)) adv('EMNE.dato bør skrives som ÅÅÅÅ-MM-DD.');
if (E.provetype && ['fagsamtale', 'prove'].indexOf(E.provetype) < 0) feil('EMNE.provetype må være "fagsamtale" eller "prove".');

/* ---------- begreper ---------- */
const TERMS = isArr(E.begreper) ? E.begreper : [];
const termIds = new Set();
TERMS.forEach((t, i) => {
  const hvor = 'begreper[' + i + ']' + (t && t.ord ? ' (' + t.ord + ')' : '');
  if (!t || !isStr(t.id)) { feil(hvor + ': mangler id.'); return; }
  if (termIds.has(t.id)) feil(hvor + ': id-en «' + t.id + '» er brukt før.');
  termIds.add(t.id);
  if (!isStr(t.ord)) feil(hvor + ': mangler ord.');
  if (!isStr(t.forklaring)) feil(hvor + ': mangler forklaring.');
  else if (t.forklaring.length > 420) adv(hvor + ': forklaringen er lang (' + t.forklaring.length + ' tegn). Kort den ned hvis du kan.');
  if (!isStr(t.eksempel)) adv(hvor + ': mangler eksempel (en setning der ordet er brukt).');
  if (E.grupper && t.gruppe && !E.grupper[t.gruppe]) feil(hvor + ': gruppen «' + t.gruppe + '» finnes ikke i EMNE.grupper.');
  if (E.grupper && !t.gruppe) adv(hvor + ': mangler gruppe.');
});

/* ---------- deler og blokker ---------- */
const RESERVERT = ['start', 'begreper', 'fagsamtale', 'quiz'];
const DELER = isArr(E.deler) ? E.deler : [];
const delIds = new Set(), blokkIds = {}, figIds = {};
const BILDER_BRUKT = new Set();
const figurerUt = [];
const bildeFil = (navn, hvor) => {
  if (!isStr(navn)) { feil(hvor + ': mangler filnavn på bildet.'); return; }
  BILDER_BRUKT.add(navn);
  if (!fs.existsSync(path.join(dir, 'bilder', navn))) feil(hvor + ': fant ikke bildet bilder/' + navn + '.');
};
const inni = (p, W, H) => isArr(p) && p.length === 2 && isNum(p[0]) && isNum(p[1]) && p[0] >= 0 && p[1] >= 0 && p[0] <= W && p[1] <= H;
const rekt = (r, W, H) => isArr(r) && r.length === 4 && r.every(isNum) && r[0] >= -1 && r[1] >= -1 && r[0] + r[2] <= W + 1 && r[1] + r[3] <= H + 1;
const TYPER = ['tekst', 'kort', 'trinn', 'tabell', 'sporsmal', 'kolonner', 'rekkefolge', 'figur', 'egen', 'sjekktabell', 'bilde'];

function sjekkFigur(f, hvor, delId) {
  if (!f || !isStr(f.id)) { feil(hvor + ': figuren mangler id.'); return; }
  hvor += ' (' + f.id + ')';
  if (figIds[f.id]) feil(hvor + ': figur-id-en «' + f.id + '» er brukt før.');
  figIds[f.id] = delId;
  if (!isStr(f.navn)) feil(hvor + ': mangler navn.');
  const deler = isArr(f.deler) ? f.deler : [];
  if (!deler.length) feil(hvor + ': mangler deler.');
  const ids = new Set();
  deler.forEach((p, i) => {
    const h = hvor + ' del ' + (i + 1) + (p && p.navn ? ' (' + p.navn + ')' : '');
    if (!p || !isStr(p.id)) { feil(h + ': mangler id.'); return; }
    if (ids.has(p.id)) feil(h + ': id-en «' + p.id + '» er brukt før i samme figur.');
    ids.add(p.id);
    if (!isStr(p.navn)) feil(h + ': mangler navn.');
    if (!isStr(p.forklaring)) feil(h + ': mangler forklaring.');
  });
  if (f.bilde) {
    bildeFil(f.bilde, hvor);
    const W = f.bredde, H = f.hoyde;
    if (!isNum(W) || !isNum(H)) { feil(hvor + ': bredde og hoyde (bildets størrelse i piksler) mangler.'); return; }
    deler.forEach(p => {
      if (!p || !p.id) return;
      const h = hvor + ' del «' + p.id + '»';
      if (!p.pin && !(isArr(p.former) && p.former.length)) feil(h + ': trenger pin: [x, y] eller former: [...] så eleven kan trykke på den.');
      if (p.pin && !inni(p.pin, W, H)) feil(h + ': pin ligger utenfor bildet.');
      if (p.peker && !inni(p.peker, W, H)) feil(h + ': peker ligger utenfor bildet.');
      (p.former || []).forEach(s => { if (!s || ['path', 'poly', 'ell', 'rect', 'dot'].indexOf(s.t) < 0) feil(h + ': ukjent form ' + JSON.stringify(s && s.t) + '. Bruk path, poly, ell, rect eller dot.'); });
    });
    (f.dekk || []).forEach((r, i) => { if (!rekt(r, W, H)) feil(hvor + ': dekk[' + i + '] må være [x, y, bredde, høyde] inni bildet.'); });
    (f.demp || []).forEach((r, i) => { if (!rekt(r, W, H)) feil(hvor + ': demp[' + i + '] må være [x, y, bredde, høyde] inni bildet.'); });
    if (f.fokus != null && !(isNum(f.fokus) && f.fokus >= 0 && f.fokus <= W)) feil(hvor + ': fokus må være en x-verdi inni bildet.');
    figurerUt.push({ del: delId, id: f.id, navn: f.navn, bilde: f.bilde, bredde: W, hoyde: H, demp: f.demp || [], dekk: f.dekk || [], deler: deler.map(p => ({ id: p.id, navn: p.navn, pin: p.pin, peker: p.peker, former: p.former })) });
  } else if (f.svg) {
    const svg = String(call(f.svg, f, hvor) || '');
    if (svg.indexOf('<svg') < 0) feil(hvor + ': svg må være SVG-tekst (eller en funksjon som gir SVG-tekst).');
    const hasPin = deler.some(p => p && p.pin);
    if (hasPin && (!isNum(f.bredde) || !isNum(f.hoyde))) feil(hvor + ': når delene har pin, må bredde og hoyde være samme som viewBox i SVG-en.');
    deler.forEach(p => {
      if (!p || !p.id || p.pin) return;
      if (svg.indexOf('data-part="' + p.id + '"') < 0) feil(hvor + ' del «' + p.id + '»: finnes ikke i SVG-en (data-part="' + p.id + '"), og har ingen pin.');
    });
  } else feil(hvor + ': trenger bilde (filnavn) eller svg.');
}

function sjekkBlokk(b, hvor, delId) {
  if (!b || TYPER.indexOf(b.type) < 0) { feil(hvor + ': ukjent blokktype ' + JSON.stringify(b && b.type) + '. Lovlige typer: ' + TYPER.join(', ') + '.'); return; }
  hvor += ' (' + b.type + (b.tittel ? ': ' + b.tittel : '') + ')';
  if (b.id) { if (blokkIds[b.id]) feil(hvor + ': id-en «' + b.id + '» er brukt før.'); blokkIds[b.id] = delId; }
  const T = b.type;
  if (T === 'tekst' && !b.tekst && !b.punkter) feil(hvor + ': trenger tekst eller punkter.');
  if (T === 'kort' && !(isArr(b.kort) && b.kort.length && b.kort.every(c => c && isStr(c.tittel)))) feil(hvor + ': trenger kort: [{ tittel, tekst }, ...].');
  if (T === 'trinn' && !(isArr(b.trinn) && b.trinn.length)) feil(hvor + ': trenger trinn: [[tittel, tekst], ...].');
  if (T === 'tabell') {
    const k = b.kolonner || [];
    if (!isArr(b.kolonner) || k.length < 2) feil(hvor + ': trenger kolonner (minst to).');
    (b.rader || []).forEach((r, i) => { if (!isArr(r) || r.length !== k.length) feil(hvor + ': rad ' + (i + 1) + ' må ha ' + k.length + ' ruter, like mange som kolonner.'); });
  }
  if (T === 'sporsmal' && !(isArr(b.liste) && b.liste.length && b.liste.every(x => isArr(x) && isStr(x[0]) && isStr(x[1])))) feil(hvor + ': trenger liste: [[spørsmål, svar], ...].');
  if (T === 'kolonner') {
    if (!isArr(b.kolonner) || !b.kolonner.length) feil(hvor + ': trenger kolonner: [[blokker], [blokker]].');
    else b.kolonner.forEach((col, ci) => [].concat(col).forEach((x, xi) => sjekkBlokk(x, hvor + ' kolonne ' + (ci + 1) + ' blokk ' + (xi + 1), delId)));
  }
  if (T === 'rekkefolge' && !(isArr(b.steg) && b.steg.length >= 3 && b.steg.every(isStr))) feil(hvor + ': trenger steg (minst tre tekster i riktig rekkefølge).');
  if (T === 'figur') {
    if (!isArr(b.figurer) || !b.figurer.length) feil(hvor + ': trenger figurer: [...].');
    else b.figurer.forEach((f, i) => sjekkFigur(f, hvor + ' figur ' + (i + 1), delId));
  }
  if (T === 'egen' && typeof EKS[b.navn] !== 'function') feil(hvor + ': fant ikke EKSTRA.' + b.navn + ' i ekstra.js.');
  if (T === 'sjekktabell') {
    const k = b.kolonner || [];
    if (!isArr(b.kolonner) || !k.length) feil(hvor + ': trenger kolonner.');
    (b.rader || []).forEach((r, i) => {
      const svar = isArr(r) ? r[1] : r && r.svar;
      if (!isArr(svar) || svar.length !== k.length || !svar.every(v => v === 0 || v === 1)) feil(hvor + ': rad ' + (i + 1) + ' må ha svar med ' + k.length + ' verdier (1 = ja, 0 = nei).');
    });
  }
  if (T === 'bilde') {
    if (b.bilde) bildeFil(b.bilde, hvor);
    else if (b.svg) { if (String(call(b.svg, b, hvor) || '').indexOf('<svg') < 0) feil(hvor + ': svg må gi SVG-tekst.'); }
    else feil(hvor + ': trenger bilde eller svg.');
    if (isArr(b.punkter) && b.punkter.length) {
      if (!isNum(b.bredde) || !isNum(b.hoyde)) feil(hvor + ': bredde og hoyde mangler.');
      else b.punkter.forEach((p, i) => { if (!p || !inni([p.x, p.y], b.bredde, b.hoyde)) feil(hvor + ': punkt ' + (i + 1) + ' ligger utenfor bildet.'); });
    }
  }
}

DELER.forEach((d, i) => {
  const hvor = 'deler[' + i + ']' + (d && d.navn ? ' (' + d.navn + ')' : '');
  if (!d || !isStr(d.id)) { feil(hvor + ': mangler id.'); return; }
  if (!/^[a-z0-9-]+$/.test(d.id)) feil(hvor + ': id-en må bare ha små bokstaver a–z, tall og bindestrek.');
  if (RESERVERT.indexOf(d.id) >= 0) feil(hvor + ': id-en «' + d.id + '» er reservert. Velg et annet navn.');
  if (delIds.has(d.id)) feil(hvor + ': id-en «' + d.id + '» er brukt før.');
  delIds.add(d.id);
  if (!isStr(d.navn)) feil(hvor + ': mangler navn (teksten i menyen).');
  if (!isArr(d.blokker) || !d.blokker.length) feil(hvor + ': mangler blokker.');
  else d.blokker.forEach((b, k) => sjekkBlokk(b, hvor + ' blokk ' + (k + 1), d.id));
});

/* ---------- mål: spørsmål, stikkord, svar og quiz ---------- */
const MAL = isArr(E.mal) ? E.mal : [];
if (!MAL.length) feil('EMNE.mal mangler. Hvert læringsmål skal være ett element.');
const VIEWS = new Set(RESERVERT.concat(Array.from(delIds)));
if (!TERMS.length) VIEWS.delete('begreper');
const qSeen = new Set();
MAL.forEach((g, i) => {
  const hvor = 'mal[' + i + '] (mål ' + (i + 1) + ')';
  if (!g) { feil(hvor + ': er tomt.'); return; }
  if (!isStr(g.tekst)) feil(hvor + ': mangler tekst (læringsmålet slik læreren skrev det).');
  if (!isStr(g.sporsmal)) feil(hvor + ': mangler sporsmal (målet skrevet som et spørsmål eller en oppgave).');
  if (!isStr(g.kort)) adv(hvor + ': mangler kort (et kort navn på målet, brukes i quizen).');
  const st = g.stikkord || [];
  if (!isArr(st) || !st.length) feil(hvor + ': mangler stikkord.');
  else if (st.length < 4 || st.length > 10) adv(hvor + ': har ' + st.length + ' stikkord. 5–8 er vanlig.');
  const svar = [].concat(g.svar || []).join(' ');
  if (!svar) feil(hvor + ': mangler svar (eksempel på et godt svar).');
  else if (svar.length < 150) adv(hvor + ': eksempelsvaret er kort (' + svar.length + ' tegn).');
  else if (svar.length > 1400) adv(hvor + ': eksempelsvaret er langt (' + svar.length + ' tegn).');
  (g.fagord || []).forEach(id => { if (!termIds.has(id)) feil(hvor + ': fagordet «' + id + '» finnes ikke i begreper.'); });
  if (g.begreper) {
    if (TERMS.length < 4) feil(hvor + ': begreper: true krever minst fire begreper.');
  } else {
    const q = g.quiz || [];
    if (!q.length) feil(hvor + ': mangler quiz.');
    else if (q.length < 4) adv(hvor + ': har bare ' + q.length + ' quizspørsmål. 5–6 er bra.');
    q.forEach((a, k) => {
      const h = hvor + ' quiz ' + (k + 1);
      if (!isArr(a) || !isStr(a[0]) || !isArr(a[1])) { feil(h + ': skal være [spørsmål, [riktig, feil, feil, feil], forklaring].'); return; }
      const o = a[1];
      if (o.length < 3 || !o.every(isStr)) feil(h + ': trenger minst tre svaralternativer (det første er riktig).');
      else if (new Set(o.map(x => x.trim().toLowerCase())).size !== o.length) feil(h + ': to svaralternativer er like.');
      else if (o.length !== 4) adv(h + ': har ' + o.length + ' alternativer. Fire er vanlig.');
      if (!isStr(a[2])) adv(h + ': mangler forklaring.');
      const key = a[0].trim().toLowerCase();
      if (qSeen.has(key)) adv(h + ': samme spørsmål finnes fra før.');
      qSeen.add(key);
    });
  }
  (g.lenker || []).forEach((l, k) => {
    const h = hvor + ' lenke ' + (k + 1);
    if (!isArr(l) || !isStr(l[0]) || !isStr(l[1])) { feil(h + ': skal være [tekst, side, valg].'); return; }
    if (!VIEWS.has(l[1])) { feil(h + ': siden «' + l[1] + '» finnes ikke.'); return; }
    const o = l[2] || {};
    if (o.figur && figIds[o.figur] !== l[1]) feil(h + ': figuren «' + o.figur + '» finnes ikke på siden «' + l[1] + '».');
    if (o.anker && blokkIds[o.anker] !== l[1]) feil(h + ': ankeret «' + o.anker + '» (en blokk-id) finnes ikke på siden «' + l[1] + '».');
  });
});
if (MAL.filter(g => g && g.begreper).length > 1) adv('Flere mål har begreper: true. Vanligvis er det bare ett.');

/* ---------- start og snarveier ---------- */
const sn = E.start && E.start.snarveier;
if (sn) (sn.liste || []).forEach((s, i) => {
  const hvor = 'start.snarveier[' + i + ']';
  if (!s || !isStr(s.navn)) feil(hvor + ': mangler navn.');
  if (!s || !VIEWS.has(s.gaa)) feil(hvor + ': gaa må være en side som finnes.');
  if (s && s.valg && s.valg.figur && figIds[s.valg.figur] !== s.gaa) feil(hvor + ': figuren «' + s.valg.figur + '» finnes ikke på siden «' + s.gaa + '».');
  if (s && s.bilde) bildeFil(s.bilde, hvor);
  else if (s && s.svg) call(s.svg, undefined, hvor);
});
Object.keys(E.alias || {}).forEach(k => { const a = E.alias[k]; if (!isArr(a) || !VIEWS.has(a[0])) feil('alias «' + k + '»: må være [side, valg] der siden finnes.'); });

/* ---------- glemte plassholdere ---------- */
(function walk(v, p) {
  if (typeof v === 'string') { if (/\b(TODO|XXX|FYLL INN|lorem ipsum)\b/i.test(v)) feil(p + ': inneholder en plassholder (' + v.slice(0, 60) + ').'); return; }
  if (isArr(v)) v.forEach((x, i) => walk(x, p + '[' + i + ']'));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => walk(v[k], p + '.' + k));
})(E, 'EMNE');

/* ---------- bilder i mappa som ikke brukes ---------- */
out.bilder = Array.from(BILDER_BRUKT);
const bdir = path.join(dir, 'bilder');
if (fs.existsSync(bdir)) fs.readdirSync(bdir).forEach(f => { if (!BILDER_BRUKT.has(f) && !f.startsWith('.')) adv('bilder/' + f + ' brukes ikke, og blir ikke med på siden.'); });
if (process.argv.indexOf('--figurer') >= 0) out.figurer = figurerUt;
done();
