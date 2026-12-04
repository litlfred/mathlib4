Model theory studies mathematical structures through the sentences that are true in them. A group, a ring, an ordered set or a graph is a set with operations and relations, and a first-order language names those operations and relations so that properties such as commutativity, density or the existence of inverses become formulas. Fixing the language first is what allows one theorem to be applied to every kind of structure at once. Mathlib follows the Flypitch project: a language is a family of function and relation symbols indexed by arity, a structure interprets them, terms and formulas are inductive types with de Bruijn bound variables, and formulas can be put in prenex normal form and counted.

**Key results.** [Prenex normal form](#thm:prenex-normal-form); [Counting formulas](#thm:count-formulas).

This chapter is part of *Model theory*. Its order of subjects follows D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents, chap. 1.

It follows 2 threads in turn: [languages, structures and maps](#sec:01-languages-structures-and-syntax-languages) and [terms, formulas and their complexity](#sec:01-languages-structures-and-syntax-syntax). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 6 modules of `Mathlib.ModelTheory`, listed with links to their Lean documentation at the end of the chapter.
