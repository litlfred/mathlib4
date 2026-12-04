## Motivation

Analysis is the mathematics of limits. Mathlib develops it from the start in normed spaces and along filters, so a single definition of derivative, limit or big-O covers sequences, functions of a real variable and maps between infinite-dimensional spaces. This volume reads the library in the order a graduate course would, from the geometry of normed spaces to complex and Fourier analysis.

## Key results

1. **Functional analysis.** [Hahn–Banach](#thm:hahn-banach), the [open mapping theorem](#thm:open-mapping) and the [uniform boundedness principle](#thm:banach-steinhaus) (chapter 1); [Jensen's inequality](#thm:jensen) and [separation of convex sets](#thm:separation) (chapter 2).
2. **Hilbert spaces.** [Cauchy–Schwarz](#thm:cauchy-schwarz-inner), [closest points](#thm:projection) and [Riesz representation](#thm:riesz) (chapter 3); [the C*-identity](#thm:cstar-identity) and [Gelfand duality](#thm:gelfand) (chapter 4).
3. **Calculus.** The [chain rule](#thm:chain-rule), [mean value theorem](#thm:mvt), [Taylor's theorem](#thm:taylor-lagrange) and [inverse function theorem](#thm:inverse-function) (chapter 6); the [identity theorem](#thm:identity) for analytic functions (chapter 7); [Picard–Lindelöf](#thm:picard-lindelof) and [uniqueness](#thm:ode-unique) for ODEs (chapter 8).
4. **Classical functions.** [π is irrational](#thm:pi-irrational), [Wallis](#thm:wallis), [Stirling](#thm:stirling), [Γ(n+1) = n!](#thm:gamma-factorial) (chapter 9).
5. **Complex analysis.** [Cauchy's integral formula](#thm:cauchy-integral), [Liouville](#thm:liouville) and the [fundamental theorem of algebra](#thm:fta) (chapter 10).
6. **Fourier analysis and integration.** [Parseval](#thm:parseval), [Riemann–Lebesgue](#thm:riemann-lebesgue) (chapter 11) and the [divergence theorem](#thm:divergence) (chapter 12).

## How to read this volume

Each chapter has an overview with motivation and key results, the definitions with links to Mathlib, the key results with short proofs in words where they are short, and examples worked by hand, including counterexamples such as an ODE with two solutions and a smooth function that is not analytic. The [closing chapter](#prose:analysis-open-problems) lists open problems and references.

## Connections to other volumes

- [Topology](../mathlib-topology/index.html#chap:front-matter): metric and uniform spaces ([metric spaces](../mathlib-topology/index.html#chap:08-metric-spaces), [uniform spaces](../mathlib-topology/index.html#chap:07-uniform-spaces)) are the ground on which normed spaces stand; completeness and Baire category drive the open mapping and Banach–Steinhaus theorems.
- [Algebra](../mathlib-algebra/index.html#chap:front-matter): normed rings and algebras ([rings and fields](../mathlib-algebra/index.html#chap:04-rings-and-fields)); the fundamental theorem of algebra proved here is the analytic input that makes $\mathbb C$ algebraically closed for [polynomials in one variable](../mathlib-algebra/index.html#chap:08-polynomials-in-one-variable).
- [Linear algebra](../mathlib-linear-algebra/index.html#chap:front-matter): finite-dimensional spaces, where all norms are equivalent; inner products extend the [bilinear and quadratic forms](../mathlib-linear-algebra/index.html#chap:08-bilinear-sesquilinear-and-quadratic-forms) of that volume.
- [Measure theory](../mathlib-measure-theory/index.html#chap:front-matter): integration ([integration](../mathlib-measure-theory/index.html#chap:04-integration)) and $L^p$ spaces ([measurable functions and Lᵖ spaces](../mathlib-measure-theory/index.html#chap:03-measurable-functions-and-l-p-spaces)) underlie Fourier analysis and Parseval's identity.
- [Number theory](../mathlib-number-theory/index.html#chap:front-matter): special functions feed [analytic number theory](../mathlib-number-theory/index.html#chap:03-analytic-number-theory) and [modular forms](../mathlib-number-theory/index.html#chap:07-modular-forms).
- [Geometry](../mathlib-geometry/index.html#chap:front-matter): the inverse function theorem is the basic tool for [smooth manifolds](../mathlib-geometry/index.html#chap:03-smooth-manifolds).
- [Probability](../mathlib-probability/index.html#chap:front-matter): characteristic functions are Fourier transforms of measures.

## How this volume is made

This volume narrates Mathlib's `Analysis` library at revision `22d79a1`: 820 modules arranged in 12 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007)
- Bourbaki, *Fonctions d'une variable réelle* (Hermann 1976; Springer 2007)
- Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007)
- Bourbaki, *Théories spectrales*, chap. I–II (Hermann 1967; Springer 2019)
- Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71)
- best practice (definitions before use; one subject per chapter)

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Analysis/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Analysis/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
