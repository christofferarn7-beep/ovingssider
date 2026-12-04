#!/usr/bin/env python3
"""Klikker gjennom ferdig bygde emner i en ekte nettleser og tar skjermbilder.

Bruk (bygg først med verktoy/bygg.py):
  python3 verktoy/test.py <emne> [<emne> ...]
  python3 verktoy/test.py --alle

Testen åpner hver side på PC og mobil, trykker på alle delene i figurene, tar «Test deg»,
løser rekkefølge-oppgavene, åpner alle fagsamtalespørsmålene og tar en quiz per mål.
Skjermbildene havner i /tmp/ovingssider-test/<emne>/. Se på noen av dem før du publiserer.
Skriptet avslutter med feilkode hvis noe ikke virker.
"""
import asyncio, pathlib, shutil, sys
from playwright.async_api import async_playwright

ROT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROT / 'site'
UT = pathlib.Path('/tmp/ovingssider-test')
CHROME = '/usr/bin/google-chrome' if pathlib.Path('/usr/bin/google-chrome').exists() else None

STRUKTUR = '''() => {
  const E = EMNE, blokker = [];
  const walk = (list, del) => (list || []).forEach(b => {
    blokker.push({ del: del, type: b.type, figurer: (b.figurer || []).map(f => ({ id: f.id, navn: f.navn, deler: f.deler.map(p => ({ id: p.id, navn: p.navn })) })), steg: (b.steg || []).length });
    if (b.type === 'kolonner') (b.kolonner || []).forEach(c => walk([].concat(c), del));
  });
  (E.deler || []).forEach(d => walk(d.blokker, d.id));
  return { mal: E.mal.map(g => ({ begreper: !!g.begreper, stikkord: (g.stikkord || []).length, svar: !!g.svar, fagord: (g.fagord || []).length })),
           deler: (E.deler || []).map(d => d.id), terms: (E.begreper || []).map(t => t.ord), blokker: blokker };
}'''


class Test:
    def __init__(self, slug):
        self.slug, self.feil, self.notater = slug, [], []
        self.dir = UT / slug

    def ok(self, cond, msg):
        if not cond:
            self.feil.append(msg)
        return cond

    async def vis(self, pg, v):
        await pg.evaluate('v => { location.hash = v; }', v)
        await pg.wait_for_timeout(250)

    async def klikk_del(self, stage, pid):
        el = stage.locator(f'.pin[data-part="{pid}"]')
        if await el.count():
            await el.first.click()
            return
        el = stage.locator(f'.part[data-part="{pid}"] .hit')
        if not await el.count():
            el = stage.locator(f'.part[data-part="{pid}"]')
        await el.first.dispatch_event('click')

    async def figurer(self, pg, info):
        for del_id in info['deler']:
            fb = [b for b in info['blokker'] if b['del'] == del_id and b['type'] == 'figur']
            if not fb:
                continue
            await self.vis(pg, del_id)
            widgets = pg.locator(f'#v-{del_id} [data-blokk="figur"]')
            self.ok(await widgets.count() == len(fb), f'{del_id}: fant {await widgets.count()} figurblokker, ventet {len(fb)}')
            for wi, b in enumerate(fb):
                w = widgets.nth(wi)
                stage, panel = w.locator('.stage'), w.locator('.panel')
                for f in b['figurer']:
                    if len(b['figurer']) > 1:
                        await w.locator(f'[data-ftabs] button[data-f="{f["id"]}"]').click()
                    await w.locator('[data-fmode] button[data-m="utforsk"]').click()
                    for p in f['deler']:
                        await self.klikk_del(stage, p['id'])
                        h3 = (await panel.locator('h3').first.text_content() or '').strip()
                        self.ok(h3 == p['navn'], f'{del_id}/{f["id"]}: trykk på «{p["id"]}» viste «{h3}», ventet «{p["navn"]}»')
                        clr = panel.locator('[data-clear]')
                        if await clr.count():
                            await clr.click()
                    await w.locator('[data-fmode] button[data-m="test"]').click()
                    n = len(f['deler'])
                    for _ in range(n * 3):
                        if await panel.locator('[data-retest]').count():
                            break
                        q = (await panel.locator('.test-q').text_content() or '')
                        if q.startswith('Trykk på'):
                            navn = (await panel.locator('.test-q b').text_content() or '').strip()
                            pid = next((p['id'] for p in f['deler'] if p['navn'] == navn), None)
                            if not self.ok(pid, f'{del_id}/{f["id"]}: fant ikke delen «{navn}»'):
                                break
                            await self.klikk_del(stage, pid)
                        else:
                            on = stage.locator('.part.on, .pin.on')
                            if not self.ok(await on.count(), f'{del_id}/{f["id"]}: ingen del er markert i «Hva heter delen»'):
                                break
                            pid = await on.first.get_attribute('data-part')
                            await panel.locator(f'.opt[data-o="{pid}"]').click()
                        await pg.wait_for_timeout(40)
                        nxt = panel.locator('[data-next]')
                        if not self.ok(await nxt.count(), f'{del_id}/{f["id"]}: fikk ikke «Neste» etter riktig svar'):
                            break
                        await nxt.click()
                    score = (await panel.locator('.qz-score').text_content() or '') if await panel.locator('.qz-score').count() else ''
                    self.ok(score.strip() == f'{n} av {n}', f'{del_id}/{f["id"]}: «Test deg» endte med «{score}», ventet «{n} av {n}»')
                    await w.locator('[data-fmode] button[data-m="utforsk"]').click()
                self.notater.append(f'{del_id}: figurblokk {wi + 1} med {len(b["figurer"])} figur(er) virker')

    async def blokker(self, pg, info):
        for del_id in info['deler']:
            await self.vis(pg, del_id)
            v = pg.locator(f'#v-{del_id}')
            for k in range(await v.locator('[data-blokk="rekkefolge"]').count()):
                s = v.locator('[data-blokk="rekkefolge"]').nth(k)
                n = await s.locator('button[data-i]').count()
                for i in range(n):
                    await s.locator(f'button[data-i="{i}"]').click()
                await s.locator('[data-check]').click()
                t = await s.locator('.fs-score').text_content() or ''
                self.ok('Alt riktig' in t, f'{del_id}: rekkefølge {k + 1} ga «{t}»')
            for k in range(await v.locator('[data-blokk="sjekktabell"]').count()):
                s = v.locator('[data-blokk="sjekktabell"]').nth(k)
                await s.locator('[data-cfasit]').click()
                self.ok((await s.locator('[data-cres]').text_content() or '') == 'Her er fasiten.', f'{del_id}: sjekktabell {k + 1} viste ikke fasiten')
                await s.locator('[data-creset]').click()
                await s.locator('.cbtn').first.click()
                await s.locator('[data-ccheck]').click()
                self.ok('riktige' in (await s.locator('[data-cres]').text_content() or ''), f'{del_id}: sjekktabell {k + 1} sjekket ikke svarene')
            for k in range(await v.locator('[data-blokk="egen"]').count()):
                s = v.locator('[data-blokk="egen"]').nth(k)
                t = await s.inner_html()
                self.ok(len(t) > 20 and 'Noe gikk galt' not in t and 'Mangler blokken' not in t, f'{del_id}: egen blokk {k + 1} ble ikke laget')

    async def start(self, pg, info):
        await self.vis(pg, 'start')
        n = len(info['mal'])
        self.ok(await pg.locator('#goals li').count() == n, f'start: viser {await pg.locator("#goals li").count()} mål, ventet {n}')
        for i in range(n):
            await self.vis(pg, 'start')
            knapper = pg.locator(f'#goals li:nth-child({i + 1}) .goal-links button')
            for j in range(await knapper.count()):
                await self.vis(pg, 'start')
                b = pg.locator(f'#goals li:nth-child({i + 1}) .goal-links button').nth(j)
                mal = await b.get_attribute('data-go')
                await b.click()
                await pg.wait_for_timeout(200)
                self.ok(await pg.locator(f'#v-{mal}').is_visible(), f'start: lenke {j + 1} på mål {i + 1} åpnet ikke «{mal}»')
        await self.vis(pg, 'start')
        await pg.locator('#goals li:first-child .rate button[data-v="2"]').click()
        self.ok('1 av' in (await pg.locator('#stats').text_content() or ''), 'start: vurderingen av mål 1 ble ikke telt med')
        await pg.locator('#goals li:first-child .rate button[data-v="2"]').click()

    async def begreper(self, pg, info):
        if not info['terms']:
            return
        await self.vis(pg, 'begreper')
        await pg.click('#fc')
        await pg.wait_for_timeout(600)
        self.ok('flip' in (await pg.get_attribute('#fc', 'class') or ''), 'begreper: kortet snudde seg ikke')
        await pg.click('#tkan')
        self.ok('Kort 2 av' in (await pg.text_content('#tcount') or ''), 'begreper: «Kunne det» gikk ikke videre til neste kort')
        await pg.click('#tdir button[data-d="forkl"]')
        await pg.click('#tmode button[data-m="liste"]')
        await pg.fill('#tsearch', info['terms'][0])
        self.ok(await pg.locator('#tlist .titem').count() >= 1, 'begreper: søket fant ikke ordet')
        await pg.click('#tmode button[data-m="kort"]')

    async def fagsamtale(self, pg, info):
        await self.vis(pg, 'fagsamtale')
        for i, g in enumerate(info['mal']):
            await pg.click(f'#fsall [data-fsq="{i}"]')
            self.ok(len((await pg.text_content('#fscard .fs-q') or '').strip()) > 5, f'fagsamtale: spørsmål {i + 1} mangler tekst')
            if g['begreper']:
                await pg.click('#fscard [data-tshow]')
                await pg.click('#fscard [data-tnew]')
                self.ok(await pg.locator('#fscard .drill').count() == 1, 'fagsamtale: ordtreningen mangler')
            if g['stikkord']:
                await pg.click('#fscard [data-points]')
                await pg.locator('#fscard input[data-pk]').first.check()
                self.ok(f'1 av {g["stikkord"]}' in (await pg.text_content('#fscard .fs-score') or ''), f'fagsamtale: stikkord på spørsmål {i + 1} telles ikke')
            if g['svar']:
                await pg.click('#fscard [data-answer]')
            if g['fagord']:
                await pg.locator('#fscard [data-term]').first.click()
            await pg.click('#fscard [data-fsrate] button[data-v="2"]')
        self.ok(await pg.locator('#fsall .dot.kan').count() == len(info['mal']), 'fagsamtale: «Kan det» ble ikke lagret på alle spørsmålene')
        await pg.click('#fsdraw')

    async def quiz(self, pg, info):
        await self.vis(pg, 'quiz')
        verdier = await pg.eval_on_selector_all('#qzgoal option', 'os => os.map(o => o.value)')
        for v in verdier:
            await pg.select_option('#qzgoal', v)
            runder = 0
            while await pg.locator('#qz .opt').count() and runder < 15:
                await pg.locator('#qz .opt').first.click()
                await pg.click('#qz [data-next]')
                runder += 1
            score = await pg.text_content('#qz .qz-score') if await pg.locator('#qz .qz-score').count() else None
            self.ok(score and runder > 0, f'quiz: valget «{v}» ga ingen runde')
        self.notater.append(f'quiz: {len(verdier)} valg, alle ga en hel runde')

    async def kjor(self, pw):
        if self.dir.exists():
            shutil.rmtree(self.dir)
        self.dir.mkdir(parents=True)
        fil = SITE / self.slug / 'index.html'
        if not fil.exists():
            self.feil.append(f'Fant ikke {fil}. Kjør verktoy/bygg.py først.')
            return
        url = fil.as_uri()
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']) if CHROME else await pw.chromium.launch()
        ctx = await b.new_context(viewport={'width': 1280, 'height': 900})
        pg = await ctx.new_page()
        pg.on('console', lambda m: self.feil.append('konsoll: ' + m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: self.feil.append('sidefeil: ' + str(e)))
        await pg.goto(url)
        await pg.wait_for_timeout(300)
        info = await pg.evaluate(STRUKTUR)
        views = ['start'] + (['begreper'] if info['terms'] else []) + info['deler'] + ['fagsamtale', 'quiz']
        for v in views:
            await self.vis(pg, v)
            self.ok(await pg.locator(f'#v-{v}').is_visible(), f'{v}: siden vises ikke')
            bredde = await pg.evaluate('document.documentElement.scrollWidth')
            self.ok(bredde <= 1281, f'{v}: siden er bredere enn skjermen på PC ({bredde} px)')
            h = await pg.evaluate('document.documentElement.scrollHeight')
            await pg.screenshot(path=str(self.dir / f'pc-{v}.png'), clip={'x': 0, 'y': 0, 'width': 1280, 'height': min(h, 2600)}, full_page=True)
        await self.start(pg, info)
        await self.begreper(pg, info)
        await self.figurer(pg, info)
        await self.blokker(pg, info)
        await self.fagsamtale(pg, info)
        await self.quiz(pg, info)
        await ctx.close()
        for skjema in ('light', 'dark'):
            ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, color_scheme=skjema)
            pg = await ctx.new_page()
            pg.on('pageerror', lambda e: self.feil.append('sidefeil (mobil): ' + str(e)))
            await pg.goto(url)
            await pg.wait_for_timeout(300)
            for v in views:
                await self.vis(pg, v)
                bredde = await pg.evaluate('document.documentElement.scrollWidth')
                self.ok(bredde <= 391, f'{v}: siden er bredere enn mobilskjermen ({bredde} px)')
                navn = f'mobil-{v}.png' if skjema == 'light' else f'mobil-mork-{v}.png'
                if skjema == 'light' or v in ('start', views[2] if len(views) > 2 else 'start'):
                    await pg.screenshot(path=str(self.dir / navn), full_page=False)
            await ctx.close()
        await b.close()


async def main():
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    if args == ['--alle']:
        args = sorted(p.name for p in SITE.iterdir() if p.is_dir())
    alle_feil = 0
    async with async_playwright() as pw:
        for slug in args:
            t = Test(slug)
            await t.kjor(pw)
            print(f'== {slug} ==')
            for n in t.notater:
                print('  ok:', n)
            for f in t.feil:
                print('  FEIL:', f)
            print(f'  {len(t.feil)} feil. Skjermbilder: {t.dir}/')
            alle_feil += len(t.feil)
    if alle_feil:
        raise SystemExit(1)


if __name__ == '__main__':
    asyncio.run(main())
