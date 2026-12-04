# Øvingssider

Øvingssider til prøver og fagsamtaler. Hver prøve får sin egen lenke, og de gamle blir liggende så elevene kan repetere.

- Alle emnene: https://christofferarn7-beep.github.io/ovingssider/
- Celler og immunforsvar: https://christofferarn7-beep.github.io/ovingssider/celler-og-immunforsvar/

Sidene har ingen innlogging og sender ingenting noe sted. Det elevene krysser av, lagres bare i nettleseren deres.

## Ny prøve

Si til Fredrick: «Lag en øvingsnettside til dette», og del læringsmålene, begrepslisten og figurene. Fredrick følger oppskriften i [FREDRICK.md](FREDRICK.md).

## Kort om oppsettet

- `emner/<emne>/emne.js` er innholdet i én side. Det er det eneste som må lages for en ny prøve.
- `motor/` er felles for alle sidene.
- `python3 verktoy/bygg.py` bygger alt til `site/`, `python3 verktoy/test.py <emne>` tester i Chrome, og `bash verktoy/publiser.sh "melding"` legger det ut.
- Den ferdige nettsiden ligger på grenen `gh-pages`.
