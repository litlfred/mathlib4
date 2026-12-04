Let $M$ be a Noetherian [module](../mathlib-algebra/index.html#term-module) over a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring). Every submodule $N \subseteq M$ is a finite intersection of primary submodules, and the decomposition can be chosen minimal, in which case the radicals of the annihilators of the quotients are exactly the associated primes of $M/N$ (`Submodule.IsMinimalPrimaryDecomposition.image_radical_eq_associated_primes`). For $M = R$ this is the Lasker–Noether theorem for :refterm[ideals]{#ideal}.

*Lean:* `Submodule.isLasker`.
