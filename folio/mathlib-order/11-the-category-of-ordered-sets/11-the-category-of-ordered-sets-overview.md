Ordered sets and their monotone maps form categories, and so do lattices, distributive lattices, Boolean algebras, Heyting algebras, frames and complete lattices with their homomorphisms. Placing them in the category theory framework makes the constructions of earlier chapters into functors, such as order duality and the passage from a preorder to its antisymmetrization, and makes Stone-type dualities statements about equivalences of categories. Each category comes with its forgetful functors, and the chapter records the adjunctions between them.

**Key results.** [Antisymmetrization is left adjoint to the forgetful functor](#thm:antisymmetrization-adjoint).

Ordered sets and monotone maps form a category, as do lattices, Boolean algebras and frames with their homomorphisms.

This chapter is part of *Lattices*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), §1.1 (examples of categories).

It follows one thread, [categories of ordered structures](#sec:11-the-category-of-ordered-sets-categories). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 19 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.
