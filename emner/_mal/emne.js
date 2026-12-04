/* MAL FOR ET NYTT EMNE
   1. Kopier hele mappa: cp -r emner/_mal emner/<emne-navn>   (små bokstaver og bindestrek, f.eks. elektrisitet)
   2. Fyll inn alt som står «FYLL INN». Bygget stopper så lenge noe av det står igjen.
   3. Slett eksempelblokkene du ikke trenger.
   Regel nr. 1: Bare det som står i læringsmålene. Ikke gjør det vanskeligere enn det elevene har fått.
   Alle feltene er forklart i FREDRICK.md. */
const EMNE = {
  tittel: 'FYLL INN: navnet på emnet, f.eks. Elektrisitet',
  beskrivelse: 'FYLL INN: én setning om hva emnet handler om. Vises på forsiden med alle øvingssidene.',
  dato: 'FYLL INN: dagens dato som ÅÅÅÅ-MM-DD',
  // provetype: 'prove',   // bruk dette hvis det er en skriftlig prøve og ikke en fagsamtale

  start: {
    ingress: 'FYLL INN: Her øver du på de N tingene du skal kunne. Øv på begrepene, tren på å svare høyt og ta en quiz.'
  },
  // fagsamtale: { tips: 'Tegn mens du forklarer når det passer.' },

  /* Ett element per læringsmål, i samme rekkefølge som læreren skrev dem. */
  mal: [
    {
      kort: 'Begreper',
      tekst: 'FYLL INN: læringsmålet om begrepene, ordrett',
      sporsmal: 'Forklar og bruk ordene på begrepslisten.',
      begreper: true,
      stikkord: ['Si hva ordet betyr, med dine egne ord', 'Gi et eksempel', 'Bruk ordet i en setning', 'Koble ordet til andre ord på listen'],
      svar: 'FYLL INN: eksempel på hvordan et av ordene kan forklares, 2–4 setninger.'
    },
    {
      kort: 'FYLL INN: 1–3 ord',
      tekst: 'FYLL INN: læringsmålet ordrett slik læreren skrev det',
      sporsmal: 'FYLL INN: målet skrevet som en oppgave, f.eks. «Forklar hvordan …»',
      lenker: [['FYLL INN: knappetekst', 'tema']],
      stikkord: ['FYLL INN: det læreren ser etter', 'FYLL INN', 'FYLL INN', 'FYLL INN', 'FYLL INN'],
      svar: 'FYLL INN: et godt muntlig svar på 80–150 ord, på samme nivå som materialet.',
      fagord: ['eksempel'],
      quiz: [
        ['FYLL INN: spørsmål?', ['Riktig svar', 'Feil svar', 'Feil svar', 'Feil svar'], 'FYLL INN: én setning som forklarer svaret.']
      ]
    }
  ],

  /* Ordene på begrepslisten. Alle ordene skal være med, og ingen andre. */
  grupper: { tema: 'FYLL INN: navn på gruppen' },
  begreper: [
    { id: 'eksempel', ord: 'FYLL INN', gruppe: 'tema', forklaring: 'FYLL INN: 1–3 korte setninger.', eksempel: 'FYLL INN: en setning der ordet er brukt.' }
  ],

  /* Sidene i menyen mellom «Begreper» og «Fagsamtale». Vanligvis 2–5 deler. */
  deler: [
    {
      id: 'tema', navn: 'FYLL INN: menynavn', tittel: 'FYLL INN: overskrift',
      ingress: 'Mål 2. FYLL INN: én eller to setninger om hva denne delen handler om.',
      blokker: [
        { type: 'tekst', tittel: 'FYLL INN', tekst: ['FYLL INN: et kort avsnitt.'], punkter: ['FYLL INN', 'FYLL INN'] },
        { type: 'rekkefolge', tittel: 'Øv: Sett i riktig rekkefølge', tekst: 'FYLL INN: hva rekkefølgen viser.', steg: ['FYLL INN: steg 1', 'FYLL INN: steg 2', 'FYLL INN: steg 3'] }
      ]
    }
  ]
};
