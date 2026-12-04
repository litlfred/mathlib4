A relation on a type is the most general way of comparing its elements, and much of mathematics is about relations built from simpler ones: the reflexive transitive closure of a one-step rewriting rule, the equivalence relation it generates, the lifting of a relation on elements to a relation on functions or lists. The basic question about a rewriting rule is whether its results are independent of the order in which rules are applied. This is the Church–Rosser property, and it is what makes normal forms of words in a free group, of terms in the lambda calculus, or of polynomials modulo a Gröbner basis well defined. The modules of this chapter define closures of relations, joins and the Church–Rosser property, families of pairwise related elements, the transfer of relations along functions, and classes recording that an operation is symmetric or commutative.

**Key results.** [The Church–Rosser theorem](#thm:church-rosser); [Joinability is an equivalence](#thm:join-equivalence).

This chapter is part of *Formal language and logic*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. I, §1–§3.

It follows 2 threads in turn: [closures of relations and the church–rosser property](#sec:01-propositional-logic-and-basic-relations-closures) and [pairwise families and symmetric operations](#sec:01-propositional-logic-and-basic-relations-pairwise). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 4 modules of `Mathlib.Logic`, listed with links to their Lean documentation at the end of the chapter.
