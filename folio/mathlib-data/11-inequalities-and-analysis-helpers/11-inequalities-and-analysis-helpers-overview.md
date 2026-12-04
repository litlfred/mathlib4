The last chapter collects three small modules that support automation and computation rather than develop a theory. The first defines the three strengths of a comparison, equality, weak and strict inequality, that the tactics `linarith` and `linear_combination` manipulate when they combine hypotheses. The other two give computational realisations of [filters](../mathlib-order/index.html#term-filter) and topologies: a filter is described by an explicit indexed [basis](../mathlib-linear-algebra/index.html#term-basis), and a topology by an explicit indexed basis of open sets, so that membership in a filter or openness of a set reduces to a statement about the basis. They show how the abstract notions of the [topology volume](../mathlib-topology/index.html) can be made concrete.

**Key results.** [Membership through a realizer](#thm:realizer-mem); [Openness through a realizer](#thm:ctop-open).

This chapter is part of *Numbers*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 2 threads in turn: [inequalities for automation](#sec:11-inequalities-and-analysis-helpers-automation) and [realizers of filters and topologies](#sec:11-inequalities-and-analysis-helpers-realizers). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 3 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.
