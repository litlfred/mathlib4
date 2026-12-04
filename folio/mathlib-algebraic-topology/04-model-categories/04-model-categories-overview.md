A model category is a category with three classes of maps, the weak equivalences, the fibrations and the cofibrations, satisfying axioms abstracted by Quillen from the homotopy theory of spaces and of chain complexes. The weak equivalences are the maps one wants to invert; the other two classes are a tool that makes the inverted category, the homotopy category, computable. The chapter states the axioms, shows that the lifting properties follow from fewer hypotheses, defines left and right homotopies through cylinders and path objects and proves that they agree between cofibrant and fibrant objects, and derives the fundamental lemma, which identifies morphisms in the homotopy category with homotopy classes of maps between bifibrant objects.

**Key results.** [The Joyal trick](#thm:joyal-trick); [Left and right homotopy agree](#thm:left-right-homotopy); [Whitehead’s theorem](#thm:whitehead); [The fundamental lemma of homotopical algebra](#thm:fundamental-lemma); [Ken Brown’s lemma](#thm:ken-brown); [The Reedy structure of the simplex category](#thm:reedy).

This chapter is part of *Algebraic topology*. Its order of subjects follows P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents, chap. II.

It follows 3 threads in turn: [the axioms and their consequences](#sec:04-model-categories-axioms), [homotopies and the homotopy category](#sec:04-model-categories-homotopy) and [cell complexes and reedy categories](#sec:04-model-categories-cells-reedy). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 25 modules of `Mathlib.AlgebraicTopology`, listed with links to their Lean documentation at the end of the chapter.
