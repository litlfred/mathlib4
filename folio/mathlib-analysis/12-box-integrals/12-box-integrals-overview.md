Box integrals are Riemann-type integrals over rectangular boxes, defined by [limits](../mathlib-category-theory/index.html#term-limit) of Riemann sums along [filters](../mathlib-order/index.html#term-filter) of tagged partitions. Varying the filter gives the Riemann, McShane and Henstock–Kurzweil integrals at once. The divergence theorem holds for the Henstock–Kurzweil-type integral under very weak hypotheses.

**Key results.** [Lebesgue-integrable functions have a box integral](#thm:box-integrable); [The divergence theorem for boxes](#thm:divergence).

Integrals over boxes defined by Riemann-style sums, with the Henstock–Kurzweil and McShane variants. They give a divergence theorem.

This chapter is part of *Complex and harmonic analysis*. Its order of subjects follows *Intégration* \cite[chap. IV]{bourbaki-int,bourbaki-integration-en}.

It follows one thread, [boxes, partitions and the box integral](#sec:12-box-integrals-boxes). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 13 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.
