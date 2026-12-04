#!/usr/bin/env python3
"""Bygger øvingssidene til mappa site/.

Bruk:
  python3 verktoy/bygg.py              bygg alle emnene og forsiden
  python3 verktoy/bygg.py <emne> ...   bygg bare disse emnene (forsiden bygges alltid)

Hvert emne blir én fil: site/<emne>/index.html. Den har alt i seg (skrift, bilder og kode),
så den virker uten internett og sender ingenting noe sted.
Bygget stopper hvis et emne har feil. Advarsler skrives ut, men stopper ikke bygget.
"""
import base64, html, json, pathlib, shutil, subprocess, sys

ROT = pathlib.Path(__file__).resolve().parent.parent
MOTOR, EMNER, SITE = ROT / 'motor', ROT / 'emner', ROT / 'site'
MIME = {'.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml'}
FAVICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='18' fill='%23ffd3e0' stroke='%233a2393' stroke-width='2'/%3E"
           "%3Cpath d='M11 12.5h16a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-8l-5.5 4.5v-4.5H11a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3z' fill='%237b5cd6'/%3E%3C/svg%3E")
LOGO = ('<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5" fill="#ffd3e0" stroke="#ffffff" stroke-width="2"/>'
        '<path d="M11 12.5h16a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-8l-5.5 4.5v-4.5H11a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3z" fill="#7b5cd6"/>'
        '<path d="M14.5 19l3 3 6-6" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def alle_emner():
    return sorted(p.name for p in EMNER.iterdir() if p.is_dir() and not p.name.startswith(('_', '.')))


def les(slug):
    r = subprocess.run(['node', str(ROT / 'verktoy' / 'les_emne.js'), str(EMNER / slug)], capture_output=True, text=True)
    if r.returncode != 0 or not r.stdout.strip():
        return {'slug': slug, 'meta': {}, 'feil': ['Klarte ikke å lese emnet: ' + (r.stderr.strip() or 'ukjent feil')], 'advarsler': [], 'bilder': []}
    return json.loads(r.stdout)


def js_trygg(s):
    return s.replace('</script', '<\\/script').replace('<!--', '<\\!--')


def css():
    font = base64.b64encode((MOTOR / 'font' / 'fira-sans-extrabold.woff').read_bytes()).decode()
    return (MOTOR / 'motor.css').read_text().replace('__FONT__', font)


def data_url(fil):
    mime = MIME.get(fil.suffix.lower())
    if not mime:
        raise SystemExit(f'Ukjent bildetype: {fil.name}. Bruk webp, png, jpg, gif eller svg.')
    return f'data:{mime};base64,' + base64.b64encode(fil.read_bytes()).decode()


def bygg_emne(info, felles_css):
    slug, meta = info['slug'], info['meta']
    mappe = EMNER / slug
    bilder = {navn: data_url(mappe / 'bilder' / navn) for navn in info['bilder']}
    ekstra_css = (mappe / 'ekstra.css').read_text() if (mappe / 'ekstra.css').exists() else ''
    ekstra_js = (mappe / 'ekstra.js').read_text() if (mappe / 'ekstra.js').exists() else ''
    emne_js = (mappe / 'emne.js').read_text()
    side = f'''<!DOCTYPE html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(meta.get('tittel') or slug)}</title>
<meta name="theme-color" content="#3a2393">
<meta name="description" content="{html.escape(meta.get('beskrivelse') or '')}">
<link rel="icon" href="{FAVICON}">
<style>
{felles_css}
{ekstra_css}
</style>
</head>
<body>
<div id="app"><noscript>Denne siden trenger JavaScript.</noscript></div>
<script>var BILDER = {json.dumps(bilder)}; var EKSTRA = {{}};</script>
<script>
{js_trygg(ekstra_js)}
</script>
<script>
{js_trygg(emne_js)}
EMNE.slug = {json.dumps(slug)};
</script>
<script>
{js_trygg((MOTOR / 'motor.js').read_text())}
</script>
</body>
</html>
'''
    ut = SITE / slug / 'index.html'
    ut.parent.mkdir(parents=True, exist_ok=True)
    ut.write_text(side)
    return ut.stat().st_size


def bygg_forside(infos, felles_css):
    synlige = [i for i in infos if not i['meta'].get('skjul')]
    synlige.sort(key=lambda i: (i['meta'].get('dato') or '', i['meta'].get('tittel') or ''), reverse=True)
    kort = ''.join(
        f'<li><a href="{html.escape(i["slug"])}/"><h3>{html.escape(i["meta"].get("tittel") or i["slug"])}</h3>'
        f'<p>{html.escape(i["meta"].get("beskrivelse") or "")}</p><span class="gaa">Åpne øvingssiden →</span></a></li>'
        for i in synlige)
    side = f'''<!DOCTYPE html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Øvingssider</title>
<meta name="theme-color" content="#3a2393">
<meta name="description" content="Øvingssider til prøver og fagsamtaler.">
<link rel="icon" href="{FAVICON}">
<style>
{felles_css}
</style>
</head>
<body>
<header class="top"><div class="wrap brand">{LOGO}<div><p class="brand-name">Øvingssider</p><p class="brand-sub">Øv til prøver og fagsamtaler</p></div></div></header>
<main>
<div class="band pink"><div class="wrap"><h1>Hva skal du øve på?</h1><p class="lead">Velg emnet. Du trenger ikke logge inn.</p></div></div>
<div class="band"><div class="wrap"><ul class="emner">{kort or '<li class="empty">Her kommer det øvingssider.</li>'}</ul></div></div>
</main>
<footer><div class="wrap"><p>Ingen innlogging, og sidene sender ingenting noe sted. Det du krysser av, lagres bare i nettleseren på denne enheten.</p></div></footer>
</body>
</html>
'''
    (SITE / 'index.html').write_text(side)
    (SITE / '.nojekyll').write_text('')


def main():
    valgt = sys.argv[1:]
    alle = alle_emner()
    ukjent = [s for s in valgt if s not in alle]
    if ukjent:
        raise SystemExit('Fant ikke emnet: ' + ', '.join(ukjent) + '. Emnene er: ' + ', '.join(alle))
    infos = [les(s) for s in alle]
    stopp = False
    for i in infos:
        if valgt and i['slug'] not in valgt:
            continue
        for a in i['advarsler']:
            print(f'  ADVARSEL {i["slug"]}: {a}')
        for f in i['feil']:
            print(f'  FEIL {i["slug"]}: {f}')
            stopp = True
    if stopp:
        raise SystemExit('Bygget stoppet. Rett feilene over og prøv igjen.')
    SITE.mkdir(exist_ok=True)
    felles = css()
    for i in infos:
        if valgt and i['slug'] not in valgt:
            if not (SITE / i['slug'] / 'index.html').exists():
                bygg_emne(i, felles)
            continue
        storrelse = bygg_emne(i, felles)
        m = i['meta']
        print(f'Bygget site/{i["slug"]}/index.html ({storrelse // 1024} kB): {m.get("mal")} mål, {m.get("begreper")} begreper')
        if storrelse > 3 * 1024 * 1024:
            print(f'  ADVARSEL {i["slug"]}: siden er over 3 MB. Gjør bildene mindre med verktoy/figur.py komprimer.')
    for gammel in (p for p in SITE.iterdir() if p.is_dir() and p.name not in alle):
        shutil.rmtree(gammel)
    bygg_forside(infos, felles)
    print('Bygget site/index.html (forsiden med alle emnene)')


if __name__ == '__main__':
    main()
