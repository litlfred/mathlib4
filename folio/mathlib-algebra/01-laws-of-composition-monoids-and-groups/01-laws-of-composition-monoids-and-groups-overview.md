Groups were isolated in the nineteenth century from three sources at once: permutations of the roots of an equation (Lagrange, Galois), the composition of quadratic forms (Gauss), and transformations of geometric figures (Klein). What they share is a single associative operation with a neutral element and inverses. The two facts below are the first things one proves from those axioms, and every later computation in the volume uses them silently.

**Key results.** [Inverse of a product](#thm:mul-inv-rev); [Cancellation](#thm:mul-left-cancel).

A law of composition on a set is a map from pairs of its elements back into the set. Requiring associativity and a neutral element gives monoids, and requiring inverses gives groups. Everything later in the volume is built on these structures, written multiplicatively or, when the law is commutative, additively.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §1–§4.

Its principal modules describe themselves as follows.

- **Monoids with normalization functions, `gcd`, and `lcm`** (`Mathlib.Algebra.GCDMonoid.Basic`): This file defines extra structures on `CommMonoidWithZero`s.
- **Monoid and group homomorphisms** (`Mathlib.Algebra.Group.Hom.Defs`): This file defines the bundled structures for monoid and group homomorphisms.
- **Basic results on subgroups** (`Mathlib.Algebra.Group.Subgroup.Basic`): We prove basic results on the definitions of subgroups.
- **Operations on `Submonoid`s** (`Mathlib.Algebra.Group.Submonoid.Operations`): In this file we define various operations on `Submonoid`s and `MonoidHom`s.

The chapter gathers 195 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
