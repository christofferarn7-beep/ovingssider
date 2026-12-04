/* Tegninger til emnet. Hver del som kan trykkes på, er en <g class="part" data-part="id">. */
const TEGN = (() => {
  const f = x => Math.round(x * 10) / 10;
  const rng = seed => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  let uidN = 0;
  const uid = () => 'g' + (++uidN) + '-';

  function spline(p, closed) {
    const n = p.length;
    let d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]);
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = p[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)];
      const p1 = p[i];
      const p2 = p[closed ? (i + 1) % n : Math.min(i + 1, n - 1)];
      const p3 = p[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += 'C' + f(c1[0]) + ' ' + f(c1[1]) + ' ' + f(c2[0]) + ' ' + f(c2[1]) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return closed ? d + 'Z' : d;
  }
  function blobPts(cx, cy, rx, ry, n, amp, seed) {
    const r = rng(seed), p = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, k = 1 + (r() * 2 - 1) * amp;
      p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return p;
  }
  const blob = (cx, cy, rx, ry, n, amp, seed) => spline(blobPts(cx, cy, rx, ry, n, amp, seed), true);
  function thread(x, y, len, ang, amp, seed, k) {
    const r = rng(seed), p = [], ca = Math.cos(ang), sa = Math.sin(ang);
    k = k || 6;
    for (let i = 0; i <= k; i++) {
      const t = i / k * len, o = (r() * 2 - 1) * amp;
      p.push([x + ca * t - sa * o, y + sa * t + ca * o]);
    }
    return spline(p, false);
  }
  function scatter(n, seed, ok, box, gap) {
    const r = rng(seed), pts = [];
    let tries = 0;
    const g2 = (gap || 11) * (gap || 11);
    while (pts.length < n && tries < 5000) {
      tries++;
      const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]);
      if (!ok(x, y)) continue;
      if (pts.some(p => (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y) < g2)) continue;
      pts.push([x, y]);
    }
    return pts;
  }
  const inEll = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) * ((x - cx) / rx) + ((y - cy) / ry) * ((y - cy) / ry) < 1;
  const far = (x, y, cx, cy, d) => (x - cx) * (x - cx) + (y - cy) * (y - cy) > d * d;
  function rrect(x, y, w, h, r) {
    return 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w) + ' ' + (y + r) +
      'V' + (y + h - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w - r) + ' ' + (y + h) +
      'H' + (x + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + (y + h - r) +
      'V' + (y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'Z';
  }
  const part = (id, name, inner) => '<g class="part" data-part="' + id + '" tabindex="0" role="button" aria-label="' + (name || id) + '">' + inner + '</g>';
  const hit = (d, w) => '<path d="' + d + '" fill="none" stroke="transparent" stroke-width="' + (w || 16) + '" class="hit"/>';

  function mito(x, y, L, Wd, rot, P) {
    const hl = L / 2, hw = Wd / 2, pts = [], n = 7;
    for (let i = 0; i <= n; i++) pts.push([-hl + 6 + i * (L - 12) / n, (i % 2 ? -1 : 1) * (hw - 4.5)]);
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
      '<rect x="' + (-hl) + '" y="' + (-hw) + '" width="' + L + '" height="' + Wd + '" rx="' + hw + '" fill="url(#' + P + 'mi)" stroke="#c9632f" stroke-width="2.4"/>' +
      '<path d="' + spline(pts, false) + '" fill="none" stroke="#b9531f" stroke-width="1.7" stroke-linecap="round"/></g>';
  }
  function golgi(x, y, rot, P, s) {
    s = s || 1;
    let g = '';
    for (let i = 0; i < 4; i++) {
      const w = (30 - i * 3.5) * s, oy = (i * 8.5 - 12) * s, h = 18 * s;
      g += '<path d="M' + f(-w) + ' ' + f(oy) + 'Q0 ' + f(oy - h) + ' ' + f(w) + ' ' + f(oy) + 'Q0 ' + f(oy - h + 9 * s) + ' ' + f(-w) + ' ' + f(oy) + 'Z" fill="url(#' + P + 'go)" stroke="#2f7fb3" stroke-width="1.7" stroke-linejoin="round"/>';
    }
    g += '<circle cx="' + f(36 * s) + '" cy="' + f(-4 * s) + '" r="' + f(4.2 * s) + '" fill="#bfe2f6" stroke="#2f7fb3" stroke-width="1.4"/>';
    g += '<circle cx="' + f(-35 * s) + '" cy="' + f(-2 * s) + '" r="' + f(3.6 * s) + '" fill="#bfe2f6" stroke="#2f7fb3" stroke-width="1.4"/>';
    g += '<circle cx="' + f(6 * s) + '" cy="' + f(26 * s) + '" r="' + f(4.6 * s) + '" fill="#bfe2f6" stroke="#2f7fb3" stroke-width="1.4"/>';
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' + g + '</g>';
  }
  function chloro(x, y, rot, P) {
    let g = '<ellipse rx="25" ry="12.5" fill="url(#' + P + 'ch)" stroke="#2b7637" stroke-width="2.2"/>' +
      '<line x1="-17" y1="0" x2="17" y2="0" stroke="#2b7637" stroke-width="1"/>';
    [-11, 0, 11].forEach(gx => [-3.4, 0, 3.4].forEach(gy => {
      g += '<line x1="' + (gx - 4) + '" y1="' + gy + '" x2="' + (gx + 4) + '" y2="' + gy + '" stroke="#1d5a28" stroke-width="2" stroke-linecap="round"/>';
    }));
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' + g + '</g>';
  }
  function ribos(pts, hitR) {
    let vis = '', hits = '';
    pts.forEach(p => {
      vis += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2.7"/>';
      hits += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + (hitR || 9) + '" fill="transparent"/>';
    });
    return '<g fill="#5a2d82">' + vis + '</g>' + hits;
  }
  const svgOpen = (W, H, label, cls) => '<svg viewBox="0 0 ' + W + ' ' + H + '" class="' + (cls || 'cellsvg') + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">';
  const defs = P => '<defs>' +
    '<radialGradient id="' + P + 'cy" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fff5f8"/><stop offset="1" stop-color="#f9d3de"/></radialGradient>' +
    '<radialGradient id="' + P + 'nu" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#f1ebff"/><stop offset="1" stop-color="#d6c8f8"/></radialGradient>' +
    '<linearGradient id="' + P + 'mi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0c9"/><stop offset="1" stop-color="#f5a677"/></linearGradient>' +
    '<linearGradient id="' + P + 'go" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeaf9"/><stop offset="1" stop-color="#86c3e8"/></linearGradient>' +
    '<radialGradient id="' + P + 'va" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#f5fbff"/><stop offset="1" stop-color="#c9e4f6"/></radialGradient>' +
    '<linearGradient id="' + P + 'ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdc95"/><stop offset="1" stop-color="#4fae57"/></linearGradient>' +
    '<linearGradient id="' + P + 'wa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cde8a6"/><stop offset="1" stop-color="#9cc86b"/></linearGradient>' +
    '<radialGradient id="' + P + 'pc" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#fbfdf5"/><stop offset="1" stop-color="#e8f3d6"/></radialGradient>' +
    '<radialGradient id="' + P + 'bc" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#fbf9ff"/><stop offset="1" stop-color="#e4dbfb"/></radialGradient>' +
    '<radialGradient id="' + P + 've" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#fff4f7"/><stop offset="1" stop-color="#f6c3d1"/></radialGradient>' +
    '</defs>';
  const scaleBar = (x1, x2, y) => '<g class="scalebar"><line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#2b2342" stroke-width="5" stroke-linecap="butt"/>' +
    '<line x1="' + x1 + '" y1="' + (y - 6) + '" x2="' + x1 + '" y2="' + (y + 6) + '" stroke="#2b2342" stroke-width="2"/><line x1="' + x2 + '" y1="' + (y - 6) + '" x2="' + x2 + '" y2="' + (y + 6) + '" stroke="#2b2342" stroke-width="2"/></g>';

  /* ---------- Bakterie (forenklet) ---------- */
  function bakterie(N, opt) {
    opt = opt || {};
    const P = uid(), W = 360, H = 200;
    const wall = rrect(30, 40, 300, 120, 60), memb = rrect(39, 49, 282, 102, 51);
    const r = rng(41), dp = [];
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2 + (r() - 0.5) * 0.5, k = 0.35 + r() * 0.65;
      dp.push([180 + Math.cos(a) * 84 * k, 100 + Math.sin(a) * 32 * k]);
    }
    const dnaD = spline(dp, true);
    const ok = (x, y) => inEll(x, y, 180, 100, 138, 49) && !inEll(x, y, 180, 100, 96, 41) && far(x, y, 236, 141, 15) && far(x, y, 75, 80, 14);
    const rib = scatter(26, 17, ok, [42, 50, 318, 150], 13).concat([[226, 140], [236, 145], [246, 139]]);
    let s = svgOpen(W, H, 'Tegning av en bakterie', opt.cls) + defs(P);
    s += part('cytoplasma', N.cytoplasma, '<path d="' + memb + '" fill="url(#' + P + 'bc)"/>');
    s += part('ribosomer', N.ribosomer, ribos(rib, 8));
    s += part('dna', N.dna, '<path d="' + dnaD + '" fill="none" stroke="#3b228f" stroke-width="2.3" stroke-linejoin="round"/>' + hit(dnaD, 11));
    s += part('cellemembran', N.cellemembran, '<path d="' + memb + '" fill="none" stroke="#a283e6" stroke-width="2.6"/><path d="' + memb + '" fill="none" stroke="transparent" stroke-width="8" class="hit"/>');
    s += part('cellevegg', N.cellevegg, '<path d="' + wall + '" fill="none" stroke="#7148c4" stroke-width="9"/><path d="' + wall + '" fill="none" stroke="#9c7ee0" stroke-width="2"/><path d="' + wall + '" fill="none" stroke="transparent" stroke-width="13" class="hit"/>');
    s += '</svg>';
    return {
      svg: s, W: W, H: H,
      anchors: { cellevegg: [250, 40], cellemembran: [150, 151], cytoplasma: [75, 80], dna: [f(dp[4][0]), f(dp[4][1])], ribosomer: [236, 141] },
      targets: { cellevegg: [110, 42], ribosomer: [236, 141] }
    };
  }

  /* ---------- Virus (forenklet) ---------- */
  function virus(N, opt) {
    opt = opt || {};
    const P = uid(), W = 240, H = 220, cx = 120, cy = 110;
    const hex = [];
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; hex.push([cx + Math.cos(a) * 86, cy + Math.sin(a) * 86]); }
    const hexD = 'M' + hex.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
    const facets = [0, 2, 4].map(i => '<line x1="' + cx + '" y1="' + cy + '" x2="' + f(hex[i][0]) + '" y2="' + f(hex[i][1]) + '" stroke="#c9b6f2" stroke-width="1.6"/>').join('');
    const r = rng(77), rp = [];
    for (let i = 0; i < 11; i++) { const a = r() * Math.PI * 2, d = 12 + r() * 40; rp.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d]); }
    const rna = spline(rp, false);
    let s = svgOpen(W, H, 'Tegning av et virus', opt.cls) + defs(P);
    s += part('kapsid', N.kapsid, '<path d="' + hexD + '" fill="url(#' + P + 've)" stroke="#6a44c0" stroke-width="5" stroke-linejoin="round"/>' + facets);
    s += part('arvestoff', N.arvestoff, '<path d="' + rna + '" fill="none" stroke="#3b228f" stroke-width="3" stroke-linecap="round"/>' + hit(rna, 12));
    s += '</svg>';
    return { svg: s, W: W, H: H, anchors: { kapsid: [f(hex[0][0] - 10), f(hex[0][1] - 4)], arvestoff: [f(rp[5][0]), f(rp[5][1])] } };
  }

  /* ---------- Kropp (ytre forsvar) ---------- */
  function kropp(spots) {
    const W = 300, H = 410;
    let s = svgOpen(W, H, 'Kropp med det ytre forsvaret markert', 'bodysvg');
    s += '<g class="body">' +
      '<path d="M90 128Q66 196 62 262" class="limb"/><path d="M210 128Q234 196 238 262" class="limb"/>' +
      '<path d="M128 280L124 392" class="leg"/><path d="M172 280L176 392" class="leg"/>' +
      '<path d="M100 112Q150 100 200 112Q216 116 218 134L212 252Q210 278 188 282L112 282Q90 278 88 252L82 134Q84 116 100 112Z" class="torso"/>' +
      '<rect x="136" y="88" width="28" height="28" rx="8" class="torso"/>' +
      '<circle cx="150" cy="56" r="38" class="torso"/></g>' +
      '<g class="organs"><path d="M150 96V134" class="airway"/><path d="M150 132Q130 136 126 150M150 132Q170 136 174 150" class="airway"/>' +
      '<path d="M126 142Q104 146 104 176Q106 202 124 200Q138 196 138 176Q138 150 126 142Z" class="lung"/><path d="M174 142Q196 146 196 176Q194 202 176 200Q162 196 162 176Q162 150 174 142Z" class="lung"/>' +
      '<path d="M150 192Q182 184 186 204Q184 222 160 222Q144 220 146 206Z" class="stomach"/>' +
      '<path d="M120 236Q150 226 180 236Q186 248 174 252Q150 246 128 254Q118 262 128 268Q150 262 176 268" class="gut"/>' +
      '<circle cx="137" cy="50" r="4" class="face"/><circle cx="163" cy="50" r="4" class="face"/><path d="M150 56L146 66H153" class="facel"/><path d="M140 76Q150 83 160 76" class="facel"/></g>';
    spots.forEach(sp => {
      s += '<g class="hs-line"><line x1="' + sp.p[0] + '" y1="' + sp.p[1] + '" x2="' + sp.b[0] + '" y2="' + sp.b[1] + '"/><circle cx="' + sp.p[0] + '" cy="' + sp.p[1] + '" r="3.5"/></g>';
    });
    s += '</svg>';
    return { svg: s, W: W, H: H };
  }

  /* ---------- Små ikoner for immunceller ---------- */
  const ICON = {
    etecelle: '<path d="M14 40Q8 22 26 16Q40 8 52 18Q66 22 62 38Q66 54 50 58Q34 66 22 56Q10 52 14 40Z" fill="#f6c9d6" stroke="#c2456f" stroke-width="2.4"/><path d="M30 30Q36 22 44 28Q38 36 30 30Z" fill="#9b7fe0"/><rect x="40" y="38" width="16" height="8" rx="4" fill="#8a63d2" stroke="#5a37b0" stroke-width="1.5"/><path d="M36 50Q46 58 58 46" fill="none" stroke="#c2456f" stroke-width="2.4" stroke-linecap="round"/>',
    blymfocytt: '<circle cx="30" cy="38" r="20" fill="#dcd1fb" stroke="#6a44c0" stroke-width="2.4"/><circle cx="30" cy="38" r="12" fill="#9b7fe0"/>' + yShape(56, 18, 0.55, 30) + yShape(60, 40, 0.55, 70) + yShape(52, 58, 0.55, 110),
    antistoff: yShape(36, 40, 1.25, 0) + '<circle cx="22" cy="16" r="6" fill="#e3577f" stroke="#a5284f" stroke-width="1.6"/>',
    thjelper: '<circle cx="28" cy="38" r="20" fill="#d6f0e2" stroke="#1d8a52" stroke-width="2.4"/><circle cx="28" cy="38" r="11" fill="#6cc497"/><path d="M52 26Q58 38 52 50M58 20Q67 38 58 56" fill="none" stroke="#1d8a52" stroke-width="2.4" stroke-linecap="round"/>',
    tdreper: '<circle cx="24" cy="36" r="18" fill="#d6f0e2" stroke="#1d8a52" stroke-width="2.4"/><circle cx="24" cy="36" r="9" fill="#6cc497"/><circle cx="54" cy="42" r="14" fill="#fde3ea" stroke="#c2456f" stroke-width="2.2"/><circle cx="50" cy="40" r="3" fill="#e3577f"/><circle cx="58" cy="46" r="3" fill="#e3577f"/><path d="M38 30L44 34L40 37L46 41" fill="none" stroke="#1d8a52" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    hukommelse: '<circle cx="36" cy="38" r="22" fill="#e7e0fb" stroke="#6a44c0" stroke-width="2.4" stroke-dasharray="5 4"/><circle cx="36" cy="38" r="15" fill="#dcd1fb" stroke="#6a44c0" stroke-width="1.8"/><circle cx="36" cy="38" r="8" fill="#9b7fe0"/>'
  };
  function yShape(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')" fill="none" stroke-linecap="round"><path d="M0 22V2M0 2L-12 -14M0 2L12 -14" stroke="#4f2fb0" stroke-width="6"/><path d="M-5 -8L-14 -20M5 -8L14 -20" stroke="#8a63d2" stroke-width="4"/></g>';
  }
  const icon = (k, label) => '<svg viewBox="0 0 72 72" class="icon" role="img" aria-label="' + label + '">' + ICON[k] + '</svg>';

  const navn = f => { const m = {}; ((f && f.deler) || []).forEach(p => { m[p.id] = p.navn; }); return m; };
  const MINI = { bakterie: '22 32 316 136', virus: '26 16 188 188' };
  return {
    bakterie: f => bakterie(navn(f)).svg,
    virus: f => virus(navn(f)).svg,
    kropp: () => kropp([]).svg,
    ikon: (k, label) => icon(k, label),
    mini: k => (k === 'bakterie' ? bakterie({}) : virus({})).svg.replace(/ tabindex="0" role="button" aria-label="[^"]*"/g, '').replace(/viewBox="[^"]*"/, 'viewBox="' + MINI[k] + '" aria-hidden="true"')
  };
})();


/* ---------- Egne blokker: flokkimmunitet og resistens ---------- */
EKSTRA.flokk = function (el, M) {
  const HC = 20, HR = 15, HN = HC * HR, HCANT = 12;
  el.innerHTML = '<div class="herd"><div class="herd-grid" data-grid></div><div class="panel">' +
    '<div class="row" style="justify-content:space-between"><label for="herdv"><b>Andel vaksinert</b></label><span class="bigval" data-val>50 %</span></div>' +
    '<input type="range" id="herdv" class="range" min="0" max="95" step="5" value="50">' +
    '<div class="row"><button class="btn" data-run>Slipp løs smitten</button><button class="btn ghost" data-new>Nytt utvalg</button></div>' +
    '<div class="legend2"><span><i style="background:#5b3cc4"></i>Vaksinert</span><span><i style="background:#d3cce3"></i>Ikke vaksinert</span><span><i style="background:#d3cce3;box-shadow:inset 0 0 0 3px #c2255c"></i>Kan ikke vaksineres</span><span><i style="background:#e5484d"></i>Syk</span><span><i style="background:#f4aeb4"></i>Frisk igjen</span></div>' +
    '<p class="result" aria-live="polite" data-res></p></div></div>';
  const q = s => el.querySelector(s);
  const range = q('#herdv'), run = q('[data-run]'), res = q('[data-res]');
  let herd = null, dots = [];
  function setup() {
    if (herd && herd.timer) clearTimeout(herd.timer);
    const v = +range.value / 100;
    const idx = M.shuffle(Array.from({ length: HN }, (x, i) => i));
    const cant = {}; idx.slice(0, HCANT).forEach(i => { cant[i] = true; });
    const rest = idx.slice(HCANT), nv = Math.round(rest.length * v), vac = {};
    rest.slice(0, nv).forEach(i => { vac[i] = true; });
    herd = { st: Array.from({ length: HN }, (x, i) => vac[i] ? 'v' : 's'), cant: cant, inf: {}, timer: null, ill: 0, running: false, done: false };
    let c = '';
    for (let i = 0; i < HN; i++) c += '<circle cx="' + (10 + (i % HC) * 20) + '" cy="' + (10 + Math.floor(i / HC) * 20) + '" r="7.2"/>';
    q('[data-grid]').innerHTML = '<svg viewBox="0 0 ' + (HC * 20) + ' ' + (HR * 20) + '" role="img" aria-label="300 personer i et rutenett">' + c + '</svg>';
    dots = Array.prototype.slice.call(q('[data-grid]').querySelectorAll('circle'));
    paint();
    run.disabled = false;
    res.textContent = Math.round(v * 100) + ' % av dem som kan vaksineres, er vaksinert. Trykk «Slipp løs smitten».';
  }
  function paint() { dots.forEach((d, i) => d.setAttribute('class', (herd.cant[i] ? 'p-c ' : '') + 'p-' + herd.st[i])); }
  function start() {
    if (!herd || herd.running) return;
    if (herd.done) setup();
    const sus = herd.st.map((s, i) => s === 's' ? i : -1).filter(i => i >= 0);
    if (!sus.length) { res.textContent = 'Alle er beskyttet, så smitten har ingen å smitte.'; return; }
    M.shuffle(sus).slice(0, 2).forEach(i => { herd.st[i] = 'i'; herd.inf[i] = 2; herd.ill++; });
    herd.running = true; run.disabled = true;
    paint(); herd.timer = setTimeout(step, M.reduce ? 150 : 380);
  }
  function step() {
    const now = Object.keys(herd.inf).map(Number);
    if (!now.length) { end(); return; }
    const add = [];
    now.forEach(i => {
      const x = i % HC, y = Math.floor(i / HC);
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        if (!dx && !dy) continue;
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= HC || yy >= HR) continue;
        const j = yy * HC + xx;
        if (herd.st[j] === 's' && Math.random() < 0.15) add.push(j);
      }
    });
    now.forEach(i => { herd.inf[i]--; if (herd.inf[i] <= 0) { delete herd.inf[i]; herd.st[i] = 'r'; } });
    add.forEach(j => { if (herd.st[j] === 's') { herd.st[j] = 'i'; herd.inf[j] = 2; herd.ill++; } });
    paint();
    res.textContent = 'Syke nå: ' + Object.keys(herd.inf).length + '. Syke totalt: ' + herd.ill + '.';
    herd.timer = setTimeout(step, M.reduce ? 150 : 320);
  }
  function end() {
    herd.running = false; herd.done = true; herd.timer = null;
    const cantIll = Object.keys(herd.cant).filter(i => herd.st[i] === 'r').length;
    const v = +range.value;
    const verdict = herd.ill <= 12 ? 'Smitten stoppet nesten med en gang. Det er flokkimmunitet!' : herd.ill > 120 ? 'Smitten spredte seg til nesten alle som ikke var vaksinert.' : 'Smitten spredte seg en stund, men stoppet der mange var vaksinert.';
    res.textContent = herd.ill + ' av 300 ble syke. Av de 12 som ikke kunne vaksineres, ble ' + cantIll + ' syke. ' + verdict + (v < 90 ? ' Prøv med flere vaksinerte.' : '');
    run.disabled = false; run.textContent = 'Prøv igjen';
  }
  range.addEventListener('input', () => { q('[data-val]').textContent = range.value + ' %'; run.textContent = 'Slipp løs smitten'; setup(); });
  run.addEventListener('click', start);
  q('[data-new]').addEventListener('click', () => { run.textContent = 'Slipp løs smitten'; setup(); });
  setup();
};

EKSTRA.petri = function (el, M) {
  el.innerHTML = '<div class="petri"><div class="dish" data-dish></div><div class="panel">' +
    '<div class="legend2"><span><i style="background:#7a52c7"></i>Vanlig bakterie</span><span><i style="background:#e0457a"></i>Resistent bakterie</span></div>' +
    '<p class="result" aria-live="polite" data-msg></p><div class="stepbtns">' +
    '<button class="btn" data-ab1>1. Gi antibiotika</button><button class="btn" data-grow disabled>2. La bakteriene formere seg</button>' +
    '<button class="btn" data-ab2 disabled>3. Gi antibiotika igjen</button><button class="btn ghost" data-reset>Start på nytt</button></div></div></div>';
  const q = s => el.querySelector(s);
  const msg = q('[data-msg]'), ab1 = q('[data-ab1]'), grow = q('[data-grow]'), ab2 = q('[data-ab2]');
  let petri = null;
  function bac(b, extra) {
    const fill = b.res ? '#e0457a' : '#7a52c7', stroke = b.res ? '#9f1d4c' : '#4b2c97';
    return '<g transform="translate(' + b.x.toFixed(1) + ' ' + b.y.toFixed(1) + ') rotate(' + b.a.toFixed(0) + ')"><g class="bac' + (extra || '') + '" data-id="' + b.id + '" style="transform-box:fill-box;transform-origin:center' + (b.delay ? ';animation-delay:' + b.delay + 'ms' : '') + '"><rect x="-11" y="-4.5" width="22" height="9" rx="4.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/></g></g>';
  }
  function draw(fresh) {
    q('[data-dish]').innerHTML = '<svg viewBox="0 0 300 300" role="img" aria-label="Petriskål med bakterier"><circle cx="150" cy="150" r="146" fill="#efe9f7" stroke="#b9adcf" stroke-width="3"/><circle cx="150" cy="150" r="136" fill="#f8efd3" stroke="#e2d3a4" stroke-width="2"/>' +
      petri.bs.map(b => bac(b, fresh && fresh[b.id] ? ' new' : '')).join('') + '</svg>';
  }
  function setup() {
    const bs = [];
    let tries = 0, id = 0;
    while (bs.length < 36 && tries < 4000) {
      tries++;
      const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * 112, x = 150 + Math.cos(a) * d, y = 150 + Math.sin(a) * d;
      if (bs.some(b => (b.x - x) * (b.x - x) + (b.y - y) * (b.y - y) < 500)) continue;
      bs.push({ id: id++, x: x, y: y, a: Math.random() * 180, res: false });
    }
    bs[4].res = true; bs[bs.length - 6].res = true;
    petri = { bs: bs, step: 0, next: id };
    draw();
    msg.textContent = 'Her er en bakterieinfeksjon. De fleste bakteriene er vanlige, men to av dem tåler antibiotika. De er resistente.';
    ab1.disabled = false; grow.disabled = true; ab2.disabled = true;
  }
  ab1.addEventListener('click', () => {
    if (petri.step !== 0) return;
    petri.step = 1;
    petri.bs.forEach(b => { if (!b.res) { const g = q('.bac[data-id="' + b.id + '"]'); if (g) g.classList.add('dead'); } });
    msg.textContent = 'Antibiotikaen dreper de vanlige bakteriene. Men de to resistente overlever.';
    ab1.disabled = true;
    setTimeout(() => { petri.bs = petri.bs.filter(b => b.res); draw(); grow.disabled = false; }, M.reduce ? 50 : 950);
  });
  grow.addEventListener('click', () => {
    if (petri.step !== 1) return;
    petri.step = 2;
    const parents = petri.bs.slice(), fresh = {};
    let tries = 0;
    while (petri.bs.length < 36 && tries < 6000) {
      tries++;
      const p = M.pick(parents), a = Math.random() * Math.PI * 2, d = 14 + Math.random() * 85;
      const x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
      if ((x - 150) * (x - 150) + (y - 150) * (y - 150) > 118 * 118) continue;
      if (petri.bs.some(b => (b.x - x) * (b.x - x) + (b.y - y) * (b.y - y) < 330)) continue;
      const nb = { id: petri.next++, x: x, y: y, a: Math.random() * 180, res: true, delay: Math.round(Math.random() * 700) };
      petri.bs.push(nb); fresh[nb.id] = true;
    }
    draw(fresh);
    msg.textContent = 'De resistente bakteriene formerer seg. Nå er alle bakteriene resistente.';
    grow.disabled = true; ab2.disabled = false;
  });
  ab2.addEventListener('click', () => {
    if (petri.step !== 2) return;
    petri.step = 3;
    msg.textContent = 'Antibiotikaen virker ikke lenger. Infeksjonen kan ikke behandles med denne medisinen. Derfor er resistente bakterier en trussel.';
    ab2.disabled = true;
  });
  q('[data-reset]').addEventListener('click', setup);
  setup();
};
