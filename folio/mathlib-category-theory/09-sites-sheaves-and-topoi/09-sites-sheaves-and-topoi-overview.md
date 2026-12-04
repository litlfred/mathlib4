A sheaf assigns data to the open sets of a space so that compatible local data glue uniquely. Grothendieck replaced open covers by covering families in any category, a *site*, which made sheaf cohomology available in algebraic geometry. Categories of sheaves on a site are the Grothendieck topoi.

**Key results.** [Sheafification is left adjoint to inclusion](#thm:sheafification).

A Grothendieck topology on a category says which families of maps are covers. Sheaves on a site generalise sheaves on a space and form a topos.

This chapter is part of *Additional structure*. Its order of subjects follows The Stacks Project (stacks.math.columbia.edu, GFDL), Chapter "Sites and Sheaves" (Tag 00UZ).

Its principal modules describe themselves as follows.

- **Equivalence of categories of sheaves with a dense subsite that is 1-hypercover dense** (`Mathlib.CategoryTheory.Sites.DenseSubsite.OneHypercoverDense`): Let `F : C₀ ⥤ C` be a functor equipped with Grothendieck topologies `J₀` and `J`.
- **1-hypercovers** (`Mathlib.CategoryTheory.Sites.Hypercover.One`): Given a Grothendieck topology `J` on a category `C`, we define the type of `1`-hypercovers of an object `S : C`.
- **0-hypercovers** (`Mathlib.CategoryTheory.Sites.Hypercover.Zero`): Given a coverage `J` on a category `C`, we define the type of `0`-hypercovers of an object `S : C`.
- **The sheaf condition for a presieve** (`Mathlib.CategoryTheory.Sites.IsSheafFor`): We define what it means for a presheaf `P : Cᵒᵖ ⥤ Type v` to be a sheaf *for* a particular presieve `R` on `X`: * A *family of elements* `x` for `P` at `R` is an element `x_f` of `P Y` for every `f : Y ⟶ X` in   `R`.

The chapter gathers 142 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
