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
# The bibliography the volumes cite (folio/references/): built first, so each
# \cite links its entry and the block panel lists it (owner, 2026-12-04:
# "these should be proper references, linked, in side panel").
BIB=_bib; rm -rf "$BIB"
bun run folio-assistant-core/scripts/bibliography-page.ts --site "$BIB" --instance information-theory
bun run .github/folio-tools/md-pages-to-html.ts "$BIB/en"
# The panel's edit, source and suggest links open the branch the page was built
# from. A pull request's preview shows text that exists only on its own branch,
# so a link to main's copy is a 404 until the change merges (owner, 2026-12-04).
EDIT_BRANCH="${GITHUB_HEAD_REF:-${GITHUB_REF_NAME:-main}}"
bun run folio-assistant-core/scripts/build-document-site.ts --out "$OUT" --bibliography-url ../folio-assistant-core/bibliography/references/ --edit-branch "$EDIT_BRANCH" "${LEAN[@]}"
# One copy per locale directory, so the relative link holds on every version of a page.
for loc in "$OUT"/*/; do
  [ -d "$loc" ] && ls "$loc" | grep -q -E '^(mathlib-|information-theory)' || continue
  mkdir -p "$loc/folio-assistant-core"; rm -rf "$loc/folio-assistant-core/bibliography"
  cp -r "$BIB/en/folio-assistant-core/bibliography" "$loc/folio-assistant-core/bibliography"
done
[ -d "$BIB/v0" ] && { mkdir -p "$OUT/v0"; cp -r "$BIB/v0/." "$OUT/v0/"; }
if [ -d "$STAGE/site/en/lean" ]; then
  mkdir -p "$OUT/en"
  rm -rf "$OUT/en/lean"
  cp -r "$STAGE/site/en/lean" "$OUT/en/lean"
fi

# A volume preview builds every volume, but only its own volume's exposition is
# on its branch: the others are still the generated stubs. On a volume branch,
# send each other volume to the preview of its own branch, keeping the path and
# the anchor (owner, 2026-12-04: cross-volume links go to each volume's own
# preview). On master, or any other branch, nothing is redirected.
BRANCH="${FOLIO_PREVIEW_BRANCH:-${GITHUB_HEAD_REF:-${GITHUB_REF_NAME:-}}}"
PREVIEWS="${FOLIO_PREVIEW_BASE:-https://litlfred.github.io/mathlib4/branches}"
case "$BRANCH" in
  claude/project-thread-nlpr8f) OWN=information-theory ;;
  claude/project-thread-nlpr8f-*) OWN="mathlib-${BRANCH#claude/project-thread-nlpr8f-}" ;;
  *) OWN= ;;
esac
if [ -n "$OWN" ]; then
  find "$OUT" -maxdepth 2 -type d \( -name 'mathlib-*' -o -name information-theory \) | while read -r dir; do
    vol=$(basename "$dir"); [ "$vol" = "$OWN" ] && continue
    if [ "$vol" = information-theory ]; then slug=claude-project-thread-nlpr8f; else slug="claude-project-thread-nlpr8f-${vol#mathlib-}"; fi
    find "$dir" -name '*.html' | while read -r page; do
      rel="${page#"$OUT"/}"; target="$PREVIEWS/$slug/$rel"
      cat > "$page" <<HTML
<!doctype html><html><head><meta charset="utf-8"><title>Moved to its own preview</title>
<meta http-equiv="refresh" content="0; url=$target">
<script>location.replace("$target" + location.hash);</script></head>
<body><p>This volume's exposition is on its own preview: <a href="$target">$target</a>.</p></body></html>
HTML
    done
  done
  echo "build-site: other volumes redirect to their own previews (own: $OWN)"
fi

# QA report (skill lean-library-ingestion, step 9): one report per volume and a
# summary dashboard, published with the preview at en/qa/. A branch checks only
# the volume it rewrites; the other volumes in its tree are redirected above.
# Not --strict yet: every volume still has open findings (owner decides when the
# gate blocks deploys). Owner, 2026-12-04: "make sure qa reports for issues we
# are finding in the mathlib4 lean -> paper process".
QA_ARGS=()
[ -n "$OWN" ] && QA_ARGS=(--folio "folio/$OWN")
bun run folio-assistant-sci/scripts/lean-volume-qa.ts --repo . "${QA_ARGS[@]}" --site "$OUT" --out "$OUT/en/qa" \
  --blob "https://github.com/${GITHUB_REPOSITORY:-litlfred/mathlib4}/blob/${GITHUB_SHA:-HEAD}" || echo "::warning::lean-volume-qa failed to run"
