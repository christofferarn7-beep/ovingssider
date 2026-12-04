# Øvingssider

Dette repoet lager øvingsnettsider til prøver og fagsamtaler. Hver prøve er én mappe i `emner/`, og innholdet står i `emner/<emne>/emne.js`.

- Les FREDRICK.md før du lager eller endrer et emne. Den er oppskriften.
- Bare læringsmålene: ikke legg til stoff, og ikke gjør det vanskeligere enn det elevene har fått.
- Ikke endre `motor/` for ett emne. Må du endre den, kjør `python3 verktoy/test.py --alle` etterpå.
- Bygg med `python3 verktoy/bygg.py`, test med `python3 verktoy/test.py <emne>` og publiser med `bash verktoy/publiser.sh "melding"`. Den ferdige siden ligger på grenen `gh-pages`.
