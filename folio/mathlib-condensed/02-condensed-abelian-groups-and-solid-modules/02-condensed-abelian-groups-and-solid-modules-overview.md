The reason for condensed sets is algebra. A condensed $R$-module is a sheaf of $R$-modules on compact Hausdorff spaces, and condensed modules form an abelian category, unlike topological modules, in which the cokernel of the map from discrete to Euclidean $\mathbb{R}$ is a nonzero object with no points. Free condensed modules exist, so that every condensed set generates a module, and the category satisfies Grothendieck's axioms AB5 and AB4*, which make derived functors behave. Solid modules are the condensed analogue of complete modules: Clausen and Scholze use them to do non-archimedean analysis with the tools of commutative algebra. Mathlib defines condensed modules, the free–forgetful adjunction, the solidification of profinite sets and the predicate of being solid.

**Key results.** [Free condensed modules](#thm:free-forget).

This chapter is part of *Condensed mathematics*. Its order of subjects follows P. Scholze, *Lectures on Condensed Mathematics* (free notes, 2019), Lectures V–VI.

It follows 2 threads in turn: [condensed modules](#sec:02-condensed-abelian-groups-and-solid-modules-modules) and [solid modules](#sec:02-condensed-abelian-groups-and-solid-modules-solid). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 2 modules of `Mathlib.Condensed`, listed with links to their Lean documentation at the end of the chapter.
