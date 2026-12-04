A :refterm[functor]{#functor} maps one :refterm[category]{#category} to another, preserving composition and identities. A :refterm[natural transformation]{#nat-trans} compares two functors, by a family of arrows that commute with every map. Eilenberg and Mac Lane's motivating example was that a finite-dimensional vector space is naturally isomorphic to its double dual but not naturally to its dual.

Functors map one category to another; natural transformations compare functors. Equivalences of categories are functors invertible up to natural isomorphism.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows *Category Theory in Context* \cite[chap. 1, §1.3–§1.7]{riehl-context}.

It follows 6 threads in turn: [functors and natural transformations](#sec:02-functors-and-natural-transformations-functors), [equivalences of categories](#sec:02-functors-and-natural-transformations-equivalence), [comma categories, slices and elements](#sec:02-functors-and-natural-transformations-comma), [kan extensions and derived functors](#sec:02-functors-and-natural-transformations-kan), [actions, centres and other functor-valued structures](#sec:02-functors-and-natural-transformations-action) and [connectedness and cofiltered systems](#sec:02-functors-and-natural-transformations-connected). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 114 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
