## Motivation

Analysis is the mathematics of [limits](../mathlib-category-theory/index.html#term-limit). Mathlib develops it from the start in :refterm[normed spaces]{#normed-space} and along [filters](../mathlib-order/index.html#term-filter), so a single definition of derivative, limit or big-O covers sequences, functions of a [real](../mathlib-data/index.html#term-real) variable and maps between infinite-dimensional spaces. This volume reads the library in the order a graduate course would, from the geometry of normed spaces to complex and Fourier analysis.

## Key results

The volume has one spine: a norm, and what completeness lets one do with it. Chapter 1 starts from the [triangle inequality](#thm:triangle) and reaches the three theorems of Banach's school, [Hahn–Banach](#thm:hahn-banach), the [open mapping theorem](#thm:open-mapping) and the [uniform boundedness principle](#thm:banach-steinhaus), the last two powered by Baire's theorem. Convexity in chapter 2 supplies [Jensen's inequality](#thm:jensen) and the [separation of convex sets](#thm:separation), the geometric form of Hahn–Banach.

Adding an inner product in chapter 3 gives [Cauchy–Schwarz](#thm:cauchy-schwarz-inner), [closest points in convex sets](#thm:projection) and with them the [Riesz representation](#thm:riesz) of a Hilbert space as its own dual. Chapter 4 abstracts the algebra of operators on such a space through [the C*-identity](#thm:cstar-identity) and recovers commutative examples as function [algebras](../mathlib-algebra/index.html#term-algebra) by [Gelfand duality](#thm:gelfand).

Calculus is then done once, in normed spaces, along filters. After the [big-O criterion](#thm:big-o-iff) of chapter 5, chapter 6 proves the [chain rule](#thm:chain-rule), the [mean value theorem](#thm:mvt), [Taylor's theorem](#thm:taylor-lagrange) and the [inverse function theorem](#thm:inverse-function); chapter 7 adds the [identity theorem](#thm:identity) for :refterm[analytic functions]{#analytic-at}, and chapter 8 solves differential equations by [Picard–Lindelöf](#thm:picard-lindelof) with [uniqueness](#thm:ode-unique) from Gronwall's inequality.

The tools meet classical objects in the last four chapters: [$\pi > 3$](#thm:pi-gt-three), [π is irrational](#thm:pi-irrational), [Wallis's product](#thm:wallis), [Γ(n+1) = n!](#thm:gamma-factorial) and [Stirling's formula](#thm:stirling) in chapter 9; [Cauchy's integral formula](#thm:cauchy-integral), [Liouville's theorem](#thm:liouville) and the [fundamental theorem of algebra](#thm:fta) in chapter 10; the [Riemann–Lebesgue lemma](#thm:riemann-lebesgue) and [Parseval's identity](#thm:parseval) in chapter 11; and, in chapter 12, [box integrals of integrable functions](#thm:box-integrable) with a [divergence theorem](#thm:divergence) under weak hypotheses.

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:analysis-open-problems) lists open problems and references.

## Connections to other volumes

- [Topology](../mathlib-topology/index.html#chap:front-matter): metric and [uniform spaces](../mathlib-topology/index.html#term-uniform-space) ([metric spaces](../mathlib-topology/index.html#chap:08-metric-spaces), [uniform spaces](../mathlib-topology/index.html#chap:07-uniform-spaces)) are the ground on which normed spaces stand; completeness and Baire [category](../mathlib-category-theory/index.html#term-category) drive the open mapping and Banach–Steinhaus theorems.
- [Algebra](../mathlib-algebra/index.html#chap:front-matter): normed [rings](../mathlib-algebra/index.html#term-ring) and algebras ([rings and fields](../mathlib-algebra/index.html#chap:04-rings-and-fields)); the fundamental theorem of algebra proved here is the analytic input that makes $\mathbb C$ algebraically closed for [polynomials in one variable](../mathlib-algebra/index.html#chap:08-polynomials-in-one-variable).
- [Linear algebra](../mathlib-linear-algebra/index.html#chap:front-matter): finite-dimensional spaces, where all norms are equivalent; inner products extend the [bilinear and quadratic forms](../mathlib-linear-algebra/index.html#chap:08-bilinear-sesquilinear-and-quadratic-forms) of that volume.
- [Measure theory](../mathlib-measure-theory/index.html#chap:front-matter): integration ([integration](../mathlib-measure-theory/index.html#chap:04-integration)) and $L^p$ spaces ([measurable functions and Lᵖ spaces](../mathlib-measure-theory/index.html#chap:03-measurable-functions-and-l-p-spaces)) underlie Fourier analysis and Parseval's identity.
- [Number theory](../mathlib-number-theory/index.html#chap:front-matter): special functions feed [analytic number theory](../mathlib-number-theory/index.html#chap:03-analytic-number-theory) and [modular forms](../mathlib-number-theory/index.html#chap:07-modular-forms).
- [Geometry](../mathlib-geometry/index.html#chap:front-matter): the inverse function theorem is the basic tool for [smooth manifolds](../mathlib-geometry/index.html#chap:03-smooth-manifolds).
- [Probability](../mathlib-probability/index.html#chap:front-matter): characteristic functions are Fourier transforms of [measures](../mathlib-measure-theory/index.html#term-measure).

## How this volume is made

This volume narrates Mathlib's `Analysis` library at revision `22d79a1`: 820 modules arranged in 12 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007); Bourbaki, *Fonctions d'une variable réelle* (Hermann 1976; Springer 2007); Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007); Bourbaki, *Théories spectrales*, chap. I–II (Hermann 1967; Springer 2019); Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71); best practice (definitions before use; one subject per chapter).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Analysis/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Analysis/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
