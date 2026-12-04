## Motivation

Set theory began with Cantor's discovery that the infinite can be measured, and it became the foundation of mathematics with Zermelo's axioms. Mathlib is founded on type theory, and its `SetTheory` library does two things. It develops the mathematics of size and order, cardinals and ordinals, which every part of mathematics uses for transfinite arguments. It also builds a model of ZFC, which shows that Lean can interpret the classical foundation.

## Key results

The volume follows two questions: how large a set is, and how long a well-ordered process can run. Chapter 1 measures size. Two injections give a bijection by the [Schröder–Bernstein theorem](#thm:schroeder-bernstein), every set is smaller than its power set by [Cantor's theorem](#thm:cantor), and infinite cardinals [equal their own squares](#thm:mul-eq-self). The real line has [the size of the continuum](#thm:continuum). [König's theorem](#thm:konig) gives the [cofinality bound](#thm:power-cof) on exponentiation, and [successor cardinals are regular](#thm:regular-succ).

Chapter 2 measures length. The ordinals of a universe [do not form a set of that universe](#thm:burali-forti), ordinals have [division with remainder](#thm:ordinal-division) and a unique [Cantor normal form](#thm:cantor-normal-form), and [normal functions have fixed points](#thm:normal-fixed-point). Chapter 3 builds a model of ZFC in which [regularity](#thm:regularity) holds, the [universe is a proper class](#thm:universe-not-set), and so are [the ordinals](#thm:burali-forti-zfc). Chapter 4 introduces the trees of descriptive set theory.

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:set-theory-open-problems) lists open problems and references.

## Connections to other volumes

This volume draws on and feeds into several others in the series. Ordinals are well orders up to isomorphism, the Knaster–Tarski theorem behind Schröder–Bernstein is a fixed-point theorem for [complete lattices](../mathlib-order/index.html#chap:08-complete-lattices), and [Zorn’s lemma](../mathlib-order/index.html#chap:06-zorn-s-lemma-and-the-axiom-of-choice) is the form of choice most proofs use (see the [Order](../mathlib-order/index.html#chap:front-matter) volume). [countable and encodable types](../mathlib-logic/index.html#chap:04-encodable-and-countable-types) are the cardinal $\le \aleph_0$ case, and [universe levels](../mathlib-logic/index.html#chap:05-size-of-types-universe-levels) explain why the ordinals of chapter 2 form no set of their own universe (see the [Logic](../mathlib-logic/index.html#chap:front-matter) volume). Cardinalities of structures, the Löwenheim–Skolem theorems and categoricity are stated with the cardinals of chapter 1 (see the [Model theory](../mathlib-model-theory/index.html#chap:front-matter) volume). The order topology on ordinals and the Polish spaces of descriptive set theory (see the [Topology](../mathlib-topology/index.html#chap:front-matter) volume). The dimension of a vector space is a cardinal, and the arithmetic of chapter 1 computes it for infinite-dimensional spaces (see the [Linear algebra](../mathlib-linear-algebra/index.html#chap:front-matter) volume).

