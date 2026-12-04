## Motivation

Computability theory asks which functions can be computed at all, and the surprise of the 1930s was that the question has a sharp answer [independent](../mathlib-probability/index.html#term-independent) of the model chosen: recursive functions, lambda terms and Turing machines compute the same functions. Once programs are data, a few general principles, a universal program, specialisation and self-reference, imply that no program decides halting and that every nontrivial semantic property of programs is undecidable. The same library contains the finite-memory end of the subject, automata and formal languages, and the first steps of complexity, so that it [spans](../mathlib-linear-algebra/index.html#term-span) what can be computed, what can be computed with little memory, and how fast.

## Key results

The volume moves from bounded loops to undecidability and then to limited memory and running time. Chapter 1 shows that the [two definitions of primitive recursion agree](#thm:prim-iff) and that [course-of-values recursion](#thm:strong-rec) stays primitive recursive. It then proves that [Ackermann's function dominates every primitive recursive function](#thm:ack-dominates), so that it is [not primitive recursive](#thm:ack-not-primrec) although it is [computable](#thm:ack-computable).

Chapter 2 codes programs as data: [every partial recursive function has a code](#thm:exists-code), there is a [universal function](#thm:universal), and the [s-m-n theorem](#thm:smn) gives [Kleene's recursion theorem](#thm:fixed-point). From these follow the [undecidability of halting](#thm:halting), [Rice's theorem](#thm:rice), [Post's theorem](#thm:post) and the fact that [non-halting is not enumerable](#thm:halting-not-re). Chapter 3 proves that [two-stack machines compute every partial recursive function](#thm:partrec-to-tm2). Chapter 4 contains the [subset construction](#thm:subset-construction), the [pumping lemma](#thm:pumping) and the [Myhill–Nerode theorem](#thm:myhill-nerode), and chapter 5 the [Akra–Bazzi theorem](#thm:akra-bazzi).

## How to read this volume

Chapter 1 sets up encodings and primitive recursion, and chapter 2 builds partial recursion and the undecidability results on top of it; these two are the core. Chapter 3 can be read after chapter 2 as the proof that Turing machines are as strong as partial recursion. Chapter 4, on automata, depends only on the notion of a language and can be read first. Chapter 5 is independent of the rest. Each chapter ends with a guide to its modules.

## Connections to other volumes

- [Logic](../mathlib-logic/index.html#chap:front-matter): encodable types supply the numeric codes of chapter 1, and the diagonal argument there is the recursion theorem of chapter 2 in its general form.
- [Model theory](../mathlib-model-theory/index.html#chap:front-matter): first-order theories and their models are the setting in which undecidability of theories and incompleteness are stated.
- [Set theory](../mathlib-set-theory/index.html#chap:front-matter): [ordinals](../mathlib-set-theory/index.html#term-ordinal) measure the growth of hierarchies of fast-growing functions extending Ackermann's function.
- [Combinatorics](../mathlib-combinatorics/index.html#chap:front-matter): words, the pigeonhole principle behind the pumping lemma and counting arguments recur in automata theory.
- [Analysis](../mathlib-analysis/index.html#chap:front-matter): the asymptotic notation and sum estimates of chapter 5 come from the analysis of [real](../mathlib-data/index.html#term-real) functions.
- [Group theory](../mathlib-group-theory/index.html#chap:front-matter): the word problem for finitely presented [groups](../mathlib-algebra/index.html#term-group) is the classical undecidable problem outside logic.

## How this volume is made

This volume narrates Mathlib's `Computability` library at revision `22d79a1`: 29 modules arranged in 5 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are The Open Logic Project, *Sets, Logic, Computation* (CC BY); best practice (definitions before use; one subject per chapter).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Computability/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Computability/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
