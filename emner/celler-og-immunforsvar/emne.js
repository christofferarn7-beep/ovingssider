/* Celler og immunforsvar.
   Dette er det ferdige eksempelet. Når du lager et nytt emne, kopier heller emner/_mal/emne.js.
   Alle feltene er forklart i FREDRICK.md. */

/* Figuren fra læreren brukes to ganger: én gang for dyrecellen og én gang for plantecellen.
   dekk = tekstboksene som skjules når eleven tester seg. demp = den andre cellen, som tones ned. */
const LAERERFIGUR = {
  bilde: "figur.webp",
  bredde: 1112,
  hoyde: 621,
  alt: "Figuren fra læreren: en plantecelle og en dyrecelle med forklaringer til delene",
  dekk: [
    [437, 7, 248, 70],
    [437, 84, 248, 70],
    [437, 162, 248, 69],
    [437, 238, 248, 70],
    [437, 316, 248, 69],
    [437, 392, 248, 70],
    [437, 469, 248, 71],
    [437, 546, 248, 70]
  ],
  merknader: {
    tittel: "Noen ord på figuren er oversatt fra engelsk",
    ord: [
      ["åndedrettsvern", "celleånding. Mitokondriene er der celleåndingen skjer."],
      ["Vacuole", "vakuole"],
      ["cellesap", "cellesaft"],
      ["turgid", "stiv og spenstig"],
      ["plassering avfotosyntese", "stedet der fotosyntesen skjer"],
      ["Animal Cell", "dyrecelle"]
    ],
    kort: [
      { tittel: "Ikke tegnet på figuren", tekst: "Golgi-apparatet står på begrepslisten, men er ikke tegnet på figuren. Det pakker og sender proteiner. DNA-et ligger inni cellekjernen." }
    ]
  }
};

const EMNE = {
  tittel: "Celler og immunforsvar",
  beskrivelse: "Celler, bakterier og virus, immunforsvaret, vaksiner og antibiotika.",
  dato: "2026-12-01",
  lagring: "celler-immunforsvar.v2",
  logo: "<svg class=\"logo\" viewBox=\"0 0 40 40\" aria-hidden=\"true\"><circle cx=\"20\" cy=\"20\" r=\"17.5\" fill=\"#ffd3e0\" stroke=\"#ffffff\" stroke-width=\"2\"/><circle cx=\"16.5\" cy=\"18\" r=\"7.5\" fill=\"#7b5cd6\"/><circle cx=\"18.5\" cy=\"16.5\" r=\"2.2\" fill=\"#c9b9f5\"/><rect x=\"23\" y=\"23\" width=\"10\" height=\"5\" rx=\"2.5\" fill=\"#f29a68\" transform=\"rotate(28 28 25.5)\"/><circle cx=\"27\" cy=\"12\" r=\"1.6\" fill=\"#5a2d82\"/><circle cx=\"11\" cy=\"28\" r=\"1.6\" fill=\"#5a2d82\"/><circle cx=\"21\" cy=\"30\" r=\"1.6\" fill=\"#5a2d82\"/></svg>",
  start: {
    ingress: "Her øver du på de 10 tingene du skal kunne. Utforsk figuren, øv på begrepene og tren på å svare høyt.",
    snarveier: {
      form: "rund",
      liste: [
        { navn: "Dyrecelle", gaa: "cellene", valg: { figur: "dyr" }, bilde: "dyr-mini.webp" },
        { navn: "Plantecelle", gaa: "cellene", valg: { figur: "plante" }, bilde: "plante-mini.webp" },
        { navn: "Bakterie", gaa: "cellene", valg: { figur: "bakterie" }, svg: () => TEGN.mini('bakterie') },
        { navn: "Virus", gaa: "cellene", valg: { figur: "virus" }, svg: () => TEGN.mini('virus') }
      ]
    }
  },
  fagsamtale: { tips: "Tegn mens du forklarer når det handler om celler." },
  mal: [
    {
      kort: "Begreper",
      tekst: "Kan forklare og bruke naturfaglige ord og uttrykk",
      sporsmal: "Forklar og bruk de naturfaglige ordene og uttrykkene på begrepslisten.",
      lenker: [["Begrepskort", "begreper"]],
      stikkord: [
        "Si hva ordet betyr, med dine egne ord",
        "Gi et eksempel",
        "Bruk ordet i en setning",
        "Koble ordet til andre ord på listen"
      ],
      svar: "Eksempel på hvordan du kan forklare et ord: «Flokkimmunitet betyr at så mange er immune at smitten ikke klarer å spre seg. Da er også de som ikke kan vaksineres beskyttet, for eksempel nyfødte. Flokkimmunitet får vi når nesten alle er vaksinert, for eksempel gjennom barnevaksinasjonsprogrammet.»",
      begreper: true
    },
    {
      kort: "Dyrecellen",
      tekst: "Kan tegne og beskrive hvordan dyrecellen er bygget opp",
      sporsmal: "Tegn og beskriv hvordan dyrecellen er bygget opp.",
      lenker: [["Figuren", "cellene", { figur: "dyr" }]],
      stikkord: [
        "Cellemembran: tynn hinne som styrer hva som går inn og ut",
        "Cytoplasma: cellevæsken, der de fleste aktivitetene skjer",
        "Cellekjerne: inneholder DNA og styrer cellen",
        "Mitokondrier: celleånding, lager energi",
        "Ribosomer: lager proteiner",
        "Golgi-apparat: pakker og sender proteiner",
        "Ingen cellevegg, ingen kloroplaster og ingen stor vakuole"
      ],
      svar: "Dyrecellen er rund og har en cellemembran rundt seg. Cellemembranen er en tynn hinne som styrer hva som går inn og ut av cellen. Inni er cellen fylt med cellevæske, og cellevæsken og det som ligger i den, kalles cytoplasma. Der skjer de fleste av cellens aktiviteter. Cellekjernen inneholder DNA og styrer cellens funksjoner. I mitokondriene skjer celleåndingen, der glukose og oksygen blir til energi. Ribosomene lager proteiner, og Golgi-apparatet pakker proteinene og sender dem dit de skal. Dyrecellen har ingen cellevegg, ingen kloroplaster og ingen stor vakuole.",
      fagord: [
        "dyrecelle",
        "cellemembran",
        "cytoplasma",
        "cellevaeske",
        "cellekjerne",
        "dna",
        "mitokondrier",
        "ribosomer",
        "golgi"
      ],
      quiz: [
        ["Hvilken del styrer hva som går inn og ut av cellen?", ["Cellemembranen", "Cellekjernen", "Ribosomene", "Mitokondriene"], "Cellemembranen er en tynn hinne rundt hele cellen."],
        ["Hva skjer i mitokondriene?", ["Celleånding, som gir cellen energi", "Fotosyntese", "Proteiner lages", "Vann lagres"], "I mitokondriene blir glukose og oksygen til energi."],
        ["Hvor ligger DNA-et i en dyrecelle?", ["I cellekjernen", "I cellemembranen", "I ribosomene", "I vakuolen"], "Cellekjernen inneholder DNA og styrer cellen."],
        ["Hva lages i ribosomene?", ["Proteiner", "Glukose", "Oksygen", "Cellulose"], "Ribosomene lager proteiner etter oppskriften i DNA-et."],
        ["Hva er cytoplasma?", ["Cellevæsken og det som ligger i den, unntatt cellekjernen", "Hinnen rundt cellen", "Bare cellekjernen", "Det stive laget rundt cellen"], "I cytoplasmaet skjer de fleste av cellens aktiviteter."],
        ["Hvilken del styrer cellens funksjoner?", ["Cellekjernen", "Cytoplasmaet", "Ribosomene", "Cellemembranen"], "Cellekjernen er cellens kontrollsenter."]
      ]
    },
    {
      kort: "Plantecellen",
      tekst: "Kan tegne og beskrive hvordan plantecellen er bygget opp",
      sporsmal: "Tegn og beskriv hvordan plantecellen er bygget opp.",
      lenker: [["Figuren", "cellene", { figur: "plante" }]],
      stikkord: [
        "Cellevegg av cellulose: støtte, styrker cellen",
        "Cellemembran rett innenfor celleveggen",
        "Stor vakuole med cellesaft: gjør cellen stiv og spenstig",
        "Kloroplaster med klorofyll: fotosyntese",
        "Cellekjerne med DNA",
        "Mitokondrier: celleånding",
        "Ribosomer og cytoplasma"
      ],
      svar: "Plantecellen er kantete, fordi den har en stiv cellevegg av cellulose ytterst. Celleveggen gir støtte og styrker cellen. Rett innenfor ligger cellemembranen, som styrer hva som går inn og ut. Midt i cellen er en stor vakuole fylt med cellesaft. Den presser mot celleveggen, så cellen blir stiv og spenstig. Kloroplastene inneholder klorofyll, og der skjer fotosyntesen, der planten lager glukose og oksygen ved hjelp av lys. I tillegg har plantecellen det samme som en dyrecelle: cellekjerne med DNA, cytoplasma, mitokondrier og ribosomer.",
      fagord: [
        "plantecelle",
        "cellevegg",
        "cellemembran",
        "vakuole",
        "kloroplast",
        "cellekjerne",
        "dna",
        "mitokondrier",
        "ribosomer",
        "cytoplasma",
        "golgi"
      ],
      quiz: [
        ["Hva er celleveggen laget av?", ["Cellulose", "Protein", "Fett", "Klorofyll"], "Celleveggen er laget av cellulose og styrker cellen."],
        ["Hva skjer i kloroplastene?", ["Fotosyntese", "Celleånding", "Proteiner lages", "Vann lagres"], "I kloroplastene lager planten glukose og oksygen ved hjelp av lys."],
        ["Hva er vakuolen i plantecellen fylt med?", ["Cellesaft", "Klorofyll", "Cellulose", "Luft"], "Vakuolen er fylt med cellesaft og presser mot celleveggen."],
        ["Hva gjør celleveggen?", ["Gir støtte og styrker cellen", "Lager energi", "Styrer cellen", "Lager proteiner"], "Celleveggen gjør at plantecellen holder formen."],
        ["Hvor ligger cellemembranen i en plantecelle?", ["Rett innenfor celleveggen", "Utenpå celleveggen", "Inni cellekjernen", "Inni vakuolen"], "Celleveggen er ytterst, og cellemembranen ligger rett innenfor."],
        ["Hvilket grønt stoff i kloroplastene fanger lyset?", ["Klorofyll", "Cellulose", "Glukose", "DNA"], "Klorofyll gjør kloroplastene og bladene grønne."]
      ]
    },
    {
      kort: "Bakterier og virus",
      tekst: "Kan tegne og beskrive hvordan bakterier og virus er bygget opp",
      sporsmal: "Tegn og beskriv hvordan bakterier og virus er bygget opp.",
      lenker: [["Bakterien", "cellene", { figur: "bakterie" }], ["Viruset", "cellene", { figur: "virus" }]],
      stikkord: [
        "Bakterie: encellet, ingen cellekjerne",
        "Bakterie: DNA ligger fritt i cytoplasmaet",
        "Bakterie: cellevegg, cellemembran, cytoplasma og ribosomer",
        "Bakterier formerer seg ved å dele seg i to",
        "Virus: arvestoff inni en kappe av protein",
        "Virus er ikke en celle og er mye mindre enn en bakterie",
        "Virus kan bare formere seg inne i levende celler"
      ],
      svar: "En bakterie er en encellet organisme uten cellekjerne. DNA-et ligger fritt i cytoplasmaet. Ytterst har bakterien en cellevegg, og innenfor den en cellemembran. Inni er det cytoplasma og ribosomer. Bakterier formerer seg ved å dele seg i to. Et virus er mye mindre enn en bakterie, og det er ikke en celle. Det består bare av arvestoff, DNA eller RNA, inni en kappe av protein. Viruset kan ikke formere seg selv, men må inn i en levende celle og bruke den til å lage nye virus.",
      fagord: ["bakterie", "virus", "cellevegg", "cellemembran", "cytoplasma", "dna", "ribosomer"],
      quiz: [
        ["Hva mangler en bakterie som en dyrecelle har?", ["Cellekjerne", "Cellemembran", "Ribosomer", "DNA"], "Bakterier har DNA, men det ligger fritt i cytoplasmaet. De har ingen cellekjerne."],
        ["Hvor ligger DNA-et i en bakterie?", ["Fritt i cytoplasmaet", "I cellekjernen", "I celleveggen", "Utenpå cellen"], "Bakterier har ingen cellekjerne."],
        ["Hva består et virus av?", ["Arvestoff inni en kappe av protein", "En celle med cellekjerne", "Cellevegg, cytoplasma og ribosomer", "Mitokondrier og kloroplaster"], "Et virus er ikke en celle. Det er arvestoff i en proteinkappe."],
        ["Hvordan formerer bakterier seg?", ["De deler seg i to", "Bare inne i levende celler", "Ved fotosyntese", "De legger egg"], "Bakterier deler seg i to."],
        ["Hvordan formerer et virus seg?", ["Det må inn i en levende celle og bruke den", "Det deler seg i to", "Ved fotosyntese", "Det vokser og blir til en bakterie"], "Viruset kan ikke formere seg selv. Det bruker cellen til å lage nye virus."]
      ]
    },
    {
      kort: "Sammenlikne cellene",
      tekst: "Kan sammenlikne de ulike cellene og sammenhenger mellom oppbygning og funksjon",
      sporsmal: "Sammenlikn de ulike cellene, og forklar sammenhenger mellom oppbygning og funksjon.",
      lenker: [["Sammenlikn cellene", "cellene", { anker: "sammenlikn" }]],
      stikkord: [
        "Likt for dyrecelle og plantecelle: cellemembran, cytoplasma, cellekjerne, mitokondrier, ribosomer",
        "Bare plantecellen: cellevegg, kloroplaster og stor vakuole",
        "Bakterien har ingen cellekjerne",
        "Viruset er ikke en celle",
        "Cellevegg gir støtte, fordi planter ikke har skjelett",
        "Kloroplaster: planten lager sin egen næring",
        "Muskelceller har mange mitokondrier fordi de trenger mye energi"
      ],
      svar: "Dyreceller og planteceller har mye likt: cellemembran, cytoplasma, cellekjerne med DNA, mitokondrier og ribosomer. Plantecellen har i tillegg cellevegg, kloroplaster og en stor vakuole. Bakterien har cellevegg, men ingen cellekjerne, og viruset er ikke en celle i det hele tatt. Oppbygningen henger sammen med hva cellen gjør. Planter har ikke skjelett, så celleveggen og vakuolen gjør at planten står oppreist. Med kloroplastene kan planten lage sin egen næring, mens dyr må spise. Muskelceller har mange mitokondrier fordi de trenger mye energi.",
      fagord: [
        "dyrecelle",
        "plantecelle",
        "bakterie",
        "virus",
        "cellevegg",
        "kloroplast",
        "vakuole",
        "mitokondrier",
        "cellekjerne"
      ],
      quiz: [
        ["Hva har planteceller som dyreceller ikke har?", ["Cellevegg, kloroplaster og stor vakuole", "Cellekjerne og mitokondrier", "Cellemembran og ribosomer", "Ingenting"], "Dyreceller og planteceller har mye likt, men bare planteceller har cellevegg, kloroplaster og stor vakuole."],
        ["Hva har BÅDE dyreceller og planteceller?", ["Mitokondrier", "Cellevegg", "Kloroplaster", "Stor vakuole"], "Begge trenger energi fra celleåndingen."],
        ["Hvilken av disse er IKKE en celle?", ["Et virus", "En bakterie", "En dyrecelle", "En plantecelle"], "Virus er ikke celler."],
        ["Hvilken av disse er minst?", ["Et virus", "En bakterie", "En dyrecelle", "En plantecelle"], "Virus er mye mindre enn bakterier, og bakterier er mye mindre enn dyreceller og planteceller."],
        ["Hvorfor har planter cellevegg?", ["Planter har ikke skjelett, og celleveggen gir støtte", "For å lage energi", "For å fange lys", "For å lage proteiner"], "Celleveggene holder planten oppreist."],
        ["Hvorfor har muskelceller mange mitokondrier?", ["De trenger mye energi", "De lager mye protein", "De må fange lys", "De har ingen cellekjerne"], "Energien lages i mitokondriene."],
        ["Hvorfor visner en plante som ikke får vann?", ["Vakuolene mister vann, og cellene blir slappe", "Kloroplastene blir hvite", "Celleveggen løses opp", "Mitokondriene slutter å virke"], "Uten vann presser ikke vakuolene mot celleveggen."]
      ]
    },
    {
      kort: "Immunforsvaret",
      tekst: "Kan beskrive kroppens immunforsvar (indre og ytre forsvar)",
      sporsmal: "Beskriv kroppens immunforsvar (indre og ytre forsvar).",
      lenker: [["Immunforsvaret", "immunforsvar"]],
      stikkord: [
        "Ytre forsvar holder smittestoffer ute",
        "Huden, slimhinner og flimmerhår, tårer og spytt, magesyre",
        "Indre forsvar tar over når smittestoffer kommer inn, f.eks. gjennom et sår",
        "Medfødt: betennelse, feber og eteceller",
        "Tillært: B-lymfocytter lager antistoffer, T-dreperceller dreper infiserte celler",
        "Hukommelsesceller husker smittestoffet",
        "Sirkulasjonssystemet frakter de hvite blodcellene",
        "Lymfesystemet: i lymfeknutene settes lymfocyttene i gang"
      ],
      svar: "Kroppen har et ytre og et indre forsvar. Det ytre forsvaret holder smittestoffer ute. Huden er en tett mur, slim og flimmerhår i luftveiene fanger mikrober, tårer og spytt dreper bakterier, og magesyra dreper mikrober i maten. Kommer smittestoffer likevel inn, for eksempel gjennom et sår, tar det indre forsvaret over. Først kommer det medfødte forsvaret med betennelse og feber, og eteceller spiser inntrengerne. Så kommer det tillærte forsvaret: B-lymfocytter lager antistoffer, og T-dreperceller dreper celler som er infisert av virus. Etterpå blir det igjen hukommelsesceller. Sirkulasjonssystemet frakter de hvite blodcellene rundt i kroppen, og i lymfeknutene i lymfesystemet settes lymfocyttene i gang.",
      fagord: [
        "immunforsvar",
        "ytre",
        "indre",
        "medfodt",
        "tillaert",
        "blymf",
        "tdreper",
        "hukommelse",
        "sirkulasjon",
        "lymfe",
        "parasitter"
      ],
      quiz: [
        ["Hvilken av disse hører til det ytre forsvaret?", ["Huden", "B-lymfocytter", "T-dreperceller", "Hukommelsesceller"], "Huden holder smittestoffer ute. De andre hører til det indre forsvaret."],
        ["Hva gjør flimmerhårene i luftveiene?", ["Feier slim med mikrober opp mot halsen", "Lager antistoffer", "Dreper infiserte celler", "Lager magesyre"], "Så kan vi hoste ut eller svelge slimet."],
        ["Hva gjør magesyra?", ["Dreper de fleste mikrobene i maten", "Lager antistoffer", "Frakter oksygen", "Lager hukommelsesceller"], "Magesyra er en del av det ytre forsvaret."],
        ["Når tar det indre forsvaret over?", ["Når smittestoffer har kommet inn i kroppen, for eksempel gjennom et sår", "Bare når vi sover", "Før vi blir smittet", "Aldri"], "Det indre forsvaret tar over når det ytre forsvaret ikke klarer å holde smittestoffene ute."],
        ["Et sår blir rødt, varmt og hovent. Hva kalles dette?", ["Betennelse", "Flokkimmunitet", "Vaksine", "Fotosyntese"], "Betennelse er en del av det medfødte forsvaret."],
        ["Hva frakter sirkulasjonssystemet som er viktig for immunforsvaret?", ["Hvite blodceller og antistoffer", "Bare oksygen", "Magesyre", "Flimmerhår"], "Blodet frakter hvite blodceller og antistoffer dit det er en infeksjon."],
        ["Hva skjer i lymfeknutene?", ["Lymfocytter møter smittestoffer og settes i gang", "Maten fordøyes", "Blodet får oksygen", "Det lages tårer"], "Derfor kan lymfeknutene hovne opp når du er syk."]
      ]
    },
    {
      kort: "Medfødt og tillært",
      tekst: "Kan forklare forskjellen på det medfødte og det tillærte immunforsvaret",
      sporsmal: "Forklar forskjellen på det medfødte og det tillærte immunforsvaret.",
      lenker: [["Medfødt og tillært", "immunforsvar", { anker: "indre" }]],
      stikkord: [
        "Medfødt: har vi fra vi blir født",
        "Medfødt: raskt og likt mot alle inntrengere",
        "Medfødt: husker ingenting",
        "Medfødt: eteceller, betennelse og feber",
        "Tillært: bygges opp gjennom livet",
        "Tillært: angriper ett bestemt smittestoff",
        "Tillært: B-lymfocytter og T-dreperceller",
        "Tillært: hukommelsesceller gjør at vi blir immune"
      ],
      svar: "Det medfødte immunforsvaret har vi fra vi blir født. Det reagerer raskt og likt mot alle inntrengere, men det husker ingenting. Eteceller, betennelse og feber hører til det medfødte forsvaret. Det tillærte immunforsvaret bygges opp gjennom livet. Det angriper bare ett bestemt smittestoff. B-lymfocytter lager antistoffer, og T-dreperceller dreper infiserte celler. Første gang tar det noen dager, men det lager hukommelsesceller. Neste gang går det så raskt at vi ofte ikke blir syke. Derfor får vi vanligvis ikke vannkopper to ganger.",
      fagord: ["medfodt", "tillaert", "blymf", "tdreper", "hukommelse"],
      quiz: [
        ["Hva er typisk for det medfødte immunforsvaret?", ["Det reagerer raskt og likt mot alle inntrengere", "Det husker smittestoffer i mange år", "Det lager antistoffer mot ett bestemt smittestoff", "Det må trenes opp med vaksiner"], "Det medfødte forsvaret har vi fra vi blir født, men det husker ingenting."],
        ["Hva er typisk for det tillærte immunforsvaret?", ["Det angriper ett bestemt smittestoff og husker det", "Det reagerer likt mot alle inntrengere", "Det har vi bare som babyer", "Det består av huden og slimhinnene"], "Det tillærte forsvaret bygges opp gjennom livet."],
        ["Hva lager B-lymfocyttene?", ["Antistoffer", "Magesyre", "Røde blodceller", "Slim"], "Antistoffene passer til ett bestemt smittestoff."],
        ["Hva gjør T-drepercellene?", ["Dreper kroppens egne celler når de er infisert av virus", "Spiser maten i tarmen", "Lager antistoffer", "Lager slim i nesa"], "Da kan ikke viruset lage flere kopier av seg selv."],
        ["Hva gjør hukommelsescellene?", ["Husker smittestoffet, så forsvaret går raskere neste gang", "Husker det vi lærer på skolen", "Lager magesyre", "Lukker sår"], "Hukommelsescellene gjør at vi blir immune."],
        ["Hvorfor får vi vanligvis ikke vannkopper to ganger?", ["Hukommelsescellene kjenner igjen viruset", "Viruset forsvinner fra verden", "Huden blir tykkere", "Vi får alltid antibiotika"], "Neste gang slår det tillærte forsvaret til så raskt at vi ikke blir syke."]
      ]
    },
    {
      kort: "Hvordan vaksiner virker",
      tekst: "Kan forklare hvordan vaksiner virker",
      sporsmal: "Forklar hvordan vaksiner virker.",
      lenker: [["Vaksiner", "vaksiner"]],
      stikkord: [
        "Vaksinen inneholder svekkede eller drepte smittestoffer, eller deler av dem",
        "Immunforsvaret reagerer, men du blir ikke syk",
        "B-lymfocytter lager antistoffer",
        "Det dannes hukommelsesceller",
        "Ved ekte smitte kjenner hukommelsescellene igjen smittestoffet",
        "Forsvaret slår raskt til, så du ikke blir syk",
        "Vaksinen trener det tillærte immunforsvaret"
      ],
      svar: "En vaksine inneholder svekkede eller drepte smittestoffer, eller deler av dem. Immunforsvaret reagerer på vaksinen som om det var en ekte infeksjon, men vi blir ikke syke. B-lymfocytter lager antistoffer, og det dannes hukommelsesceller. Hvis vi senere blir smittet av det ekte smittestoffet, kjenner hukommelsescellene det igjen, og immunforsvaret slår raskt til. Da blir vi ikke syke, eller bare litt syke. Vaksinen trener altså det tillærte immunforsvaret på forhånd.",
      fagord: ["vaksiner", "tillaert", "blymf", "hukommelse"],
      quiz: [
        ["Hva inneholder en vaksine?", ["Svekkede eller drepte smittestoffer, eller deler av dem", "Antibiotika", "Ferdige hvite blodceller", "Bare vitaminer"], "Vaksinen viser immunforsvaret hvordan smittestoffet ser ut."],
        ["Hvorfor blir vi ikke syke av vaksinen?", ["Smittestoffet er svekket, drept eller bare en del av det", "Vaksinen dreper alle bakterier", "Vaksinen inneholder antibiotika", "Vi har alltid antistoffer fra før"], "Smittestoffet i vaksinen er gjort ufarlig."],
        ["Hva dannes i kroppen etter en vaksine?", ["Antistoffer og hukommelsesceller", "Magesyre", "Kloroplaster", "Ingenting"], "B-lymfocyttene lager antistoffer, og det blir igjen hukommelsesceller."],
        ["Hva skjer når en vaksinert person blir smittet?", ["Hukommelsescellene kjenner igjen smittestoffet, og forsvaret slår raskt til", "Personen blir like syk som uten vaksine", "Vaksinen gjør smittestoffet om til bakterier", "Kroppen lager antibiotika"], "Derfor blir man ikke syk, eller bare litt syk."],
        ["Hvilken del av immunforsvaret trener vaksinen?", ["Det tillærte immunforsvaret", "Det ytre forsvaret", "Huden", "Magesyra"], "Vaksinen lærer det tillærte forsvaret å kjenne igjen smittestoffet."]
      ]
    },
    {
      kort: "Vaksiner og folkehelse",
      tekst: "Kan gjøre rede for hva vaksiner gjør for folkehelsen",
      sporsmal: "Gjør rede for hva vaksiner gjør for folkehelsen.",
      lenker: [["Folkehelse", "vaksiner", { anker: "folkehelse" }]],
      stikkord: [
        "Færre blir syke og dør av smittsomme sykdommer",
        "Sykdommer som polio og difteri er nesten borte i Norge",
        "Barnevaksinasjonsprogrammet: gratis vaksiner til alle barn",
        "Flokkimmunitet: smitten klarer ikke å spre seg",
        "Flokkimmunitet beskytter dem som ikke kan vaksineres",
        "Hvis for få vaksinerer seg, kan sykdommene komme tilbake"
      ],
      svar: "Vaksiner gjør at færre blir syke og dør av smittsomme sykdommer. Sykdommer som polio og difteri, som tidligere rammet mange barn i Norge, er nesten borte her. I Norge får alle barn gratis vaksiner gjennom barnevaksinasjonsprogrammet. Når nesten alle er vaksinert, får vi flokkimmunitet. Da klarer ikke smitten å spre seg, og også de som ikke kan vaksineres, som nyfødte og syke, blir beskyttet. Hvis for få lar seg vaksinere, kan sykdommene komme tilbake.",
      fagord: ["vaksiner", "bvp", "flokk"],
      quiz: [
        ["Hva er flokkimmunitet?", ["At så mange er immune at smitten ikke klarer å spre seg", "At alle i en familie blir syke samtidig", "At bare dyr kan vaksineres", "At du er immun hele livet"], "Når nesten alle rundt en syk person er immune, stopper smitten."],
        ["Hvem beskytter flokkimmuniteten spesielt?", ["De som ikke kan vaksineres, for eksempel nyfødte og syke", "Bare de som er vaksinert", "Bare voksne", "Ingen"], "De som ikke kan vaksineres, er avhengige av at folk rundt dem er immune."],
        ["Hva er barnevaksinasjonsprogrammet?", ["Gratis og frivillige vaksiner til alle barn i Norge", "Et program for skolemat", "En plan for antibiotika", "Vaksiner bare for voksne"], "Programmet beskytter mot 12 alvorlige sykdommer."],
        ["Hva betyr vaksiner for folkehelsen?", ["Færre blir syke og dør av smittsomme sykdommer", "Flere blir syke", "Vi trenger mer antibiotika", "Ingenting"], "Sykdommer som polio og difteri er nesten borte i Norge."],
        ["Hva kan skje hvis for få lar seg vaksinere?", ["Sykdommene kan komme tilbake og spre seg", "Sykdommene forsvinner av seg selv", "Alle får flokkimmunitet", "Ingenting"], "Uten flokkimmunitet kan smitten spre seg igjen."]
      ]
    },
    {
      kort: "Antibiotika og resistens",
      tekst: "Kan forklare hvordan antibiotika fungerer og kunne si noe om hvorfor antibiotikaresistente bakterier oppleves som en trussel",
      sporsmal: "Forklar hvordan antibiotika fungerer, og si noe om hvorfor antibiotikaresistente bakterier oppleves som en trussel.",
      lenker: [["Antibiotika", "antibiotika"]],
      stikkord: [
        "Antibiotika er medisin som dreper bakterier",
        "Angriper deler bakterier har, men ikke våre celler, f.eks. celleveggen",
        "Virker ikke mot virus",
        "Resistente bakterier tåler antibiotikaen",
        "De vanlige bakteriene dør, de resistente overlever og formerer seg",
        "Trussel: vanlige infeksjoner kan bli umulige å behandle",
        "Bruk antibiotika bare når legen sier det trengs"
      ],
      svar: "Antibiotika er medisiner som dreper bakterier eller hindrer dem i å formere seg. De angriper deler som bakterier har, men som cellene våre ikke har, for eksempel celleveggen. Penicillin hindrer bakteriene i å bygge cellevegg. Antibiotika virker ikke mot virus, fordi virus ikke har slike deler. Noen bakterier tåler antibiotikaen. De er resistente. Når vi bruker antibiotika, dør de vanlige bakteriene, mens de resistente overlever og formerer seg. Resistente bakterier er en trussel fordi vanlige infeksjoner da kan bli vanskelige eller umulige å behandle. Derfor skal vi bare bruke antibiotika når legen sier at vi trenger det.",
      fagord: ["bakterie", "virus", "cellevegg", "ribosomer"],
      quiz: [
        ["Hva virker antibiotika mot?", ["Bakterier", "Virus", "Både bakterier og virus", "Allergi"], "Antibiotika dreper bakterier. Mot virus virker de ikke."],
        ["Hvorfor virker ikke antibiotika mot virus?", ["Virus har ikke cellevegg og andre deler som antibiotikaen kan angripe", "Virus er for store", "Alle virus er resistente", "Virus finnes bare utenfor kroppen"], "Antibiotika angriper deler som bakterier har, men virus ikke har."],
        ["Hvordan virker penicillin?", ["Det hindrer bakterien i å bygge cellevegg", "Det styrker immunforsvaret", "Det dreper virus", "Det lager antistoffer"], "Cellene våre har ingen cellevegg, så de tar ikke skade."],
        ["Hva betyr det at en bakterie er resistent?", ["Antibiotika virker ikke lenger på den", "Den er ufarlig", "Den kan ikke formere seg", "Den hører til immunforsvaret"], "En resistent bakterie tåler antibiotikaen."],
        ["Hvorfor blir resistente bakterier vanligere når vi bruker mye antibiotika?", ["De vanlige bakteriene dør, mens de resistente overlever og formerer seg", "Antibiotikaen gjør bakteriene sterkere med vilje", "Kroppen lager resistente bakterier", "De kommer fra vaksiner"], "Bakteriene som tåler antibiotikaen, tar over."],
        ["Hvorfor er antibiotikaresistens en trussel?", ["Vanlige infeksjoner kan bli umulige å behandle", "Vaksiner slutter å virke", "Virus blir til bakterier", "Vi får flere forkjølelser"], "Mange behandlinger på sykehus er avhengige av antibiotika som virker."],
        ["Hva bør du gjøre med antibiotika du har til overs?", ["Levere det på apoteket", "Spare det til neste forkjølelse", "Gi det til en venn", "Kaste det i do"], "Bruk aldri gamle rester uten at legen har sagt det."]
      ]
    }
  ],
  grupper: {
    celler: "Cellene",
    mikrober: "Bakterier, virus og parasitter",
    immun: "Immunforsvaret",
    medisin: "Vaksiner"
  },
  begreper: [
    {
      id: "bakterie",
      ord: "Bakterie",
      gruppe: "mikrober",
      forklaring: "En encellet organisme uten cellekjerne. DNA-et ligger fritt i cytoplasmaet. Bakterier har cellevegg, cellemembran og ribosomer, og de formerer seg ved å dele seg i to. De fleste bakterier er ufarlige eller nyttige, men noen gir sykdom.",
      eksempel: "Halsbetennelse kan skyldes bakterier, og da kan legen gi antibiotika."
    },
    {
      id: "virus",
      ord: "Virus",
      gruppe: "mikrober",
      forklaring: "En bitteliten partikkel med arvestoff (DNA eller RNA) inni en kappe av protein. Et virus er ikke en celle. Det kan bare formere seg inne i levende celler.",
      eksempel: "Influensa skyldes et virus, så antibiotika hjelper ikke."
    },
    {
      id: "dyrecelle",
      ord: "Dyrecelle",
      gruppe: "celler",
      forklaring: "Cellene som dyr og mennesker er bygget av. En dyrecelle har cellemembran, cytoplasma, cellekjerne med DNA, mitokondrier og ribosomer, men ingen cellevegg, ingen kloroplaster og ingen stor vakuole.",
      eksempel: "En muskelcelle er en dyrecelle med ekstra mange mitokondrier."
    },
    {
      id: "plantecelle",
      ord: "Plantecelle",
      gruppe: "celler",
      forklaring: "Cellene som planter er bygget av. En plantecelle har det samme som en dyrecelle, og i tillegg cellevegg, kloroplaster og en stor vakuole.",
      eksempel: "Plantecellene i bladet har kloroplaster, så de kan drive fotosyntese."
    },
    {
      id: "cellevegg",
      ord: "Cellevegg",
      gruppe: "celler",
      forklaring: "Et stivt lag utenfor cellemembranen hos planteceller og bakterier. Hos planter er den laget av cellulose. Celleveggen gir støtte og styrker cellen. Dyreceller har ikke cellevegg.",
      eksempel: "Celleveggen gjør at plantecellen holder formen sin."
    },
    {
      id: "cellemembran",
      ord: "Cellemembran",
      gruppe: "celler",
      forklaring: "En tynn hinne rundt alle celler. Den styrer hva som går inn og ut av cellen, for eksempel vann, oksygen og næring.",
      eksempel: "Oksygen kommer inn i cellen gjennom cellemembranen."
    },
    {
      id: "cellevaeske",
      ord: "Cellevæske",
      gruppe: "celler",
      forklaring: "Den geléaktige væsken som fyller cellen. Den er mest vann, og organellene ligger i den. Cellevæsken og det som ligger i den, kalles til sammen cytoplasma.",
      merk: "Væsken inni plantecellens vakuole kalles cellesaft. Noen bøker kaller den også cellevæske.",
      eksempel: "Mitokondriene ligger i cellevæsken."
    },
    {
      id: "dna",
      ord: "DNA",
      gruppe: "celler",
      forklaring: "Arvestoffet. DNA inneholder oppskriftene på alt cellen skal lage. Hos dyr og planter ligger DNA-et i cellekjernen. Hos bakterier ligger det fritt i cytoplasmaet. Vi arver DNA fra foreldrene våre.",
      eksempel: "DNA-et i cellekjernen bestemmer hvilke proteiner cellen lager."
    },
    {
      id: "cellekjerne",
      ord: "Cellekjerne",
      gruppe: "celler",
      forklaring: "Cellens kontrollsenter. Cellekjernen inneholder DNA og styrer cellens funksjoner. Dyreceller og planteceller har cellekjerne, men bakterier har det ikke.",
      eksempel: "Cellekjernen inneholder DNA."
    },
    {
      id: "mitokondrier",
      ord: "Mitokondrier",
      gruppe: "celler",
      forklaring: "Cellens kraftverk. I mitokondriene skjer celleåndingen, der glukose og oksygen blir til energi som cellen kan bruke. Både dyreceller og planteceller har mitokondrier.",
      eksempel: "Muskelceller har mange mitokondrier fordi de trenger mye energi."
    },
    {
      id: "ribosomer",
      ord: "Ribosomer",
      gruppe: "celler",
      forklaring: "Bittesmå deler i cellen der proteinene lages (proteinsyntese), etter oppskriften i DNA-et. Alle celler har ribosomer, også bakterier.",
      eksempel: "Ribosomene lager proteiner."
    },
    {
      id: "cytoplasma",
      ord: "Cytoplasma",
      gruppe: "celler",
      forklaring: "Alt innenfor cellemembranen unntatt cellekjernen: cellevæsken og det som ligger i den. Her skjer de fleste av cellens aktiviteter.",
      eksempel: "Hos bakterier ligger DNA-et fritt i cytoplasmaet."
    },
    {
      id: "vakuole",
      ord: "Vakuole",
      gruppe: "celler",
      forklaring: "Et rom i cellen fylt med væske. Planteceller har én stor vakuole med cellesaft. Den presser mot celleveggen, så cellen blir stiv og spenstig.",
      eksempel: "Når planten mangler vann, krymper vakuolene, og planten visner."
    },
    {
      id: "kloroplast",
      ord: "Kloroplast",
      gruppe: "celler",
      forklaring: "Grønne deler i planteceller som inneholder klorofyll. Her skjer fotosyntesen: Planten lager glukose og oksygen av karbondioksid og vann ved hjelp av lys.",
      eksempel: "Rotceller har ikke kloroplaster, fordi de ikke får lys."
    },
    {
      id: "golgi",
      ord: "Golgi-apparat",
      gruppe: "celler",
      forklaring: "En stabel med flate «sekker» i cellen som pakker proteiner og sender dem dit de skal, inne i cellen eller ut av den. Cellens postkontor.",
      eksempel: "Golgi-apparatet sender proteiner ut av cellen."
    },
    {
      id: "parasitter",
      ord: "Parasitter",
      gruppe: "mikrober",
      forklaring: "Organismer som lever på eller i en annen organisme, verten, og tar næring fra den, slik at verten tar skade. Eksempler er lus, flått og bendelorm.",
      eksempel: "Flått er en parasitt som suger blod."
    },
    {
      id: "ytre",
      ord: "Ytre forsvar",
      gruppe: "immun",
      forklaring: "Kroppens første forsvar, som hindrer smittestoffer i å komme inn: huden, slimhinner og flimmerhår, tårer og spytt, og magesyre.",
      eksempel: "Huden er en viktig del av det ytre forsvaret."
    },
    {
      id: "indre",
      ord: "Indre forsvar",
      gruppe: "immun",
      forklaring: "Forsvaret inne i kroppen, som tar over når smittestoffer har kommet forbi det ytre forsvaret, for eksempel gjennom et sår. Det består av det medfødte og det tillærte immunforsvaret.",
      eksempel: "Når bakterier kommer inn gjennom et sår, settes det indre forsvaret i gang."
    },
    {
      id: "immunforsvar",
      ord: "Immunforsvar",
      gruppe: "immun",
      forklaring: "Alt kroppen bruker for å beskytte seg mot smittestoffer og sykdom. Det har et ytre og et indre forsvar. Det indre forsvaret deles i et medfødt og et tillært immunforsvar.",
      eksempel: "Vaksiner trener immunforsvaret."
    },
    {
      id: "medfodt",
      ord: "Medfødt immunforsvar",
      gruppe: "immun",
      forklaring: "Den delen av det indre forsvaret som vi har fra vi blir født. Det reagerer raskt og likt mot alle inntrengere, men det husker ingenting. Eteceller, betennelse og feber hører til her.",
      eksempel: "Det medfødte immunforsvaret gir betennelse når du får en flis i fingeren."
    },
    {
      id: "tillaert",
      ord: "Tillært immunforsvar",
      gruppe: "immun",
      forklaring: "Den delen av det indre forsvaret som bygges opp gjennom livet. Det angriper ett bestemt smittestoff og husker det med hukommelsesceller, slik at vi blir immune. Første gang tar det noen dager før det kommer i gang.",
      eksempel: "Takket være det tillærte immunforsvaret får vi vanligvis ikke vannkopper to ganger."
    },
    {
      id: "sirkulasjon",
      ord: "Sirkulasjonssystemet",
      gruppe: "immun",
      forklaring: "Hjertet, blodårene og blodet. Det frakter oksygen og næring rundt i kroppen, og det fører hvite blodceller og antistoffer dit det er en infeksjon.",
      eksempel: "Sirkulasjonssystemet frakter de hvite blodcellene til såret."
    },
    {
      id: "lymfe",
      ord: "Lymfesystemet",
      gruppe: "immun",
      forklaring: "Lymfeårer og lymfeknuter som samler opp væske fra kroppen og fører den tilbake til blodet. I lymfeknutene møter lymfocyttene smittestoffer og settes i gang.",
      eksempel: "Lymfeknutene på halsen hovner opp når du er syk."
    },
    {
      id: "vaksiner",
      ord: "Vaksiner",
      gruppe: "medisin",
      forklaring: "Vaksiner trener immunforsvaret før du blir smittet. En vaksine inneholder svekkede eller drepte smittestoffer, eller deler av dem. Kroppen lager antistoffer og hukommelsesceller uten at du blir syk.",
      eksempel: "Etter vaksinen mot meslinger har kroppen hukommelsesceller som kjenner igjen viruset."
    },
    {
      id: "hukommelse",
      ord: "Hukommelsesceller",
      gruppe: "immun",
      forklaring: "Celler i det tillærte immunforsvaret som husker smittestoffet, ofte i mange år. Neste gang reagerer immunforsvaret så raskt at du ofte ikke blir syk.",
      eksempel: "Hukommelsescellene gjør at du er immun mot vannkopper."
    },
    {
      id: "blymf",
      ord: "B-lymfocytter",
      gruppe: "immun",
      forklaring: "Hvite blodceller i det tillærte immunforsvaret som lager antistoffer. Antistoffene passer til ett bestemt smittestoff og gjør det uskadelig.",
      eksempel: "B-lymfocyttene lager antistoffer mot viruset."
    },
    {
      id: "tdreper",
      ord: "T-dreperceller",
      gruppe: "immun",
      forklaring: "Hvite blodceller i det tillærte immunforsvaret som dreper kroppens egne celler når de er infisert av virus. Da kan ikke viruset lage flere kopier av seg selv.",
      eksempel: "T-drepercellene dreper celler som er infisert av influensavirus."
    },
    {
      id: "bvp",
      ord: "Barnevaksinasjonsprogrammet",
      gruppe: "medisin",
      forklaring: "Gratis og frivillige vaksiner til alle barn og unge i Norge, fra de er 6 uker til 10. trinn. Programmet beskytter mot 12 alvorlige sykdommer, for eksempel kikhoste, polio og meslinger.",
      eksempel: "Gjennom barnevaksinasjonsprogrammet blir nesten alle barn i Norge vaksinert."
    },
    {
      id: "flokk",
      ord: "Flokkimmunitet",
      gruppe: "medisin",
      forklaring: "Når så mange er immune at smitten ikke klarer å spre seg. Da er også de som ikke kan vaksineres beskyttet, for eksempel nyfødte og syke med svakt immunforsvar.",
      eksempel: "Fordi nesten alle er vaksinert mot meslinger, er også spedbarn beskyttet."
    }
  ],
  deler: [
    {
      id: "cellene",
      navn: "Cellene",
      tittel: "Cellene",
      ingress: "Mål 2, 3 og 4. Trykk på delene for å se hva de heter og hva de gjør. Bytt til «Test deg» når du vil sjekke hva du kan.",
      blokker: [
        {
          type: "figur",
          figurer: [
            {
              id: "dyr",
              navn: "Dyrecelle",
              bestemt: "dyrecellen",
              ...LAERERFIGUR,
              demp: [[0, 0, 424, 621]],
              fokus: 894,
              intro: "Dette er figuren dere har fått. Dyrecellen er til høyre. Trykk på delene.",
              mangler: "Cellevegg, kloroplaster og stor vakuole.",
              tegn: "Tegn en rund celle med cellemembran rundt. Dyrecellen har ingen cellevegg.",
              deler: [
                {
                  id: "cellemembran",
                  navn: "Cellemembran",
                  bestemt: "cellemembranen",
                  forklaring: "Tynn hinne rundt hele cellen. Den styrer hva som går inn og ut av cellen, for eksempel vann, oksygen og næring.",
                  sammenheng: "Dyreceller har ingen cellevegg, bare cellemembran. Derfor kan de endre form.",
                  former: [{ t: "ell", x: 894, y: 296.5, rx: 190.5, ry: 196.5, line: 1 }]
                },
                {
                  id: "cytoplasma",
                  navn: "Cytoplasma",
                  bestemt: "cytoplasmaet",
                  forklaring: "Cellevæsken og alt som ligger i den, unntatt cellekjernen. Her skjer de fleste av cellens aktiviteter.",
                  former: [{ t: "ell", x: 894, y: 296.5, rx: 186, ry: 192 }]
                },
                {
                  id: "cellekjerne",
                  navn: "Cellekjerne",
                  bestemt: "cellekjernen",
                  forklaring: "Inneholder DNA og styrer cellens funksjoner. Den er cellens kontrollsenter.",
                  former: [
                    { t: "poly", p: "935,301 927,293 924,289 921,283 920,280 918,273 917,267 917,261 918,254 919,249 924,236 928,230 931,226 938,219 945,214 951,211 956,209 959,208 964,207 974,206 986,206 994,207 999,208 1005,210 1007,211 1012,214 1016,217 1023,224 1026,228 1030,236 1031,239 1032,245 1032,262 1030,271 1027,280 1025,285 1022,290 1018,296 1008,306 1005,308 997,312 994,313 990,314 983,315 977,315 968,314 962,313 958,312 955,311 945,307 943,306" }
                  ]
                },
                {
                  id: "mitokondrie",
                  navn: "Mitokondrier",
                  bestemt: "mitokondriene",
                  forklaring: "Her skjer celleåndingen: Glukose og oksygen blir til energi som cellen kan bruke. Mitokondriene er cellens kraftverk.",
                  rettelse: "På figuren står det «åndedrettsvern». Det riktige ordet er celleånding.",
                  sammenheng: "Muskelceller har ekstra mange mitokondrier fordi de trenger mye energi.",
                  former: [
                    { t: "poly", p: "947.9,116 954.2,118 967,124.3 971.3,127.5 986.9,143.5 990,147.7 992,151.9 994,157.2 995,162.4 994.9,165.5 993.9,169.7 992.8,171.8 990.8,174.9 982.5,183.4 979.3,185.5 977.3,186.6 973.1,187.7 967.9,188.8 961.6,188.9 953.2,188 948.9,187 945.7,186 932.9,179.7 925.5,174.3 914.1,162.5 910,157.2 908,154 906,149.9 905,146.7 904.1,141.5 904.1,138.4 905.2,133.2 907.3,129 916.6,119.6 922.8,116.4 927,115.3 932.2,114.2 934.2,114.1 941.6,115" },
                    { t: "poly", p: "858.7,454 848.3,464.5 845.2,466.6 839,468.8 823.3,469 819.1,468 809.5,464.9 803.2,461.8 797.9,458.6 793.6,455.5 780.1,441.6 776,436.3 772,427.9 771,423.7 771.1,415.4 772.1,412.3 774.2,409.1 784.5,398.6 788.7,396.5 791.8,395.4 798,394.3 804.3,394.1 810.6,395 814.8,396 821.2,398 829.8,402.2 836.2,406.4 842.6,411.8 849.9,419.4 855,425.8 858,431.1 859,433.2 860,436.3 860.9,440.5 860.8,448.8 859.8,451.9" }
                  ]
                },
                {
                  id: "ribosomer",
                  navn: "Ribosomer",
                  bestemt: "ribosomene",
                  forklaring: "Her lages proteinene (proteinsyntese), etter oppskriften i DNA-et.",
                  former: [
                    { t: "dot", x: 751.9, y: 251, r: 6 },
                    { t: "dot", x: 898.2, y: 262.5, r: 6 },
                    { t: "dot", x: 770.6, y: 269.6, r: 6 },
                    { t: "dot", x: 746.7, y: 273.4, r: 6 },
                    { t: "dot", x: 787.4, y: 292.3, r: 6 },
                    { t: "dot", x: 769.4, y: 296, r: 6 },
                    { t: "dot", x: 903.9, y: 297.8, r: 6 },
                    { t: "dot", x: 722.7, y: 312, r: 6 },
                    { t: "dot", x: 1028, y: 317.4, r: 6 },
                    { t: "dot", x: 807.9, y: 325, r: 6 },
                    { t: "dot", x: 971.3, y: 325, r: 6 },
                    { t: "dot", x: 1014.4, y: 331.1, r: 6 },
                    { t: "dot", x: 887.2, y: 335, r: 6 },
                    { t: "dot", x: 941.8, y: 335, r: 6 },
                    { t: "dot", x: 1035.9, y: 335.1, r: 6 },
                    { t: "dot", x: 760.9, y: 341.1, r: 6 },
                    { t: "dot", x: 786.2, y: 356.8, r: 6 },
                    { t: "dot", x: 990.3, y: 356.7, r: 6 },
                    { t: "dot", x: 745.1, y: 364.5, r: 6 },
                    { t: "dot", x: 823.8, y: 366.7, r: 6 },
                    { t: "dot", x: 1047.8, y: 369.9, r: 6 },
                    { t: "dot", x: 778.6, y: 371.8, r: 6 },
                    { t: "dot", x: 941.9, y: 377.1, r: 6 },
                    { t: "dot", x: 1020.4, y: 380.9, r: 6 }
                  ]
                }
              ]
            },
            {
              id: "plante",
              navn: "Plantecelle",
              bestemt: "plantecellen",
              ...LAERERFIGUR,
              demp: [[690, 0, 422, 621]],
              fokus: 190,
              intro: "Dette er figuren dere har fått. Plantecellen er til venstre. Trykk på delene.",
              mangler: "Ingenting som dyrecellen har. Plantecellen har i tillegg cellevegg, kloroplaster og en stor vakuole.",
              tegn: "Tegn en kantete celle med tykk cellevegg ytterst og cellemembranen som en tynn strek rett innenfor. La vakuolen være stor.",
              deler: [
                {
                  id: "cellevegg",
                  navn: "Cellevegg",
                  bestemt: "celleveggen",
                  forklaring: "Laget av cellulose. Celleveggen gir støtte og styrker cellen, så den holder formen. Dyreceller har ikke cellevegg.",
                  sammenheng: "Planter har ikke skjelett. Det er celleveggene som holder planten oppreist.",
                  former: [
                    { t: "path", d: "M34 79H339A24 24 0 0 1 363 103V504A24 24 0 0 1 339 528H34A24 24 0 0 1 10 504V103A24 24 0 0 1 34 79ZM44 99H327A14 14 0 0 1 341 113V493A14 14 0 0 1 327 507H44A14 14 0 0 1 30 493V113A14 14 0 0 1 44 99Z", eo: 1 }
                  ]
                },
                {
                  id: "cellemembran",
                  navn: "Cellemembran",
                  bestemt: "cellemembranen",
                  forklaring: "Tynn hinne rett innenfor celleveggen. Den styrer hva som går inn og ut av cellen.",
                  former: [
                    { t: "path", d: "M44 99H327A14 14 0 0 1 341 113V493A14 14 0 0 1 327 507H44A14 14 0 0 1 30 493V113A14 14 0 0 1 44 99Z", line: 1 }
                  ]
                },
                {
                  id: "cytoplasma",
                  navn: "Cytoplasma",
                  bestemt: "cytoplasmaet",
                  forklaring: "Cellevæsken og alt som ligger i den, unntatt cellekjernen. Her skjer de fleste av cellens aktiviteter.",
                  former: [
                    { t: "path", d: "M46 103H325A12 12 0 0 1 337 115V491A12 12 0 0 1 325 503H46A12 12 0 0 1 34 491V115A12 12 0 0 1 46 103Z" }
                  ]
                },
                {
                  id: "vakuole",
                  navn: "Vakuole",
                  bestemt: "vakuolen",
                  forklaring: "Et stort rom fylt med cellesaft. Vakuolen presser mot celleveggen, så cellen blir stiv og spenstig. Den lagrer også vann.",
                  rettelse: "På figuren står det «Vacuole», «cellesap» og «turgid». På norsk sier vi vakuole og cellesaft, og at cellen blir stiv og spenstig.",
                  sammenheng: "Når planten mangler vann, krymper vakuolene, og planten visner.",
                  former: [
                    { t: "poly", p: "117,174 98,182 89,190 82,198 77,206 73,214 69,222 66,230 63,238 61,246 60,254 59,262 59,270 58,278 58,286 57,294 57,302 56,310 56,318 55,326 55,334 56,342 57,350 58,358 59,366 61,374 63,382 66,390 69,398 73,406 77,414 83,422 92,430 106,438 145,445 154,445 203,438 223,430 235,422 243,414 249,406 253,398 256,390 257,382 258,374 257,366 255,358 253,350 249,342 243,334 236,326 228,318 221,310 214,302 208,294 202,286 198,278 194,270 190,262 187,254 185,246 182,238 180,230 178,222 175,214 172,206 167,198 160,190 149,182 129,174" }
                  ]
                },
                {
                  id: "kloroplast",
                  navn: "Kloroplaster",
                  bestemt: "kloroplastene",
                  forklaring: "Inneholder klorofyll, som er grønt. Her skjer fotosyntesen: Planten lager glukose og oksygen av karbondioksid og vann ved hjelp av lys.",
                  rettelse: "På figuren står det «plassering avfotosyntese». Det betyr stedet der fotosyntesen skjer.",
                  sammenheng: "Bare plantecellene som får lys, har kloroplaster. Rotcellene har ingen.",
                  former: [
                    { t: "poly", p: "185,128.1 185,118.8 186,115.8 191.1,110.6 193.1,109.5 196.1,108.5 203.3,107.3 215.6,107.1 229.4,108.1 237.7,109.3 244.8,110.5 249.9,111.6 253.9,113.7 257,116.8 260,120.9 261,124 261,129.1 260,132.2 254.9,137.4 250.9,139.5 247.8,140.5 240.7,142.7 234.5,143.9 206.3,143.8 199.2,142.6 196.2,141.5 192.1,139.4 188,135.3 186,131.2" },
                    { t: "poly", p: "93.3,146 45.1,145.4 42,139.3 42,130.1 48,124 56,119.8 61,117.7 64.1,116.7 81.6,112.1 94.5,110.1 101.7,109.3 102.7,109.3 105.8,110.4 109.9,112.5 115,117.8 117,121.9 117,127.1 116,129.1 106.8,138.6 103.7,140.7 96.4,144.9" },
                    { t: "poly", p: "42,166.9 46.2,145.5 90.2,145 105.7,146.2 107.7,147.3 110.8,149.4 113.9,152.5 115.9,155.6 116.9,158.7 117,162.8 115,166.9 111,171 106,175.2 98.8,179.6 94.6,181.8 86,185 79.7,186.9 71.4,188.8 66.3,189.7 60.2,190.6 56.2,190.6 52.1,188.5 45,181.3 42,175.1" },
                    { t: "poly", p: "266.3,138.3 276.4,138.2 281.6,139.1 300.4,145.1 312.9,150.5 322,154.7 324,155.8 327,157.9 332,163 333,165.1 332.9,177.3 326.9,183.5 322.8,185.6 306.5,185.9 300.3,184.9 287.8,182 281.4,179.8 273.2,176.6 265.1,172.3 259,166.1 257,162 256,158.9 256,152.7 257.1,149.7 259.1,145.5" },
                    { t: "poly", p: "169,482.2 169,473 171,469.9 174,466.8 179,463.7 185.1,460.5 200.5,455.1 212.1,452 224.5,449.2 229.6,448.2 236.7,448.3 240.8,450.4 246.9,456.6 248.9,459.7 249,467.9 246,472 242,476.1 236,481.3 228.8,485.5 224.7,487.7 215.3,492 212.1,493 195.5,497.9 189.4,498.8 184.3,498.7 180.2,496.6 172.1,488.4" },
                    { t: "poly", p: "56.1,490.4 48,482.2 46,476 46,469.9 47,465.8 48,463.7 55.1,456.5 63.2,455.4 73.4,455.2 79.6,456.1 97.5,459.1 106.8,461.4 110.9,462.5 116.9,464.6 119,465.7 126,472.9 127,475 128,478.1 128,484.2 127,486.3 120.9,492.5 116.8,494.5 108.7,496.7 83.8,497 71.3,494.8 61.2,492.5 58.1,491.5" }
                  ]
                },
                {
                  id: "cellekjerne",
                  navn: "Cellekjerne",
                  bestemt: "cellekjernen",
                  forklaring: "Inneholder DNA og styrer cellens funksjoner. Den er cellens kontrollsenter.",
                  former: [
                    { t: "poly", p: "210,239 210,221 213,212 216,206 219,202 228,193 236,188 242,186 251,184 259,183 267,183 274,184 280,185 288,187 298,192 307,200 312,205 316,211 321,221 323,228 324,234 324,249 323,254 321,260 318,266 316,269 306,279 301,282 293,286 281,290 277,291 271,292 256,292 250,291 247,290 240,287 238,286 235,284 231,281 228,278 223,272 219,266 218,264 214,255" }
                  ]
                },
                {
                  id: "mitokondrie",
                  navn: "Mitokondrier",
                  bestemt: "mitokondriene",
                  forklaring: "Her skjer celleåndingen: Glukose og oksygen blir til energi som cellen kan bruke.",
                  rettelse: "På figuren står det «åndedrettsvern». Det riktige ordet er celleånding.",
                  sammenheng: "Plantecellen trenger mitokondrier også, for den trenger energi hele døgnet.",
                  former: [
                    { t: "poly", p: "163,175.7 163.2,166.1 165.5,158.7 167.6,154.5 177.3,145.1 181.5,143.1 188.9,143 193.1,145 196.3,147 208.3,158.5 212.7,164.9 213.8,167 217,175.7 218,179 217.7,197.1 215.5,202.4 213.3,205.5 204.8,213.9 200.5,215.9 194.2,216 191,215 186.8,213 172.6,199.5 168.3,193 167.2,190.9 165,184.4" },
                    { t: "poly", p: "274.3,467.1 274,452.1 276.1,443.4 277.2,440.2 282.7,430.5 296.8,417 300,415 302.1,414 305.3,413 306.3,413 308.4,414 320.1,422.4 327.6,429.8 328.7,434 329,449.9 324.8,462.9 322.6,467.2 320.4,470.4 305.3,485 301,487 297.9,488 293.6,488 290.5,486.9 288.4,485.9 277.6,475.5 276.5,473.4" }
                  ]
                },
                {
                  id: "ribosomer",
                  navn: "Ribosomer",
                  bestemt: "ribosomene",
                  forklaring: "Her lages proteinene (proteinsyntese), etter oppskriften i DNA-et.",
                  former: [
                    { t: "dot", x: 307.1, y: 297.3, r: 4.5 },
                    { t: "dot", x: 251.3, y: 305, r: 4.5 },
                    { t: "dot", x: 319.9, y: 309.2, r: 4.5 },
                    { t: "dot", x: 304.2, y: 308.8, r: 4.5 },
                    { t: "dot", x: 273.4, y: 313.7, r: 4.5 },
                    { t: "dot", x: 285.6, y: 314, r: 4.5 },
                    { t: "dot", x: 258.2, y: 327.6, r: 4.5 },
                    { t: "dot", x: 277.9, y: 331.9, r: 4.5 },
                    { t: "dot", x: 302.7, y: 332, r: 4.5 },
                    { t: "dot", x: 323.6, y: 340, r: 4.5 },
                    { t: "dot", x: 264, y: 344.5, r: 4.5 },
                    { t: "dot", x: 281.6, y: 353.1, r: 4.5 },
                    { t: "dot", x: 301.5, y: 353, r: 4.5 },
                    { t: "dot", x: 310.2, y: 362, r: 4.5 },
                    { t: "dot", x: 287.5, y: 370.1, r: 4.5 },
                    { t: "dot", x: 273, y: 376.5, r: 4.5 },
                    { t: "dot", x: 310, y: 387.6, r: 4.5 },
                    { t: "dot", x: 289.8, y: 391.1, r: 4.5 },
                    { t: "dot", x: 274.8, y: 413.2, r: 4.5 }
                  ]
                }
              ]
            },
            {
              id: "bakterie",
              navn: "Bakterie",
              bestemt: "bakterien",
              svg: f => TEGN.bakterie(f),
              maksbredde: 640,
              intro: "Bakterier er encellede og mye mindre enn dyreceller og planteceller. De har ingen cellekjerne.",
              mangler: "Cellekjerne, mitokondrier og kloroplaster.",
              tegn: "Tegn en avlang celle med cellevegg ytterst og cellemembran innenfor. Bakterien har ingen cellekjerne, så DNA-et tegnes som en floke midt i cellen.",
              deler: [
                {
                  id: "cellevegg",
                  navn: "Cellevegg",
                  bestemt: "celleveggen",
                  forklaring: "Stivt lag ytterst som gir form og beskytter bakterien.",
                  sammenheng: "Mange antibiotika, som penicillin, hindrer bakterien i å bygge cellevegg."
                },
                {
                  id: "cellemembran",
                  navn: "Cellemembran",
                  bestemt: "cellemembranen",
                  forklaring: "Tynn hinne innenfor celleveggen. Den styrer hva som går inn og ut."
                },
                {
                  id: "cytoplasma",
                  navn: "Cytoplasma",
                  bestemt: "cytoplasmaet",
                  forklaring: "Cellevæsken og det som ligger i den."
                },
                {
                  id: "dna",
                  navn: "DNA (arvestoff)",
                  bestemt: "DNA-et",
                  forklaring: "Bakterier har ingen cellekjerne. DNA-et ligger fritt i cytoplasmaet.",
                  sammenheng: "At bakterier ikke har cellekjerne, er den største forskjellen fra dyreceller og planteceller."
                },
                {
                  id: "ribosomer",
                  navn: "Ribosomer",
                  bestemt: "ribosomene",
                  forklaring: "Her lages proteinene."
                }
              ]
            },
            {
              id: "virus",
              navn: "Virus",
              bestemt: "viruset",
              svg: f => TEGN.virus(f),
              maksbredde: 380,
              intro: "Et virus er ikke en celle, og det er mye mindre enn en bakterie. Det kan bare formere seg inne i en levende celle.",
              mangler: "Cellemembran, cytoplasma og ribosomer. Viruset er ikke en celle.",
              tegn: "Tegn arvestoffet inni en kappe av protein.",
              deler: [
                {
                  id: "arvestoff",
                  navn: "Arvestoff (DNA eller RNA)",
                  bestemt: "arvestoffet",
                  forklaring: "Oppskriften på hvordan nye virus skal lages. Inne i en levende celle bruker viruset cellen til å lage kopier av seg selv."
                },
                {
                  id: "kapsid",
                  navn: "Proteinkappe",
                  bestemt: "proteinkappen",
                  forklaring: "Et skall av protein som beskytter arvestoffet."
                }
              ]
            }
          ]
        },
        {
          type: "kolonner",
          id: "sammenlikn",
          tittel: "Sammenlikn cellene",
          tekst: "Mål 5. Dyreceller, planteceller og bakterier er celler. Virus er ikke celler. Virus er mye mindre enn bakterier, og bakterier er mye mindre enn dyreceller og planteceller.",
          kolonner: [
            [
              {
                type: "sjekktabell",
                kort: true,
                tittel: "Fyll ut tabellen",
                kolonner: ["Dyre\u00adcelle", "Plante\u00adcelle", "Bak\u00adterie", "Virus"],
                rader: [
                  ["Cellemembran", [1, 1, 1, 0], "Virus har ingen cellemembran."],
                  ["Cellevegg", [0, 1, 1, 0], "Planter og bakterier har cellevegg, dyreceller har ikke."],
                  ["Cellekjerne", [1, 1, 0, 0], "Bakterier har DNA, men ingen cellekjerne."],
                  ["DNA (arvestoff)", [1, 1, 1, 1], "Alle har arvestoff. Virus kan ha DNA eller RNA."],
                  ["Cytoplasma", [1, 1, 1, 0], "Virus er ikke en celle og har ikke cytoplasma."],
                  ["Ribosomer", [1, 1, 1, 0], "Virus har ikke ribosomer. Det bruker cellens ribosomer."],
                  ["Mitokondrier", [1, 1, 0, 0], "Både dyreceller og planteceller trenger celleånding."],
                  ["Kloroplaster", [0, 1, 0, 0], "Bare planteceller har kloroplaster."],
                  ["Stor vakuole", [0, 1, 0, 0], "Bare planteceller har en stor vakuole."],
                  ["Golgi-apparat", [1, 1, 0, 0], "Bakterier og virus har ikke Golgi-apparat."]
                ]
              }
            ],
            [
              {
                type: "tekst",
                kort: true,
                tittel: "Det viktigste",
                punkter: [
                  "Bare planteceller har cellevegg av cellulose, kloroplaster og stor vakuole.",
                  "Bakterier har DNA, men ingen cellekjerne.",
                  "Virus er ikke celler. De er arvestoff i en kappe av protein."
                ]
              },
              {
                type: "sporsmal",
                kort: true,
                tittel: "Oppbygning og funksjon",
                tekst: "Trykk for å se hvorfor.",
                liste: [
                  ["Planteceller har cellevegg.", "Planter har ikke skjelett. Celleveggen gir støtte og holder planten oppreist."],
                  ["Planteceller har kloroplaster.", "Med kloroplastene lager planten sin egen næring ved fotosyntese. Dyr må spise for å få næring. Bare plantecellene som får lys, har kloroplaster."],
                  ["Planteceller har en stor vakuole.", "Vakuolen presser mot celleveggen og gjør cellen stiv. Når planten mangler vann, krymper vakuolene, og planten visner."],
                  ["Muskelceller har mange mitokondrier.", "Muskler trenger mye energi, og energien lages i mitokondriene."],
                  ["Dyreceller har ikke cellevegg.", "Uten stiv cellevegg kan dyrecellene endre form. Hvite blodceller kan for eksempel klemme seg ut av blodårene for å spise bakterier."]
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      id: "immunforsvar",
      navn: "Immunforsvaret",
      tittel: "Immunforsvaret",
      ingress: "Mål 6 og 7. Kroppen har et ytre og et indre forsvar. Kommer et smittestoff forbi det ytre forsvaret, tar det indre over.",
      blokker: [
        {
          type: "kort",
          piler: true,
          piltekst: ["kommer forbi", "trengs mer hjelp"],
          kort: [
            { merke: "Ytre forsvar", merkefarge: "rosa", farge: "rosa", tittel: "Holder smittestoffene ute", tekst: "Huden, slimhinner og flimmerhår, tårer, spytt og magesyre.", nederst: "Virker hele tiden" },
            { merke: "Indre forsvar: medfødt", farge: "fiolett", tittel: "Rask reaksjon, lik mot alle", tekst: "Eteceller, betennelse og feber.", nederst: "Starter med en gang" },
            { merke: "Indre forsvar: tillært", merkefarge: "gronn", farge: "gronn", tittel: "Treffer ett smittestoff, og husker det", tekst: "B-lymfocytter, T-dreperceller og hukommelsesceller.", nederst: "Noen dager første gang, raskt neste gang" }
          ]
        },
        {
          type: "figur",
          id: "ytre",
          tittel: "Det ytre forsvaret",
          tekst: "Trykk på tallene og se hvordan kroppen holder smittestoffer ute.",
          figurer: [
            {
              id: "kropp",
              navn: "Kroppens mur",
              svg: () => TEGN.kropp(),
              bredde: 300,
              hoyde: 410,
              maksbredde: 320,
              intro: "Det ytre forsvaret hindrer smittestoffer i å komme inn i kroppen. Det virker hele tiden, mot alle smittestoffer.",
              deler: [
                {
                  id: "oyne",
                  navn: "Øynene",
                  forklaring: "Tårer skyller bort støv og mikrober, og de inneholder stoffer som dreper bakterier.",
                  pin: [262, 30],
                  peker: [163, 50]
                },
                {
                  id: "nese",
                  navn: "Nesa",
                  forklaring: "Nesehår og slim fanger støv og mikrober. Nysing blåser dem ut.",
                  pin: [36, 46],
                  peker: [150, 64]
                },
                {
                  id: "munn",
                  navn: "Munnen",
                  forklaring: "Spytt dreper noen bakterier og skyller resten ned i magen.",
                  pin: [262, 92],
                  peker: [156, 79]
                },
                {
                  id: "luftveier",
                  navn: "Luftveiene",
                  forklaring: "Slimhinnene fanger mikrober, og flimmerhår feier slimet opp mot halsen, så vi kan hoste det ut eller svelge det.",
                  pin: [36, 130],
                  peker: [150, 118]
                },
                {
                  id: "hud",
                  navn: "Huden",
                  forklaring: "En tett mur som holder smittestoffer ute. Et sår er en åpning i muren.",
                  pin: [36, 214],
                  peker: [70, 214]
                },
                {
                  id: "mage",
                  navn: "Magesekken",
                  forklaring: "Magesyra er så sur at den dreper de fleste mikrobene i maten.",
                  pin: [262, 180],
                  peker: [168, 206]
                },
                {
                  id: "tarm",
                  navn: "Tarmen",
                  forklaring: "Gode bakterier i tarmen tar plassen, så skadelige bakterier har vanskelig for å slå seg ned.",
                  pin: [262, 262],
                  peker: [176, 252]
                }
              ]
            }
          ]
        },
        {
          type: "tabell",
          id: "indre",
          tittel: "Det indre forsvaret: medfødt og tillært",
          tekst: "Mål 7. Begge delene virker inne i kroppen, og de samarbeider.",
          kolonner: ["", "Medfødt immunforsvar", "Tillært immunforsvar"],
          rader: [
            ["Når får vi det?", "Vi har det fra vi blir født.", "Det bygges opp gjennom livet, hver gang vi møter et nytt smittestoff eller får en vaksine."],
            ["Hva angriper det?", "Alle inntrengere, på samme måte.", "Bare ett bestemt smittestoff."],
            ["Hvor raskt?", "Med en gang.", "Noen dager første gang. Mye raskere neste gang."],
            ["Husker det?", "Nei.", "Ja, med hukommelsesceller. Derfor kan vi bli immune."],
            ["Viktige deler", "Eteceller, betennelse og feber.", "B-lymfocytter, T-dreperceller og hukommelsesceller."]
          ]
        },
        {
          type: "kort",
          fortsett: true,
          tittel: "Cellene i immunforsvaret",
          kort: [
            { ikon: () => TEGN.ikon('etecelle', 'Eteceller'), merke: "Medfødt", tittel: "Eteceller", tekst: "Spiser bakterier, virus og døde celler." },
            { ikon: () => TEGN.ikon('blymfocytt', 'B-lymfocytter'), merke: "Tillært", merkefarge: "gronn", tittel: "B-lymfocytter", tekst: "Lager antistoffer. Antistoffene passer til ett bestemt smittestoff og gjør det uskadelig." },
            { ikon: () => TEGN.ikon('tdreper', 'T-dreperceller'), merke: "Tillært", merkefarge: "gronn", tittel: "T-dreperceller", tekst: "Dreper kroppens egne celler som er infisert av virus." },
            { ikon: () => TEGN.ikon('hukommelse', 'Hukommelsesceller'), merke: "Tillært", merkefarge: "gronn", tittel: "Hukommelsesceller", tekst: "Husker smittestoffet i mange år, så forsvaret går mye raskere neste gang." }
          ]
        },
        {
          type: "kolonner",
          fortsett: true,
          kolonner: [
            [
              {
                type: "tekst",
                kort: "tint",
                tittel: "Sirkulasjonssystemet",
                tekst: "Hjertet, blodårene og blodet. Blodet frakter de hvite blodcellene og antistoffene rundt i hele kroppen, til der det er en infeksjon."
              }
            ],
            [
              {
                type: "tekst",
                kort: "tint",
                tittel: "Lymfesystemet",
                tekst: "Lymfeårer og lymfeknuter. I lymfeknutene møter lymfocyttene smittestoffer og settes i gang. Derfor kan lymfeknutene på halsen hovne opp når du er syk."
              }
            ]
          ]
        },
        {
          type: "rekkefolge",
          tittel: "Øv: Sett i riktig rekkefølge",
          tekst: "Du tråkker på en spiker, og bakterier kommer inn i foten. Sett stegene i riktig rekkefølge.",
          steg: [
            "Bakteriene kommer inn gjennom såret. Det ytre forsvaret er brutt.",
            "Det medfødte forsvaret: Det blir betennelse, og eteceller kommer og spiser bakterier.",
            "Det tillærte forsvaret kommer i gang: B-lymfocytter lager antistoffer mot akkurat denne bakterien.",
            "Antistoffene fester seg til bakteriene, så de blir uskadelige og lettere å spise for etecellene.",
            "Bakteriene er borte. Hukommelsesceller blir igjen i kroppen og husker bakterien."
          ]
        }
      ]
    },
    {
      id: "vaksiner",
      navn: "Vaksiner",
      tittel: "Vaksiner",
      ingress: "Mål 8 og 9. En vaksine trener det tillærte immunforsvaret før du blir smittet, uten at du blir syk.",
      blokker: [
        {
          type: "trinn",
          trinn: [
            ["Vaksinen", "inneholder svekkede eller drepte smittestoffer, eller deler av dem."],
            ["Immunforsvaret øver", "B-lymfocytter lager antistoffer. Du blir ikke syk."],
            ["Hukommelsesceller", "blir igjen i kroppen og husker smittestoffet."],
            ["Ekte smitte", "Hukommelsescellene kjenner igjen smittestoffet. Forsvaret slår raskt til, og du blir ikke syk."]
          ]
        },
        {
          type: "rekkefolge",
          fortsett: true,
          tittel: "Øv: Sett i riktig rekkefølge",
          tekst: "Slik virker en vaksine.",
          steg: [
            "Du får en vaksine med svekkede eller drepte smittestoffer, eller deler av dem.",
            "Immunforsvaret reagerer: B-lymfocytter lager antistoffer, uten at du blir syk.",
            "Det blir igjen hukommelsesceller i kroppen.",
            "Senere blir du smittet av det ekte smittestoffet.",
            "Hukommelsescellene kjenner det igjen, og forsvaret slår raskt til. Du blir ikke syk."
          ]
        },
        {
          type: "egen",
          navn: "flokk",
          id: "flokk",
          tittel: "Flokkimmunitet",
          tekst: "Mål 9. Her er 300 personer. 12 av dem kan ikke vaksineres, for eksempel nyfødte og syke. Velg hvor mange av de andre som er vaksinert, og slipp løs smitten."
        },
        {
          type: "tekst",
          id: "folkehelse",
          tittel: "Vaksiner og folkehelsen",
          stil: "strek",
          punkter: [
            ["Færre blir syke og dør", "Sykdommer som polio og difteri, som tidligere rammet mange barn i Norge, er nesten borte her."],
            ["Barnevaksinasjonsprogrammet", "Alle barn i Norge får gratis og frivillige vaksiner fra de er 6 uker til 10. trinn. Programmet beskytter mot 12 alvorlige sykdommer, for eksempel kikhoste, polio og meslinger."],
            ["Flokkimmunitet", "Når nesten alle er vaksinert, klarer ikke smitten å spre seg. Da er også nyfødte og syke som ikke kan vaksineres, beskyttet."],
            ["Hvis for få vaksinerer seg", "kan sykdommene komme tilbake og spre seg igjen."]
          ],
          kilde: [
            "Folkehelseinstituttet: Vaksiner i Norge",
            "https://www.fhi.no/he/fr/folkehelserapporten/smitte/vaksiner-i-norge/"
          ]
        }
      ]
    },
    {
      id: "antibiotika",
      navn: "Antibiotika",
      tittel: "Antibiotika",
      ingress: "Mål 10. Antibiotika er medisiner som dreper bakterier eller hindrer dem i å formere seg.",
      blokker: [
        {
          type: "bilde",
          svg: () => TEGN.bakterie(),
          bredde: 360,
          hoyde: 200,
          overskrift: "Antibiotika angriper det bakterier har, men cellene våre ikke har",
          punkter: [
            { x: 110, y: 42, tittel: "Celleveggen.", tekst: "Penicillin hindrer bakterien i å bygge cellevegg. Cellene våre har ingen cellevegg, så de tar ikke skade." },
            { x: 236, y: 141, tittel: "Ribosomene.", tekst: "Noen antibiotika stopper bakteriens ribosomer, så bakterien ikke kan lage proteiner." }
          ],
          merknad: {
            tittel: "Virker ikke mot virus",
            tekst: "Virus har ikke cellevegg eller ribosomer, så det finnes ingenting for antibiotikaen å angripe. Forkjølelse og influensa skyldes virus, og da hjelper ikke antibiotika."
          }
        },
        {
          type: "egen",
          navn: "petri",
          id: "resistens",
          tittel: "Slik blir bakterier resistente",
          tekst: "Trykk på knappene i rekkefølge og se hva som skjer med bakteriene."
        },
        {
          type: "kolonner",
          kolonner: [
            [
              {
                type: "tekst",
                tittel: "Hvorfor er resistens en trussel?",
                punkter: [
                  "Vanlige infeksjoner kan bli vanskelige eller umulige å behandle.",
                  "Operasjoner og kreftbehandling er avhengige av antibiotika som virker.",
                  "Resistente bakterier kan spre seg mellom mennesker og mellom land."
                ]
              }
            ],
            [
              {
                type: "tekst",
                tittel: "Dette kan vi gjøre",
                stil: "gronn",
                punkter: [
                  "Bruk antibiotika bare når legen sier at du trenger det, aldri mot forkjølelse eller influensa.",
                  "Ta antibiotikaen akkurat slik legen har sagt.",
                  "Ikke del antibiotika med andre. Lever rester på apoteket.",
                  "Vask hendene og ta vaksiner. Da blir det færre infeksjoner."
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
};
