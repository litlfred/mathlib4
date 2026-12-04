## Motivation

Set theory began with Cantor's discovery that the infinite can be measured, and it became the foundation of mathematics with Zermelo's axioms. Mathlib is founded on type theory, and its `SetTheory` library does two things. It develops the mathematics of size and order, cardinals and ordinals, which every part of mathematics uses for transfinite arguments. It also builds a model of ZFC, which shows that Lean can interpret the classical foundation.

## Key results

The volume follows two questions: how large a set is, and how long a well-ordered process can run. Chapter 1 measures size. Two injections give a bijection by the [Schröder–Bernstein theorem](#thm:schroeder-bernstein), every set is smaller than its power set by [Cantor's theorem](#thm:cantor), and infinite cardinals [equal their own squares](#thm:mul-eq-self). The real line has [the size of the continuum](#thm:continuum). [König's theorem](#thm:konig) gives the [cofinality bound](#thm:power-cof) on exponentiation, and [successor cardinals are regular](#thm:regular-succ).

Chapter 2 measures length. The ordinals of a universe [do not form a set of that universe](#thm:burali-forti), ordinals have [division with remainder](#thm:ordinal-division) and a unique [Cantor normal form](#thm:cantor-normal-form), and [normal functions have fixed points](#thm:normal-fixed-point). Chapter 3 builds a model of ZFC in which [regularity](#thm:regularity) holds, the [universe is a proper class](#thm:universe-not-set), and so are [the ordinals](#thm:burali-forti-zfc). Chapter 4 introduces the trees of descriptive set theory.

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:set-theory-open-problems) lists open problems and references.

## Connections to other volumes

- [Order](../mathlib-order/index.html#chap:front-matter): ordinals are well orders up to isomorphism, the Knaster–Tarski theorem behind Schröder–Bernstein is a fixed-point theorem for [complete lattices](../mathlib-order/index.html#chap:08-complete-lattices), and [Zorn’s lemma](../mathlib-order/index.html#chap:06-zorn-s-lemma-and-the-axiom-of-choice) is the form of choice most proofs use.
- [Logic](../mathlib-logic/index.html#chap:front-matter): well-founded relations and the encodings of types are developed there.
- [Model theory](../mathlib-model-theory/index.html#chap:front-matter): cardinalities of structures, the Löwenheim–Skolem theorems and categoricity are stated with the cardinals of chapter 1.
- [Topology](../mathlib-topology/index.html#chap:front-matter): the order topology on ordinals and the Polish spaces of descriptive set theory.
- [Linear algebra](../mathlib-linear-algebra/index.html#chap:front-matter): the dimension of a vector space is a cardinal, and the arithmetic of chapter 1 computes it for infinite-dimensional spaces.

## How this volume is made

This volume narrates Mathlib's `SetTheory` library at revision `22d79a1`: 57 modules arranged in 4 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006); The Open Logic Project, *Sets, Logic, Computation* (CC BY); best practice (definitions before use; one subject per chapter).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/SetTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/SetTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
