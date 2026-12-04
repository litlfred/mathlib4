#!/usr/bin/env bash
# Build this folio's site: the Lean KG render of the Mathlib declarations the
# volumes cite, then the document pages, then the render into the site.
#
# The volumes build no Lean: every block's lean.ref is `mathlib:<Decl>` with
# validation "external". Owner, 2026-12-04: "this was all supposed to be
# rednered nice lean". So the render is made from Mathlib's published doc-gen4
# site (folio-assistant-sci lean-kg-external, skill lean-html-docs §5), staged
# before the document pages so each block's ∀ pane loads its rendered
# declaration, and published at en/lean/ (the `lean` directory in
# information-theory.json).
#
# A failure to read the published docs leaves the pages without the render,
# never without a site: the ∀ pane then links to Mathlib's docs, as before.
set -euo pipefail
OUT="${1:-_site}"
STAGE=_lean
rm -rf "$STAGE"
LEAN=()
if bun run folio-assistant-sci/adapters/paper/lean/lean-kg-external.ts \
     --content-root folio --package mathlib --out "$STAGE/doc-data"; then
  bun run folio-assistant-sci/adapters/paper/lean/lean-kg-publish.ts \
    --doc-data "$STAGE/doc-data" --site "$STAGE/site" --route en/lean \
    --content-root folio --paper-base ../ --no-rail
  LEAN=(--lean-docs-index "$STAGE/site")
else
  echo "::warning::Mathlib's published docs could not be read; building without the Lean render"
fi
bun run folio-assistant-core/scripts/build-document-site.ts --out "$OUT" "${LEAN[@]}"
if [ -d "$STAGE/site/en/lean" ]; then
  mkdir -p "$OUT/en"
  rm -rf "$OUT/en/lean"
  cp -r "$STAGE/site/en/lean" "$OUT/en/lean"
fi
