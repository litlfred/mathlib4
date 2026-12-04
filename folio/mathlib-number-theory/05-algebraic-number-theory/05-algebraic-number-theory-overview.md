Algebraic number theory studies finite extensions of $\mathbb{Q}$ through their rings of integers. Unique factorisation of elements fails in these rings, but by Dedekind's theorem they factor ideals uniquely, and the failure of unique factorisation is measured by the class group. The two finiteness theorems of the subject, that the class group is finite and that the unit group is finitely generated of rank $r_1 + r_2 - 1$, both come from Minkowski's geometry of numbers applied to the embedding of the field into $\mathbb{R}^{r_1} \times \mathbb{C}^{r_2}$. The same method bounds the discriminant from below and shows that only finitely many number fields have a given discriminant. Mathlib also covers cyclotomic fields, ramification, the Kummer–Dedekind theorem, function fields, local fields and Ostrowski's classification of absolute values.

**Key results.** [Ideals of small norm in each class](#thm:minkowski-bound); [Class number one means principal](#thm:class-number-finite); [Dirichlet’s unit theorem](#thm:unit-theorem); [Hermite’s theorem](#thm:hermite); [Every proper extension of $\mathbb{Q}$ ramifies](#thm:discriminant-gt-two).

A number field is a finite extension of $\mathbb Q$. Its ring of integers is a Dedekind domain, with a finite class group.

This chapter is part of *Number theory*. Its order of subjects follows J. S. Milne, *Algebraic Number Theory* (author's free notes), chap. 2–8.

It follows 4 threads in turn: [number fields, embeddings and units](#sec:05-algebraic-number-theory-number-fields), [splitting of primes](#sec:05-algebraic-number-theory-ramification), [cyclotomic fields](#sec:05-algebraic-number-theory-cyclotomic) and [completions, adeles and local fields](#sec:05-algebraic-number-theory-adeles). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 66 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.
