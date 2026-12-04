Some notions, such as uniform continuity, Cauchy sequences and completeness, need more than a topology but less than a metric: one must be able to say that two pairs of points are close by the same amount. Weil (1937) axiomatised this with entourages, and Bourbaki made :refterm[uniform spaces]{#uniform-space} the setting of *Topologie générale*. :refterm[Topological groups]{#topological-group} and :refterm[metric spaces]{#metric-space} are both uniform spaces, which is why Mathlib proves completeness results once here.

**Key results.** [The Heine–Cantor theorem](#thm:heine-cantor); [Compact means complete and totally bounded](#thm:compact-iff-complete).

A uniform structure says when points are uniformly close. It is what is needed to talk about Cauchy [filters](../mathlib-order/index.html#term-filter), completeness and uniform continuity without a metric.

This chapter is part of *Uniform and metric structures (Bourbaki, TG II and IX)*. Its order of subjects follows *Topologie générale* \cite[chap. II]{bourbaki-tg,bourbaki-topology-en}.

It follows 4 threads in turn: [uniform structures](#sec:07-uniform-spaces-uniform), [cauchy filters, completeness and completion](#sec:07-uniform-spaces-complete), [uniform convergence and equicontinuity](#sec:07-uniform-spaces-convergence) and [bornologies](#sec:07-uniform-spaces-bornology). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 40 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.
