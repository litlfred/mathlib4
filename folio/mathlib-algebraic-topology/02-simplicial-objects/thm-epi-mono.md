A morphism $f \colon [n] \to [m]$ of the simplex [category](../mathlib-category-theory/index.html#term-category) is an epimorphism if and only if it is [surjective](../mathlib-logic/index.html#term-surjective), and a monomorphism if and only if it is [injective](../mathlib-logic/index.html#term-injective) (`SimplexCategory.mono_iff_injective`). Every morphism factors uniquely as an epimorphism followed by a monomorphism.

*Lean:* `SimplexCategory.epi_iff_surjective`.
