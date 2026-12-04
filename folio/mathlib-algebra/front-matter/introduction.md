## Motivation

Algebra studies operations and the laws they obey. The same few structures (groups, rings, modules) appear in number theory, geometry, topology and physics, so a fact proved once from the axioms is available everywhere. A formal library makes that economy literal: Mathlib proves each lemma under the weakest hypotheses that make it true, and the rest of the library reuses it. This volume is a guided reading of that library, in the order a textbook would use rather than the order of its files.

## Key results

1. **Group laws.** [Inverse of a product](#thm:mul-inv-rev) and [cancellation](#thm:mul-left-cancel) (chapter 1).
2. **The rule of signs** $(-a)(-b) = ab$, from distributivity alone ([chapter 4](#thm:neg-mul-neg)).
3. **Classical finite sums.** [Gauss's summation formula](#thm:gauss-sum) and [geometric sums](#thm:geom-sum) (chapter 5).
4. **Polynomials in one variable.** [The degree of a product](#lem:degree-mul), [division with remainder](#thm:division-monic), [the factor theorem](#thm:factor-theorem) and [at most $n$ roots](#thm:card-roots) (chapter 8).
5. **Polynomials in several variables** are free commutative algebras ([universal property](#thm:mv-universal), chapter 9).
6. **Inequalities.** [The Cauchy–Schwarz inequality](#thm:cauchy-schwarz) for finite sums (chapter 10).
7. **Lie algebras.** [The Jacobi identity](#thm:jacobi) (chapter 11).
8. **Homological algebra.** [The snake lemma](#thm:snake) and [exactness in homology](#thm:homology-exact) (chapter 12).

## How to read this volume

Each chapter has four parts: an overview, which says why the subject matters and names its key results; the definitions, each linked to its Mathlib declaration; the key results, each with a short proof in words and a link to the Lean proof; and examples worked by hand. Some examples are counterexamples, chosen to show what goes wrong without a hypothesis, such as $X^2 - 1$ having four roots in $\mathbb{Z}/8$. Each chapter ends with the list of library modules it covers. The [closing chapter](#prose:algebra-open-problems) lists open problems and references.

## How this volume is made

This volume narrates Mathlib's `Algebra` library at revision `22d79a1`: 1407 modules arranged in 13 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07)
- E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition)

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Algebra/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Algebra/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
