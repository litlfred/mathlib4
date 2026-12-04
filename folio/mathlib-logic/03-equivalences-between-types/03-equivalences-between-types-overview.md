In type theory two types are interchangeable when there is an equivalence between them, a function bundled with a two-sided inverse, and this replaces both equality of sets and bijection of sets in ordinary mathematics. Equivalences carry the arithmetic of types: the sum $\alpha \oplus \beta$, the product $\alpha \times \beta$ and the function type $\alpha \to \beta$ satisfy the laws of addition, multiplication and exponentiation up to equivalence, which is how cardinal arithmetic is proved in the set theory volume. The modules of this chapter define equivalences and permutations, build them for sums, products, sigma and pi types, options, sets, lists, finite types and natural numbers, and define partial equivalences, which become the charts of manifolds in the geometry volume.

**Key results.** [The exponent laws for types](#thm:exponent-laws); [Two copies of the natural numbers](#thm:nat-sum-nat); [The rotation of $\mathrm{Fin}\, n$](#thm:fin-rotate).

This chapter is part of *Formal language and logic*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. II, §3 (bijections).

It follows 3 threads in turn: [equivalences and permutations](#sec:03-equivalences-between-types-equiv-core), [the arithmetic of types](#sec:03-equivalences-between-types-type-arithmetic) and [partial equivalences](#sec:03-equivalences-between-types-partial-equiv). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 20 modules of `Mathlib.Logic`, listed with links to their Lean documentation at the end of the chapter.
