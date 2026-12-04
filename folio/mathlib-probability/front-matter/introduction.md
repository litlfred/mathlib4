## Motivation

Probability became a branch of mathematics when Kolmogorov (1933) identified it with measure theory of total mass one. Mathlib builds the library on that foundation. Events and random variables are the measurable sets and functions of the [measure theory volume](../mathlib-measure-theory/index.html), expectation is the Lebesgue–[Bochner integral](../mathlib-measure-theory/index.html#term-bochner-integral), and independence, conditioning and the [limit](../mathlib-category-theory/index.html#term-limit) theorems are added on top. The volume reads the library from single random variables, through sums of :refterm[independent]{#independent} ones and their limit laws, to conditioning, :refterm[martingales]{#martingale} and continuous-time processes.

## Key results

The volume follows one question: what can be said with certainty about outcomes that are uncertain. Chapter 1 sets up probability spaces and their laws. Conditioning on an event obeys [Bayes' theorem](#thm:bayes), the Gaussian has an explicit [characteristic function](#thm:gaussian-charfun), rare events among many trials follow the [Poisson limit](#thm:poisson-limit), and Gaussian [measures](../mathlib-measure-theory/index.html#term-measure) on Banach spaces have Gaussian tails by [Fernique's theorem](#thm:fernique).

Chapter 2 introduces independence. Tail events are trivial by [Kolmogorov's zero-one law](#thm:zero-one), and infinitely many independent events occur almost surely when their probabilities diverge, by the [second Borel–Cantelli lemma](#thm:borel-cantelli-two). Expectations of [independent products factor](#thm:indep-mul), so [variances add](#thm:variance-sum). [Chebyshev's inequality](#thm:chebyshev) turns variance bounds into concentration, and averages converge almost surely by the [strong law of large numbers](#thm:strong-law). Chapter 3 describes the fluctuations around that limit: they are Gaussian by the [central limit theorem](#thm:clt), and in several dimensions by the [Cramér–Wold device](#thm:cramer-wold).

Chapter 4 conditions on events of probability zero: every joint law [disintegrates](#thm:disintegration) into a marginal and a conditional :refterm[kernel]{#kernel}. Chapter 5 studies martingales. Fair games cannot be beaten with [bounded stopping times](#thm:optional-stopping), whole paths are controlled by [Doob's maximal inequality](#thm:doob-maximal), $L^1$-bounded submartingales [converge](#thm:martingale-convergence), and conditional expectations converge to the truth by [Lévy's upward theorem](#thm:levy-upward). Chapter 6 constructs Brownian motion, which is [characterised by its covariance](#thm:brownian-characterisation) and is [self-similar](#thm:brownian-scaling).

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:probability-open-problems) lists open problems and references.

## Connections to other volumes

- [Measure theory](../mathlib-measure-theory/index.html#chap:front-matter): probability spaces are measure spaces of total mass one. The [Borel–Cantelli lemma](../mathlib-measure-theory/index.html#chap:02-outer-measures-and-measures) and the Radon–Nikodym theorem behind conditional expectation are proved there, as are [the convergence theorems and Kolmogorov extension](../mathlib-measure-theory/index.html#chap:04-integration).
- [Analysis](../mathlib-analysis/index.html#chap:front-matter): characteristic functions are [Fourier transforms](../mathlib-analysis/index.html#chap:11-fourier-analysis-convolution-and-transforms) of laws, and the Gaussian computation is a Fourier integral.
- [Topology](../mathlib-topology/index.html#chap:front-matter): weak convergence of laws is convergence in a topology on measures, and Prokhorov's theorem is a compactness statement.
- [Information theory](../information-theory/index.html#chap:front-matter): entropy and divergence are expectations of log-likelihoods under the laws defined here.
- [Dynamics](../mathlib-dynamics/index.html#chap:front-matter): stationary processes are measure-preserving dynamical systems, and the [ergodic](../mathlib-dynamics/index.html#term-ergodic) theorem generalises the strong law.

## How this volume is made

This volume narrates Mathlib's `Probability` library at revision `22d79a1`: 141 modules arranged in 6 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Probability/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Probability/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
