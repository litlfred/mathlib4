Kan (1958) introduced adjoint :refterm[functors]{#functor}, and Mac Lane later wrote that adjoint functors arise everywhere. An :refterm[adjunction]{#adjunction} $F \dashv G$ is a bijection between arrows $F(X) \to Y$ and arrows $X \to G(Y)$, natural in both. Free constructions, tensor–hom, quantifiers and sheafification are all adjunctions.

**Key results.** [Right adjoints preserve limits](#thm:rapl); [Adjoints are unique](#thm:adjoint-unique).

An adjunction is a pair of functors with a natural bijection of hom-sets. Left adjoints preserve colimits and right adjoints preserve :refterm[limits]{#limit}.

This chapter is part of *:refterm[Categories]{#category}, functors and :refterm[natural transformations]{#nat-trans}*. Its order of subjects follows *Category Theory in Context* \cite[chap. 4]{riehl-context}.

It follows 2 threads in turn: [adjunctions](#sec:05-adjunctions-adj) and [locally cartesian closed categories](#sec:05-adjunctions-lcc). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 26 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
