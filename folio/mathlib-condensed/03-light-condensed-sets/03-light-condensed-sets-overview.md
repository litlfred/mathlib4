Condensed sets are indexed by all compact Hausdorff spaces, which raises set-theoretic issues: the category of test spaces is large, and Mathlib manages it through universe levels. Light condensed sets, introduced by Clausen and Scholze in 2023, are sheaves only on light profinite sets, the metrisable ones, which are countable limits of finite sets. This site is essentially small, sequential limits replace arbitrary ones, and the convergent sequence $\mathbb{N} \cup \{\infty\}$ becomes the basic test object. Mathlib develops light condensed sets and modules in parallel with chapters 1 and 2, compares them with sequential spaces, gives light condensed modules a closed symmetric monoidal structure, characterises epimorphisms and internal projectivity, and proves that the free module on the convergent sequence is internally projective.

**Key results.** [Sequential spaces are light condensed sets](#thm:sequential); [Epimorphisms of light condensed sets](#thm:light-epi); [The free module on a convergent sequence is internally projective](#thm:sequence-projective).

This chapter is part of *Condensed mathematics*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 3 threads in turn: [light condensed objects](#sec:03-light-condensed-sets-light-basics), [light condensed sets and sequential spaces](#sec:03-light-condensed-sets-light-spaces) and [light condensed modules](#sec:03-light-condensed-sets-light-modules). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 15 modules of `Mathlib.Condensed`, listed with links to their Lean documentation at the end of the chapter.
