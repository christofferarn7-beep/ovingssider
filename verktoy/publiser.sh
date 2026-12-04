#!/usr/bin/env bash
# Bygger alt, lagrer kildekoden på main og legger den ferdige nettsiden på gh-pages.
# Bruk:  bash verktoy/publiser.sh "Kort melding om hva som er nytt"
# Meldingen kan ha flere linjer, for eksempel med Co-Authored-By nederst.
set -euo pipefail
cd "$(dirname "$0")/.."
MELDING="${1:-Oppdater øvingssidene}"

python3 verktoy/bygg.py

git add -A
if ! git diff --cached --quiet; then git commit -q -m "$MELDING"; fi
git push -q origin HEAD:main

TMP="$(mktemp -d)"
NY=""
if git ls-remote --exit-code --heads origin gh-pages >/dev/null 2>&1; then
  git fetch -q origin gh-pages
  git worktree add -q --detach "$TMP" FETCH_HEAD
else
  NY="gh-pages-ny-$$"
  git worktree add -q --detach "$TMP"
  (cd "$TMP" && git checkout -q --orphan "$NY" && git rm -rqf . >/dev/null)
fi
find "$TMP" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a site/. "$TMP"/
(
  cd "$TMP"
  git add -A
  if ! git diff --cached --quiet; then git commit -q -m "$MELDING"; fi
  git push -q origin HEAD:gh-pages
)
git worktree remove --force "$TMP"
if [ -n "$NY" ]; then git branch -D -q "$NY" 2>/dev/null || true; fi
echo "Publisert. GitHub bruker et minutt eller to på å oppdatere nettsiden."
