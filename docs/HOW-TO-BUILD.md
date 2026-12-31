# How to Build and Independently Verify (`litlfred/mathlib4`)

This guide explains how any reader or referee can reproduce and verify every component of [`litlfred/mathlib4`](https://github.com/litlfred/mathlib4) from a clean machine using standard open-source tools (`git`, `elan`, `lake`, `bun`, and `python3`), **with no AI tooling or proprietary services required**.

Companion downstream monograph build & verification guide ([`litlfred/qou`](https://github.com/litlfred/qou)):
- **GitHub source:** [`litlfred/qou/docs/HOW-TO-BUILD.md`](https://github.com/litlfred/qou/blob/main/docs/HOW-TO-BUILD.md)
- **Published web guide:** [`https://litlfred.github.io/qou/how-to-build/`](https://litlfred.github.io/qou/how-to-build/)

---

## Architecture Overview: Two Lean Toolchains + One HTML Treatise Overlay

This repository hosts three non-interfering layers:

| Layer | Directory | Lean Toolchain | Purpose |
|---|---|---|---|
| **1. `MathlibContrib`** | [`MathlibContrib/`](../MathlibContrib/) | `leanprover/lean4:v4.35.0` | Standalone Lake package of general-purpose mathematical theorems contributed from [`litlfred/qou`](https://github.com/litlfred/qou). Builds against pinned upstream Mathlib (`56a005855ea17e0b0958f73ec801ae140b0a1679`) via [`MathlibContrib/lakefile.toml`](../MathlibContrib/lakefile.toml) and [`MathlibContrib/lake-manifest.json`](../MathlibContrib/lake-manifest.json). Never modifies root `Mathlib/`. |
| **2. Root `Mathlib`** | [`Mathlib/`](../Mathlib/), [`lakefile.lean`](../lakefile.lean) | `leanprover/lean4:v4.37.0-rc1` | Upstream Mathlib4 tree (`Mathlib.lean`, `MathlibTest/`, `Archive/`, `Counterexamples/`), untouched by `MathlibContrib/` and `folio/`. |
| **3. Mathlib as a Treatise** | [`folio/`](../folio/) | None required at site build (reads published `doc-gen4` JSON + source declarations) | Multi-volume Bourbaki-style exposition of Mathlib across 26 mathematical volumes and 6 UN languages, published at [`https://litlfred.github.io/mathlib4/`](https://litlfred.github.io/mathlib4/) with the cited Lean declaration visualizer at [`/en/lean/`](https://litlfred.github.io/mathlib4/en/lean/). |

Because `elan` switches Lean toolchains automatically per directory via each directory's `lean-toolchain` file, commands run inside `MathlibContrib/` automatically invoke `leanprover/lean4:v4.35.0`, while commands run at the repository root invoke `leanprover/lean4:v4.37.0-rc1`.

---

## 1. Prerequisites

| Tool | Required For | Minimum Version & Official Install |
|---|---|---|
| **`git` & `curl`** | All workflows | Standard OS package manager (`xcode-select --install` on macOS; `apt install git curl` on Debian/Ubuntu) |
| **`elan`** (Lean version manager) | `MathlibContrib` & `Mathlib` kernel verification | Installs Lean `v4.35.0` and `v4.37.0-rc1` automatically on first `lake` invocation:<br>`curl -sSf https://raw.githubusercontent.com/leanprover/elan/master/elan-init.sh \| sh -s -- -y --default-toolchain none`<br>Then ensure `~/.elan/bin` is on your `PATH` (`export PATH="$HOME/.elan/bin:$PATH"`). |
| **Disk & RAM** | Lean builds | **Fast cached build:** ~12 GB free disk, 8+ GB RAM.<br>**Cold from-source build:** ~16 GB free disk, 16+ GB RAM (or 8 GB RAM with `LEAN_NUM_THREADS=1`). |
| **`bun`** *(optional)* | Building the HTML treatise & Lean visualizer site locally | `bun >= 1.3` (`curl -fsSL https://bun.sh/install \| bash`) |
| **`node` / `npm`** *(optional)* | Offline/firewalled cold build of `ProofWidgets4` TypeScript bundle only | Node.js >= 18 (only needed if GitHub release downloads are blocked during a cold from-source build) |

Clone the repository once:

```bash
git clone https://github.com/litlfred/mathlib4.git
cd mathlib4
```

---

## 2. Fast Path: Verify `MathlibContrib` (`v4.35.0`) with Prebuilt Mathlib Cache (~5–15 min)

If you trust upstream [`leanprover-community/mathlib4`](https://github.com/leanprover-community/mathlib4)'s public `.olean` build cache (`https://cache.mathlib.org`) for the pinned upstream commit `56a005855ea17e0b0958f73ec801ae140b0a1679` and want the Lean 4 `v4.35.0` kernel to type-check every theorem in `MathlibContrib/`:

```bash
cd MathlibContrib

# 1. Fetch pinned upstream Mathlib + transitive packages (per committed lake-manifest.json)
#    and download precompiled upstream Mathlib v4.35.0 .olean files:
lake exe cache get

# 2. Type-check all MathlibContrib modules from source with Lean v4.35.0:
lake build
```

### Verify an Individual Module or Declaration

To type-check a single module (and its transitive `MathlibContrib` dependencies):

```bash
cd MathlibContrib
lake build MathlibContrib.Algebra.Arithmetic.CartwrightPolynomials
```

### Audit Kernel Axioms and Confirm Zero `sorryAx`

After `lake build` succeeds in `MathlibContrib/`, you can ask the Lean `v4.35.0` kernel directly to inspect every declaration in `MathlibContrib` and verify that **zero** declarations depend on `sorryAx` or any non-standard custom axiom (beyond Lean's three standard foundational axioms `propext`, `Classical.choice`, and `Quot.sound`):

```bash
cd MathlibContrib
lake env lean --stdin <<'LEAN'
import MathlibContrib

open Lean in
#eval show MetaM Unit from do
  let env ← getEnv
  let allowed : NameSet :=
    NameSet.empty
      |>.insert `propext
      |>.insert `Classical.choice
      |>.insert `Quot.sound
  let mut checked := 0
  let mut bad : Array (Name × List Name) := #[]
  for (declName, _) in env.constants.map₁.toList do
    let root := declName.getRoot
    if root == `MathlibContrib then
      checked := checked + 1
      let axioms := (CollectAxioms.collect declName).run env |>.2.axioms.toList
      let unexpected := axioms.filter fun a => !allowed.contains a
      if !unexpected.isEmpty then
        bad := bad.push (declName, unexpected)
  IO.println s!"Audited {checked} MathlibContrib kernel declarations."
  if bad.isEmpty then
    IO.println "PASS: 0 sorryAx, 0 custom axioms (only propext, Classical.choice, Quot.sound)."
  else
    for (d, axs) in bad do
      IO.eprintln s!"FAIL: {d} depends on {axs}"
    throwError "Unexpected axioms detected"
LEAN
```

---

## 3. Cold Zero-Trust Path: Verify `MathlibContrib` + `Mathlib` Completely From Source (~60–90 min)

For maximum assurance—trusting **zero** precompiled `.olean` caches from any server—compile every dependency (`batteries`, `Qq`, `aesop`, `proofwidgets`, upstream `Mathlib`, and `MathlibContrib`) from Lean source code through the `leanprover/lean4:v4.35.0` kernel:

```bash
cd MathlibContrib

# Remove any existing .lake build artifacts or downloaded caches
rm -rf .lake

# Compile all upstream dependencies + all MathlibContrib modules from scratch
lake build
```

> **Offline / firewalled `ProofWidgets4` note:** During a cold build without `lake exe cache get`, `ProofWidgets4` attempts to fetch its prebuilt JavaScript bundle (`widgetJsAll`) from GitHub Releases; some corporate proxies or rate-limited networks return HTTP 403 on release asset redirects. If `proofwidgets` fails on `widgetJsAll`, build its JavaScript bundle locally from TypeScript source and resume `lake build`:
> ```bash
> (cd .lake/packages/proofwidgets/widget && npm ci && npm run build)
> lake build
> ```

Once the cold `lake build` completes, run the `#eval` kernel axiom audit in §2 above to verify `0 sorryAx` across the freshly compiled environment.

---

## 4. Building and Testing Root `Mathlib` (`v4.37.0-rc1`)

From the repository root (outside `MathlibContrib/`), `elan` uses root [`lean-toolchain`](../lean-toolchain) (`leanprover/lean4:v4.37.0-rc1`):

```bash
cd /path/to/mathlib4

# Download precompiled root Mathlib .olean cache
lake exe cache get

# Build root Mathlib (or a specific module)
lake build
lake build Mathlib.InformationTheory.Hamming

# Run Mathlib's test suite
lake test
```

To build upstream-style `doc-gen4` API documentation locally for root `Mathlib`, follow the `mathlib4_docs` workflow in [`README.md` §Building HTML documentation](../README.md#building-html-documentation).

---

## 5. Build and Preview the HTML Treatise & Lean Visualizer Site Locally (`folio/`)

The 26-volume HTML treatise ([`https://litlfred.github.io/mathlib4/`](https://litlfred.github.io/mathlib4/)), cited Lean declaration visualizer ([`/en/lean/`](https://litlfred.github.io/mathlib4/en/lean/)), multilingual bibliography, and Lean-to-prose QA reports ([`/en/qa/`](https://litlfred.github.io/mathlib4/en/qa/)) are built from [`folio/`](../folio/) and [`translations/`](../translations/) by [`.github/folio-tools/build-site.sh`](../.github/folio-tools/build-site.sh).

All platform layers (`folio-assistant-sci`, `folio-assistant-core`, `cat-harness`, `cat-harness-tools`, `bootstrap-tools`) are pinned by commit SHA and SHA-256 tree digest in [`index.lock.json`](../index.lock.json):

```bash
cd /path/to/mathlib4

# 1. Mount the pinned platform layers and verify SHA-256 tree digests against index.lock.json
bash .github/mount-from-lock.sh --root .

# 2. Install workspace TypeScript dependencies
bun install

# 3. Build the complete static site into _site/
bash .github/folio-tools/build-site.sh _site

# 4. Serve locally and inspect in any browser
python3 -m http.server -d _site 8000
```

Open in your browser:
- `http://localhost:8000/` — Landing page across all 26 Mathlib treatise volumes (6 UN locales)
- `http://localhost:8000/en/information-theory/` — Worked narrated volume (*Information Theory*) with interactive `∀` Lean declaration side-panel
- `http://localhost:8000/en/lean/` — Rendered Lean declaration visualizer for cited Mathlib theorems and definitions
- `http://localhost:8000/en/qa/` — Per-volume Lean-to-prose verification dashboard
- `http://localhost:8000/how-to-build/` — Rendered HTML copy of this build and verification guide

---

## 6. Downstream Verification in `litlfred/qou`

[`litlfred/qou`](https://github.com/litlfred/qou) consumes `MathlibContrib` via an explicit commit pin in `folio/quantum-observable-universe/lean/lakefile.toml`:

```toml
[[require]]
name = "mathlibContrib"
git = "https://github.com/litlfred/mathlib4"
rev = "<pinned-40-char-commit-sha>"
subDir = "MathlibContrib"
```

To verify `litlfred/qou`'s own 18 Lean 4 libraries, typeset LaTeX/PDF monograph (unified all-volumes `meqou-complete.pdf` via `scripts/build-paper-pdf.sh --composite meqou-complete` and 5 standalone MEQOU volumes), 80-decimal-place `mpmath`/`python-flint` numerical witnesses, and interactive HTML/WebGL site from scratch, follow the companion guide:
- **GitHub source:** [`litlfred/qou/docs/HOW-TO-BUILD.md`](https://github.com/litlfred/qou/blob/main/docs/HOW-TO-BUILD.md)
- **Published web guide:** [`https://litlfred.github.io/qou/how-to-build/`](https://litlfred.github.io/qou/how-to-build/)

---

## 7. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `lake: command not found` | `~/.elan/bin` not in `PATH` | Run `export PATH="$HOME/.elan/bin:$PATH"` (and add to `~/.zshrc` or `~/.bashrc`). |
| High memory usage / swap thrashing during `lake build` | Parallel Lean workers on a <= 16 GB RAM machine | Cap thread count: `LEAN_NUM_THREADS=1 lake build -j 2`. |
| Toolchain mismatch or stale `.olean` header error | Switching branches or interrupted cache download | Run `lake clean` (or `rm -rf .lake` followed by `lake exe cache get`) inside the package directory (`MathlibContrib/` or repo root). |
| `proofwidgets` `widgetJsAll` download error during cold build | GitHub Release asset redirect blocked by firewall/rate-limit | Run `(cd .lake/packages/proofwidgets/widget && npm ci && npm run build)` and re-run `lake build`. |
| Offline Lean verification after initial `MathlibContrib` build | Working disconnected from GitHub | Once `.lake/packages` is populated, `lake build` is 100% offline and requires zero network access. |
