Category theory began with Eilenberg and Mac Lane (1945), who needed a precise meaning for "natural" in algebraic topology. A :refterm[category]{#category} is a collection of objects and of arrows between them, with an associative composition and identities. The point is to study mathematical objects through the maps between them rather than through their elements.

A category has objects and morphisms with an associative composition and identities. Isomorphisms, monomorphisms and epimorphisms are defined in this generality.

This chapter is part of *Categories, :refterm[functors]{#functor} and :refterm[natural transformations]{#nat-trans}*. Its order of subjects follows *Category Theory in Context* \cite[chap. 1]{riehl-context}.

It follows 7 threads in turn: [categories, isomorphisms and the shape of a hom-set](#sec:01-categories-basics), [concrete categories and first examples](#sec:01-categories-examples), [groupoids and discrete categories](#sec:01-categories-groupoids), [building new categories from old](#sec:01-categories-constructions), [size and skeletons](#sec:01-categories-size), [idempotents and the karoubi envelope](#sec:01-categories-karoubi) and [properties of objects as subcategories](#sec:01-categories-objprop). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 148 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
