# AGENTS.md — Information Theory

This is a **folio**: the content repository. The authoring platform —
skills, schemas, MCP tools, the publication pipeline — is
[folio-assistant](https://github.com/litlfred/folio-assistant.git), checked out at `./`.

This file is the **agent-generic** source of truth, read natively by Claude
Code, Gemini CLI, Antigravity, Cursor and Copilot. `CLAUDE.md` and
`GEMINI.md` are thin stubs pointing here.

> **Content lives here; formalism lives in the platform.** If you are about to
> add a schema, a validator, a QA criterion or a skill, it belongs in
> folio-assistant, not in this repo. If you are about to add a chapter, a
> recommendation or a table, it belongs here.

## Content type: `paper`

A **paper** folio narrating a formal library. The mathematics is Mathlib's
own: every `definition`, `theorem`, `lemma`, `proposition`, `corollary` and
`proof` block names the Mathlib declaration it states in `lean.ref`
(`mathlib:<fully qualified name>`), so nothing is re-formalised here. Write
in the `lean-textbook` voice together with `milnor` (both in
folio-assistant-sci); the process is the `lean-library-ingestion` skill.

**Never edit `Mathlib/`** from a folio change: the library is the source the
narration cites, pinned by revision. One paper per mathematical library lives
under `folio/<slug>/`; `folio/<Library>/outline.md` is the proposed outline
each is written from. Locales: en (source), ar, es, fr, ru, zh.

## Layout

```
folio/information-theory/          the document
  information-theory.ts             its manifest — chapters, in reading order
  <chapter>/<chapter>.ts   a chapter manifest — sections, in reading order
  <chapter>/<root>.ts      a block manifest
  <chapter>/<root>.md      that block's prose
  <chapter>/<root>.jsonld  that block's knowledge-graph node (generated; committed)
folio/schema/            re-export shim for the platform's builders
test/results/block-qa/     QA verdicts, one per block, mirroring folio/ (machine-written working copy — published to qa-reports)
test/attestations/        reviewer judgements and baseline attestations (committed on main)
library/                   ingested source documents (read-only reference)
uploads/                   source PDFs, for offline citation verification
./              the platform
beans/                    the work plan (mounted from its declared branch)
todos/                    people's outstanding items (mounted likewise)
```

## Commands

```sh
bun run cat-harness-tools/src/index.ts --stdio --repo .   # the MCP server
bun run cat-harness-tools/src/index.ts --check-deps       # what's installed
bun run cat-harness-tools/pipeline/qa-sweep.ts folio  # QA every block
bun run cat-harness-tools/pipeline/gen-block-jsonld.ts   # every block's KG node (--check: current?)
```

Every block is a knowledge-graph node: its `.jsonld` is committed beside it,
and the document site publishes it. Re-run the generator after adding, moving
or editing a block; the site build fails while a node is missing or stale.

## QA — every block is checked from the first commit

`qa-sweep` runs every criterion a script can check against each block, and
writes one verdict file per block under `test/results/block-qa/`. Derived QA
verdicts live on the orphan `qa-reports` branch (published by CI), rather than
being committed to `main`. Judgements stay on `main` in `test/attestations/`.
The working copy under `test/results/` is machine-written.

The staging preview sweeps each pull request as well (`.github/workflows/staging.yml`),
so the review page's QA column reports that build. `.github/workflows/qa-sweep.yml`
runs the full sweep in CI, and `qa-sweep-nightly.yml` refreshes stale verdicts;
both are dispatch-only until you enable their triggers. Criteria that need an
agent's judgement (voice, exposition, adversarial review) are not run by the
sweep; they stay unaudited until an agent records them.

## Work plan — use `beans`

`beans/` and `todos/` are this folio's STATE. Where each is kept is declared
in `information-theory.json` — by default on its own branch,
`cat/information-theory/beans` and `cat/information-theory/todos`, mounted at those paths by the
session-start hook (`state:mount`) and never committed to `main`. Either way
the plan survives a fresh container and a sibling session sees it. Claim before
you work; never resolve a sibling's bean.

```sh
cat-harness-tools/scripts/install-beans.sh
beans list
beans create "<title>"
beans <id> --status in-progress
```

**Check before you create** — `beans create` is not idempotent and dedupes on
nothing, so re-entering a step duplicates the plan rather than no-op'ing.

## The skills are in the platform, not here

Ask for them by name and the agent loads them over MCP (`skill_fetch`):

| Package | What |
|---|---|
| `folio-core` | content-agnostic: bean coordination, editorial review, QA |
| `folio-document-adapter` | `document-authoring`, `document-structure`, `normative-statements`, `document-publishing` |

Do not copy a skill body into this repo. It will drift, and the platform's copy
is the one every other folio is reading.
