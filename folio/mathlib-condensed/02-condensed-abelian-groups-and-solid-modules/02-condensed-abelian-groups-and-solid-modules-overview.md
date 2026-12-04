The reason for :refterm[condensed]{#condensed} sets is algebra. A condensed $R$-module is a sheaf of $R$-modules on compact [Hausdorff spaces](../mathlib-topology/index.html#term-hausdorff), and condensed modules form an [abelian category](../mathlib-category-theory/index.html#term-abelian-category), unlike topological modules, in which the cokernel of the map from discrete to Euclidean $\mathbb{R}$ is a nonzero object with no points. Free condensed modules exist, so that every condensed set generates a module, and the category satisfies Grothendieck's axioms AB5 and AB4*, which make derived [functors](../mathlib-category-theory/index.html#term-functor) behave. Solid modules are the condensed analogue of complete modules: Clausen and Scholze use them to do non-archimedean analysis with the tools of commutative algebra. Mathlib defines condensed modules, the free–forgetful [adjunction](../mathlib-category-theory/index.html#term-adjunction), the solidification of profinite sets and the predicate of being solid.

**Key results.** [Free condensed modules](#thm:free-forget).

This chapter is part of *Condensed mathematics*. Its order of subjects follows *Lectures on Condensed Mathematics* \cite[Lectures V–VI]{scholze-condensed}.

It follows 2 threads in turn: [condensed modules](#sec:02-condensed-abelian-groups-and-solid-modules-modules) and [solid modules](#sec:02-condensed-abelian-groups-and-solid-modules-solid). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 2 modules of `Mathlib.Condensed`, listed with links to their Lean documentation at the end of the chapter.
