#!/usr/bin/env bash
# Assemble a clean publish directory (dist/) for Netlify, excluding internal
# files that should never be served publicly: docs/, tests/, scripts/, build
# inputs, and the confidential audit reports (*.docx / *.pdf / *.md).
#
# This keeps every file in the repo while ensuring only the public site ships.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

rm -rf dist
mkdir -p dist

for item in *; do
  case "$item" in
    dist|docs|tests|scripts|node_modules) continue ;;   # internal / build dirs
    *.docx|*.pdf|*.md)                     continue ;;   # audit reports / docs
    *) cp -r "$item" dist/ ;;
  esac
done

echo "dist/ prepared with public site contents:"
ls -1 dist
