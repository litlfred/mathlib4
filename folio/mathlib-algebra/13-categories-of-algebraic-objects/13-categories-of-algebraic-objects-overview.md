:refterm[Groups]{#group}, :refterm[rings]{#ring} and :refterm[modules]{#module} each form a category: objects together with the structure-preserving maps between them. Viewing them so makes constructions such as [kernels](../mathlib-probability/index.html#term-kernel), products and free objects instances of general [limits](../mathlib-category-theory/index.html#term-limit) and [adjunctions](../mathlib-category-theory/index.html#term-adjunction) (Riehl, *Category Theory in Context*, chap. 3–4), and lets the homological algebra of the previous chapter apply to modules over any ring.

Groups, rings, modules and :refterm[algebras]{#algebra} each form a category. Placing them in this setting gives limits, colimits and adjunctions such as the free–forgetful pair.

This chapter is part of *Homological algebra (Bourbaki, Algèbre X)*. Its order of subjects follows *Category Theory in Context* \cite[§1.1 (examples)]{riehl-context}.

It follows 6 threads in turn: [bundled algebraic categories](#sec:13-categories-of-algebraic-objects-basics), [categories of monoids and groups](#sec:13-categories-of-algebraic-objects-grp), [categories of rings and algebras](#sec:13-categories-of-algebraic-objects-ring), [module categories](#sec:13-categories-of-algebraic-objects-modcat), [presheaves and sheaves of modules](#sec:13-categories-of-algebraic-objects-sheafmod) and [coalgebras, bialgebras and hopf algebras as categories](#sec:13-categories-of-algebraic-objects-hopf). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 154 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.
