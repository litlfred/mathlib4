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
bun run folio-assistant-core/scripts/build-document-site.ts --out "$OUT" --bibliography-url ../bibliography/references/ --edit-branch "$EDIT_BRANCH" "${LEAN[@]}"
# One copy per locale directory, so the relative link holds on every version of a page.
# bibliography-page.ts writes a .gitignore of "*" into its output (the route is
# built at publish and never committed in the source tree). Copied into the site
# as is, it made the deploy's `git add` skip the whole bibliography, so every
# \cite link 404ed on the published pages. The copy drops it.
for loc in "$OUT"/*/; do
  [ -d "$loc" ] && ls "$loc" | grep -q -E '^(mathlib-|information-theory)' || continue
  rm -rf "$loc/bibliography"
  cp -r "$BIB/en/folio-assistant-core/bibliography" "$loc/bibliography"
  rm -f "$loc/bibliography/.gitignore"
done
[ -d "$BIB/v0" ] && { mkdir -p "$OUT/v0"; cp -r "$BIB/v0/." "$OUT/v0/"; }
if [ -d "$STAGE/site/en/lean" ]; then
  mkdir -p "$OUT/en"
  rm -rf "$OUT/en/lean"
  cp -r "$STAGE/site/en/lean" "$OUT/en/lean"
fi

# Standalone human reproduction & verification guide (docs/HOW-TO-BUILD.md -> /how-to-build/),
# linked from both the site landing page and the Lean declaration visualizer hub.
if [ -f docs/HOW-TO-BUILD.md ]; then
  mkdir -p "$OUT/how-to-build"
  python3 - "$OUT/how-to-build/index.md" "${GITHUB_REPOSITORY:-litlfred/mathlib4}" "$EDIT_BRANCH" <<'PY'
import pathlib, re, sys
dst, repo, branch = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3]
src = pathlib.Path("docs/HOW-TO-BUILD.md").read_text(encoding="utf-8")
def rewrite(m: re.Match) -> str:
    label, target = m.group(1), m.group(2)
    path, sep, frag = target.partition("#")
    rel = path.removeprefix("../")
    kind = "tree" if rel.endswith("/") else "blob"
    return f"[{label}](https://github.com/{repo}/{kind}/{branch}/{rel}{sep}{frag})"
src = re.sub(r"\[([^\]]+)\]\((\.\./[^)]+)\)", rewrite, src)
dst.write_text('---\ntitle: "How to Build and Independently Verify | mathlib4 & MathlibContrib"\n---\n\n' + src, encoding="utf-8")
PY
  bun run .github/folio-tools/md-pages-to-html.ts "$OUT/how-to-build"
  python3 - "$OUT" <<'PY'
import pathlib, sys
out = pathlib.Path(sys.argv[1])
landing = out / "index.html"
if landing.is_file():
    s = landing.read_text(encoding="utf-8")
    link = '<li><a href="how-to-build/">How to build and verify from source</a></li>\n'
    anchor = '<li><a href="about/contributing/">'
    if "how-to-build/" not in s and anchor in s:
        landing.write_text(s.replace(anchor, link + anchor, 1), encoding="utf-8")
lean_idx = out / "en" / "lean" / "index.html"
if lean_idx.is_file():
    s = lean_idx.read_text(encoding="utf-8")
    note = '<p><a href="../../how-to-build/">How to build &amp; verify locally</a> · <a href="https://github.com/litlfred/mathlib4/blob/main/docs/HOW-TO-BUILD.md">docs/HOW-TO-BUILD.md</a></p>\n'
    if "how-to-build/" not in s and "</h1>" in s:
        lean_idx.write_text(s.replace("</h1>", "</h1>\n" + note, 1), encoding="utf-8")
PY
fi

# QA report (skill lean-library-ingestion, step 9): one report per volume and a
# summary dashboard, published with the site at en/qa/. Every volume is on main
# now, so every build checks all of them.
# Not --strict yet: every volume still has open findings (owner decides when the
# gate blocks deploys). Owner, 2026-12-04: "make sure qa reports for issues we
# are finding in the mathlib4 lean -> paper process".
bun run folio-assistant-sci/scripts/lean-volume-qa.ts --repo . --site "$OUT" --out "$OUT/en/qa" \
  --blob "https://github.com/${GITHUB_REPOSITORY:-litlfred/mathlib4}/blob/${GITHUB_SHA:-HEAD}" || echo "::warning::lean-volume-qa failed to run"
