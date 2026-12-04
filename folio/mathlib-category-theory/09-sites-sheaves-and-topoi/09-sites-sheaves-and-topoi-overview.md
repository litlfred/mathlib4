A sheaf assigns data to the open sets of a space so that compatible local data glue uniquely. Grothendieck replaced open covers by covering families in any :refterm[category]{#category}, a *site*, which made sheaf cohomology available in algebraic geometry. Categories of sheaves on a site are the Grothendieck topoi.

**Key results.** [Sheafification is left adjoint to inclusion](#thm:sheafification).

A Grothendieck topology on a category says which families of maps are covers. Sheaves on a site generalise sheaves on a space and form a topos.

This chapter is part of *Additional structure*. Its order of subjects follows the Stacks Project \cite[Chapter "Sites and Sheaves" (Tag 00UZ)]{stacks}.

It follows 6 threads in turn: [sheaves and sheafification](#sec:09-sites-sheaves-and-topoi-sheaves), [sieves, grothendieck topologies and sites](#sec:09-sites-sheaves-and-topoi-sites), [morphisms of sites](#sec:09-sites-sheaves-and-topoi-functoriality), [points, descent, hypercovers and cohomology](#sec:09-sites-sheaves-and-topoi-cohomology), [fibred categories and stacks](#sec:09-sites-sheaves-and-topoi-fibred) and [galois categories](#sec:09-sites-sheaves-and-topoi-galois). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 142 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
