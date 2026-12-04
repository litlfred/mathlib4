A scheme is obtained by gluing spectra along open sets, as a manifold is obtained by gluing open subsets of $\mathbb R^n$. To work with schemes one needs to know that gluing data produce schemes, that open immersions and restrictions behave as expected, and that the category of schemes has the limits that geometry requires: a terminal object, over which every scheme lives, and fibre products, which give base change, fibres of morphisms and intersections. This chapter states the gluing construction, shows that $\operatorname{Spec} \mathbb Z$ is terminal and that fibre products exist and are computed on affine pieces by tensor products, identifies the scheme-theoretic fibre with the set-theoretic preimage, and records that affine opens form a basis of quasi-compact sets.

**Key results.** [The spectrum of the integers is terminal](#thm:spec-z-terminal); [Fibre products of schemes](#thm:pullbacks); [The fibre of a morphism](#thm:fiber); [Affine opens form a basis](#thm:affine-basis).

This chapter is part of *Schemes*. Its order of subjects follows *The Rising Sea* \cite[chap. 4–6]{vakil-rising-sea}. The classical treatment is \cite[chap. II, §2]{hartshorne-ag} and \cite[chap. I, §2]{ega1}.

It follows 2 threads in turn: [schemes, open immersions and gluing](#sec:02-schemes-and-gluing-gluing) and [fibre products, fibres and limits](#sec:02-schemes-and-gluing-limits). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 22 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
