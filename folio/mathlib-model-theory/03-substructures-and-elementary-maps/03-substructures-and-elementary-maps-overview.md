A substructure of $M$ is a subset closed under the functions of the language, and it satisfies the same quantifier-free formulas as $M$ at its elements. The stronger notion is an elementary substructure, which satisfies the same first-order formulas with parameters, and comparing :refterm[structures]{#structure} by elementary maps is the main tool of model theory. Three constructions produce structures with prescribed properties: the Tarski–Vaught test recognises elementary substructures, ultraproducts average a family of structures along an ultrafilter, and Fraïssé [limits](../mathlib-category-theory/index.html#term-limit) glue finitely generated structures into a [countable](../mathlib-logic/index.html#term-countable) homogeneous one. Mathlib proves all three and the uniqueness of Fraïssé limits by a back-and-forth argument.

**Key results.** [The Tarski–Vaught test](#thm:tarski-vaught); [Łoś's theorem](#thm:los); [Uniqueness of Fraïssé limits](#thm:fraisse-unique).

This chapter is part of *Model theory*. Its order of subjects follows *Model Theory: An Introduction* \cite[chap. 2]{marker-model-theory}.

It follows 4 threads in turn: [substructures and quotients](#sec:03-substructures-and-elementary-maps-substructures), [elementary maps and substructures](#sec:03-substructures-and-elementary-maps-elementary), [ultraproducts](#sec:03-substructures-and-elementary-maps-ultraproducts) and [direct limits and fraïssé limits](#sec:03-substructures-and-elementary-maps-fraisse). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 9 modules of `Mathlib.ModelTheory`, listed with links to their Lean documentation at the end of the chapter.
