Elliptic curves are the most studied algebraic varieties beyond the line and the conic, and the library treats them through Weierstrass equations, which make them accessible to explicit computation over any [ring](../mathlib-algebra/index.html#term-ring). A :refterm[Weierstrass curve]{#weierstrass-curve} is given by five coefficients, its discriminant decides whether it is smooth, and its $j$-invariant is unchanged by the changes of variables that preserve the Weierstrass form. This chapter proves that the $j$-invariant classifies elliptic curves over separably closed fields, that every value of $j$ occurs, and that the points of an elliptic curve form an abelian [group](../mathlib-algebra/index.html#term-group), by embedding them into the class group of the coordinate ring, which turns the classical chord and tangent construction into an algebraic statement whose associativity is automatic.

**Key results.** [The $j$-invariant is invariant](#thm:j-invariant-change); [The $j$-invariant classifies elliptic curves](#thm:j-classifies); [Every $j$-invariant occurs](#thm:j-surjective); [The points of an elliptic curve form a group](#thm:group-law).

This chapter is part of *:refterm[Schemes]{#scheme}*. Its order of subjects follows *The Arithmetic of Elliptic Curves* \cite[chap. III, §1–§2]{silverman-aec}.

It follows 2 threads in turn: [weierstrass equations and the $j$-invariant](#sec:07-elliptic-curves-weierstrass) and [points and the group law](#sec:07-elliptic-curves-points). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 19 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.
