Spaces of :refterm[continuous]{#continuous} functions are where topology meets analysis. Weierstrass (1885) proved that [polynomials](../mathlib-algebra/index.html#term-polynomial) approximate any continuous function on a closed interval uniformly; Stone (1937) found the abstract reason, which applies on any compact :refterm[Hausdorff space]{#hausdorff}. Ascoli and Arzelà described the :refterm[compact sets]{#compact-set} of continuous functions, the [basis](../mathlib-linear-algebra/index.html#term-basis) of existence proofs in the calculus of variations and differential equations.

**Key results.** [The Weierstrass approximation theorem](#thm:weierstrass); [The Stone–Weierstrass theorem](#thm:stone-weierstrass); [The Arzelà–Ascoli theorem](#thm:arzela-ascoli).

Continuous maps between spaces form a space under the compact-open topology. Stone–Weierstrass describes dense subalgebras.

This chapter is part of *Function spaces (Bourbaki, TG X)*. Its order of subjects follows *Topologie générale* \cite[chap. X]{bourbaki-tg,bourbaki-topology-en}.

It follows 3 threads in turn: [continuous maps and the compact-open topology](#sec:10-spaces-of-continuous-maps-cmaps), [uniform approximation and compactness](#sec:10-spaces-of-continuous-maps-approximation) and [convenient categories of spaces](#sec:10-spaces-of-continuous-maps-convenient). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 42 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.
