# RingTheory — volume structure

> Mathlib library `Mathlib.RingTheory` at revision `22d79a1`. 736 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **A**: Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- **AC**: Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07)
- **STACKS**: The Stacks Project (stacks.math.columbia.edu, GFDL)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Rings and ideals

## 1. Subrings, ideals and quotients

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §8 · 231 modules

- `Mathlib.RingTheory.Artinian.Algebra` — Algebras over Artinian rings
- `Mathlib.RingTheory.Artinian.Defs` — Artinian rings and modules
- `Mathlib.RingTheory.Artinian.Instances` — Instances related to Artinian rings
- `Mathlib.RingTheory.Artinian.Module` — Artinian rings and modules
- `Mathlib.RingTheory.Artinian.Ring` — Artinian rings
- `Mathlib.RingTheory.Binomial` — Binomial rings
- `Mathlib.RingTheory.ChainOfDivisors` — Chains of divisors
- `Mathlib.RingTheory.Complex` — Lemmas about `Algebra.trace` and `Algebra.norm` on `ℂ`
- `Mathlib.RingTheory.Conductor` — The conductor ideal
- `Mathlib.RingTheory.Congruence.Basic` — Congruence relations on rings
- `Mathlib.RingTheory.Congruence.BigOperators` — Interactions between `∑, ∏` and `RingCon`
- `Mathlib.RingTheory.Congruence.Defs` — Congruence relations on rings
- `Mathlib.RingTheory.Congruence.Hom` — Congruence relations and ring homomorphisms
- `Mathlib.RingTheory.Congruence.Opposite` — Congruences on the opposite ring
- `Mathlib.RingTheory.Congruence.Star` — Helpers for working with star operators on quotients.
- `Mathlib.RingTheory.Coprime.Basic` — Coprime elements of a ring or monoid
- `Mathlib.RingTheory.Coprime.Ideal` — An additional lemma about coprime ideals
- `Mathlib.RingTheory.Coprime.Lemmas` — Additional lemmas about elements of a ring satisfying `IsCoprime`
- `Mathlib.RingTheory.Discriminant` — Discriminant of a family of vectors
- `Mathlib.RingTheory.EssentialFiniteness` — Essentially of finite type algebras
- `Mathlib.RingTheory.FiniteLength` — Modules of finite length
- `Mathlib.RingTheory.FinitePresentation` — Finiteness conditions in commutative algebra
- `Mathlib.RingTheory.FiniteStability` — Stability of finiteness conditions in commutative algebra
- `Mathlib.RingTheory.FiniteType` — Finiteness conditions in commutative algebra
- `Mathlib.RingTheory.Finiteness.Basic` — Basic results on finitely generated (sub)modules
- `Mathlib.RingTheory.Finiteness.Bilinear` — Finitely generated submodules and bilinear maps
- `Mathlib.RingTheory.Finiteness.Cardinality` — Finite modules and types with finitely many elements
- `Mathlib.RingTheory.Finiteness.Cofinite` — Co-finitely generated submodules
- `Mathlib.RingTheory.Finiteness.Defs` — Finiteness conditions in commutative algebra
- `Mathlib.RingTheory.Finiteness.Descent` — Descent of finiteness conditions under faithfully flat maps
- `Mathlib.RingTheory.Finiteness.FinitePresentationLocal` — `Algebra.FinitePresentation` is local
- `Mathlib.RingTheory.Finiteness.FiniteTypeLocal` — Locality of `Algebra.FiniteType`
- `Mathlib.RingTheory.Finiteness.Finsupp` — Finiteness of (sub)modules and finitely supported functions
- `Mathlib.RingTheory.Finiteness.Ideal` — Finitely generated ideals
- `Mathlib.RingTheory.Finiteness.Lattice` — Finite suprema of finite modules
- `Mathlib.RingTheory.Finiteness.ModuleFinitePresentation` — Finitely presented algebras and finitely presented modules
- `Mathlib.RingTheory.Finiteness.Nakayama` — Nakayama's lemma
- `Mathlib.RingTheory.Finiteness.Nilpotent` — Nilpotent maps on finite modules
- `Mathlib.RingTheory.Finiteness.NilpotentKer` — Descend finiteness along quotients by nilpotent ideals
- `Mathlib.RingTheory.Finiteness.Prod` — Finitely generated product (sub)modules
- `Mathlib.RingTheory.Finiteness.Projective` — Finite and projective modules
- `Mathlib.RingTheory.Finiteness.Quotient` — Finiteness of quotient modules
- `Mathlib.RingTheory.Finiteness.Small` — Smallness properties of modules and algebras
- `Mathlib.RingTheory.Finiteness.Subalgebra` — Subalgebras that are finitely generated as submodules
- `Mathlib.RingTheory.Fintype` — Some facts about finite rings
- `Mathlib.RingTheory.FreeCommRing` — Free commutative rings
- `Mathlib.RingTheory.FreeRing` — Free rings
- `Mathlib.RingTheory.Frobenius` — Frobenius elements
- `Mathlib.RingTheory.Grassmannian` — Grassmannians
- `Mathlib.RingTheory.HopkinsLevitzki` — The Hopkins–Levitzki theorem
- `Mathlib.RingTheory.Ideal.AssociatedPrime.Basic` — Associated primes of a module
- `Mathlib.RingTheory.Ideal.AssociatedPrime.Finiteness` — Finitely generated module over Noetherian ring have finitely many associated primes.
- `Mathlib.RingTheory.Ideal.AssociatedPrime.Localization` — Associated primes of localized module
- `Mathlib.RingTheory.Ideal.Basic` — Ideals over a ring
- `Mathlib.RingTheory.Ideal.Basis` — The basis of ideals
- `Mathlib.RingTheory.Ideal.BigOperators` — Big operators for ideals
- `Mathlib.RingTheory.Ideal.Colon` — The colon ideal
- `Mathlib.RingTheory.Ideal.Cotangent` — The module `I ⧸ I ^ 2`
- `Mathlib.RingTheory.Ideal.CotangentBaseChange` — Base change of cotangent spaces
- `Mathlib.RingTheory.Ideal.Defs` — Ideals over a ring
- `Mathlib.RingTheory.Ideal.Finsupp` — Lemmas for action of ideals on submodules of `Finsupp`
- `Mathlib.RingTheory.Ideal.GoingDown` — Going down
- `Mathlib.RingTheory.Ideal.GoingUp` — Ideals over/under ideals in integral extensions
- `Mathlib.RingTheory.Ideal.HasGoingUp` — Going up
- `Mathlib.RingTheory.Ideal.Height` — The Height of an Ideal
- `Mathlib.RingTheory.Ideal.IdempotentFG` — Lemmas on idempotent finitely generated ideals
- `Mathlib.RingTheory.Ideal.Int` — Ideal of `ℤ`
- `Mathlib.RingTheory.Ideal.IsAugmentation` — Augmentation ideals
- `Mathlib.RingTheory.Ideal.IsPrimary` — Primary ideals
- `Mathlib.RingTheory.Ideal.IsPrincipal` — Principal Ideals
- `Mathlib.RingTheory.Ideal.IsPrincipalPowQuotient` — Quotients of powers of principal ideals
- `Mathlib.RingTheory.Ideal.KrullsHeightTheorem` — Krull's Height Theorem
- `Mathlib.RingTheory.Ideal.Lattice` — The lattice of ideals in a ring
- `Mathlib.RingTheory.Ideal.Maps` — Maps on modules and ideals
- `Mathlib.RingTheory.Ideal.Maximal` — Ideals over a ring
- `Mathlib.RingTheory.Ideal.MinimalPrime.Basic` — Minimal primes
- `Mathlib.RingTheory.Ideal.MinimalPrime.Colon` — Minimal primes over a colon ideal
- `Mathlib.RingTheory.Ideal.MinimalPrime.Localization` — Minimal primes and localization
- `Mathlib.RingTheory.Ideal.MinimalPrime.Noetherian` — Finiteness of minimal primes
- `Mathlib.RingTheory.Ideal.MonicSpan` — Lemmas for ideal in polynomial span by monic polynomial
- `Mathlib.RingTheory.Ideal.NatInt` — Prime ideals in ℕ and ℤ
- `Mathlib.RingTheory.Ideal.Nonunits` — The set of non-invertible elements of a monoid
- `Mathlib.RingTheory.Ideal.Norm.AbsNorm` — Ideal norms
- `Mathlib.RingTheory.Ideal.Norm.RelNorm` — Ideal norms
- `Mathlib.RingTheory.Ideal.Oka` — Oka predicates
- `Mathlib.RingTheory.Ideal.Operations` — More operations on modules and ideals
- `Mathlib.RingTheory.Ideal.Over` — Ideals over/under ideals
- `Mathlib.RingTheory.Ideal.Pointwise` — Pointwise instances on `Ideal`s
- `Mathlib.RingTheory.Ideal.Prime` — Prime ideals
- `Mathlib.RingTheory.Ideal.Prod` — Ideals in product rings
- `Mathlib.RingTheory.Ideal.Pure` — Pure ideals
- `Mathlib.RingTheory.Ideal.Quotient.Basic` — Ideal quotients
- `Mathlib.RingTheory.Ideal.Quotient.ChineseRemainder` — Module version of Chinese remainder theorem
- `Mathlib.RingTheory.Ideal.Quotient.Defs` — Ideal quotients
- `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients`
- `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients.Basic` — Rings with finite quotients
- `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients.Norm` — Northcott property for the norm of ideals in rings with finite quotients
- `Mathlib.RingTheory.Ideal.Quotient.Index` — Indices of ideals
- `Mathlib.RingTheory.Ideal.Quotient.Nilpotent` — Nilpotent elements in quotient rings
- `Mathlib.RingTheory.Ideal.Quotient.Noetherian` — Noetherian quotient rings and quotient modules
- `Mathlib.RingTheory.Ideal.Quotient.Operations` — More operations on modules and ideals related to quotients
- `Mathlib.RingTheory.Ideal.Quotient.Over` — Lemmas about `primesOver` in quotient rings.
- `Mathlib.RingTheory.Ideal.Quotient.PowTransition` — The quotient map from `R ⧸ I ^ m` to `R ⧸ I ^ n` where `m ≥ n`
- `Mathlib.RingTheory.Ideal.Span` — Ideals generated by a set of elements
- `Mathlib.RingTheory.Ideal.UFD` — UFD criteria via height `1` prime ideals and localization
- `Mathlib.RingTheory.IdealFilter.Basic` — Ideal Filters
- `Mathlib.RingTheory.IdealFilter.Topology` — Topologies associated to ideal filters
- `Mathlib.RingTheory.Idempotents` — Idempotents in rings
- `Mathlib.RingTheory.Int.Basic` — Divisibility over ℤ
- `Mathlib.RingTheory.IntegralDomain` — Integral domains
- `Mathlib.RingTheory.Invariant.Basic` — Invariant Extensions of Rings
- `Mathlib.RingTheory.Invariant.Defs` — Invariant Extensions of Rings
- `Mathlib.RingTheory.Invariant.Galois` — Invariant Extensions of Rings and Galois Theory
- `Mathlib.RingTheory.Invariant.Profinite` — Invariant Extensions of Rings
- `Mathlib.RingTheory.IsPrimary` — Primary submodules
- `Mathlib.RingTheory.Jacobson.Artinian` — Artinian rings over Jacobson rings
- `Mathlib.RingTheory.Jacobson.Ideal` — Jacobson radical
- `Mathlib.RingTheory.Jacobson.Polynomial` — Jacobson radical of polynomial ring
- `Mathlib.RingTheory.Jacobson.Radical` — Jacobson radical of modules and rings
- `Mathlib.RingTheory.Jacobson.Ring` — Jacobson Rings
- `Mathlib.RingTheory.Jacobson.Semiprimary` — Semiprimary rings
- `Mathlib.RingTheory.Lasker` — Lasker ring
- `Mathlib.RingTheory.Length` — Length of modules
- `Mathlib.RingTheory.LittleWedderburn` — Wedderburn's Little Theorem
- `Mathlib.RingTheory.LocalIso` — Local isomorphisms
- `Mathlib.RingTheory.MatrixAlgebra` — Algebra isomorphisms between tensor products and matrices
- `Mathlib.RingTheory.MatrixPolynomialAlgebra` — Algebra isomorphism between matrices of polynomials and polynomials of matrices
- `Mathlib.RingTheory.Morita.Basic` — Morita equivalence
- `Mathlib.RingTheory.Morita.Matrix` — Morita Equivalence between `R` and `Mₙ(R)`
- `Mathlib.RingTheory.Multiplicity` — Multiplicity of a divisor
- `Mathlib.RingTheory.Nakayama` — Nakayama's lemma
- `Mathlib.RingTheory.Nilpotent.Basic` — Nilpotent elements
- `Mathlib.RingTheory.Nilpotent.Defs` — Definition of nilpotent elements
- `Mathlib.RingTheory.Nilpotent.Exp` — Exponential map on algebras
- `Mathlib.RingTheory.Nilpotent.GeometricallyReduced` — Geometrically reduced algebras
- `Mathlib.RingTheory.Nilpotent.Lemmas` — Nilpotent elements
- `Mathlib.RingTheory.Noetherian.Basic` — Noetherian rings and modules
- `Mathlib.RingTheory.Noetherian.Defs` — Noetherian rings and modules
- `Mathlib.RingTheory.Noetherian.Filter` — Noetherian modules and finiteness of chains
- `Mathlib.RingTheory.Noetherian.Nilpotent` — Nilpotent ideals in Noetherian rings
- `Mathlib.RingTheory.Noetherian.OfPrime` — Noetherian rings and prime ideals
- `Mathlib.RingTheory.Noetherian.Orzech` — Noetherian rings have the Orzech property
- `Mathlib.RingTheory.Noetherian.UniqueFactorizationDomain` — Noetherian domains have unique factorization
- `Mathlib.RingTheory.NonUnitalSubring.Basic` — `NonUnitalSubring`s
- `Mathlib.RingTheory.NonUnitalSubring.Defs` — `NonUnitalSubring`s
- `Mathlib.RingTheory.NonUnitalSubsemiring.Basic` — Bundled non-unital subsemirings
- `Mathlib.RingTheory.NonUnitalSubsemiring.Defs` — Bundled non-unital subsemirings
- `Mathlib.RingTheory.Norm.Basic` — Norm for (finite) ring extensions
- `Mathlib.RingTheory.Norm.Defs` — Norm for (finite) ring extensions
- `Mathlib.RingTheory.Norm.Transitivity` — Transitivity of algebra norm
- `Mathlib.RingTheory.NormTrace` — Relation between norms and traces
- `Mathlib.RingTheory.OrzechProperty` — Orzech property of rings
- `Mathlib.RingTheory.Perfection` — Ring Perfection and Tilt
- `Mathlib.RingTheory.Perfectoid.BDeRham` — The de Rham Period Ring $\mathbb{B}_{dR}^+$ and $\mathbb{B}_{dR}$
- `Mathlib.RingTheory.Perfectoid.FontaineTheta` — Fontaine's θ map
- `Mathlib.RingTheory.Perfectoid.Untilt` — Untilt Function
- `Mathlib.RingTheory.PicardGroup` — The Picard group of a commutative ring
- `Mathlib.RingTheory.Prime` — Prime elements in rings
- `Mathlib.RingTheory.QuotSMulTop` — Reducing a module modulo an element of the ring
- `Mathlib.RingTheory.Radical.Basic` — Radical of an element of a unique factorization normalization monoid
- `Mathlib.RingTheory.Radical.NatInt` — The radical in `ℕ` and `ℤ`
- `Mathlib.RingTheory.RingHom.Bijective` — Meta properties of bijective ring homomorphisms
- `Mathlib.RingTheory.RingHom.EssFiniteType` — Meta properties of essentially of finite type ring homomorphisms
- `Mathlib.RingTheory.RingHom.Etale` — Étale ring homomorphisms
- `Mathlib.RingTheory.RingHom.FaithfullyFlat` — Faithfully flat ring maps
- `Mathlib.RingTheory.RingHom.Finite` — The meta properties of finite ring homomorphisms.
- `Mathlib.RingTheory.RingHom.FinitePresentation` — The meta properties of finitely-presented ring homomorphisms.
- `Mathlib.RingTheory.RingHom.FiniteType` — The meta properties of finite-type ring homomorphisms.
- `Mathlib.RingTheory.RingHom.Flat` — Flat ring homomorphisms
- `Mathlib.RingTheory.RingHom.Injective` — Meta properties of injective ring homomorphisms
- `Mathlib.RingTheory.RingHom.Integral` — The meta properties of integral ring homomorphisms.
- `Mathlib.RingTheory.RingHom.Locally` — Target local closure of ring homomorphism properties
- `Mathlib.RingTheory.RingHom.LocallyStandardSmooth` — Smooth is locally standard smooth
- `Mathlib.RingTheory.RingHom.OpenImmersion` — Standard Open Immersion
- `Mathlib.RingTheory.RingHom.PurelyInseparable` — Purely inseparable ring homomorphisms
- `Mathlib.RingTheory.RingHom.QuasiFinite` — The meta properties of quasi-finite ring homomorphisms.
- `Mathlib.RingTheory.RingHom.Smooth` — Smooth ring homomorphisms
- `Mathlib.RingTheory.RingHom.StandardSmooth` — Standard smooth ring homomorphisms
- `Mathlib.RingTheory.RingHom.Surjective` — The meta properties of surjective ring homomorphisms.
- `Mathlib.RingTheory.RingHom.Unramified` — The meta properties of unramified ring homomorphisms.
- `Mathlib.RingTheory.RingHomProperties` — Properties of ring homomorphisms
- `Mathlib.RingTheory.RingInvo` — Ring involutions
- `Mathlib.RingTheory.SimpleModule.Basic` — Simple Modules
- `Mathlib.RingTheory.SimpleModule.InjectiveProjective` — Modules over semisimple rings are injective and projective
- `Mathlib.RingTheory.SimpleModule.IsAlgClosed` — Wedderburn–Artin Theorem over an algebraically closed field
- `Mathlib.RingTheory.SimpleModule.Isotypic` — Isotypic modules and isotypic components
- `Mathlib.RingTheory.SimpleModule.Rank` — A module over a division ring is simple iff it has rank one
- `Mathlib.RingTheory.SimpleModule.WedderburnArtin` — Wedderburn–Artin Theorem
- `Mathlib.RingTheory.SimpleRing.Basic` — Basic Properties of Simple rings
- `Mathlib.RingTheory.SimpleRing.Congr` — Simplicity is preserved by ring isomorphisms/surjective ring homomorphisms
- `Mathlib.RingTheory.SimpleRing.Defs` — Simple rings
- `Mathlib.RingTheory.SimpleRing.DivisionRing` — Simple modules over division rings
- `Mathlib.RingTheory.SimpleRing.Field` — Simple ring and fields
- `Mathlib.RingTheory.SimpleRing.Matrix` — The matrix ring over a simple ring is simple
- `Mathlib.RingTheory.SimpleRing.Principal` — A commutative simple ring is a principal ideal domain
- `Mathlib.RingTheory.Spectrum.Maximal.Basic` — Maximal spectrum of a commutative (semi)ring
- `Mathlib.RingTheory.Spectrum.Maximal.Defs` — Maximal spectrum of a commutative (semi)ring
- `Mathlib.RingTheory.Spectrum.Maximal.Localization` — Maximal spectrum of a commutative (semi)ring
- `Mathlib.RingTheory.Spectrum.Maximal.Topology` — The Zariski topology on the maximal spectrum of a commutative (semi)ring
- `Mathlib.RingTheory.Spectrum.Prime.Basic` — Prime spectrum of a commutative (semi)ring
- `Mathlib.RingTheory.Spectrum.Prime.Chevalley` — Chevalley's theorem
- `Mathlib.RingTheory.Spectrum.Prime.ChevalleyComplexity` — Chevalley's theorem with complexity bound
- `Mathlib.RingTheory.Spectrum.Prime.ConstructibleSet` — Constructible sets in the prime spectrum
- `Mathlib.RingTheory.Spectrum.Prime.Defs` — Prime spectrum of a commutative (semi)ring as a type
- `Mathlib.RingTheory.Spectrum.Prime.FreeLocus` — The free locus of a module
- `Mathlib.RingTheory.Spectrum.Prime.Homeomorph` — Purely inseparable extensions are universal homeomorphisms
- `Mathlib.RingTheory.Spectrum.Prime.IsOpenComapC` — `Spec R[X] → Spec R` is an open map
- `Mathlib.RingTheory.Spectrum.Prime.Jacobson` — The prime spectrum of a Jacobson ring
- `Mathlib.RingTheory.Spectrum.Prime.LTSeries` — Lemmas about `LTSeries` in the prime spectrum
- `Mathlib.RingTheory.Spectrum.Prime.Module` — Subsets of prime spectra related to modules
- `Mathlib.RingTheory.Spectrum.Prime.Noetherian` — Prime spectra of Noetherian and Artinian rings
- `Mathlib.RingTheory.Spectrum.Prime.Polynomial` — Prime spectrum of (multivariate) polynomials
- `Mathlib.RingTheory.Spectrum.Prime.RingHom` — Functoriality of the prime spectrum
- `Mathlib.RingTheory.Spectrum.Prime.TensorProduct` — Lemmas regarding the prime spectrum of tensor products
- `Mathlib.RingTheory.Spectrum.Prime.Topology` — The Zariski topology on the prime spectrum of a commutative (semi)ring
- `Mathlib.RingTheory.Support` — Support of a module
- `Mathlib.RingTheory.SurjectiveOnStalks` — Ring Homomorphisms surjective on stalks
- `Mathlib.RingTheory.Teichmuller` — Teichmüller map
- `Mathlib.RingTheory.Trace.Basic` — Trace for (finite) ring extensions.
- `Mathlib.RingTheory.Trace.Defs` — Trace for (finite) ring extensions.
- `Mathlib.RingTheory.Trace.Quotient` — The trace map on quotients and localizations
- `Mathlib.RingTheory.TwoSidedIdeal.Basic` — Two Sided Ideals
- `Mathlib.RingTheory.TwoSidedIdeal.BigOperators` — Interactions between `∑, ∏` and two-sided ideals
- `Mathlib.RingTheory.TwoSidedIdeal.Instances` — Additional instances for two-sided ideals.
- `Mathlib.RingTheory.TwoSidedIdeal.Kernel` — Kernel of a ring homomorphism as a two-sided ideal
- `Mathlib.RingTheory.TwoSidedIdeal.Lattice` — The complete lattice structure on two-sided ideals
- `Mathlib.RingTheory.TwoSidedIdeal.Operations` — Operations on two-sided ideals
- `Mathlib.RingTheory.ZMod` — Ring-theoretic facts about `ZMod n`
- `Mathlib.RingTheory.ZMod.LocalRing` — `ZMod (p ^ r)` is a local ring
- `Mathlib.RingTheory.ZMod.Torsion` — Torsion group of `ZMod p` for prime `p`
- `Mathlib.RingTheory.ZMod.UnitsCyclic` — Cyclicity of the units of `ZMod n`

## 2. Factorisation

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. VII, §1; AC chap. VII, §3 · 19 modules

- `Mathlib.RingTheory.Bezout` — Bézout rings
- `Mathlib.RingTheory.EuclideanDomain` — Lemmas about Euclidean domains
- `Mathlib.RingTheory.PrincipalIdealDomain` — Principal ideal rings, principal ideal domains, and Bézout rings
- `Mathlib.RingTheory.PrincipalIdealDomainOfPrime` — Principal ideal domains and prime ideals
- `Mathlib.RingTheory.UniqueFactorizationDomain.Basic` — Basic results on unique factorization monoids
- `Mathlib.RingTheory.UniqueFactorizationDomain.ClassGroup` — The class group of a Unique Factorization Domain is trivial
- `Mathlib.RingTheory.UniqueFactorizationDomain.Defs` — Unique factorization
- `Mathlib.RingTheory.UniqueFactorizationDomain.FactorSet` — Set of factors
- `Mathlib.RingTheory.UniqueFactorizationDomain.Finite` — Finiteness of divisors
- `Mathlib.RingTheory.UniqueFactorizationDomain.Finsupp` — Factors as finsupp
- `Mathlib.RingTheory.UniqueFactorizationDomain.GCDMonoid` — Building GCD out of unique factorization
- `Mathlib.RingTheory.UniqueFactorizationDomain.Ideal` — Unique factorization and ascending chain condition on ideals
- `Mathlib.RingTheory.UniqueFactorizationDomain.Kaplansky` — Kaplansky criterion for factoriality
- `Mathlib.RingTheory.UniqueFactorizationDomain.Localization`
- `Mathlib.RingTheory.UniqueFactorizationDomain.Moebius` — The Moebius function on a unique factorization monoid
- `Mathlib.RingTheory.UniqueFactorizationDomain.Multiplicative` — Multiplicative maps on unique factorization domains
- `Mathlib.RingTheory.UniqueFactorizationDomain.Multiplicity` — Unique factorization and multiplicity
- `Mathlib.RingTheory.UniqueFactorizationDomain.Nat` — Unique factorization of natural numbers
- `Mathlib.RingTheory.UniqueFactorizationDomain.NormalizedFactors` — Unique factorization and normalization

# Part 2. Algebras over a ring

## 3. Algebras, adjunction and towers

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §1 · 55 modules

- `Mathlib.RingTheory.Adjoin.Basic` — Adjoining elements to form subalgebras
- `Mathlib.RingTheory.Adjoin.Dimension` — Some results on dimensions of algebra adjoin
- `Mathlib.RingTheory.Adjoin.FG` — Adjoining elements to form subalgebras
- `Mathlib.RingTheory.Adjoin.FGBaseChange` — Finitely generated subalgebras of a base change obtained from an element
- `Mathlib.RingTheory.Adjoin.Field` — Adjoining elements to a field
- `Mathlib.RingTheory.Adjoin.Polynomial.Basic` — Polynomials and adjoining roots
- `Mathlib.RingTheory.Adjoin.Polynomial.Bivariate` — Bivariate polynomials and adjoining transcendental elements
- `Mathlib.RingTheory.Adjoin.Polynomial.Transcendental` — Polynomials and adjoining transcendental elements
- `Mathlib.RingTheory.Adjoin.PowerBasis` — Power basis for `R[x]`
- `Mathlib.RingTheory.Adjoin.Singleton` — Adjoin one single element
- `Mathlib.RingTheory.Adjoin.Tower` — Adjoining elements and being finitely generated in an algebra tower
- `Mathlib.RingTheory.AdjoinRoot` — Adjoining roots of polynomials
- `Mathlib.RingTheory.AlgebraTower` — Towers of algebras
- `Mathlib.RingTheory.Algebraic.Basic` — Algebraic elements and algebraic extensions
- `Mathlib.RingTheory.Algebraic.Cardinality` — Cardinality of algebraic extensions
- `Mathlib.RingTheory.Algebraic.Defs` — Algebraic elements and algebraic extensions
- `Mathlib.RingTheory.Algebraic.Denominator` — Denominators of elements of an algebra
- `Mathlib.RingTheory.Algebraic.Integral` — Algebraic elements and integral elements
- `Mathlib.RingTheory.Algebraic.LinearIndependent` — Linear independence of transcendental elements
- `Mathlib.RingTheory.Algebraic.MvPolynomial` — Transcendental elements in `MvPolynomial`
- `Mathlib.RingTheory.Algebraic.Pi` — Algebraic functions
- `Mathlib.RingTheory.Algebraic.StronglyTranscendental` — Strongly transcendental elements
- `Mathlib.RingTheory.AlgebraicIndependent.Adjoin` — Algebraic Independence
- `Mathlib.RingTheory.AlgebraicIndependent.AlgebraicClosure` — Algebraic independence persists to the algebraic closure
- `Mathlib.RingTheory.AlgebraicIndependent.Basic` — Algebraic Independence
- `Mathlib.RingTheory.AlgebraicIndependent.Defs` — Algebraic Independence
- `Mathlib.RingTheory.AlgebraicIndependent.RankAndCardinality` — Cardinality of a transcendence basis
- `Mathlib.RingTheory.AlgebraicIndependent.TranscendenceBasis` — Transcendence basis
- `Mathlib.RingTheory.AlgebraicIndependent.Transcendental` — Algebraic Independence
- `Mathlib.RingTheory.DualNumber` — Algebraic properties of dual numbers
- `Mathlib.RingTheory.IsAdjoinRoot` — A predicate on adjoining roots of polynomial
- `Mathlib.RingTheory.IsGaloisGroup.Basic` — Galois Groups of Rings
- `Mathlib.RingTheory.IsGaloisGroup.Defs` — Predicate for Galois Groups
- `Mathlib.RingTheory.IsTensorProduct` — The characteristic predicate of tensor product
- `Mathlib.RingTheory.LinearDisjoint` — Linearly disjoint subalgebras
- `Mathlib.RingTheory.NormalClosure` — Normal closure of an extension of domains
- `Mathlib.RingTheory.PiTensorProduct` — Tensor product of `R`-algebras and rings
- `Mathlib.RingTheory.PowerBasis` — Power basis
- `Mathlib.RingTheory.QuadraticAlgebra` — Ring-theoretic properties of quadratic algebras
- `Mathlib.RingTheory.TensorProduct.Basic` — The tensor product of R-algebras
- `Mathlib.RingTheory.TensorProduct.DirectLimitFG` — Tensor products and finitely generated submodules
- `Mathlib.RingTheory.TensorProduct.Finite` — Finiteness of the tensor product of (sub)modules
- `Mathlib.RingTheory.TensorProduct.Free` — Results on bases of tensor products
- `Mathlib.RingTheory.TensorProduct.IncludeLeftSubRight` — Exactness properties of the difference map on tensor products
- `Mathlib.RingTheory.TensorProduct.IsBaseChangeFree` — Base change of a free module
- `Mathlib.RingTheory.TensorProduct.IsBaseChangeHom` — Base change properties for modules of linear maps
- `Mathlib.RingTheory.TensorProduct.IsBaseChangePi` — Base change properties
- `Mathlib.RingTheory.TensorProduct.IsBaseChangeRightExact` — Lemmas about `IsBaseChange` under exact sequences
- `Mathlib.RingTheory.TensorProduct.Maps` — Maps between tensor products of R-algebras
- `Mathlib.RingTheory.TensorProduct.MonoidAlgebra` — Monoid algebras commute with base change
- `Mathlib.RingTheory.TensorProduct.MvPolynomial` — Tensor Product of (multivariate) polynomial rings
- `Mathlib.RingTheory.TensorProduct.Nontrivial` — Nontriviality of tensor product of algebras
- `Mathlib.RingTheory.TensorProduct.Pi` — Tensor product and products of algebras
- `Mathlib.RingTheory.TensorProduct.Quotient` — Interaction between quotients and tensor products for algebras
- `Mathlib.RingTheory.TotallySplit` — Totally split algebras

## 4. Polynomials and power series

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IV · 144 modules

- `Mathlib.RingTheory.HahnSeries.Addition` — Additive properties of Hahn series
- `Mathlib.RingTheory.HahnSeries.Basic` — Hahn Series
- `Mathlib.RingTheory.HahnSeries.Binomial` — Binomial expansions of powers of Hahn Series
- `Mathlib.RingTheory.HahnSeries.Cardinal` — Cardinality of Hahn series
- `Mathlib.RingTheory.HahnSeries.HEval` — Evaluation of power series in Hahn Series
- `Mathlib.RingTheory.HahnSeries.HahnEmbedding` — Hahn embedding theorem
- `Mathlib.RingTheory.HahnSeries.Lex` — Lexicographical order on Hahn series
- `Mathlib.RingTheory.HahnSeries.Multiplication` — Multiplicative properties of Hahn series
- `Mathlib.RingTheory.HahnSeries.PowerSeries` — Comparison between Hahn series and power series
- `Mathlib.RingTheory.HahnSeries.Summable` — Summable families of Hahn Series
- `Mathlib.RingTheory.HahnSeries.Valuation` — Valuations on Hahn Series rings
- `Mathlib.RingTheory.LaurentSeries` — Laurent Series
- `Mathlib.RingTheory.MvPolynomial` — Multivariate polynomials over fields
- `Mathlib.RingTheory.MvPolynomial.Basic` — Multivariate polynomials over commutative rings
- `Mathlib.RingTheory.MvPolynomial.DeterminantalIdeal` — Determinantal ideals of a generic matrix
- `Mathlib.RingTheory.MvPolynomial.EulerIdentity` — Euler's homogeneous identity
- `Mathlib.RingTheory.MvPolynomial.Expand` — Results on `MvPolynomial.expand`
- `Mathlib.RingTheory.MvPolynomial.FreeCommRing` — Constructing Ring terms from MvPolynomial
- `Mathlib.RingTheory.MvPolynomial.Groebner` — Division algorithm with respect to monomial orders
- `Mathlib.RingTheory.MvPolynomial.Homogeneous` — Homogeneous polynomials
- `Mathlib.RingTheory.MvPolynomial.Ideal` — Lemmas about ideals of `MvPolynomial`
- `Mathlib.RingTheory.MvPolynomial.IrreducibleQuadratic` — Irreducibility of linear and quadratic polynomials
- `Mathlib.RingTheory.MvPolynomial.Localization` — Localization and multivariate polynomial rings
- `Mathlib.RingTheory.MvPolynomial.MonomialOrder` — Degree, leading coefficient and leading term of polynomials with respect to a monomial order
- `Mathlib.RingTheory.MvPolynomial.MonomialOrder.DegLex` — Some lemmas about the degree lexicographic monomial order on multivariate polynomials
- `Mathlib.RingTheory.MvPolynomial.Symmetric.Defs` — Symmetric Polynomials and Elementary Symmetric Polynomials
- `Mathlib.RingTheory.MvPolynomial.Symmetric.Eval` — Evaluating symmetric polynomials
- `Mathlib.RingTheory.MvPolynomial.Symmetric.FundamentalTheorem` — The Fundamental Theorem of Symmetric Polynomials
- `Mathlib.RingTheory.MvPolynomial.Symmetric.NewtonIdentities` — Newton's Identities
- `Mathlib.RingTheory.MvPolynomial.Tower` — Algebra towers for multivariate polynomial
- `Mathlib.RingTheory.MvPolynomial.WeightedHomogeneous` — Weighted homogeneous polynomials
- `Mathlib.RingTheory.MvPowerSeries.Basic` — Formal (multivariate) power series
- `Mathlib.RingTheory.MvPowerSeries.Derivative` — Formal partial derivatives of multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.Equiv` — Equivalences related to power series rings
- `Mathlib.RingTheory.MvPowerSeries.Evaluation` — Evaluation of multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.Expand` — Expand multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.GaussNorm` — Gauss norm for multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.Ideal` — Lemmas about ideals of `MvPowerSeries`
- `Mathlib.RingTheory.MvPowerSeries.Inverse` — Formal (multivariate) power series - Inverses
- `Mathlib.RingTheory.MvPowerSeries.LexOrder` — LexOrder of multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.LinearTopology` — Linear topology on the ring of multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.NoZeroDivisors` — ZeroDivisors in a MvPowerSeries ring
- `Mathlib.RingTheory.MvPowerSeries.Order` — Order of multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.PiTopology` — Product topology on multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.Rename` — Renaming variables of power series
- `Mathlib.RingTheory.MvPowerSeries.Restricted` — Multivariate restricted power series
- `Mathlib.RingTheory.MvPowerSeries.Substitution` — Substitutions in multivariate power series
- `Mathlib.RingTheory.MvPowerSeries.Trunc` — Formal (multivariate) power series - Truncation
- `Mathlib.RingTheory.Polynomial.Basic` — Ring-theoretic supplement of Algebra.Polynomial.
- `Mathlib.RingTheory.Polynomial.Bernstein` — Bernstein polynomials
- `Mathlib.RingTheory.Polynomial.Chebyshev` — Chebyshev polynomials
- `Mathlib.RingTheory.Polynomial.Content` — GCD structures on polynomials
- `Mathlib.RingTheory.Polynomial.ContentIdeal` — The content ideal of a polynomial
- `Mathlib.RingTheory.Polynomial.Cyclotomic.Basic` — Cyclotomic polynomials.
- `Mathlib.RingTheory.Polynomial.Cyclotomic.Eval` — Evaluating cyclotomic polynomials
- `Mathlib.RingTheory.Polynomial.Cyclotomic.Expand` — Cyclotomic polynomials and `expand`.
- `Mathlib.RingTheory.Polynomial.Cyclotomic.Factorization` — Factorization of cyclotomic polynomials over finite fields
- `Mathlib.RingTheory.Polynomial.Cyclotomic.Roots` — Roots of cyclotomic polynomials.
- `Mathlib.RingTheory.Polynomial.DegreeLT` — Polynomials with degree strictly less than `n`
- `Mathlib.RingTheory.Polynomial.Dickson` — Dickson polynomials
- `Mathlib.RingTheory.Polynomial.Eisenstein.Basic` — Eisenstein polynomials
- `Mathlib.RingTheory.Polynomial.Eisenstein.Criterion` — The Eisenstein criterion
- `Mathlib.RingTheory.Polynomial.Eisenstein.Distinguished` — Distinguished polynomial
- `Mathlib.RingTheory.Polynomial.Eisenstein.IsIntegral` — Eisenstein polynomials
- `Mathlib.RingTheory.Polynomial.GaussLemma` — Gauss's Lemma
- `Mathlib.RingTheory.Polynomial.GaussNorm` — Gauss norm for polynomials
- `Mathlib.RingTheory.Polynomial.Hermite.Basic` — Hermite polynomials
- `Mathlib.RingTheory.Polynomial.Hermite.Gaussian` — Hermite polynomials and Gaussians
- `Mathlib.RingTheory.Polynomial.HilbertPoly` — Hilbert polynomials
- `Mathlib.RingTheory.Polynomial.Ideal` — Ideals in polynomial rings
- `Mathlib.RingTheory.Polynomial.IntegralNormalization` — Theory of monic polynomials
- `Mathlib.RingTheory.Polynomial.IrreducibleRing` — Polynomials over an irreducible ring
- `Mathlib.RingTheory.Polynomial.IsIntegral` — Results about coefficients of polynomials being integral
- `Mathlib.RingTheory.Polynomial.Morse` — Galois Groups of Morse Polynomials
- `Mathlib.RingTheory.Polynomial.Nilpotent` — Nilpotency in polynomial rings.
- `Mathlib.RingTheory.Polynomial.Opposites` — Interactions between `R[X]` and `Rᵐᵒᵖ[X]`
- `Mathlib.RingTheory.Polynomial.Pochhammer` — The Pochhammer polynomials
- `Mathlib.RingTheory.Polynomial.Quotient` — Quotients of polynomial rings
- `Mathlib.RingTheory.Polynomial.Radical` — Radical of a polynomial
- `Mathlib.RingTheory.Polynomial.RationalRoot` — Rational root theorem and integral root theorem
- `Mathlib.RingTheory.Polynomial.Resultant.Basic` — Resultant of two polynomials
- `Mathlib.RingTheory.Polynomial.ScaleRoots` — Scaling the roots of a polynomial
- `Mathlib.RingTheory.Polynomial.Selmer` — Irreducibility of Selmer Polynomials
- `Mathlib.RingTheory.Polynomial.SeparableDegree` — Separable degree
- `Mathlib.RingTheory.Polynomial.ShiftedLegendre` — shifted Legendre Polynomials
- `Mathlib.RingTheory.Polynomial.SmallDegreeVieta` — Vieta's Formula for polynomial of small degrees.
- `Mathlib.RingTheory.Polynomial.Subring` — Polynomials over subrings
- `Mathlib.RingTheory.Polynomial.Tower` — Algebra towers for polynomial
- `Mathlib.RingTheory.Polynomial.UniqueFactorization` — Unique factorization for univariate and multivariate polynomials
- `Mathlib.RingTheory.Polynomial.UniversalFactorizationRing` — Universal factorization ring
- `Mathlib.RingTheory.Polynomial.Vieta` — Vieta's Formula
- `Mathlib.RingTheory.Polynomial.Wronskian` — Wronskian of a pair of polynomial
- `Mathlib.RingTheory.PolynomialAlgebra` — Base change of polynomial algebras
- `Mathlib.RingTheory.PolynomialLaw.Basic` — Polynomial laws on modules
- `Mathlib.RingTheory.PowerSeries.Basic` — Formal power series (in one variable)
- `Mathlib.RingTheory.PowerSeries.Binomial` — Binomial Power Series
- `Mathlib.RingTheory.PowerSeries.Catalan` — Catalan Power Series
- `Mathlib.RingTheory.PowerSeries.CoeffMulMem` — Some results on the coefficients of multiplication of two power series
- `Mathlib.RingTheory.PowerSeries.Derivative` — Formal derivatives of univariate power series
- `Mathlib.RingTheory.PowerSeries.Evaluation` — Evaluation of power series
- `Mathlib.RingTheory.PowerSeries.Exp` — Exponential Power Series
- `Mathlib.RingTheory.PowerSeries.Expand` — Expand power series
- `Mathlib.RingTheory.PowerSeries.ExponentialModule` — Exponential module of a commutative ring
- `Mathlib.RingTheory.PowerSeries.GaussNorm` — Gauss norm for power series
- `Mathlib.RingTheory.PowerSeries.Ideal` — Ideals in power series.
- `Mathlib.RingTheory.PowerSeries.Inverse` — Formal power series - Inverses
- `Mathlib.RingTheory.PowerSeries.Log` — Logarithmic Power Series
- `Mathlib.RingTheory.PowerSeries.NoZeroDivisors` — Power series over rings with no zero divisors
- `Mathlib.RingTheory.PowerSeries.Order` — Formal power series (in one variable) - Order
- `Mathlib.RingTheory.PowerSeries.PiTopology` — Product topology on power series
- `Mathlib.RingTheory.PowerSeries.Restricted` — Univariate restricted power series
- `Mathlib.RingTheory.PowerSeries.Schroder` — Schröder Numbers Power Series
- `Mathlib.RingTheory.PowerSeries.Substitution` — Substitutions in power series
- `Mathlib.RingTheory.PowerSeries.Trunc` — Formal power series in one variable - Truncation
- `Mathlib.RingTheory.PowerSeries.WeierstrassPreparation` — Weierstrass preparation theorem for power series over a complete local ring
- `Mathlib.RingTheory.PowerSeries.WellKnown` — Definition of well-known power series
- `Mathlib.RingTheory.RootsOfUnity.AlgebraicallyClosed` — Instances for HasEnoughRootsOfUnity
- `Mathlib.RingTheory.RootsOfUnity.Basic` — Roots of unity
- `Mathlib.RingTheory.RootsOfUnity.Complex` — Complex roots of unity
- `Mathlib.RingTheory.RootsOfUnity.CyclotomicUnits` — Cyclotomic units.
- `Mathlib.RingTheory.RootsOfUnity.EnoughRootsOfUnity` — Commutative monoids with enough roots of unity
- `Mathlib.RingTheory.RootsOfUnity.Lemmas` — More results on primitive roots of unity
- `Mathlib.RingTheory.RootsOfUnity.Minpoly` — Minimal polynomial of roots of unity
- `Mathlib.RingTheory.RootsOfUnity.PrimitiveRoots` — Primitive roots of unity
- `Mathlib.RingTheory.WittVector.Basic` — Witt vectors
- `Mathlib.RingTheory.WittVector.Compare` — Comparison isomorphism between `WittVector p (ZMod p)` and `ℤ_[p]`
- `Mathlib.RingTheory.WittVector.Complete` — The ring of Witt vectors is p-torsion free and p-adically complete
- `Mathlib.RingTheory.WittVector.Defs` — Witt vectors
- `Mathlib.RingTheory.WittVector.DiscreteValuationRing` — Witt vectors over a perfect ring
- `Mathlib.RingTheory.WittVector.Domain` — Witt vectors over a domain
- `Mathlib.RingTheory.WittVector.Frobenius` — The Frobenius operator
- `Mathlib.RingTheory.WittVector.FrobeniusFractionField` — Solving equations about the Frobenius map on the field of fractions of `𝕎 k`
- `Mathlib.RingTheory.WittVector.Identities` — Identities between operations on the ring of Witt vectors
- `Mathlib.RingTheory.WittVector.InitTail` — `init` and `tail`
- `Mathlib.RingTheory.WittVector.IsPoly` — The `IsPoly` predicate
- `Mathlib.RingTheory.WittVector.Isocrystal` — F-isocrystals over a perfect field
- `Mathlib.RingTheory.WittVector.MulCoeff` — Leading terms of Witt vector multiplication
- `Mathlib.RingTheory.WittVector.MulP` — Multiplication by `n` in the ring of Witt vectors
- `Mathlib.RingTheory.WittVector.StructurePolynomial` — Witt structure polynomials
- `Mathlib.RingTheory.WittVector.Teichmuller` — Teichmüller lifts
- `Mathlib.RingTheory.WittVector.TeichmullerSeries` — Teichmuller Series
- `Mathlib.RingTheory.WittVector.Truncated` — Truncated Witt vectors
- `Mathlib.RingTheory.WittVector.Verschiebung` — The Verschiebung operator
- `Mathlib.RingTheory.WittVector.WittPolynomial` — Witt polynomials

## 5. Coalgebras, bialgebras and Hopf algebras

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §11 · 30 modules

- `Mathlib.RingTheory.Bialgebra.Basic` — Bialgebras
- `Mathlib.RingTheory.Bialgebra.Convolution` — Convolution product on bialgebra homs
- `Mathlib.RingTheory.Bialgebra.Equiv` — Isomorphisms of `R`-bialgebras
- `Mathlib.RingTheory.Bialgebra.GroupLike` — Group-like elements in a bialgebra
- `Mathlib.RingTheory.Bialgebra.Hom` — Homomorphisms of `R`-bialgebras
- `Mathlib.RingTheory.Bialgebra.MonoidAlgebra` — The bialgebra structure on monoid algebras
- `Mathlib.RingTheory.Bialgebra.Primitive` — Primitive elements in a bialgebra
- `Mathlib.RingTheory.Bialgebra.Quotient` — Bialgebra structure on quotients
- `Mathlib.RingTheory.Bialgebra.SymmetricAlgebra` — Bialgebra structure on `SymmetricAlgebra R M`
- `Mathlib.RingTheory.Bialgebra.TensorProduct` — Tensor products of bialgebras
- `Mathlib.RingTheory.Coalgebra.Basic` — Coalgebras
- `Mathlib.RingTheory.Coalgebra.CoassocSimps` — Tactic to reassociate comultiplication in a coalgebra
- `Mathlib.RingTheory.Coalgebra.Convolution` — Convolution product on linear maps from a coalgebra to an algebra
- `Mathlib.RingTheory.Coalgebra.Equiv` — Isomorphisms of `R`-coalgebras
- `Mathlib.RingTheory.Coalgebra.GroupLike` — Group-like elements in a coalgebra
- `Mathlib.RingTheory.Coalgebra.Hom` — Homomorphisms of `R`-coalgebras
- `Mathlib.RingTheory.Coalgebra.IsFrobenius` — Frobenius equations
- `Mathlib.RingTheory.Coalgebra.MonoidAlgebra` — The coalgebra structure on monoid algebras
- `Mathlib.RingTheory.Coalgebra.MulOpposite` — MulOpposite of coalgebras
- `Mathlib.RingTheory.Coalgebra.Primitive` — Skew-primitive elements in a coalgebra
- `Mathlib.RingTheory.Coalgebra.Quotient` — Coalgebra structure on the quotient by a coideal
- `Mathlib.RingTheory.Coalgebra.TensorProduct` — Tensor products of coalgebras
- `Mathlib.RingTheory.FormalGroup.Basic` — Formal group laws over commutative ring
- `Mathlib.RingTheory.HopfAlgebra.Basic` — Hopf algebras
- `Mathlib.RingTheory.HopfAlgebra.Convolution` — Convolution product on Hopf algebra maps
- `Mathlib.RingTheory.HopfAlgebra.GroupLike` — Group-like elements in a Hopf algebra
- `Mathlib.RingTheory.HopfAlgebra.MonoidAlgebra` — The Hopf algebra structure on group algebras
- `Mathlib.RingTheory.HopfAlgebra.Primitive` — Primitive elements in a Hopf algebra
- `Mathlib.RingTheory.HopfAlgebra.Quotient` — Hopf algebra structure on quotients by Hopf ideals
- `Mathlib.RingTheory.HopfAlgebra.TensorProduct` — Tensor products of Hopf algebras

## 6. Graded and filtered algebras

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. III, §1–§2 · 32 modules

- `Mathlib.RingTheory.AdicCompletion.Algebra` — Algebra instance on adic completion
- `Mathlib.RingTheory.AdicCompletion.AsTensorProduct` — Adic completion as tensor product
- `Mathlib.RingTheory.AdicCompletion.Basic` — Completion of a module with respect to an ideal.
- `Mathlib.RingTheory.AdicCompletion.Completeness` — Completeness of the Adic Completion for Finitely Generated Ideals
- `Mathlib.RingTheory.AdicCompletion.Exactness` — Exactness of adic completion
- `Mathlib.RingTheory.AdicCompletion.Functoriality` — Functoriality of adic completions
- `Mathlib.RingTheory.AdicCompletion.LocalRing` — Basic Properties of Complete Local Ring
- `Mathlib.RingTheory.AdicCompletion.Noetherian` — Hausdorff-ness for Noetherian rings
- `Mathlib.RingTheory.AdicCompletion.RingHom` — Lift of ring homomorphisms to adic completions
- `Mathlib.RingTheory.AdicCompletion.Topology` — Connection between adic properties and topological properties
- `Mathlib.RingTheory.DividedPowerAlgebra.Init` — The universal divided power algebra
- `Mathlib.RingTheory.DividedPowers.Basic` — Divided powers
- `Mathlib.RingTheory.DividedPowers.DPMorphism` — Divided power morphisms
- `Mathlib.RingTheory.DividedPowers.Padic` — Divided powers on `ℤ_[p]`
- `Mathlib.RingTheory.DividedPowers.RatAlgebra` — Examples of divided power structures
- `Mathlib.RingTheory.DividedPowers.SubDPIdeal` — Sub-divided power-ideals
- `Mathlib.RingTheory.FilteredAlgebra.Basic` — The filtration on abelian groups and rings
- `Mathlib.RingTheory.Filtration` — `I`-filtrations of modules
- `Mathlib.RingTheory.GradedAlgebra.AlgHom` — `R`-linear homomorphisms of graded algebras
- `Mathlib.RingTheory.GradedAlgebra.Basic` — Internally-graded rings and algebras
- `Mathlib.RingTheory.GradedAlgebra.FiniteType` — Graded rings of finite type
- `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Ideal` — Homogeneous ideals of a graded algebra
- `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Maps` — Maps on homogeneous ideals
- `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Submodule` — Homogeneous submodules of a graded module
- `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Subsemiring` — Homogeneous subsemirings of a graded semiring
- `Mathlib.RingTheory.GradedAlgebra.HomogeneousLocalization` — Homogeneous Localization
- `Mathlib.RingTheory.GradedAlgebra.Noetherian` — The properties of a graded Noetherian ring.
- `Mathlib.RingTheory.GradedAlgebra.Radical` — Radicals of homogeneous ideals
- `Mathlib.RingTheory.GradedAlgebra.RingHom` — Homomorphisms of graded (semi)rings
- `Mathlib.RingTheory.GradedAlgebra.TensorProduct` — Tensor product of graded algebra
- `Mathlib.RingTheory.Henselian` — Henselian rings
- `Mathlib.RingTheory.ReesAlgebra` — Rees algebra

# Part 3. Commutative algebra (Bourbaki, Algèbre commutative)

## 7. Flat modules

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. I · 15 modules

- `Mathlib.RingTheory.Flat.Basic` — Flat modules
- `Mathlib.RingTheory.Flat.CategoryTheory` — Tensoring with a flat module is an exact functor
- `Mathlib.RingTheory.Flat.Domain` — Flat modules in domains
- `Mathlib.RingTheory.Flat.Equalizer` — Base change along flat modules preserves equalizers
- `Mathlib.RingTheory.Flat.EquationalCriterion` — The equational criterion for flatness
- `Mathlib.RingTheory.Flat.FaithfullyFlat.Algebra` — Properties of faithfully flat algebras
- `Mathlib.RingTheory.Flat.FaithfullyFlat.Basic` — Faithfully flat modules
- `Mathlib.RingTheory.Flat.FaithfullyFlat.Descent` — Properties satisfying faithfully flat descent for rings
- `Mathlib.RingTheory.Flat.IsBaseChange` — Lemmas about `IsBaseChange` under exact sequences
- `Mathlib.RingTheory.Flat.Localization` — Flatness and localization
- `Mathlib.RingTheory.Flat.LocallyFree` — A finite flat module `M` is locally free if `rankAtStalk M` is constant
- `Mathlib.RingTheory.Flat.Rank` — Results for the rank of a finite flat algebra
- `Mathlib.RingTheory.Flat.Stability` — Flatness is stable under composition and base change
- `Mathlib.RingTheory.Flat.Tensor` — Flat modules
- `Mathlib.RingTheory.Flat.TorsionFree` — Relationships between flatness and torsionfreeness.

## 8. Localisation

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. II · 64 modules

- `Mathlib.RingTheory.LocalProperties.Basic` — Local properties of commutative rings
- `Mathlib.RingTheory.LocalProperties.Exactness` — Local properties about linear maps
- `Mathlib.RingTheory.LocalProperties.FinitePresentation` — `Module.FinitePresentation` is a local property
- `Mathlib.RingTheory.LocalProperties.Injective` — Being injective is a local property
- `Mathlib.RingTheory.LocalProperties.InjectiveDimension` — Relation of Injective Dimension with Localizations
- `Mathlib.RingTheory.LocalProperties.IntegrallyClosed` — `IsIntegrallyClosed` is a local property
- `Mathlib.RingTheory.LocalProperties.Invertible` — `Module.Invertible` is a local property
- `Mathlib.RingTheory.LocalProperties.Projective` — Being projective is a local property
- `Mathlib.RingTheory.LocalProperties.ProjectiveDimension` — The Projective Dimension Equal to Supremum over Localizations
- `Mathlib.RingTheory.LocalProperties.Reduced` — `IsReduced` is a local property
- `Mathlib.RingTheory.LocalProperties.Semilocal` — Local properties for semilocal rings
- `Mathlib.RingTheory.LocalProperties.Submodule` — Local properties of modules and submodules
- `Mathlib.RingTheory.LocalRing.Basic` — Local rings
- `Mathlib.RingTheory.LocalRing.Defs` — Local rings
- `Mathlib.RingTheory.LocalRing.Etale` — Étale extensions of local rings
- `Mathlib.RingTheory.LocalRing.Length` — Lengths along extensions of local rings
- `Mathlib.RingTheory.LocalRing.LocalSubring` — Local subrings of fields
- `Mathlib.RingTheory.LocalRing.MaximalIdeal.Basic` — Maximal ideal of local rings
- `Mathlib.RingTheory.LocalRing.MaximalIdeal.Defs` — Maximal ideal of local rings
- `Mathlib.RingTheory.LocalRing.MaximalIdeal.Square` — Lemmas about square of maximal ideal of local ring
- `Mathlib.RingTheory.LocalRing.Module` — Finite modules over local rings
- `Mathlib.RingTheory.LocalRing.NonLocalRing` — Non-local rings
- `Mathlib.RingTheory.LocalRing.Pullback` — Local Ring Properties of Equalizers and Pullbacks
- `Mathlib.RingTheory.LocalRing.Quotient` — Quotients of local rings
- `Mathlib.RingTheory.LocalRing.ResidueField.Basic` — Residue Field of local rings
- `Mathlib.RingTheory.LocalRing.ResidueField.Defs` — Residue Field of local rings
- `Mathlib.RingTheory.LocalRing.ResidueField.Fiber` — The fiber of a ring homomorphism at a prime ideal
- `Mathlib.RingTheory.LocalRing.ResidueField.Ideal` — The residue field of a prime ideal
- `Mathlib.RingTheory.LocalRing.ResidueField.Instances` — Instances on residue fields
- `Mathlib.RingTheory.LocalRing.ResidueField.Polynomial` — Residue field of primes in polynomial algebras
- `Mathlib.RingTheory.LocalRing.ResidueField.Separable` — Separable residue field extensions
- `Mathlib.RingTheory.LocalRing.RingHom.Basic` — Local rings homomorphisms
- `Mathlib.RingTheory.LocalRing.Subring` — Subrings of local rings
- `Mathlib.RingTheory.Localization.Algebra` — Localization of algebra maps
- `Mathlib.RingTheory.Localization.AsSubring` — Localizations of domains as subalgebras of the fraction field.
- `Mathlib.RingTheory.Localization.AtPrime.Basic` — Localizations of commutative rings at the complement of a prime ideal
- `Mathlib.RingTheory.Localization.AtPrime.Extension` — Primes in an extension of localization at prime
- `Mathlib.RingTheory.Localization.Away.AdjoinRoot` — Localization away from `r` and adjoining an inverse
- `Mathlib.RingTheory.Localization.Away.Basic` — Localizations away from an element
- `Mathlib.RingTheory.Localization.Away.Lemmas` — More lemmas on localization away
- `Mathlib.RingTheory.Localization.BaseChange` — Localized Module
- `Mathlib.RingTheory.Localization.Basic` — Localizations of commutative rings
- `Mathlib.RingTheory.Localization.Cardinality` — Cardinality of localizations
- `Mathlib.RingTheory.Localization.Defs` — Localizations of commutative rings
- `Mathlib.RingTheory.Localization.Finiteness` — Finiteness properties under localization
- `Mathlib.RingTheory.Localization.FractionRing` — Fraction ring / fraction field Frac(R) as localization
- `Mathlib.RingTheory.Localization.Free` — Free modules and localization
- `Mathlib.RingTheory.Localization.Ideal` — Ideals in localizations of commutative rings
- `Mathlib.RingTheory.Localization.Integer` — Integer elements of a localization
- `Mathlib.RingTheory.Localization.Integral` — Integral and algebraic elements of a fraction field
- `Mathlib.RingTheory.Localization.InvSubmonoid` — Submonoid of inverses
- `Mathlib.RingTheory.Localization.LocalizationLocalization` — Localizations of localizations
- `Mathlib.RingTheory.Localization.Module` — Modules / vector spaces over localizations / fraction fields
- `Mathlib.RingTheory.Localization.NormTrace` — Field/algebra norm / trace and localization
- `Mathlib.RingTheory.Localization.NumDen` — Numerator and denominator in a localization
- `Mathlib.RingTheory.Localization.Pi` — Localizing a product of commutative rings
- `Mathlib.RingTheory.Localization.Rat` — Ring-theoretic fractions in `ℚ`
- `Mathlib.RingTheory.Localization.Saturation` — Localization and submonoid saturation
- `Mathlib.RingTheory.Localization.Submodule` — Submodules in localizations of commutative rings
- `Mathlib.RingTheory.OreLocalization.Basic` — Localization over left Ore sets.
- `Mathlib.RingTheory.OreLocalization.Cardinality` — Cardinality of Ore localizations of rings
- `Mathlib.RingTheory.OreLocalization.NonZeroDivisors` — Ore Localization over nonZeroDivisors in monoids with zeros.
- `Mathlib.RingTheory.OreLocalization.OreSet` — (Left) Ore sets and rings
- `Mathlib.RingTheory.OreLocalization.Ring` — Module and Ring instances of Ore Localizations

## 9. Integral extensions

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. V · 17 modules

- `Mathlib.RingTheory.IntegralClosure.Algebra.Basic` — Integral closure of a subring.
- `Mathlib.RingTheory.IntegralClosure.Algebra.Defs` — Integral algebras
- `Mathlib.RingTheory.IntegralClosure.Algebra.Ideal` — Integrality over ideals
- `Mathlib.RingTheory.IntegralClosure.GoingDown` — Going down for integrally closed domains
- `Mathlib.RingTheory.IntegralClosure.IntegralRestrict` — Restriction of various maps between fields to integrally closed subrings.
- `Mathlib.RingTheory.IntegralClosure.IntegrallyClosed` — Integrally closed rings
- `Mathlib.RingTheory.IntegralClosure.IsIntegral.AlmostIntegral` — Almost integral elements
- `Mathlib.RingTheory.IntegralClosure.IsIntegral.Basic` — Properties of integral elements.
- `Mathlib.RingTheory.IntegralClosure.IsIntegral.Defs` — Integral closure of a subring.
- `Mathlib.RingTheory.IntegralClosure.IsIntegralClosure.Basic` — # Integral closure as a characteristic predicate
- `Mathlib.RingTheory.IntegralClosure.IsIntegralClosure.Defs` — Integral closure as a characteristic predicate
- `Mathlib.RingTheory.NoetherNormalization` — Noether normalization lemma
- `Mathlib.RingTheory.Nullstellensatz` — Nullstellensatz
- `Mathlib.RingTheory.QuasiFinite.Basic` — Quasi-finite algebras
- `Mathlib.RingTheory.QuasiFinite.Polynomial` — Quasi-finite primes in polynomial algebras
- `Mathlib.RingTheory.QuasiFinite.Weakly` — Weakly Quasi-finite primes
- `Mathlib.RingTheory.ZariskisMainTheorem` — Algebraic Zariski's Main Theorem

## 10. Valuations

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. VI · 27 modules

- `Mathlib.RingTheory.DiscreteValuationRing.Basic` — Discrete valuation rings
- `Mathlib.RingTheory.DiscreteValuationRing.TFAE` — Equivalent conditions for DVR
- `Mathlib.RingTheory.OrderOfVanishing.Basic` — Order of vanishing
- `Mathlib.RingTheory.OrderOfVanishing.Noetherian` — Order of vanishing in Noetherian rings.
- `Mathlib.RingTheory.Valuation.AlgebraInstances` — Algebra instances
- `Mathlib.RingTheory.Valuation.Algebraic` — Valuation of an algebraic element
- `Mathlib.RingTheory.Valuation.Archimedean` — Ring of integers under a given valuation in a multiplicatively archimedean codomain
- `Mathlib.RingTheory.Valuation.Basic` — The basics of valuation theory.
- `Mathlib.RingTheory.Valuation.Discrete.Basic` — Discrete Valuations
- `Mathlib.RingTheory.Valuation.Discrete.IsDiscreteValuationRing` — Valuations associated to discrete valuation rings
- `Mathlib.RingTheory.Valuation.Discrete.RankOne` — Discrete valuations have rank one
- `Mathlib.RingTheory.Valuation.DiscreteValuativeRel` — Discrete Valuative Relations
- `Mathlib.RingTheory.Valuation.ExtendToLocalization` — Extending valuations to a localization
- `Mathlib.RingTheory.Valuation.Extension` — Extension of Valuations
- `Mathlib.RingTheory.Valuation.Integers` — Ring of integers under a given valuation
- `Mathlib.RingTheory.Valuation.Integral` — Integral elements over the ring of integers of a valuation
- `Mathlib.RingTheory.Valuation.IsTrivialOn` — Basic lemmas on valuations that are trivial over a base ring
- `Mathlib.RingTheory.Valuation.LocalSubring` — Valuation subrings are exactly the maximal local subrings
- `Mathlib.RingTheory.Valuation.Minpoly` — Minimal polynomials.
- `Mathlib.RingTheory.Valuation.PrimeMultiplicity` — `multiplicity` of a prime in an integral domain as an additive valuation
- `Mathlib.RingTheory.Valuation.Quotient` — The valuation on a quotient ring
- `Mathlib.RingTheory.Valuation.RamificationGroup` — Ramification groups
- `Mathlib.RingTheory.Valuation.RankOne` — Rank one valuations
- `Mathlib.RingTheory.Valuation.ValuationRing` — Valuation Rings
- `Mathlib.RingTheory.Valuation.ValuationSubring` — Valuation subrings of a field
- `Mathlib.RingTheory.Valuation.ValuativeRel.Basic` — Valuative Relations
- `Mathlib.RingTheory.Valuation.ValuativeRel.Trivial` — Trivial Valuative Relations

## 11. Divisors and Dedekind domains

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. VII · 29 modules

- `Mathlib.RingTheory.ClassGroup`
- `Mathlib.RingTheory.ClassGroup.Basic` — The ideal class group
- `Mathlib.RingTheory.ClassGroup.ExtendedHom` — Class group map induced by an extension of domains
- `Mathlib.RingTheory.DedekindDomain.AdicValuation`
- `Mathlib.RingTheory.DedekindDomain.AdicValuation.Completion` — Completions of Dedekind domains with respect to adic valuations
- `Mathlib.RingTheory.DedekindDomain.AdicValuation.Ramification` — Ramification theory for valuations
- `Mathlib.RingTheory.DedekindDomain.AdicValuation.Valuation` — Adic valuations on Dedekind domains
- `Mathlib.RingTheory.DedekindDomain.Basic` — Dedekind rings and domains
- `Mathlib.RingTheory.DedekindDomain.Different` — The different ideal
- `Mathlib.RingTheory.DedekindDomain.Dvr` — Dedekind domains
- `Mathlib.RingTheory.DedekindDomain.Factorization` — Factorization of ideals and fractional ideals of Dedekind domains
- `Mathlib.RingTheory.DedekindDomain.FiniteAdeleRing` — The finite adèle ring of a Dedekind domain
- `Mathlib.RingTheory.DedekindDomain.GaussLemma` — Gauss's Lemma for Dedekind Domains
- `Mathlib.RingTheory.DedekindDomain.Ideal.Basic` — Dedekind domains and invertible ideals
- `Mathlib.RingTheory.DedekindDomain.Ideal.Lemmas` — Dedekind domains and ideals
- `Mathlib.RingTheory.DedekindDomain.Instances` — Instances for Dedekind domains
- `Mathlib.RingTheory.DedekindDomain.IntegralClosure` — Integral closure of Dedekind domains
- `Mathlib.RingTheory.DedekindDomain.LinearDisjoint` — Disjoint extensions with coprime different ideals
- `Mathlib.RingTheory.DedekindDomain.PID` — Criteria under which a Dedekind domain is a PID
- `Mathlib.RingTheory.DedekindDomain.SInteger` — `S`-integers and `S`-units of fraction fields of Dedekind domains
- `Mathlib.RingTheory.DedekindDomain.SelmerGroup` — Selmer groups of fraction fields of Dedekind domains
- `Mathlib.RingTheory.FractionalIdeal.Basic` — Fractional ideals
- `Mathlib.RingTheory.FractionalIdeal.Extended` — Extension of fractional ideals
- `Mathlib.RingTheory.FractionalIdeal.Inverse` — Inverse operator for fractional ideals
- `Mathlib.RingTheory.FractionalIdeal.Norm` — Fractional ideal norms
- `Mathlib.RingTheory.FractionalIdeal.Operations` — More operations on fractional ideals
- `Mathlib.RingTheory.RamificationInertia.Basic` — Ramification index and inertia degree
- `Mathlib.RingTheory.RamificationInertia.Inertia` — Inertia degree
- `Mathlib.RingTheory.RamificationInertia.Ramification` — Ramification index

## 12. Dimension

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. VIII · 9 modules

- `Mathlib.RingTheory.KrullDimension.Basic` — Krull dimensions of (commutative) rings
- `Mathlib.RingTheory.KrullDimension.Field` — The Krull dimension of a field
- `Mathlib.RingTheory.KrullDimension.LocalRing` — The Krull dimension of a local ring
- `Mathlib.RingTheory.KrullDimension.Module` — Krull Dimension of Module
- `Mathlib.RingTheory.KrullDimension.NonZeroDivisors` — Krull dimension and non-zero-divisors
- `Mathlib.RingTheory.KrullDimension.PID` — The Krull dimension of a principal ideal domain
- `Mathlib.RingTheory.KrullDimension.Polynomial` — Krull dimension of polynomial ring
- `Mathlib.RingTheory.KrullDimension.Regular` — Krull Dimension of quotient regular sequence
- `Mathlib.RingTheory.KrullDimension.Zero` — Zero-dimensional rings

## 13. Depth and regularity

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. X · 11 modules

- `Mathlib.RingTheory.Depth.Basic` — The Definition of Depth
- `Mathlib.RingTheory.Depth.Rees` — The Rees theorem
- `Mathlib.RingTheory.Regular.Category` — Categorical constructions for `IsSMulRegular`
- `Mathlib.RingTheory.Regular.Flat` — `RingTheory.Sequence.IsWeaklyRegular` is stable under flat base change
- `Mathlib.RingTheory.Regular.Free` — Freeness of `QuotSMulTop` by a regular element
- `Mathlib.RingTheory.Regular.IsSMulRegular` — Lemmas about the `IsSMulRegular` Predicate
- `Mathlib.RingTheory.Regular.LinearMap` — Hom(N,M) is subsingleton iff there exists a smul regular element of M in ann(N)
- `Mathlib.RingTheory.Regular.ProjectiveDimension` — ProjectiveDimension of quotient by regular element
- `Mathlib.RingTheory.Regular.RegularSequence` — Regular sequences and weakly regular sequences
- `Mathlib.RingTheory.RegularLocalRing.Defs` — Regular local rings
- `Mathlib.RingTheory.RegularLocalRing.Polynomial` — Polynomial over Regular Ring

## 14. Derivations and differentials

*Source:* The Stacks Project (stacks.math.columbia.edu, GFDL), Tag 00RM (differentials) · 9 modules

- `Mathlib.RingTheory.Derivation.Basic` — Derivations
- `Mathlib.RingTheory.Derivation.DifferentialRing` — Differential and Algebras
- `Mathlib.RingTheory.Derivation.Lie` — Lie Algebra Structure on Derivations
- `Mathlib.RingTheory.Derivation.MapCoeffs` — Coefficient-wise derivation on polynomials
- `Mathlib.RingTheory.Derivation.ToSquareZero` — Derivations into Square-Zero Ideals
- `Mathlib.RingTheory.Kaehler.Basic` — The module of Kähler differentials
- `Mathlib.RingTheory.Kaehler.JacobiZariski` — The Jacobi-Zariski exact sequence
- `Mathlib.RingTheory.Kaehler.Polynomial` — The Kähler differential module of polynomial algebras
- `Mathlib.RingTheory.Kaehler.TensorProduct` — Kähler differential module under base change

## 15. Étale, smooth and unramified algebras

*Source:* The Stacks Project (stacks.math.columbia.edu, GFDL), Tags 00U0, 00T1, 02G3 · 44 modules

- `Mathlib.RingTheory.Etale.Basic` — Étale morphisms
- `Mathlib.RingTheory.Etale.Descent` — Etale descends along faithfully flat ring maps
- `Mathlib.RingTheory.Etale.Field` — Étale algebras over fields
- `Mathlib.RingTheory.Etale.Finite` — Category of finite étale `R`-algebras
- `Mathlib.RingTheory.Etale.Kaehler` — The differential module and étale algebras
- `Mathlib.RingTheory.Etale.Locus` — Etale locus of an algebra
- `Mathlib.RingTheory.Etale.Pi` — Formal-étaleness of finite products of rings
- `Mathlib.RingTheory.Etale.QuasiFinite` — Etale local structure of finite maps
- `Mathlib.RingTheory.Etale.StandardEtale` — Standard etale maps
- `Mathlib.RingTheory.Etale.Weakly` — Weakly étale algebras
- `Mathlib.RingTheory.Extension.Basic` — Extension of algebras
- `Mathlib.RingTheory.Extension.Cotangent.BaseChange` — Base change for the naive cotangent complex
- `Mathlib.RingTheory.Extension.Cotangent.Basic` — Naive cotangent complex associated to a presentation.
- `Mathlib.RingTheory.Extension.Cotangent.Basis` — Basis of cotangent space can be realized as a presentation
- `Mathlib.RingTheory.Extension.Cotangent.Free` — Computation of Jacobian of presentations from basis of Cotangent
- `Mathlib.RingTheory.Extension.Cotangent.LocalizationAway` — Cotangent and localization away
- `Mathlib.RingTheory.Extension.ExtendScalars` — Extension of Scalars for Algebra Extensions
- `Mathlib.RingTheory.Extension.Generators` — Generators of algebras
- `Mathlib.RingTheory.Extension.Presentation.Basic` — Presentations of algebras
- `Mathlib.RingTheory.Extension.Presentation.Core` — Presentations on subrings
- `Mathlib.RingTheory.Extension.Presentation.Submersive` — Submersive presentations
- `Mathlib.RingTheory.Smooth.AdicCompletion` — Formally smooth algebras and adic completion
- `Mathlib.RingTheory.Smooth.Basic` — Smooth morphisms
- `Mathlib.RingTheory.Smooth.Fiber` — Flat and smooth fibers imply smooth
- `Mathlib.RingTheory.Smooth.Field` — Smooth algebras over fields
- `Mathlib.RingTheory.Smooth.Flat` — Smooth algebras are flat
- `Mathlib.RingTheory.Smooth.IntegralClosure` — Smooth base change commutes with integral closure
- `Mathlib.RingTheory.Smooth.Kaehler` — Relation of smoothness and `Ω[S⁄R]`
- `Mathlib.RingTheory.Smooth.Local` — Formally smooth local algebras
- `Mathlib.RingTheory.Smooth.Locus` — Smooth locus of an algebra
- `Mathlib.RingTheory.Smooth.NoetherianDescent` — Smooth algebras have Noetherian models
- `Mathlib.RingTheory.Smooth.Pi` — Formal-smoothness of finite products of rings
- `Mathlib.RingTheory.Smooth.Quotient` — Some lemmas about formally smooth under quotient
- `Mathlib.RingTheory.Smooth.StandardSmooth` — Standard smooth algebras
- `Mathlib.RingTheory.Smooth.StandardSmoothCotangent` — Cotangent complex of a submersive presentation
- `Mathlib.RingTheory.Smooth.StandardSmoothOfFree` — Standard smooth of free Kaehler differentials
- `Mathlib.RingTheory.Unramified.Basic` — Unramified morphisms
- `Mathlib.RingTheory.Unramified.Dedekind` — Unramified algebras over Dedekind domains
- `Mathlib.RingTheory.Unramified.Field` — Unramified algebras over fields
- `Mathlib.RingTheory.Unramified.Finite` — Various results about unramified algebras
- `Mathlib.RingTheory.Unramified.LocalRing` — Unramified algebras over local rings
- `Mathlib.RingTheory.Unramified.LocalStructure` — Local structure of unramified algebras
- `Mathlib.RingTheory.Unramified.Locus` — Unramified locus of an algebra
- `Mathlib.RingTheory.Unramified.Pi` — Formal-unramification of finite products of rings

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.

