## Motivation

Measure theory answers two questions at once: how large a set is, and how to integrate a function so that [limits](../mathlib-category-theory/index.html#term-limit) behave. Riemann's integral answers the second only for functions whose discontinuities are negligible, and it does not commute with pointwise limits. Lebesgue's answer, to :refterm[measure]{#measure} the sets on which a function takes its values rather than to cut up its domain, gives an integral with clean limit theorems and complete function spaces. Mathlib builds the theory once, in the generality of measures on arbitrary :refterm[measurable spaces]{#measurable-space} and functions with values in Banach spaces, so that the same integral serves real analysis, probability, harmonic analysis and number theory.

## Key results

The volume follows one question: how to measure sets so that the integral commutes with limits. Chapter 1 fixes the measurable sets as a $\sigma$-algebra and shows, by [Dynkin's $\pi$-$\lambda$ theorem](#thm:pi-lambda), that properties of all measurable sets can be checked on generators. Chapter 2 builds measures from outer measures by [Carathéodory's criterion](#thm:caratheodory), so that they are [countably additive](#thm:countable-additivity) and give [intervals their length](#thm:lebesgue-interval); the [Borel–Cantelli lemma](#thm:borel-cantelli) turns summable bounds into almost-everywhere statements, the [Radon–Nikodym theorem](#thm:radon-nikodym) identifies absolutely [continuous](../mathlib-topology/index.html#term-continuous) measures with densities, the [Lebesgue differentiation theorem](#thm:lebesgue-differentiation) recovers a density from ratios of small balls, and the [portmanteau theorem](#thm:portmanteau) characterises weak convergence of probability measures.

Chapter 3 turns to functions: [Egorov's theorem](#thm:egorov) relates convergence almost everywhere to uniform convergence, [Hölder's inequality](#thm:holder) makes the $L^p$ norms norms, and the [Riesz–Fischer theorem](#thm:lp-complete) makes the $L^p$ spaces complete. Chapter 4 proves the limit theorems that make the integral useful, [monotone convergence](#thm:monotone-convergence), [Fatou's lemma](#thm:fatou) and [dominated convergence](#thm:dominated-convergence), integrates over products by [Tonelli's](#thm:tonelli) and [Fubini's](#thm:fubini) theorems and over infinite products by [Kolmogorov's extension theorem](#thm:kolmogorov-extension), connects integration with differentiation through the [fundamental theorem of calculus](#thm:ftc) and the [change of variables formula](#thm:change-of-variables), and identifies measures with positive functionals by the [Riesz–Markov–Kakutani theorem](#thm:riesz-markov-kakutani).

Chapter 5 extends Lebesgue measure to locally compact [groups](../mathlib-algebra/index.html#term-group): :refterm[Haar measure]{#haar-measure} is [invariant under translation](#thm:haar-invariance) and [unique up to a constant](#thm:haar-unique), and on [lattices](../mathlib-order/index.html#term-lattice) it gives [Minkowski's convex body theorem](#thm:minkowski). Chapter 6 allows negative values: the [Hahn decomposition](#thm:hahn) splits a signed measure into positive and negative parts, and the [Jordan decomposition](#thm:jordan) writes it as a difference of two measures.

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:measure-theory-open-problems) lists open problems and references.

## Connections to other volumes

- [Probability](../mathlib-probability/index.html#chap:front-matter): probability spaces are measure spaces of total mass one; [the laws of large numbers](../mathlib-probability/index.html#chap:02-independence-and-laws-of-large-numbers) use the Borel–Cantelli lemma, [the central limit theorem](../mathlib-probability/index.html#chap:03-central-limit-theorems) uses weak convergence, and [conditional expectation](../mathlib-probability/index.html#chap:04-conditional-expectation-and-kernels) is built from the Radon–Nikodym theorem.
- [Analysis](../mathlib-analysis/index.html#chap:front-matter): the $L^p$ spaces are Banach spaces of [normed spaces](../mathlib-analysis/index.html#chap:01-normed-groups-spaces-and-algebras), $L^2$ is an [inner product space](../mathlib-analysis/index.html#chap:03-inner-product-spaces), and [Fourier analysis](../mathlib-analysis/index.html#chap:11-fourier-analysis-convolution-and-transforms) integrates against Lebesgue and Haar measure.
- [Topology](../mathlib-topology/index.html#chap:front-matter): Borel sets come from open sets, Haar measure lives on [topological groups](../mathlib-topology/index.html#chap:09-topological-groups-rings-and-modules), and regularity uses [compactness](../mathlib-topology/index.html#chap:05-compactness).
- [Number theory](../mathlib-number-theory/index.html#chap:front-matter): Minkowski's theorem is the geometric input of algebraic number theory.
- [Dynamics](../mathlib-dynamics/index.html#chap:front-matter): [ergodic theory](../mathlib-dynamics/index.html#chap:02-ergodic-theory) studies measure-preserving maps.

## How this volume is made

This volume narrates Mathlib's `MeasureTheory` library at revision `22d79a1`: 343 modules arranged in 6 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007); T. Tao, *An Introduction to Measure Theory* (AMS 2011; author's free edition).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/MeasureTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/MeasureTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
