Inequalities need an order compatible with the algebra: adding to both sides preserves $\leq$, and so does multiplying by a positive element. Mathlib states each inequality under the weakest such hypothesis, so one proof serves the integers, the rationals, the reals and ordered fields in general.

**Key results.** [The inequality of arithmetic and geometric means for two terms](#lem:two-mul-le-add-sq); [The Cauchy–Schwarz inequality for finite sums](#thm:cauchy-schwarz).

An ordered group is a group with an order that is preserved by the law of composition. Ordered rings and fields add the requirement that products of positive elements are positive, which is what makes the real numbers an ordered field.

This chapter is part of *Ordered algebraic structures (Bourbaki, Algèbre VI)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. VI, §1–§2.

It follows 5 threads in turn: [ordered monoids and groups](#sec:10-ordered-groups-rings-and-fields-monoid), [ordered rings and fields](#sec:10-ordered-groups-rings-and-fields-ring), [archimedean structure, floor and rounding](#sec:10-ordered-groups-rings-and-fields-arch), [ordered modules](#sec:10-ordered-groups-rings-and-fields-module) and [ordered sums, intervals and antidiagonals](#sec:10-ordered-groups-rings-and-fields-sums). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 231 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
