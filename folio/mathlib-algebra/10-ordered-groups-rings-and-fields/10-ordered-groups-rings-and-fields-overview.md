Inequalities need an order compatible with the algebra: adding to both sides preserves $\leq$, and so does multiplying by a positive element. Mathlib states each inequality under the weakest such hypothesis, so one proof serves the integers, the rationals, the reals and ordered fields in general.

**Key results.** [The inequality of arithmetic and geometric means for two terms](#lem:two-mul-le-add-sq); [The Cauchy–Schwarz inequality for finite sums](#thm:cauchy-schwarz).

An ordered group is a group with an order that is preserved by the law of composition. Ordered rings and fields add the requirement that products of positive elements are positive, which is what makes the real numbers an ordered field.

This chapter is part of *Ordered algebraic structures (Bourbaki, Algèbre VI)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. VI, §1–§2.

Its principal modules describe themselves as follows.

- **Lemmas on the monotone multiplication typeclasses** (`Mathlib.Algebra.Order.GroupWithZero.Basic`): This file builds on `Mathlib/Algebra/Order/GroupWithZero/Unbundled/Defs.lean` by proving several lemmas that do not immediately follow from the typeclass specifications.
- **Monotonicity of scalar multiplication by positive elements** (`Mathlib.Algebra.Order.Module.Defs`): This file defines typeclasses to reason about monotonicity of the operations * `b ↦ a • b`, "left scalar multiplication" * `a ↦ a • b`, "right scalar multiplication" We use eight typeclasses to encode the various properties we care about for those two operations.
- **Ordered monoids** (`Mathlib.Algebra.Order.Monoid.Unbundled.Basic`): This file develops the basics of ordered monoids.
- **Reducing to an interval modulo its length** (`Mathlib.Algebra.Order.ToIntervalMod`): This file defines operations that reduce a number (in an archimedean linearly ordered abelian group) to a number in a given interval, modulo the length of that interval.

The chapter gathers 231 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
