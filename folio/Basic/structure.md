# Basic — volume structure

> Mathlib library `Mathlib.Basic` at revision `22d79a1`. 52 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **E**: Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006)
- **TG**: Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Basic notions

## 1. Nonemptiness, uniqueness and finiteness

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. II · 20 modules

- `Mathlib.Basic.Countable.Basic` — Countable types
- `Mathlib.Basic.Countable.Defs` — Countable and uncountable types
- `Mathlib.Basic.Countable.Small` — All countable types are small.
- `Mathlib.Basic.Denumerable` — Denumerable types
- `Mathlib.Basic.ExistsUnique` — `ExistsUnique`
- `Mathlib.Basic.Finite.Defs` — Definition of the `Finite` typeclass
- `Mathlib.Basic.Finite.Prod` — Finiteness of products
- `Mathlib.Basic.Finite.Set` — Lemmas about `Finite` and `Set`s
- `Mathlib.Basic.Finite.Sigma` — Finiteness of sigma types
- `Mathlib.Basic.Finite.Sum` — Finiteness of sum types
- `Mathlib.Basic.IsEmpty.Basic` — Basic properties of `IsEmpty`
- `Mathlib.Basic.IsEmpty.Defs` — Types that are empty
- `Mathlib.Basic.Logic.Basic` — Basic logic properties
- `Mathlib.Basic.Logic.Lemmas` — More basic logic properties
- `Mathlib.Basic.Nonempty` — Nonempty types
- `Mathlib.Basic.Nontrivial.Basic` — Nontrivial types
- `Mathlib.Basic.Nontrivial.Defs` — Nontrivial types
- `Mathlib.Basic.TwoPointing` — Two-pointings
- `Mathlib.Basic.Unique` — Types with a unique term
- `Mathlib.Basic.UnivLE` — UnivLE

## 2. Function-like and set-like structures

*Source:* best practice (definitions before use; one subject per chapter) · 12 modules

- `Mathlib.Basic.FunLike.Basic` — Typeclass for a type `F` with an injective map to `A → B`
- `Mathlib.Basic.FunLike.Embedding` — Typeclass for a type `F` with an injective map to `A ↪ B`
- `Mathlib.Basic.FunLike.Equiv` — Typeclass for a type `F` with an injective map to `A ≃ B`
- `Mathlib.Basic.Opposite` — Opposites
- `Mathlib.Basic.PEquiv` — Partial Equivalences
- `Mathlib.Basic.Rel` — Relations as sets of pairs
- `Mathlib.Basic.Rel.Cover` — Covers in a uniform space
- `Mathlib.Basic.Rel.Separated` — Uniform separation
- `Mathlib.Basic.SProd` — Set Product Notation
- `Mathlib.Basic.SetLike.Basic` — Typeclass for types with a set-like extensionality property
- `Mathlib.Basic.Sign.Basic` — Sign function
- `Mathlib.Basic.Sign.Defs` — Sign type

## 3. The basic number systems

*Source:* Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. IV, VIII · 20 modules

- `Mathlib.Basic.Complex.Basic` — The complex numbers
- `Mathlib.Basic.Complex.BigOperators` — Finite sums and products of complex numbers
- `Mathlib.Basic.ENNReal.Action` — Scalar multiplication on `ℝ≥0∞`.
- `Mathlib.Basic.ENNReal.Basic` — Extended non-negative reals
- `Mathlib.Basic.ENNReal.BigOperators` — Properties of big operators extended non-negative real numbers
- `Mathlib.Basic.ENNReal.Holder` — Hölder triples
- `Mathlib.Basic.ENNReal.Inv` — Results about division in extended non-negative reals
- `Mathlib.Basic.ENNReal.Lemmas` — Some lemmas on extended non-negative reals
- `Mathlib.Basic.ENNReal.Operations` — Properties of addition, multiplication and subtraction on extended non-negative real numbers
- `Mathlib.Basic.ENNReal.Real` — Maps between real and extended non-negative real numbers
- `Mathlib.Basic.NNReal.Basic` — Basic results on nonnegative real numbers
- `Mathlib.Basic.NNReal.Defs` — Nonnegative real numbers
- `Mathlib.Basic.NNReal.Star` — The non-negative real numbers are a \*-ring, with the trivial \*-structure
- `Mathlib.Basic.Real.Basic` — Real numbers from Cauchy sequences
- `Mathlib.Basic.Real.ConjExponents` — Real conjugate exponents
- `Mathlib.Basic.Real.ENatENNReal` — Coercion from `ℕ∞` to `ℝ≥0∞`
- `Mathlib.Basic.Real.Embedding` — Embedding of archimedean groups into reals
- `Mathlib.Basic.Real.Pointwise` — Pointwise operations on sets of reals
- `Mathlib.Basic.Real.Sign` — Real sign function
- `Mathlib.Basic.Real.Star` — The real numbers are a \*-ring, with the trivial \*-structure

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.

