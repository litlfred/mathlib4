A type $A$ is :defterm[set-like]{#set-like} over $B$ if it comes with an [injective](../mathlib-logic/index.html#term-injective) coercion $A \to \operatorname{Set} B$. Its elements then have members, written $x \in p$, and are coerced to types. [Subgroups](../mathlib-group-theory/index.html#term-subgroup), submodules, subrings, subfields and closed subsets are set-like, and inclusion of the underlying sets orders them.

*Lean:* `SetLike`.
