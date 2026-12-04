The Yoneda lemma is the central fact of category theory. It says that an object is determined, up to unique isomorphism, by the maps into it, and that natural transformations out of a representable functor are computed by evaluating at the identity. Every universal property is an instance.

**Key results.** [The Yoneda lemma](#thm:yoneda-lemma); [The Yoneda embedding is fully faithful](#cor:yoneda-embedding).

The Yoneda lemma says an object is determined by the functor it represents. Every universal property is a statement about a representable functor.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 2.

Its principal modules describe themselves as follows.

- **Separating and detecting sets** (`Mathlib.CategoryTheory.Generator.Basic`): There are several non-equivalent notions of a generator of a category.
- **Subobjects** (`Mathlib.CategoryTheory.Subobject.Basic`): We define `Subobject X` as the quotient (by isomorphisms) of `MonoOver X := {f : Over X // Mono f.hom}`.
- **The lattice of subobjects** (`Mathlib.CategoryTheory.Subobject.Lattice`): We provide the `SemilatticeInf` with `OrderTop (Subobject X)` instance when `[HasPullback C]`, and the `SemilatticeSup (Subobject X)` instance when `[HasImages C] [HasBinaryCoproducts C]`.
- **The Yoneda embedding** (`Mathlib.CategoryTheory.Yoneda`): Let `C : Type u₁` be a category (with `Category.{v₁} C`).

The chapter gathers 34 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
