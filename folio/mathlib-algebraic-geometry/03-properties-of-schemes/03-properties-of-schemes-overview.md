Schemes include very singular objects, such as spectra of rings with nilpotents or of non-Noetherian rings, so geometry begins by naming the properties that make a scheme behave like a variety. A scheme is reduced when it has no nonzero nilpotent functions, irreducible when it is not a union of two proper closed sets, integral when both hold, and Noetherian when it is covered by finitely many spectra of Noetherian rings. This chapter relates these conditions, constructs the function field of an integral scheme as the stalk at its generic point, shows that the points over an algebraically closed field are exactly the closed points, which recovers classical varieties, and proves that Noetherian schemes have Noetherian underlying spaces.

**Key results.** [Integral means reduced and irreducible](#thm:integral-iff); [Rational points are closed points](#thm:closed-points); [Noetherian schemes have Noetherian spaces](#thm:noetherian-space).

This chapter is part of *Schemes*. Its order of subjects follows *The Rising Sea* \cite[chap. 5]{vakil-rising-sea}. The classical treatment is \cite[chap. II, §3]{hartshorne-ag} and \cite[chap. I, §5–§6]{ega1}.

It follows 3 threads in turn: [reduced, integral and noetherian schemes](#sec:03-properties-of-schemes-properties), [ideal sheaves and closed subschemes](#sec:03-properties-of-schemes-subschemes) and [geometric properties](#sec:03-properties-of-schemes-geometric). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 16 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
