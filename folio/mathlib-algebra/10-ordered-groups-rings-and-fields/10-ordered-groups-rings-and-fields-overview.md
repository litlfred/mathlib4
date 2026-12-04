Inequalities need an order compatible with the :refterm[algebra]{#algebra}: adding to both sides preserves $\leq$, and so does multiplying by a positive element. Mathlib states each inequality under the weakest such hypothesis, so one proof serves the integers, the rationals, the [reals](../mathlib-data/index.html#term-real) and ordered :refterm[fields]{#field} in general.

**Key results.** [The inequality of arithmetic and geometric means for two terms](#lem:two-mul-le-add-sq); [The Cauchy–Schwarz inequality for finite sums](#thm:cauchy-schwarz).

An ordered :refterm[group]{#group} is a group with an order that is preserved by the law of composition. Ordered :refterm[rings]{#ring} and fields add the requirement that products of positive elements are positive, which is what makes the real numbers an ordered field.

This chapter is part of *Ordered algebraic structures (Bourbaki, Algèbre VI)*. Its order of subjects follows *Algèbre* \cite[chap. VI, §1–§2]{bourbaki-alg,bourbaki-algebra-en}.

It follows 5 threads in turn: [ordered monoids and groups](#sec:10-ordered-groups-rings-and-fields-monoid), [ordered rings and fields](#sec:10-ordered-groups-rings-and-fields-ring), [archimedean structure, floor and rounding](#sec:10-ordered-groups-rings-and-fields-arch), [ordered modules](#sec:10-ordered-groups-rings-and-fields-module) and [ordered sums, intervals and antidiagonals](#sec:10-ordered-groups-rings-and-fields-sums). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 231 :refterm[modules]{#module} of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
