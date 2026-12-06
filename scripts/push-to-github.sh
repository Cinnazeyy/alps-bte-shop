#!/usr/bin/env bash
set -euo pipefail

# Push the shop to the GitHub user profile (project page).
# The repository must exist first; GitHub does not create repositories via git push.
cd "$(dirname "$0")/.."

REPO_SLUG="Cinnazeyy/alps-bte-shop"
REPO_URL="git@github.com:${REPO_SLUG}.git"
PAGES_URL="https://cinnazeyy.github.io/alps-bte-shop/"

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "$REPO_URL"
else
  git remote set-url origin "$REPO_URL"
fi

if ! git ls-remote "$REPO_URL" >/dev/null 2>&1; then
  cat <<EOF
Das Repo ${REPO_SLUG} existiert noch nicht.

1. Öffne: https://github.com/new?name=alps-bte-shop&visibility=public
2. Leer anlegen (kein README, keine .gitignore, keine Lizenz).
3. Danach dieses Skript erneut ausführen.
EOF
  exit 1
fi

git push -u origin master

cat <<EOF

Push erfolgreich.
Jetzt auf GitHub: Settings -> Pages -> Source: GitHub Actions.
Nach dem Workflow-Lauf: ${PAGES_URL}
Deep-Links testen: ${PAGES_URL}lizenz , ${PAGES_URL}checkout , ${PAGES_URL}faq
EOF
