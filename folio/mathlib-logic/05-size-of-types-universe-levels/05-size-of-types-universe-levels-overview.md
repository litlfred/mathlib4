Lean arranges types in a hierarchy of universes, $\mathrm{Type}\,0 : \mathrm{Type}\,1 : \mathrm{Type}\,2 : \cdots$, so that no type contains itself. A type living in a large universe may still be small, meaning equivalent to a type in a lower universe, and smallness is what lets constructions that quantify over a type, such as products indexed by it, land in the universe one wants. In category theory it is the condition for a [category](../mathlib-category-theory/index.html#term-category) to have small [limits](../mathlib-category-theory/index.html#term-limit) or for a presheaf category to be well behaved, and in set theory it underlies the construction of models of ZFC. The modules of this chapter define smallness and the chosen small model $\mathrm{Shrink}\,\alpha$, show that it is preserved by subtypes, images, sums, products, lists and sets, and prove that the universe itself is never small.

**Key results.** [Smallness passes along injections](#thm:small-injective); [Lists of small types are small](#thm:small-list); [The universe is not small](#thm:type-not-small).

This chapter is part of *Formal language and logic*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows one thread, [small types and their closure properties](#sec:05-size-of-types-universe-levels-smallness). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 4 modules of `Mathlib.Logic`, listed with links to their Lean documentation at the end of the chapter.
