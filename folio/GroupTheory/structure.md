# GroupTheory — volume structure

> Mathlib library `Mathlib.GroupTheory` at revision `22d79a1`. 174 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **A**: Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- **AC**: Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07)
- **BP**: best practice (definitions before use; one subject per chapter)
- **LIE**: Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Groups (Bourbaki, Algèbre I)

## 1. Submonoids, subgroups and generators

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §4 · 24 modules

- `Mathlib.GroupTheory.Archimedean` — Archimedean groups
- `Mathlib.GroupTheory.ArchimedeanDensely` — Archimedean groups are either discrete or densely ordered
- `Mathlib.GroupTheory.Commensurable` — Commensurability for subgroups
- `Mathlib.GroupTheory.DedekindFinite` — Finite monoids are Dedekind-finite
- `Mathlib.GroupTheory.Divisible` — Divisible Group and rootable group
- `Mathlib.GroupTheory.DivisibleHull` — Divisible Hull of an abelian group
- `Mathlib.GroupTheory.EckmannHilton` — Eckmann-Hilton argument
- `Mathlib.GroupTheory.Exponent` — Exponent of a group
- `Mathlib.GroupTheory.Finiteness` — Finitely generated monoids and groups
- `Mathlib.GroupTheory.Generators` — Group generators as data
- `Mathlib.GroupTheory.Order.Min` — Minimum order of an element
- `Mathlib.GroupTheory.OrderOfElement` — Order of an element
- `Mathlib.GroupTheory.Rank` — Rank of a group
- `Mathlib.GroupTheory.Subgroup.Center` — Centers of subgroups
- `Mathlib.GroupTheory.Subgroup.Centralizer` — Centralizers of subgroups
- `Mathlib.GroupTheory.Subgroup.Saturated` — Saturated subgroups
- `Mathlib.GroupTheory.Subgroup.Simple` — Simple groups
- `Mathlib.GroupTheory.Submonoid.Center` — Centers of monoids
- `Mathlib.GroupTheory.Submonoid.Centralizer` — Centralizers of magmas and monoids
- `Mathlib.GroupTheory.Submonoid.Inverses` — Submonoid of inverses
- `Mathlib.GroupTheory.Subsemigroup.Center` — Centers of semigroups, as subsemigroups.
- `Mathlib.GroupTheory.Subsemigroup.Centralizer` — Centralizers in semigroups, as subsemigroups.
- `Mathlib.GroupTheory.Subsemigroup.Lemmas` — Lemmas about subsemigroups
- `Mathlib.GroupTheory.Torsion` — Torsion groups

## 2. Cosets, quotients and normal subgroups

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §4, nos. 4–7 · 24 modules

- `Mathlib.GroupTheory.Complement` — Complements
- `Mathlib.GroupTheory.Congruence.Basic` — Congruence relations
- `Mathlib.GroupTheory.Congruence.BigOperators` — Interactions between `∑, ∏` and `(Add)Con`
- `Mathlib.GroupTheory.Congruence.Defs` — Congruence relations
- `Mathlib.GroupTheory.Congruence.Hom` — Congruence relations and homomorphisms
- `Mathlib.GroupTheory.Congruence.Opposite` — Congruences on the opposite of a group
- `Mathlib.GroupTheory.Congruence.Star` — Helpers for working with star operators on quotients.
- `Mathlib.GroupTheory.Coset.Basic` — Cosets
- `Mathlib.GroupTheory.Coset.Card` — Lagrange's theorem: the order of a subgroup divides the order of the group.
- `Mathlib.GroupTheory.Coset.Defs` — Cosets
- `Mathlib.GroupTheory.CosetCover` — Lemma of B. H. Neumann on coverings of a group by cosets.
- `Mathlib.GroupTheory.Descent` — Descent Theorem
- `Mathlib.GroupTheory.DoubleCoset` — Double cosets
- `Mathlib.GroupTheory.FiniteIndexNormalSubgroup` — Finite-index normal subgroups
- `Mathlib.GroupTheory.Goursat` — Goursat's lemma for subgroups
- `Mathlib.GroupTheory.Index` — Index of a Subgroup
- `Mathlib.GroupTheory.IndexNSmul` — Lemmas about index and multiplication-by-n
- `Mathlib.GroupTheory.IndexNormal` — Subgroups of small index are normal
- `Mathlib.GroupTheory.QuotientGroup.Basic` — Quotients of groups by normal subgroups
- `Mathlib.GroupTheory.QuotientGroup.Defs` — Quotients of groups by normal subgroups
- `Mathlib.GroupTheory.QuotientGroup.Finite` — Deducing finiteness of a group.
- `Mathlib.GroupTheory.QuotientGroup.ModEq` — Congruence modulo multiples and congruence modulo `AddSubgroup.zmultiples _`
- `Mathlib.GroupTheory.QuotientGroup.Simple` — Simplicity of quotient groups
- `Mathlib.GroupTheory.QuotientGroup.UnitsModPow` — Units modulo `n`-th powers

## 3. Commutators, solvable and nilpotent groups

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §6 · 12 modules

- `Mathlib.GroupTheory.Abelianization.Defs` — The abelianization of a group
- `Mathlib.GroupTheory.Abelianization.Finite` — The abelianization of a finite group is finite
- `Mathlib.GroupTheory.Commutator.Basic` — Commutators of Subgroups
- `Mathlib.GroupTheory.Commutator.Finite` — Commutators of finite direct products
- `Mathlib.GroupTheory.CommutingProbability` — Commuting Probability
- `Mathlib.GroupTheory.Focal` — Focal Subgroup Theorem
- `Mathlib.GroupTheory.Frattini` — The Frattini subgroup
- `Mathlib.GroupTheory.IsPerfect` — Perfect groups
- `Mathlib.GroupTheory.IsSubnormal` — Subnormal subgroups
- `Mathlib.GroupTheory.Nilpotent` — Nilpotent groups
- `Mathlib.GroupTheory.Nilpotent.LowerCentralSeries` — Lower Central Series
- `Mathlib.GroupTheory.Solvable` — Solvable Groups

## 4. Group actions

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §5 · 32 modules

- `Mathlib.GroupTheory.ClassEquation` — Class Equation
- `Mathlib.GroupTheory.FixedPointFree` — Fixed-point-free automorphisms
- `Mathlib.GroupTheory.GroupAction.Basic` — Basic properties of group actions
- `Mathlib.GroupTheory.GroupAction.Blocks` — Blocks
- `Mathlib.GroupTheory.GroupAction.CardCommute` — Properties of group actions involving quotient groups
- `Mathlib.GroupTheory.GroupAction.ConjAct` — Conjugation action of a group on itself
- `Mathlib.GroupTheory.GroupAction.Defs` — Definition of `orbit`, `fixedPoints` and `stabilizer`
- `Mathlib.GroupTheory.GroupAction.DomAct.ActionHom` — Action of `Mᵈᵐᵃ` on `α →[N] β` and `A →+[N] B`
- `Mathlib.GroupTheory.GroupAction.DomAct.Basic` — Type tags for right action on the domain of a function
- `Mathlib.GroupTheory.GroupAction.Embedding` — Group actions on embeddings
- `Mathlib.GroupTheory.GroupAction.FixedPoints` — Properties of `fixedPoints` and `fixedBy`
- `Mathlib.GroupTheory.GroupAction.FixingSubgroup` — Fixing submonoid, fixing subgroup of an action
- `Mathlib.GroupTheory.GroupAction.Hom` — Equivariant homomorphisms
- `Mathlib.GroupTheory.GroupAction.IterateAct` — Monoid action by iterates of a map
- `Mathlib.GroupTheory.GroupAction.Iwasawa` — Iwasawa criterion for simplicity
- `Mathlib.GroupTheory.GroupAction.Jordan` — Theorems of Jordan
- `Mathlib.GroupTheory.GroupAction.MultiplePrimitivity` — Multiply preprimitive actions
- `Mathlib.GroupTheory.GroupAction.MultipleTransitivity` — Multiple transitivity
- `Mathlib.GroupTheory.GroupAction.OfQuotient` — MulAction and MulDistribMulAction of quotient group on fixed points
- `Mathlib.GroupTheory.GroupAction.Period` — Period of a group action
- `Mathlib.GroupTheory.GroupAction.Pointwise` — Pointwise actions of equivariant maps
- `Mathlib.GroupTheory.GroupAction.Primitive` — Primitive actions
- `Mathlib.GroupTheory.GroupAction.Quotient` — Properties of group actions involving quotient groups
- `Mathlib.GroupTheory.GroupAction.Ring` — Commutativity and associativity of action of integers on rings
- `Mathlib.GroupTheory.GroupAction.SubMulAction` — Sets invariant to a `MulAction`
- `Mathlib.GroupTheory.GroupAction.SubMulAction.Closure` — Closure and finiteness of `SubMulAction` and `SubAddAction`
- `Mathlib.GroupTheory.GroupAction.SubMulAction.Combination` — Combinations
- `Mathlib.GroupTheory.GroupAction.SubMulAction.OfFixingSubgroup` — SubMulActions on complements of invariant subsets
- `Mathlib.GroupTheory.GroupAction.SubMulAction.OfStabilizer` — The SubMulAction of the stabilizer of a point on the complement of that point
- `Mathlib.GroupTheory.GroupAction.SubMulAction.Pointwise` — Pointwise monoid structures on SubMulAction
- `Mathlib.GroupTheory.GroupAction.Support` — Support of an element under an action
- `Mathlib.GroupTheory.GroupAction.Transitive` — Complements to pretransitive actions

## 5. Sylow theory and p-groups

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §6, no. 6 · 5 modules

- `Mathlib.GroupTheory.PGroup` — p-groups
- `Mathlib.GroupTheory.Schreier` — Schreier's Lemma
- `Mathlib.GroupTheory.SchurZassenhaus` — The Schur-Zassenhaus Theorem
- `Mathlib.GroupTheory.Sylow` — Sylow theorems
- `Mathlib.GroupTheory.Transfer` — The Transfer Homomorphism

## 6. Permutation groups

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §5, no. 7 · 20 modules

- `Mathlib.GroupTheory.Perm.Basic` — Extra lemmas about permutations
- `Mathlib.GroupTheory.Perm.Centralizer` — Centralizer of a permutation and cardinality of conjugacy classes in the symmetric groups
- `Mathlib.GroupTheory.Perm.Closure` — Closure results for permutation groups
- `Mathlib.GroupTheory.Perm.ClosureSwap` — Subgroups generated by transpositions
- `Mathlib.GroupTheory.Perm.ConjAct` — Some lemmas pertaining to the action of `ConjAct (Perm α)` on `Perm α`
- `Mathlib.GroupTheory.Perm.Cycle.Basic` — Cycles of a permutation
- `Mathlib.GroupTheory.Perm.Cycle.Concrete` — Properties of cyclic permutations constructed from lists/cycles
- `Mathlib.GroupTheory.Perm.Cycle.Factors` — Cycle factors of a permutation
- `Mathlib.GroupTheory.Perm.Cycle.PossibleTypes` — Possible cycle types of permutations
- `Mathlib.GroupTheory.Perm.Cycle.Type` — Cycle Types
- `Mathlib.GroupTheory.Perm.DomMulAct` — Subgroup of `Equiv.Perm α` preserving a function
- `Mathlib.GroupTheory.Perm.Fin` — Permutations of `Fin n`
- `Mathlib.GroupTheory.Perm.Finite` — Permutations on `Fintype`s
- `Mathlib.GroupTheory.Perm.List` — Permutations from a list
- `Mathlib.GroupTheory.Perm.MaximalSubgroups` — Maximal subgroups of the symmetric groups
- `Mathlib.GroupTheory.Perm.Option` — Permutations of `Option α`
- `Mathlib.GroupTheory.Perm.Sign` — Sign of a permutation
- `Mathlib.GroupTheory.Perm.Subgroup` — Lemmas about subgroups within the permutations (self-equivalences) of a type `α`
- `Mathlib.GroupTheory.Perm.Support` — support of a permutation
- `Mathlib.GroupTheory.Perm.ViaEmbedding` — `Equiv.Perm.viaEmbedding`, a noncomputable analogue of `Equiv.Perm.viaFintypeEmbedding`.

## 7. Extensions, products and free constructions

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §6–§7 · 23 modules

- `Mathlib.GroupTheory.Coprod.Basic` — Coproduct (free product) of two monoids or groups
- `Mathlib.GroupTheory.CoprodI` — The coproduct (a.k.a. the free product) of groups or monoids
- `Mathlib.GroupTheory.FinitelyPresentedGroup` — Finitely Presented Groups
- `Mathlib.GroupTheory.FreeAbelianGroup` — Free abelian groups
- `Mathlib.GroupTheory.FreeGroup.Basic` — Free groups
- `Mathlib.GroupTheory.FreeGroup.Center` — Center and centralizers of free groups
- `Mathlib.GroupTheory.FreeGroup.CyclicallyReduced` — Cyclically reduced words in free groups
- `Mathlib.GroupTheory.FreeGroup.GeneratorEquiv` — Isomorphisms between free groups imply equivalences of their generators
- `Mathlib.GroupTheory.FreeGroup.IsFreeGroup` — Free groups structures on arbitrary types
- `Mathlib.GroupTheory.FreeGroup.NielsenSchreier` — The Nielsen-Schreier theorem
- `Mathlib.GroupTheory.FreeGroup.Orbit` — Orbits of `FreeGroup.startsWith`
- `Mathlib.GroupTheory.FreeGroup.Reduce` — The maximal reduction of a word in a free group
- `Mathlib.GroupTheory.GroupExtension.Basic` — Basic lemmas about group extensions
- `Mathlib.GroupTheory.GroupExtension.Defs` — Group Extensions
- `Mathlib.GroupTheory.HNNExtension` — HNN Extensions of Groups
- `Mathlib.GroupTheory.NoncommCoprod` — Canonical homomorphism from a pair of monoids
- `Mathlib.GroupTheory.NoncommPiCoprod` — Canonical homomorphism from a finite family of monoids
- `Mathlib.GroupTheory.Presentation` — Group presentations as data
- `Mathlib.GroupTheory.PresentedGroup` — Defining a group given by generators and relations
- `Mathlib.GroupTheory.PushoutI` — Pushouts of Monoids and Groups
- `Mathlib.GroupTheory.RegularWreathProduct` — Regular wreath product
- `Mathlib.GroupTheory.ResiduallyFinite` — Residually Finite Groups
- `Mathlib.GroupTheory.SemidirectProduct` — Semidirect product

## 8. Finite abelian groups

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. VII, §4 · 2 modules

- `Mathlib.GroupTheory.FiniteAbelian.Basic` — Structure of finite(ly generated) abelian groups
- `Mathlib.GroupTheory.FiniteAbelian.Duality` — Duality for finite abelian groups

## 9. Coxeter groups

*Source:* Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07), chap. IV · 4 modules

- `Mathlib.GroupTheory.Coxeter.Basic` — Coxeter groups and Coxeter systems
- `Mathlib.GroupTheory.Coxeter.Inversion` — Reflections, inversions, and inversion sequences
- `Mathlib.GroupTheory.Coxeter.Length` — The length function, reduced words, and descents
- `Mathlib.GroupTheory.Coxeter.Matrix` — Coxeter matrices

## 10. Specific groups

*Source:* best practice (definitions before use; one subject per chapter) · 13 modules

- `Mathlib.GroupTheory.SpecificGroups.Alternating` — Alternating Groups
- `Mathlib.GroupTheory.SpecificGroups.Alternating.Centralizer` — Centralizer of an element in the alternating group
- `Mathlib.GroupTheory.SpecificGroups.Alternating.KleinFour` — The Klein Four subgroup of an alternating group on 4 letters
- `Mathlib.GroupTheory.SpecificGroups.Alternating.MaximalSubgroups` — Maximal subgroups of the alternating group
- `Mathlib.GroupTheory.SpecificGroups.Alternating.Simple` — The alternating group is simple
- `Mathlib.GroupTheory.SpecificGroups.Cyclic` — Further properties of cyclic groups
- `Mathlib.GroupTheory.SpecificGroups.Cyclic.Basic` — Cyclic groups
- `Mathlib.GroupTheory.SpecificGroups.Cyclic.Subgroup` — Subgroups of cyclic groups
- `Mathlib.GroupTheory.SpecificGroups.Dihedral` — Dihedral Groups
- `Mathlib.GroupTheory.SpecificGroups.KleinFour` — Klein Four Group
- `Mathlib.GroupTheory.SpecificGroups.Quaternion` — Quaternion Groups
- `Mathlib.GroupTheory.SpecificGroups.VirtuallyCyclic` — Virtually cyclic groups
- `Mathlib.GroupTheory.SpecificGroups.ZGroup` — Z-Groups

## 11. Localisation of monoids

*Source:* Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. II, §1 · 15 modules

- `Mathlib.GroupTheory.MonoidLocalization.Away` — Localizing commutative monoids away from an element
- `Mathlib.GroupTheory.MonoidLocalization.Basic` — Localizations of commutative monoids
- `Mathlib.GroupTheory.MonoidLocalization.Cardinality` — Cardinality of localizations of commutative monoids
- `Mathlib.GroupTheory.MonoidLocalization.DivPairs` — Submonoid of pairs with quotient in a submonoid
- `Mathlib.GroupTheory.MonoidLocalization.Divisibility` — Divisibility in localizations of commutative monoids
- `Mathlib.GroupTheory.MonoidLocalization.Finite` — Localization of a finitely generated submonoid
- `Mathlib.GroupTheory.MonoidLocalization.GrothendieckGroup` — Grothendieck group
- `Mathlib.GroupTheory.MonoidLocalization.Lemmas` — Lemmas about localizations of commutative monoids
- `Mathlib.GroupTheory.MonoidLocalization.Maps` — Mapping properties of monoid localizations
- `Mathlib.GroupTheory.MonoidLocalization.MonoidWithZero` — Localizations of commutative monoids with zeroes
- `Mathlib.GroupTheory.MonoidLocalization.Order` — Ordered structures on localizations of commutative monoids
- `Mathlib.GroupTheory.MonoidLocalization.UniqueFactorization` — Localization preserves unique factorization
- `Mathlib.GroupTheory.OreLocalization.Basic` — Localization over left Ore sets.
- `Mathlib.GroupTheory.OreLocalization.Cardinality` — Cardinality of Ore localizations
- `Mathlib.GroupTheory.OreLocalization.OreSet` — (Left) Ore sets

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.

