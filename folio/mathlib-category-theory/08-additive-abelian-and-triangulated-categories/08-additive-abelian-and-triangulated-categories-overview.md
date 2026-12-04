:refterm[Abelian categories]{#abelian-category}, introduced by Buchsbaum and by Grothendieck in his Tôhoku paper (1957), are the setting in which homological algebra works: every map has a [kernel](../mathlib-probability/index.html#term-kernel) and a cokernel, and the image computed both ways agrees. The Freyd–Mitchell theorem explains why diagram chases with elements are valid in them.

**Key results.** [The Freyd–Mitchell embedding theorem](#thm:freyd-mitchell).

Additive :refterm[categories]{#category} have hom-groups and biproducts. Abelian categories add kernels and cokernels, and are the setting for homological algebra.

This chapter is part of *Additional structure*. Its order of subjects follows *Algèbre* \cite[chap. X, §1]{bourbaki-alg,bourbaki-algebra-en}.

It follows 6 threads in turn: [abelian categories](#sec:08-additive-abelian-and-triangulated-categories-abelian), [preadditive and additive categories](#sec:08-additive-abelian-and-triangulated-categories-preadd), [graded and filtered objects](#sec:08-additive-abelian-and-triangulated-categories-graded), [shifts](#sec:08-additive-abelian-and-triangulated-categories-shift), [triangulated categories and t-structures](#sec:08-additive-abelian-and-triangulated-categories-triangulated) and [localization of categories](#sec:08-additive-abelian-and-triangulated-categories-localization). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 201 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
