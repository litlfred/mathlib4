A subgroup $H$ of a group $G$ cuts $G$ into cosets $gH$ of equal size, and counting them is the first theorem of finite group theory: the order of a subgroup divides the order of the group. When the subgroup is normal, invariant under conjugation, the cosets themselves form a group, the quotient $G/H$, and every homomorphism factors through a quotient by its kernel. These are the isomorphism theorems, which relate subgroups, quotients and homomorphisms and reduce the study of a group to its normal subgroups and the pieces they cut out. Mathlib develops cosets for arbitrary subgroups, the index, which makes sense also for infinite groups, quotients by normal subgroups and by congruence relations on monoids, double cosets and complements. It also proves Goursat's description of subgroups of a product, which is how one sees all subgroups of $G \times H$.

**Key results.** [Lagrange’s theorem](#thm:lagrange); [The index is multiplicative](#thm:index-mul); [The first isomorphism theorem](#thm:first-iso); [The second isomorphism theorem](#thm:second-iso); [The third isomorphism theorem](#thm:third-iso); [Goursat’s lemma](#thm:goursat).

The cosets of a subgroup partition the group, and Lagrange's theorem relates their number, the index, to orders. When the subgroup is normal the cosets themselves form a group, the quotient.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §4, nos. 4–7.

It follows 3 threads in turn: [cosets, index and lagrange’s theorem](#sec:02-cosets-quotients-and-normal-subgroups-cosets), [quotients and the isomorphism theorems](#sec:02-cosets-quotients-and-normal-subgroups-quotients) and [congruences on monoids](#sec:02-cosets-quotients-and-normal-subgroups-congruences). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 24 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.
