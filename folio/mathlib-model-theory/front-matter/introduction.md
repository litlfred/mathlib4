## Motivation

Model theory studies the relation between sentences and the :refterm[structures]{#structure} that satisfy them. Its basic theorems are about first-order logic in general, but its strength is in applications: once a theory is shown to be complete, a statement can be proved in whichever of its models is most convenient. Mathlib's `ModelTheory` library builds first-order syntax and semantics for arbitrary languages, proves the compactness and Löwenheim–Skolem theorems, and applies them to dense linear orders, algebraically closed [fields](../mathlib-algebra/index.html#term-field) and Presburger arithmetic.

## Key results

The volume moves from logic in general to particular theories. Chapter 1 sets up languages and structures, puts every formula in [prenex normal form](#thm:prenex-normal-form) and [counts the formulas](#thm:count-formulas) of a language. Chapter 2 proves that a theory has a model as soon as its finite parts do, the [compactness theorem](#thm:compactness), and that models can be [shrunk](#thm:downward-ls) or [grown](#thm:lowenheim-skolem) to any infinite size; together these give the [Łoś–Vaught test](#thm:los-vaught) for completeness.

Chapter 3 builds models: the [Tarski–Vaught test](#thm:tarski-vaught) recognises elementary substructures, [Łoś's theorem](#thm:los) describes ultraproducts, and [Fraïssé limits are unique](#thm:fraisse-unique). Chapter 4 applies all of this. [Countable dense linear orders](#thm:dlo-categorical) and [uncountable algebraically closed fields](#thm:acf-categorical) are determined by their size, which gives the [Lefschetz principle](#thm:lefschetz) and the [Ax–Grothendieck theorem](#thm:ax-grothendieck), while in Presburger arithmetic the [definable sets are semilinear](#thm:presburger-semilinear), so [multiplication is not definable](#thm:mul-not-definable).

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:model-theory-open-problems) lists open problems and references.

## Connections to other volumes

- [Logic](../mathlib-logic/index.html#chap:front-matter): the first-order syntax of chapter 1 and the [encodable types](../mathlib-logic/index.html#chap:04-encodable-and-countable-types) used to count formulas; Gödel's theorems concern the arithmetic that Presburger arithmetic leaves out.
- [Set theory](../mathlib-set-theory/index.html#chap:front-matter): the Löwenheim–Skolem theorems and categoricity are stated with the [cardinals](../mathlib-set-theory/index.html#chap:01-cardinal-numbers) of that volume, and the model of ZFC built there is a structure in the sense of chapter 1.
- [Field theory](../mathlib-field-theory/index.html#chap:front-matter): algebraic closures and transcendence degree decide the categoricity of $\mathrm{ACF}_p$ in chapter 4.
- [Topology](../mathlib-topology/index.html#chap:front-matter): ultrafilters, used for ultraproducts in chapter 3, and the Stone-space view of complete types.
- [Order](../mathlib-order/index.html#chap:front-matter): dense linear orders and the back-and-forth method, and the [Boolean algebras](../mathlib-order/index.html#term-boolean-algebra) of definable sets.
- [Combinatorics](../mathlib-combinatorics/index.html#chap:front-matter): the [simple graphs](../mathlib-combinatorics/index.html#term-simple-graph) that the language of graphs describes, whose Fraïssé [limit](../mathlib-category-theory/index.html#term-limit) is the random graph.

## How this volume is made

This volume narrates Mathlib's `ModelTheory` library at revision `22d79a1`: 34 modules arranged in 4 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents.

The full assignment of modules to chapters, with the source of every heading, is in [`folio/ModelTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/ModelTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
