## Motivation

Dynamics asks what happens to a system in the long run. Mathlib treats a dynamical system as a self-map, iterated, or as a flow or [monoid](../mathlib-algebra/index.html#term-monoid) action, and studies it in two settings. Topological dynamics uses only continuity and asks about fixed points, periods and [limit](../mathlib-category-theory/index.html#term-limit) sets. Ergodic theory adds an invariant [measure](../mathlib-measure-theory/index.html#term-measure) and asks about averages along orbits, which is where Boltzmann's question, whether time averages equal space averages, becomes a theorem.

## Key results

The volume follows one question: what a dynamical system does in the long run. Chapter 1 answers it with topology alone. Periods of a :refterm[periodic point]{#periodic-point} are [multiples of the minimal period](#thm:minimal-period-dvd), and convergent orbits of [continuous maps](../mathlib-topology/index.html#term-continuous) [end at fixed points](#thm:fixed-limit). Newton's method [lifts roots along nilpotents](#thm:newton-nilpotent), which is the algebraic core of Hensel's lemma. Orbits in compact spaces have [nonempty $\omega$-limit sets](#thm:omega-nonempty), and circle maps have a [translation number](#thm:translation-number) that measures their average rotation.

Chapter 2 adds an invariant measure. Almost every point of a set [returns to it infinitely often](#thm:poincare-recurrence). :refterm[Ergodic maps]{#ergodic} have [only constant invariant functions](#thm:ergodic-const), and a circle rotation is ergodic [exactly when it is irrational](#thm:rotation-ergodic). Time averages are controlled by the [maximal ergodic inequality](#thm:maximal-ergodic) and converge in mean by [von Neumann's theorem](#thm:mean-ergodic). Invariant measures [exist on compact spaces](#thm:krylov-bogolyubov), and the ergodic ones are [the extreme points](#thm:ergodic-extreme) among them.

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:dynamics-open-problems) lists open problems and references.

## Connections to other volumes

- [Measure theory](../mathlib-measure-theory/index.html#chap:front-matter): measure-preserving maps, [Haar measure](../mathlib-measure-theory/index.html#term-haar-measure) on the circle and [weak convergence of measures](../mathlib-measure-theory/index.html#chap:02-outer-measures-and-measures) are the setting of chapter 2.
- [Probability](../mathlib-probability/index.html#chap:front-matter): an [independent](../mathlib-probability/index.html#term-independent) identically distributed sequence is a shift-invariant measure, the [strong law of large numbers](../mathlib-probability/index.html#chap:02-independence-and-laws-of-large-numbers) is the ergodic theorem for it, and the maximal ergodic inequality parallels [Doob’s maximal inequality](../mathlib-probability/index.html#chap:05-martingales).
- [Analysis](../mathlib-analysis/index.html#chap:front-matter): the mean ergodic theorem is proved for contractions of [inner product spaces](../mathlib-analysis/index.html#chap:03-inner-product-spaces).
- [Topology](../mathlib-topology/index.html#chap:front-matter): $\omega$-limit sets and minimal actions use [compactness](../mathlib-topology/index.html#chap:05-compactness), and entropy is defined with [uniform spaces](../mathlib-topology/index.html#term-uniform-space).
- [Number theory](../mathlib-number-theory/index.html#chap:front-matter): Newton's method gives Hensel's lemma for [$p$-adic numbers](../mathlib-number-theory/index.html#chap:06-p-adic-numbers), and ergodicity of rotations underlies equidistribution of $n\alpha$ modulo $1$.

## How this volume is made

This volume narrates Mathlib's `Dynamics` library at revision `22d79a1`: 37 modules arranged in 2 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are P. Walters, *An Introduction to Ergodic Theory* (Springer 1982), table of contents.

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Dynamics/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Dynamics/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
