#!/usr/bin/env python3
"""Hjelp til figurer (for eksempel bilder fra læreren) i et emne.

  python3 verktoy/figur.py komprimer <inn> <emne> [--navn figur.webp] [--maks 1400]
      Lagrer bildet som webp i emner/<emne>/bilder/ og skriver bredde og høyde.
      Mål alle koordinater på den lagrede fila, ikke på originalen.

  python3 verktoy/figur.py rutenett <bilde> [--steg 50]
      Lager et bilde med rutenett og tall langs kantene, så du kan lese av x og y.

  python3 verktoy/figur.py flater <bilde> [--min 150] [--farger 24]
      Finner fargeflater (for eksempel organeller i en celle) og foreslår former.
      Lager et bilde med nummererte flater og en JSON-fil med en form per flate.

  python3 verktoy/figur.py miniatyr <bilde> <emne> <navn> x y bredde høyde [--str 360]
      Klipper ut en del av bildet til en miniatyr (til snarveiene på startsiden).

  python3 verktoy/figur.py kontroll <emne>
      Tegner pins, former, dekk og demp oppå hver bildefigur i emnet.
      Se på bildene og rett tallene til alt sitter der det skal.

Alt som skal sees på, havner i /tmp/ovingssider-figur/.
"""
import argparse, json, pathlib, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROT = pathlib.Path(__file__).resolve().parent.parent
UT = pathlib.Path('/tmp/ovingssider-figur')


def font(size):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'):
        if pathlib.Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def apne(sti):
    im = Image.open(sti)
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA' if 'A' in im.getbands() or im.mode == 'P' else 'RGB')
    return im


def komprimer(a):
    im = apne(a.inn)
    w0, h0 = im.size
    s = min(1.0, a.maks / max(w0, h0))
    if s < 1:
        im = im.resize((round(w0 * s), round(h0 * s)), Image.LANCZOS)
    mappe = ROT / 'emner' / a.emne / 'bilder'
    mappe.mkdir(parents=True, exist_ok=True)
    ut = mappe / a.navn
    im.save(ut, 'WEBP', quality=85, method=6)
    print(f'Lagret {ut.relative_to(ROT)} ({ut.stat().st_size // 1024} kB)')
    print(f'bredde: {im.width}, hoyde: {im.height}' + (f'  (skalert ned fra {w0} x {h0})' if s < 1 else ''))


def rutenett(a):
    im = apne(a.bilde).convert('RGB')
    W, H = im.size
    pad = max(28, W // 30)
    ny = Image.new('RGB', (W + pad, H + pad), 'white')
    ny.paste(im, (pad, pad))
    lag = Image.new('RGBA', ny.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(lag)
    f = font(max(11, pad // 2))
    for x in range(0, W + 1, a.steg):
        sterk = x % (a.steg * 2) == 0
        d.line([(pad + x, pad), (pad + x, pad + H)], fill=(220, 0, 90, 150 if sterk else 70), width=2 if sterk else 1)
        if sterk:
            d.text((pad + x + 2, 2), str(x), fill=(160, 0, 60, 255), font=f)
    for y in range(0, H + 1, a.steg):
        sterk = y % (a.steg * 2) == 0
        d.line([(pad, pad + y), (pad + W, pad + y)], fill=(0, 90, 220, 150 if sterk else 70), width=2 if sterk else 1)
        if sterk:
            d.text((2, pad + y + 2), str(y), fill=(0, 60, 160, 255), font=f)
    ny = Image.alpha_composite(ny.convert('RGBA'), lag).convert('RGB')
    UT.mkdir(exist_ok=True)
    ut = UT / (pathlib.Path(a.bilde).stem + '-rutenett.png')
    ny.save(ut)
    print(f'Lagret {ut}  (bildet er {W} x {H}. Tallene langs kantene er x øverst og y til venstre)')


def flater(a):
    import numpy as np
    from scipy import ndimage as ndi
    from scipy.spatial import ConvexHull
    im = apne(a.bilde).convert('RGB')
    W, H = im.size
    q = im.quantize(colors=a.farger, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    arr = np.array(q)
    funn = []
    for c in np.unique(arr):
        lab, n = ndi.label(arr == c)
        if not n:
            continue
        storr = ndi.sum(np.ones_like(lab), lab, index=range(1, n + 1))
        for i, sz in enumerate(storr, 1):
            if sz < a.min or sz > 0.35 * W * H:
                continue
            ys, xs = np.nonzero(lab == i)
            pts = np.c_[xs, ys]
            if len(pts) > 4000:
                pts = pts[np.random.default_rng(1).choice(len(pts), 4000, replace=False)]
            try:
                hull = pts[ConvexHull(pts).vertices]
            except Exception:
                continue
            if len(hull) > 40:
                hull = hull[np.linspace(0, len(hull) - 1, 40).astype(int)]
            x0, y0, x1, y1 = int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())
            r, g, b = pal[3 * int(c):3 * int(c) + 3]
            funn.append({'areal': int(sz), 'farge': f'#{r:02x}{g:02x}{b:02x}', 'boks': [x0, y0, x1 - x0 + 1, y1 - y0 + 1],
                         'sentrum': [round(float(xs.mean()), 1), round(float(ys.mean()), 1)],
                         'form': {'t': 'poly', 'p': ' '.join(f'{int(x)},{int(y)}' for x, y in hull)},
                         'ellipse': {'t': 'ell', 'x': round((x0 + x1) / 2, 1), 'y': round((y0 + y1) / 2, 1), 'rx': round((x1 - x0) / 2 + 2, 1), 'ry': round((y1 - y0) / 2 + 2, 1)}})
    funn.sort(key=lambda f: -f['areal'])
    funn = funn[:80]
    for k, f in enumerate(funn, 1):
        f['nr'] = k
    vis = im.convert('RGBA')
    lag = Image.new('RGBA', vis.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(lag)
    fnt = font(max(12, W // 70))
    for f in funn:
        x, y, w, h = f['boks']
        d.rectangle([x, y, x + w, y + h], outline=(255, 120, 0, 220), width=2)
        cx, cy = f['sentrum']
        d.ellipse([cx - 11, cy - 11, cx + 11, cy + 11], fill=(30, 20, 60, 220))
        d.text((cx, cy), str(f['nr']), fill='white', font=fnt, anchor='mm')
    UT.mkdir(exist_ok=True)
    stem = pathlib.Path(a.bilde).stem
    Image.alpha_composite(vis, lag).convert('RGB').save(UT / f'{stem}-flater.png')
    (UT / f'{stem}-flater.json').write_text(json.dumps(funn, ensure_ascii=False, indent=1))
    print(f'Fant {len(funn)} flater. Se {UT / (stem + "-flater.png")}')
    print(f'Former per flate står i {UT / (stem + "-flater.json")} (bruk «form» eller «ellipse» i former: [...]).')
    for f in funn[:25]:
        print(f'  {f["nr"]:>2}: farge {f["farge"]}, areal {f["areal"]}, boks {f["boks"]}')


def miniatyr(a):
    im = apne(a.bilde)
    c = im.crop((a.x, a.y, a.x + a.bredde, a.y + a.hoyde))
    s = a.str / max(c.size)
    c = c.resize((max(1, round(c.width * s)), max(1, round(c.height * s))), Image.LANCZOS)
    ut = ROT / 'emner' / a.emne / 'bilder' / a.navn
    ut.parent.mkdir(parents=True, exist_ok=True)
    c.save(ut, 'WEBP', quality=82, method=6)
    print(f'Lagret {ut.relative_to(ROT)} ({c.width} x {c.height}, {ut.stat().st_size // 1024} kB)')


def kontroll(a):
    r = subprocess.run(['node', str(ROT / 'verktoy' / 'les_emne.js'), str(ROT / 'emner' / a.emne), '--figurer'], capture_output=True, text=True)
    if r.returncode != 0 or not r.stdout.strip():
        raise SystemExit('Klarte ikke å lese emnet: ' + r.stderr)
    info = json.loads(r.stdout)
    for f in info['feil']:
        print('  FEIL:', f)
    figs = info.get('figurer') or []
    if not figs:
        print('Emnet har ingen figurer med bilde.')
        return
    UT.mkdir(exist_ok=True)
    for fig in figs:
        sti = ROT / 'emner' / a.emne / 'bilder' / fig['bilde']
        if not sti.exists():
            print(f'  Fant ikke {sti}')
            continue
        im = apne(sti).convert('RGBA')
        W, H = im.size
        if (W, H) != (fig['bredde'], fig['hoyde']):
            print(f'  FEIL {fig["id"]}: bildet er {W} x {H}, men emne.js sier {fig["bredde"]} x {fig["hoyde"]}.')
        lag = Image.new('RGBA', im.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(lag)
        fnt = font(max(12, W // 60))
        for x, y, w, h in fig['demp']:
            d.rectangle([x, y, x + w, y + h], fill=(255, 255, 255, 170))
        for x, y, w, h in fig['dekk']:
            d.rectangle([x, y, x + w, y + h], fill=(60, 90, 220, 110), outline=(30, 50, 180, 255), width=2)
            d.text((x + w / 2, y + h / 2), '?', fill='white', font=fnt, anchor='mm')
        hoppet = 0
        nr = 0
        for p in fig['deler']:
            for s in p.get('former') or []:
                col = (255, 120, 0, 255)
                if s['t'] == 'poly':
                    pts = [tuple(map(float, xy.split(','))) for xy in s['p'].split()]
                    d.polygon(pts, outline=col, fill=(255, 150, 0, 60))
                elif s['t'] == 'ell':
                    d.ellipse([s['x'] - s['rx'], s['y'] - s['ry'], s['x'] + s['rx'], s['y'] + s['ry']], outline=col, width=3, fill=None if s.get('line') else (255, 150, 0, 50))
                elif s['t'] == 'rect':
                    d.rectangle([s['x'], s['y'], s['x'] + s['w'], s['y'] + s['h']], outline=col, width=3, fill=(255, 150, 0, 50))
                elif s['t'] == 'dot':
                    d.ellipse([s['x'] - s['r'] - 2, s['y'] - s['r'] - 2, s['x'] + s['r'] + 2, s['y'] + s['r'] + 2], outline=col, width=2)
                else:
                    hoppet += 1
            if p.get('pin'):
                nr += 1
                x, y = p['pin']
                if p.get('peker'):
                    d.line([(x, y), tuple(p['peker'])], fill=(40, 30, 80, 255), width=2)
                    px, py = p['peker']
                    d.ellipse([px - 4, py - 4, px + 4, py + 4], fill=(40, 30, 80, 255))
                rr = max(12, W // 70)
                d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=(79, 47, 176, 235), outline='white', width=2)
                d.text((x, y), str(nr), fill='white', font=fnt, anchor='mm')
                d.text((x + rr + 4, y), p['navn'], fill=(79, 47, 176, 255), font=fnt, anchor='lm', stroke_width=3, stroke_fill='white')
        ut = UT / f'{a.emne}-{fig["id"]}.png'
        Image.alpha_composite(im, lag).convert('RGB').save(ut)
        print(f'Lagret {ut}' + (f'  ({hoppet} former av typen path er ikke tegnet her, sjekk dem i nettleseren)' if hoppet else ''))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = p.add_subparsers(dest='cmd', required=True)
    k = sp.add_parser('komprimer'); k.add_argument('inn'); k.add_argument('emne'); k.add_argument('--navn', default='figur.webp'); k.add_argument('--maks', type=int, default=1400); k.set_defaults(fn=komprimer)
    r = sp.add_parser('rutenett'); r.add_argument('bilde'); r.add_argument('--steg', type=int, default=50); r.set_defaults(fn=rutenett)
    f = sp.add_parser('flater'); f.add_argument('bilde'); f.add_argument('--min', type=int, default=150); f.add_argument('--farger', type=int, default=24); f.set_defaults(fn=flater)
    m = sp.add_parser('miniatyr'); m.add_argument('bilde'); m.add_argument('emne'); m.add_argument('navn')
    for n in ('x', 'y', 'bredde', 'hoyde'):
        m.add_argument(n, type=int)
    m.add_argument('--str', type=int, default=360); m.set_defaults(fn=miniatyr)
    c = sp.add_parser('kontroll'); c.add_argument('emne'); c.set_defaults(fn=kontroll)
    a = p.parse_args()
    a.fn(a)


if __name__ == '__main__':
    main()
