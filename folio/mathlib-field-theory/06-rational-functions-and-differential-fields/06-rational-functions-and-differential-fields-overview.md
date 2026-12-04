The [field](../mathlib-algebra/index.html#term-field) $K(X)$ of rational functions in one variable is the simplest transcendental extension, the function field of the projective line, and its subfields reflect the maps from the line to curves. Lüroth's theorem says that every :refterm[intermediate field]{#intermediate-field} between $K$ and $K(X)$ other than $K$ is again a rational function field, so a curve dominated by the line is itself a line. A differential field is a field with a derivation, an additive map satisfying the Leibniz rule, as $d/dx$ is on $\mathbb{C}(x)$. Differential field theory asks which functions have antiderivatives of a given form: Liouville's theorem says that if an element has an antiderivative built from logarithms and algebraic functions, then it has one of a very restricted shape, which shows that functions such as $e^{x^2}$ have no elementary antiderivative. Mathlib constructs rational functions with their degrees, [valuations](../mathlib-ring-theory/index.html#term-valuation) and Laurent expansions, and develops differential fields and Liouville's theorem.

**Key results.** [Lüroth’s theorem](#thm:luroth); [Liouville’s theorem on elementary integration](#thm:liouville).

The field of rational functions $K(X)$ is the fraction field of $K[X]$. Differential fields carry a derivation, which is the setting for questions of elementary integration.

This chapter is part of *Commutative fields (Bourbaki, Algèbre V)*. Its order of subjects follows *Algèbre* \cite[chap. IV, §3]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [rational function fields](#sec:06-rational-functions-and-differential-fields-ratfunc) and [differential fields](#sec:06-rational-functions-and-differential-fields-differential). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 11 modules of `Mathlib.FieldTheory`, listed with links to their Lean documentation at the end of the chapter.
