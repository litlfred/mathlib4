Products, intersections, kernels, pullbacks and inverse limits are all limits: universal cones over a diagram. Colimits dually include coproducts, unions, cokernels and quotients. Defining them once lets one prove their properties once.

**Key results.** [Limits are unique up to unique isomorphism](#thm:limit-unique); [Limits from products and equalizers](#thm:limits-from-products).

Limits and colimits are universal cones over a diagram. Products, equalisers, pullbacks and their duals are the basic cases.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 3.

Its principal modules describe themselves as follows.

- **Final and initial functors** (`Mathlib.CategoryTheory.Limits.Final`): A functor `F : C ⥤ D` is final if for every `d : D`, the comma category of morphisms `d ⟶ F.obj c` is connected.
- **Binary biproducts** (`Mathlib.CategoryTheory.Limits.Shapes.BinaryBiproducts`): We introduce the notion of binary biproducts.
- **Multi-(co)equalizers** (`Mathlib.CategoryTheory.Limits.Shapes.Multiequalizer`): A *multiequalizer* is an equalizer of two morphisms between two products.
- **Relation of morphism properties with limits** (`Mathlib.CategoryTheory.MorphismProperty.Limits`): The following predicates are introduces for morphism properties `P`: * `IsStableUnderBaseChange`: `P` is stable under base change if in all pullback   squares, the left map satisfies `P` if the right map satisfies it.

The chapter gathers 304 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
