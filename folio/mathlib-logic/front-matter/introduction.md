## Motivation

Every mathematical library needs a layer below algebra and analysis that says what functions, relations and sizes are. In Mathlib this layer lives in `Logic`, and it differs from a set-theoretic foundation in instructive ways: two types are compared by equivalences rather than by equality, size is measured relative to universe levels, and the difference between knowing that an encoding exists and having one in hand is visible in the code. The library also contains the diagonal argument in its general form, which explains at once why the power set is larger than the set, why there is no type of all types, and, through Gödel's coding, why arithmetic cannot prove everything true about itself; chapter 6 contains the first steps of that argument.

## Key results

The volume starts with relations and functions and ends at the edge of incompleteness. Chapter 1 proves the [Church–Rosser theorem](#thm:church-rosser), so that [joinability is an equivalence](#thm:join-equivalence) for confluent rewriting. Chapter 2 shows that [bijections are exactly the invertible functions](#thm:bijective-inverse) and contains the diagonal argument in two forms: [Lawvere's fixed-point theorem](#thm:lawvere) and [Cantor's theorem](#thm:cantor). It also shows that [semiconjugacies pass to iterates](#thm:semiconj-iterate).

Chapter 3 proves the [exponent laws for types](#thm:exponent-laws) and gives the explicit equivalence [$\mathbb{N} \oplus \mathbb{N} \simeq \mathbb{N}$](#thm:nat-sum-nat). In chapter 4, [encodings are injective](#thm:encode-injective), [countable types are encodable](#thm:of-countable) and [countable unions become unions over $\mathbb{N}$](#thm:union-decode). Chapter 5 shows that [smallness passes along injections](#thm:small-injective) and that [the universe is not small](#thm:type-not-small). Chapter 6 proves [Gödel's beta function lemma](#thm:beta-lemma) and that [every hydra game terminates](#thm:hydra).

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:logic-open-problems) lists open problems and references.

## Connections to other volumes

This volume draws on and feeds into several others in the series. [Cardinals](../mathlib-set-theory/index.html#term-cardinal) compare types by the embeddings and equivalences of chapters 2 and 3, and Cantor's theorem gives $\kappa < 2^\kappa$ (see the [Set theory](../mathlib-set-theory/index.html#chap:front-matter) volume). [First-order languages](../mathlib-model-theory/index.html#term-first-order-language) are counted with the encodings of chapter 4, and arithmetical definability is what the beta function of chapter 6 serves (see the [Model theory](../mathlib-model-theory/index.html#chap:front-matter) volume). Encodable types carry the computable functions on data, and primitive recursion is the setting of Gödel's coding (see the [Computability](../mathlib-computability/index.html#chap:front-matter) volume). Smallness of chapter 5 decides which [categories](../mathlib-category-theory/index.html#term-category) have small [limits](../mathlib-category-theory/index.html#term-limit), and Lawvere's fixed-point theorem holds in any cartesian closed category (see the [Category theory](../mathlib-category-theory/index.html#chap:front-matter) volume). Iterates and semiconjugacies of chapter 2 are the dynamical systems and factor maps studied there (see the [Dynamics](../mathlib-dynamics/index.html#chap:front-matter) volume). The Church–Rosser theorem gives normal forms of words in free [groups](../mathlib-algebra/index.html#term-group), and permutations of chapter 3 form the symmetric groups (see the [Group theory](../mathlib-group-theory/index.html#chap:front-matter) volume). :refterm[Countable]{#countable} additivity is extended from sequences to countable families by the reindexing of chapter 4 (see the [Measure theory](../mathlib-measure-theory/index.html#chap:front-matter) volume).

## How this volume is made

This volume narrates Mathlib's `Logic` library at revision `22d79a1`: 47 modules arranged in 6 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006); The Open Logic Project, *Sets, Logic, Computation* (CC BY); best practice (definitions before use; one subject per chapter).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Logic/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Logic/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
