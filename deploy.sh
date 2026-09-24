#!/usr/bin/env bash
# One-shot: push this portfolio to GitHub and let GitHub Actions deploy it to Pages.
#
# Usage:
#   ./deploy.sh                       # repo "portfolio" under Pavan-PM-Portfolio
#   ./deploy.sh <github-user> <repo>  # any other account / repo name
#
# Requires: git, and either the GitHub CLI (gh, logged in) or an empty repo you've
# already created at https://github.com/<user>/<repo>.
set -euo pipefail

GH_USER="${1:-Pavan-PM-Portfolio}"
REPO="${2:-portfolio}"
REMOTE="https://github.com/${GH_USER}/${REPO}.git"

cd "$(dirname "$0")"

echo "▶ Installing and building locally to make sure everything compiles…"
npm ci
npm run build

if [ ! -d .git ]; then
  git init -b main
fi
git add -A
git commit -m "Portfolio: cinematic PM case-study site" || echo "(nothing new to commit)"

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  if ! gh repo view "${GH_USER}/${REPO}" >/dev/null 2>&1; then
    echo "▶ Creating GitHub repo ${GH_USER}/${REPO}…"
    gh repo create "${GH_USER}/${REPO}" --public --source=. --remote=origin
  fi
  echo "▶ Enabling GitHub Pages (source: GitHub Actions)…"
  gh api -X POST "repos/${GH_USER}/${REPO}/pages" -f build_type=workflow >/dev/null 2>&1 \
    || gh api -X PUT "repos/${GH_USER}/${REPO}/pages" -f build_type=workflow >/dev/null 2>&1 || true
fi

git remote get-url origin >/dev/null 2>&1 || git remote add origin "$REMOTE"
echo "▶ Pushing to ${REMOTE}…"
git push -u origin main

if [ "$REPO" = "$(echo "$GH_USER" | tr '[:upper:]' '[:lower:]').github.io" ]; then
  URL="https://$(echo "$GH_USER" | tr '[:upper:]' '[:lower:]').github.io/"
else
  URL="https://$(echo "$GH_USER" | tr '[:upper:]' '[:lower:]').github.io/${REPO}/"
fi
echo ""
echo "✔ Pushed. The 'Deploy to GitHub Pages' workflow is now building."
echo "  If this is the first deploy: repo → Settings → Pages → Source = 'GitHub Actions'."
echo "  Live in ~2 minutes at: ${URL}"
