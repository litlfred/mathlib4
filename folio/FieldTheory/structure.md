# FieldTheory — volume structure

> Mathlib library `Mathlib.FieldTheory` at revision `22d79a1`. 87 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **A**: Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Commutative fields (Bourbaki, Algèbre V)

## 1. Extensions, intermediate fields and towers

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §1–§2 · 16 modules

- `Mathlib.FieldTheory.CardinalEmb` — Number of embeddings of an algebraic extension of infinite separable degree
- `Mathlib.FieldTheory.Cardinality` — Cardinality of Fields
- `Mathlib.FieldTheory.Extension` — Extension of field embeddings
- `Mathlib.FieldTheory.FinTrdeg` — Extensions with Finite Transcendence Degree
- `Mathlib.FieldTheory.Finiteness` — A module over a division ring is Noetherian if and only if it is finite.
- `Mathlib.FieldTheory.Fixed` — Fixed field under a group action.
- `Mathlib.FieldTheory.IntermediateField.Adjoin.Algebra` — Adjoining Elements to Fields
- `Mathlib.FieldTheory.IntermediateField.Adjoin.Basic` — Adjoining Elements to Fields
- `Mathlib.FieldTheory.IntermediateField.Adjoin.Defs` — Adjoining Elements to Fields
- `Mathlib.FieldTheory.IntermediateField.Algebraic` — Results on finite dimensionality and algebraicity of intermediate fields.
- `Mathlib.FieldTheory.IntermediateField.Basic` — Intermediate fields
- `Mathlib.FieldTheory.IntermediateField.ExtendRight` — Extending intermediate fields to a larger extension
- `Mathlib.FieldTheory.LinearDisjoint` — Linearly disjoint fields
- `Mathlib.FieldTheory.PrimeField` — Prime fields
- `Mathlib.FieldTheory.Relrank` — Relative rank of subfields and intermediate fields
- `Mathlib.FieldTheory.Tower` — Finiteness of `IsScalarTower`

## 2. Algebraic extensions and minimal polynomials

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §3–§4 · 18 modules

- `Mathlib.FieldTheory.AlgebraicClosure` — Relative Algebraic Closure
- `Mathlib.FieldTheory.AxGrothendieck` — Ax-Grothendieck
- `Mathlib.FieldTheory.IsAlgClosed.AlgebraicClosure` — Algebraic Closure
- `Mathlib.FieldTheory.IsAlgClosed.Basic` — Algebraically Closed Field
- `Mathlib.FieldTheory.IsAlgClosed.Classification` — Classification of Algebraically closed fields
- `Mathlib.FieldTheory.IsAlgClosed.Spectrum` — Spectrum mapping theorem
- `Mathlib.FieldTheory.IsRealClosed.Basic` — Real Closed Field
- `Mathlib.FieldTheory.IsRealClosed.Real` — The real numbers form a real closed field
- `Mathlib.FieldTheory.Minpoly.Basic` — Minimal polynomials
- `Mathlib.FieldTheory.Minpoly.ConjRootClass` — Conjugate root classes
- `Mathlib.FieldTheory.Minpoly.Field` — Minimal polynomials on an algebra over a field
- `Mathlib.FieldTheory.Minpoly.Finite` — Minimal polynomials on a finite algebra
- `Mathlib.FieldTheory.Minpoly.IsConjRoot` — Conjugate roots
- `Mathlib.FieldTheory.Minpoly.IsIntegrallyClosed` — Minimal polynomials over a GCD monoid
- `Mathlib.FieldTheory.Minpoly.MinpolyDiv` — Results about `minpoly R x / (X - C x)`
- `Mathlib.FieldTheory.PrimitiveElement` — Primitive Element Theorem
- `Mathlib.FieldTheory.SplittingField.Construction` — Splitting fields
- `Mathlib.FieldTheory.SplittingField.IsSplittingField` — Splitting fields

## 3. Separability and perfect fields

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §7–§8 · 14 modules

- `Mathlib.FieldTheory.IsPerfectClosure` — `IsPerfectClosure` predicate
- `Mathlib.FieldTheory.IsSepClosed` — Separably Closed Field
- `Mathlib.FieldTheory.Perfect` — Perfect fields and rings
- `Mathlib.FieldTheory.PerfectClosure` — The perfect closure of a characteristic `p` ring
- `Mathlib.FieldTheory.PurelyInseparable.AdjoinPthRoots` — The extension adjoining all `p`-th roots to a field of characteristic `p`
- `Mathlib.FieldTheory.PurelyInseparable.Basic` — Basic results about purely inseparable extensions
- `Mathlib.FieldTheory.PurelyInseparable.Exponent` — The exponent of purely inseparable extensions
- `Mathlib.FieldTheory.PurelyInseparable.PerfectClosure` — Basic results about relative perfect closure
- `Mathlib.FieldTheory.PurelyInseparable.Tower` — Tower law for purely inseparable extensions
- `Mathlib.FieldTheory.Separable` — Separable polynomials
- `Mathlib.FieldTheory.SeparableClosure` — Separable closure
- `Mathlib.FieldTheory.SeparableDegree` — Separable degree
- `Mathlib.FieldTheory.SeparablyGenerated` — Separably generated extensions
- `Mathlib.FieldTheory.TranscendentalSeparable` — Transcendental separable extensions

## 4. Galois theory

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §10 · 19 modules

- `Mathlib.FieldTheory.AbelRuffini` — The Abel-Ruffini Theorem
- `Mathlib.FieldTheory.AbsoluteGaloisGroup` — The topological abelianization of the absolute Galois group.
- `Mathlib.FieldTheory.Galois.Abelian` — Abelian extensions
- `Mathlib.FieldTheory.Galois.Basic` — Galois Extensions
- `Mathlib.FieldTheory.Galois.GaloisClosure` — Main definitions and results
- `Mathlib.FieldTheory.Galois.Infinite` — The Fundamental Theorem of Infinite Galois Theory
- `Mathlib.FieldTheory.Galois.IsGaloisGroup` — Galois Groups of Fields
- `Mathlib.FieldTheory.Galois.NormalBasis` — The normal basis theorem
- `Mathlib.FieldTheory.Galois.Notation` — Notation for Galois group
- `Mathlib.FieldTheory.Galois.Profinite` — Galois Group as a profinite group
- `Mathlib.FieldTheory.Galois.Sylow` — Existence of prime-power-index intermediate fields
- `Mathlib.FieldTheory.KrullTopology` — Krull topology
- `Mathlib.FieldTheory.KummerExtension` — Kummer Extensions
- `Mathlib.FieldTheory.KummerPolynomial` — Irreducibility of X ^ p - a
- `Mathlib.FieldTheory.Normal.Basic` — Normal field extensions
- `Mathlib.FieldTheory.Normal.Closure` — Normal closures
- `Mathlib.FieldTheory.Normal.Defs` — Normal field extensions
- `Mathlib.FieldTheory.NormalizedTrace` — Normalized trace
- `Mathlib.FieldTheory.PolynomialGaloisGroup` — Galois Groups of Polynomials

## 5. Finite fields

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §12 · 9 modules

- `Mathlib.FieldTheory.ChevalleyWarning` — The Chevalley–Warning theorem
- `Mathlib.FieldTheory.Finite.Basic` — Finite fields
- `Mathlib.FieldTheory.Finite.Extension` — Extensions of finite fields
- `Mathlib.FieldTheory.Finite.GaloisField` — Galois fields
- `Mathlib.FieldTheory.Finite.Polynomial` — Polynomials over finite fields
- `Mathlib.FieldTheory.Finite.Trace` — The trace and norm maps for finite fields
- `Mathlib.FieldTheory.Finite.Valuation` — Valuations on an algebra over a finite field.
- `Mathlib.FieldTheory.Isaacs` — Algebraic extensions are determined by their sets of minimal polynomials up to isomorphism
- `Mathlib.FieldTheory.JacobsonNoether` — The Jacobson-Noether theorem

## 6. Rational functions and differential fields

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IV, §3 · 11 modules

- `Mathlib.FieldTheory.Differential.Basic` — Differential Fields
- `Mathlib.FieldTheory.Differential.Liouville` — Liouville's theorem
- `Mathlib.FieldTheory.Laurent` — Laurent expansions of rational functions
- `Mathlib.FieldTheory.MvRatFunc.Rank` — Rank of multivariate rational function field
- `Mathlib.FieldTheory.RatFunc.AsPolynomial` — Generalities on the polynomial structure of rational functions
- `Mathlib.FieldTheory.RatFunc.Basic` — The field structure of rational functions
- `Mathlib.FieldTheory.RatFunc.Defs` — The field of rational functions
- `Mathlib.FieldTheory.RatFunc.Degree` — The degree of rational functions
- `Mathlib.FieldTheory.RatFunc.IntermediateField` — Intermediate Fields of Rational Function Fields
- `Mathlib.FieldTheory.RatFunc.Luroth` — Lüroth's theorem
- `Mathlib.FieldTheory.RatFunc.Valuation` — Valuations on F(t)

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.

