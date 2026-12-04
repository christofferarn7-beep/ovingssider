# Fredrick: slik lager du en ny øvingsside

Denne fila er oppskriften du skal følge når læreren sier «lag en øvingsnettside til dette» og deler stoffet. Les hele fila én gang før du begynner.

Hver prøve får sin egen side i dette repoet, med sin egen lenke:
`https://christofferarn7-beep.github.io/ovingssider/<emne>/`
Forsiden `https://christofferarn7-beep.github.io/ovingssider/` viser alle emnene.

Du lager **ikke** en ny app. Motoren (`motor/`) er ferdig og testet. Det eneste du lager, er én mappe i `emner/`, og der står innholdet i fila `emne.js`. Det er dette som gjør jobben rask.

---

## 1. Sjekkliste

1. **Les stoffet.** Finn læringsmålene, begrepslisten og eventuelle figurer. Mangler læringsmålene, spør etter dem. Det er det eneste du må spørre om.
2. **Hent repoet.** `add_repo` med owner `christofferarn7-beep`, repo `ovingssider` og access `push`, og så `git clone`.
3. **Lag mappa.** `cp -r emner/_mal emner/<emne>`. Navnet skal være kort, med små bokstaver og bindestrek, for eksempel `elektrisitet` eller `andre-verdenskrig`. Det blir en del av lenken.
4. **Skriv `emne.js`.** Følg reglene i del 2 og feltene i del 4. Se på `emner/celler-og-immunforsvar/emne.js` når du lurer på hvordan noe ser ut ferdig.
5. **Figurer.** Hvis læreren har delt en figur, følg del 5.
6. **Bygg.** `python3 verktoy/bygg.py <emne>`. Rett alle FEIL. Se på ADVARSLER.
7. **Test.** `python3 verktoy/test.py <emne>`. Den skal ende med `0 feil`. Se på skjermbildene i `/tmp/ovingssider-test/<emne>/`, i hvert fall `pc-start.png`, én av delene, `mobil-fagsamtale.png` og figurene.
8. **Publiser.** `bash verktoy/publiser.sh "Legg til <emne>"`. Avslutt meldingen med attribusjonslinjene du har fått i samtalen.
9. **Sjekk at siden er ute.** Se del 7.
10. **Svar læreren.** Gi lenken, de viktigste merknadene (for eksempel feil i lærerens materiale) og en Teams-melding til elevene (del 8). Hold svaret kort.

Bruk oppgavelisten (TaskCreate) til stegene, så læreren ser hvor langt du har kommet.

---

## 2. Regler for innholdet

Dette er de viktigste reglene. Læreren har sagt dem tydelig.

- **Bare læringsmålene.** Elevene skal øve på akkurat det de kan få på prøven, og det er bare læringsmålene. Ikke legg til ekstra stoff, ekstra ord eller vanskeligere spørsmål, selv om det hadde vært interessant.
- **Ett mål gir ett spørsmål.** Hvert læringsmål blir ett element i `mal`, i samme rekkefølge som læreren skrev dem. `tekst` er målet ordrett. `sporsmal` er det samme målet skrevet som en oppgave («Kan forklare hvordan vaksiner virker» blir «Forklar hvordan vaksiner virker.»).
- **Samme nivå som stoffet.** Skriv for elevene som skal ha prøven, vanligvis ungdomstrinnet (13–15 år). Bruk bokmål og klarspråk: korte setninger, vanlige ord og aktive verb. Fagordene fra begrepslisten skal brukes, og de forklares der.
- **Begrepslisten.** Alle ordene på listen skal være med, og ingen andre. Står ordene inne i et læringsmål («Kan forklare og bruke ord som …»), er det begrepslisten, og det målet får `begreper: true`. Står det noe i parentes, som «immunforsvar (medfødt og tillært)», kan du dele det i flere kort.
- **Lærerens figurer og ord.** Bruk figurene læreren har delt, og de samme ordene som i stoffet. Har figuren feil eller dårlig oversatte ord, skal du ikke rette i bildet. Forklar det riktige i `merknader` og `rettelse` (se del 5), og si det til læreren.
- **Bare det du er sikker på.** Ikke finn på tall, årstall, navn eller sitater. Tall og fakta om Norge i dag (helse, lover, statistikk) skal du søke opp, og så oppgi kilden med `kilde` i en tekstblokk. Er du usikker, la det være ute.
- **Stikkord.** 5–8 per mål. Korte. Det læreren ser etter når eleven svarer.
- **Eksempelsvar.** 80–150 ord, slik en flink elev ville sagt det høyt. Bruk fagordene.
- **Quiz.** 5–6 spørsmål per mål (ikke på begrepsmålet, de lages automatisk). Fire alternativer der det første er riktig, for motoren stokker dem. Feil svar skal virke troverdige, men være tydelig feil for en som kan stoffet. Forklaringen er én setning. Spør bare om det som står i målet.
- **Deler (sidene i menyen).** Lag 2–5 deler som samler målene, for eksempel én del per tema. Hver del begynner med «Mål 2 og 3.» i ingressen, så eleven ser hvilke mål den hører til.
- **Bruk standardblokkene.** Tekst, kort, trinn, tabell, figur, rekkefølge, sjekktabell og spørsmål holder nesten alltid. Lag bare egne blokker (`ekstra.js`) når læreren ber om noe som ikke finnes. Det tar lang tid og må testes for hånd.

---

## 3. Filene

```
motor/motor.js        motoren: bygger hele siden fra EMNE. Ikke endre den for ett emne.
motor/motor.css       utseendet til alle sidene
motor/font/           skriften til titlene (innebygd, så siden ikke laster noe fra nettet)
emner/_mal/emne.js    malen du kopierer
emner/<emne>/emne.js  innholdet i ett emne
emner/<emne>/bilder/  bilder til emnet (webp er best)
emner/<emne>/ekstra.js   valgfritt: egne tegninger og egne blokker (se celler-og-immunforsvar)
emner/<emne>/ekstra.css  valgfritt: utseende bare for dette emnet
verktoy/bygg.py       sjekker og bygger alt til site/
verktoy/les_emne.js   sjekken som bygg.py bruker
verktoy/test.py       klikker gjennom siden i Chrome og tar skjermbilder
verktoy/figur.py      hjelp til figurer
verktoy/publiser.sh   lagrer kildekoden på main og legger siden ut på gh-pages
site/                 det ferdige resultatet (lages av bygg.py, ligger ikke på main)
```

Hver side er én HTML-fil med alt i seg. Den sender ingenting noe sted, har ingen innlogging, og det eleven krysser av, lagres bare i nettleseren på enheten.

---

## 4. emne.js, felt for felt

`emne.js` lager én variabel som heter `EMNE`. Den må ikke bruke `document` eller `window` når den lastes. Tekst kan ha **fet skrift** med to stjerner på hver side: `'Det viktigste er **cellekjernen**.'`

### Toppnivå

| Felt | Må med? | Hva |
|---|---|---|
| `tittel` | ja | Navnet på emnet. Vises øverst og på forsiden. |
| `beskrivelse` | ja | Én setning. Vises på forsiden med alle emnene. |
| `dato` | ja | Dagens dato, `'2027-01-20'`. Nyeste emne står først på forsiden. |
| `mal` | ja | Læringsmålene. Se under. |
| `begreper`, `grupper` | hvis det er en begrepsliste | Se under. |
| `deler` | ja | Sidene i menyen. Se under. |
| `provetype` | nei | `'prove'` for skriftlig prøve. Da står det «Spørsmål» i menyen i stedet for «Fagsamtale». |
| `undertittel` | nei | Teksten under tittelen. Standard: «Øvingsside til fagsamtalen». |
| `start` | nei | `{ overskrift, ingress, snarveier }`. `snarveier: { form: 'rund' eller 'firkant', liste: [{ navn, gaa: '<del-id>', valg: { figur: '<figur-id>' }, bilde: 'mini.webp' }] }` gir bilder på startsiden som åpner en figur. |
| `fagsamtale` | nei | `{ tips: 'En ekstra setning.', tid: 120 }`. `tid` er sekunder på tidtakeren. |
| `alias` | nei | Ekstra lenkenavn: `{ hjertet: ['kroppen', { figur: 'hjerte' }] }`. Figurer får alias automatisk fra navnet. |
| `skjul` | nei | `true` skjuler emnet fra forsiden. Lenken virker fortsatt. |
| `logo` | nei | SVG-tekst til logoen øverst til venstre. |

### Et mål (`mal: [...]`)

```js
{
  kort: 'Vaksiner',                                   // 1–3 ord, brukes i quizvalget
  tekst: 'Kan forklare hvordan vaksiner virker',      // målet ordrett
  sporsmal: 'Forklar hvordan vaksiner virker.',       // målet som oppgave
  lenker: [['Vaksiner', 'vaksiner'], ['Figuren', 'cellene', { figur: 'dyr' }], ['Tabellen', 'cellene', { anker: 'sammenlikn' }]],
  stikkord: ['…', '…'],                              // 5–8
  svar: 'Et godt svar …',                            // 80–150 ord (eller en liste med avsnitt)
  fagord: ['vaksiner', 'hukommelse'],                // id-er fra begreper, vises som knapper
  quiz: [
    ['Hva inneholder en vaksine?', ['Svekkede eller drepte smittestoffer', 'Antibiotika', 'Ferdige hvite blodceller', 'Bare vitaminer'], 'Vaksinen viser immunforsvaret hvordan smittestoffet ser ut.']
  ]
}
```

- `lenker` er knappene under målet på startsiden. Andre felt er siden: `'begreper'`, `'quiz'` eller id-en til en del. Tredje felt er valgfritt: `{ figur: '<figur-id>' }` åpner en bestemt figur, og `{ anker: '<blokk-id>' }` hopper til en blokk med den id-en. Knappen til fagsamtalen lages automatisk.
- Begrepsmålet får `begreper: true` og ingen `quiz`. Quizen lager da spørsmål fra begrepslisten, og fagsamtalen trekker tilfeldige ord.

### Begreper

```js
grupper: { celler: 'Cellene', immun: 'Immunforsvaret' },
begreper: [
  { id: 'cellekjerne', ord: 'Cellekjerne', gruppe: 'celler', forklaring: 'Cellens kontrollsenter. …', eksempel: 'Cellekjernen inneholder DNA.', merk: 'Valgfri merknad.' }
]
```

`id` er små bokstaver uten mellomrom. Grupper er valgfrie, men nyttige når listen er lang.

### En del (`deler: [...]`)

```js
{ id: 'vaksiner', navn: 'Vaksiner', tittel: 'Vaksiner', ingress: 'Mål 8 og 9. …', blokker: [ … ] }
```

`id` blir lenken (`…/<emne>/#vaksiner`). Den kan ikke være `start`, `begreper`, `fagsamtale` eller `quiz`.

### Blokker

Første blokk står rett under overskriften. Hver ny blokk får sitt eget bånd, og annenhver får lilla bakgrunn. Felt alle blokker kan ha:

- `tittel` og `tekst`: overskrift og en kort tekst under.
- `id`: så et mål kan lenke hit med `{ anker: '<id>' }`.
- `fortsett: true`: blokken står i samme bånd som blokken før.
- `bakgrunn: 'tint'` eller `'vanlig'`: velg bakgrunn selv.
- `kort: true` eller `kort: 'tint'`: bare inni `kolonner`. Blokken får en ramme.

| Type | Bruk til | Viktigste felt |
|---|---|---|
| `tekst` | Forklaring, lister, kilder | `tekst: ['avsnitt', …]`, `punkter: ['…'] eller [['Tittel', 'tekst']]`, `stil: 'strek' / 'gronn' / 'merknad'`, `kilde: ['Navn', 'https://…']` |
| `kort` | Flere ting side om side | `kort: [{ tittel, tekst, merke, merkefarge, farge, nederst, ikon }]`. `piler: true` og `piltekst: ['…']` gir en kjede med piler. Farger: `rosa`, `fiolett`, `gronn`, `gul`. |
| `trinn` | Nummererte steg | `trinn: [['Tittel', 'tekst'], …]` |
| `tabell` | Sammenlikning | `kolonner: ['', 'A', 'B']`, `rader: [['Rad', 'a', 'b'], …]`. Blir lesbar på mobil av seg selv. |
| `sporsmal` | «Tenk selv, se svaret» | `liste: [['Spørsmål', 'Svar'], …]` |
| `rekkefolge` | Sett steg i riktig rekkefølge | `steg: ['først', 'så', …]` i riktig rekkefølge, minst tre |
| `sjekktabell` | Ja/nei-tabell med fasit | `kolonner: ['A', 'B']`, `rader: [['Egenskap', [1, 0], 'Forklaring når det er feil'], …]` |
| `figur` | Trykk på delene, test deg selv | `figurer: [ … ]`, se under |
| `bilde` | Bilde med nummererte punkter | `bilde` eller `svg`, `bredde`, `hoyde`, `punkter: [{ x, y, tittel, tekst }]`, `overskrift`, `merknad: { tittel, tekst }` |
| `kolonner` | To kolonner | `kolonner: [[blokk, blokk], [blokk]]` |
| `egen` | Egen blokk fra `ekstra.js` | `navn: 'flokk'`. Se `emner/celler-og-immunforsvar/ekstra.js`. |

Myke bindestreker i lange ord i smale tabellkolonner: `'Plante­celle'`.

### Figurer (`type: 'figur'`)

En figurblokk har én eller flere figurer. Flere figurer gir faner. Eleven kan trykke på delene («Utforsk») eller teste seg («Test deg»: annenhver gang «trykk på X» og «hva heter delen som er markert»).

```js
{
  id: 'hjerte', navn: 'Hjertet', bestemt: 'hjertet',       // bestemt form brukes i setninger: «Trykk på X i hjertet»
  bilde: 'hjerte.webp', bredde: 1200, hoyde: 900,          // bildets størrelse i piksler, se del 5
  alt: 'Figuren fra læreren: hjertet sett forfra',
  intro: 'Trykk på delene.',                               // står i panelet når ingenting er valgt
  mangler: 'Klaffene er ikke tegnet.',                    // valgfritt, vises som «Har ikke: …» (manglerTittel endrer teksten)
  tegn: 'Tegn hjertet med fire rom.',                     // valgfritt: lager «Tegn hjertet selv» med sjekkliste
  dekk: [[x, y, bredde, hoyde], …],                       // tekster på bildet som skjules i «Test deg»
  demp: [[x, y, bredde, hoyde], …],                       // områder som tones ned, for eksempel en annen figur på samme bilde
  fokus: 600,                                             // x-verdien som vises først når mobilen zoomer inn på brede bilder
  maksbredde: 420,                                        // valgfritt: hindrer at høye figurer blir for store på PC
  merknader: { tittel: 'Ord på figuren', ord: [['feil ord', 'riktig forklaring']], kort: [{ tittel, tekst }] },
  deler: [
    { id: 'venstre-forkammer', navn: 'Venstre forkammer', bestemt: 'venstre forkammer', forklaring: '…',
      pin: [x, y],                                        // en nummerknapp på bildet (enklest)
      former: [{ t: 'ell', x, y, rx, ry }],                // eller en flate som lyser opp (penest)
      rettelse: 'På figuren står det «…». Det riktige er …',  // valgfritt
      sammenheng: 'Hvorfor delen ser ut som den gjør.' }     // valgfritt
  ]
}
```

- Hver del trenger enten `pin` eller `former`. Med `pin` får delen en nummerknapp. `peker: [x, y]` tegner en stiplet strek fra knappen til stedet på bildet, nyttig når knappen må stå ved siden av.
- Former: `{ t: 'poly', p: 'x,y x,y …' }`, `{ t: 'ell', x, y, rx, ry }`, `{ t: 'rect', x, y, w, h }`, `{ t: 'dot', x, y, r }` og `{ t: 'path', d: '…' }`. `line: 1` gjør formen til en strek (bra for hinner og kanter).
- En figur kan også være en tegning: `svg: f => TEGN.noe(f)` fra `ekstra.js`. Da trenger hver del `data-part="<id>"` i SVG-en eller en `pin`. Se bakterien og viruset i celle-emnet.

---

## 5. Figurer fra læreren

1. **Lagre bildet** fra samtalen i emnet:
   `python3 verktoy/figur.py komprimer <bildet> <emne> --navn figur.webp`
   Den skriver `bredde` og `hoyde`. Skriv dem i figuren. Alle koordinater måles på denne fila.
2. **Finn koordinatene:**
   `python3 verktoy/figur.py rutenett emner/<emne>/bilder/figur.webp`
   Åpne bildet i `/tmp/ovingssider-figur/` med Read og les av x og y.
3. **Velg pin eller former.** Pins er raskest og virker alltid. Vil du at delene skal lyse opp, kan du hente former med
   `python3 verktoy/figur.py flater emner/<emne>/bilder/figur.webp`.
   Se på det nummererte bildet, og kopier `form` (eller `ellipse`) for flatene som hører til hver del fra JSON-fila. Ellipser og rektangler du anslår fra rutenettet, er også fint.
4. **Skjul tekstene** på bildet med `dekk`, så eleven ikke kan lese svaret i «Test deg».
5. **Sjekk plasseringen:**
   `python3 verktoy/figur.py kontroll <emne>`
   Se på bildene i `/tmp/ovingssider-figur/`. Rett tallene til hver pin, form og hver dekk sitter der den skal. Kjør igjen.
6. **Se etter feil i figuren:** skrivefeil, engelske ord og dårlige oversettelser (som «åndedrettsvern» for celleånding). Legg dem i `merknader.ord` og `rettelse`, og nevn dem for læreren. Står et ord fra begrepslisten ikke på figuren, skriv det i et kort i `merknader.kort`.
7. **Miniatyrer** til startsiden (valgfritt): `python3 verktoy/figur.py miniatyr emner/<emne>/bilder/figur.webp <emne> mini.webp x y bredde hoyde`.

Figuren blir synlig for alle på nettet. Kommer den fra en lærebok eller en nettside, si til læreren at det bør sjekkes at den kan deles.

---

## 6. Bygg og test

```
python3 verktoy/bygg.py <emne>     # sjekker og bygger. Rett alle FEIL.
python3 verktoy/test.py <emne>     # klikker gjennom alt på PC og mobil
```

`test.py` sjekker at alle sidene vises, at ingen side er for bred på mobil, at hver del i hver figur kan trykkes på, at «Test deg» gir alt riktig, at rekkefølgene og tabellene virker, at alle fagsamtalespørsmålene åpnes og at quizen gir en hel runde per mål. Den lager skjermbilder i `/tmp/ovingssider-test/<emne>/`.

Se på skjermbildene. Se etter tekst som er kuttet, figurer som er for små eller for store, og pins som står feil.

Har du endret noe i `motor/`, kjør `python3 verktoy/test.py --alle`, så du vet at de andre emnene fortsatt virker.

---

## 7. Publiser og sjekk

```
git config user.name  "Fredrick"   # hvis git spør
bash verktoy/publiser.sh "Legg til <emne>

Co-Authored-By: …"
```

Skriptet bygger alt, lagrer kildekoden på `main` og legger `site/` ut på `gh-pages`. GitHub bruker 1–2 minutter.

Sjekk at det er ute:

```
curl -s "https://api.github.com/repos/christofferarn7-beep/ovingssider/actions/runs?per_page=1" | python3 -c "import sys,json; r=json.load(sys.stdin)['workflow_runs'][0]; print(r['head_sha'][:7], r['status'], r['conclusion'])"
```

Når den sier `completed success`, kan du bruke WebFetch på `https://christofferarn7-beep.github.io/ovingssider/<emne>/?v=<commit>`. Spørsmålstegnet hindrer at du får en gammel versjon fra mellomlageret. Teksten på siden lages av JavaScript, så WebFetch ser bare tittelen. Det holder å se at tittelen er riktig.

---

## 8. Svar til læreren og Teams-melding

Svar kort, på norsk:

- Lenken til den nye siden.
- At siden bare har de N læringsmålene, og hva som er på den (én linje).
- Feil du fant i lærerens materiale, og hvordan siden forklarer dem.
- Om figuren kommer fra en lærebok eller nettside: at det bør sjekkes at den kan deles offentlig.

Lag så en melding læreren kan lime inn i Teams. Bruk meldingsverktøyet hvis du har det (det gir en kopier-knapp). Mal:

```
Hei alle sammen!

Nå kan dere øve til <fagsamtalen/prøven> om <emne> på denne nettsiden:
https://christofferarn7-beep.github.io/ovingssider/<emne>/

Nettsiden har akkurat de <N> tingene dere skal kunne, og ingenting mer.

Slik kan dere bruke den:
- Fagsamtale: Her er de <N> spørsmålene. Si svaret høyt, gjerne til en venn, og kryss av stikkordene du fikk med. Start gjerne her!
- <Del>: <én setning om hva eleven gjør der>.
- Begreper: Øv på ordene fra begrepslisten med ordkort.
- Quiz: Velg ett av de <N> målene, eller ta alle om hverandre.

Siden virker på både PC og mobil, og dere trenger ikke logge inn. Ingenting blir sendt noe sted. Det dere krysser av, lagres bare i nettleseren deres.

Si fra hvis noe ikke virker. Lykke til med øvingen!
```

---

## 9. Hvis noe går galt

- **`git push` blir nektet:** kjør `add_repo` med `access: "push"` på nytt, og prøv igjen.
- **Du får ikke tilgang til GitHub i det hele tatt:** bygg likevel, og send `site/<emne>/index.html` til læreren med SendUserFile. Si at fila kan legges ut senere.
- **Bygget sier at en del ikke finnes i SVG-en:** delen trenger `data-part="<id>"` i tegningen eller en `pin`.
- **Pins havner feil på mobil:** `bredde` og `hoyde` må være den lagrede fila sin størrelse (se `figur.py komprimer`).
- **Noe passer ikke i malen:** prøv først å løse det med blokkene som finnes. Må du endre `motor/`, hold endringen liten, skriv den inn i denne fila og kjør testen på alle emnene.
- **Læreren vil endre noe på en side som er ute:** rett i `emner/<emne>/emne.js`, bygg, test og publiser på nytt. Lenken blir den samme.
