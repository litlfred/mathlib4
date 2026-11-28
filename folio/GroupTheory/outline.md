# Group Theory — narrative outline

> Linearised from the import graph of `Mathlib/GroupTheory` at revision `c3e54ab` by `lean-library-ingest`. 174 modules, 5758 declarations (1084 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Subsemigroup

### 1.1 Centers of semigroups, as subsemigroups.

*Source:* `Mathlib.GroupTheory.Subsemigroup.Center` (82 lines; 3 definitions/instances, 2 results; Eric Wieser, Jireh Loreaux) · *cites* [cabreragarciarodriguezpalacios2014]

- 1.1.1 `Set.center` as a `Subsemigroup`.

### 1.2 Centralizers in semigroups, as subsemigroups.

*Source:* `Mathlib.GroupTheory.Subsemigroup.Centralizer` (100 lines; 3 definitions/instances, 8 results; Thomas Browning, Jireh Loreaux)

### 1.3 Lemmas about subsemigroups

*Source:* `Mathlib.GroupTheory.Subsemigroup.Lemmas` (31 lines; 0 definitions/instances, 1 results; Snir Broshi)

## 2. Finite monoids are Dedekind-finite

### 2.1 Finite monoids are Dedekind-finite

*Source:* `Mathlib.GroupTheory.DedekindFinite` (24 lines; 1 definitions/instances, 0 results; Junyan Xu)

## 3. Canonical homomorphism from a pair of monoids

### 3.1 Canonical homomorphism from a pair of monoids

*Source:* `Mathlib.GroupTheory.NoncommCoprod` (158 lines; 2 definitions/instances, 10 results; Antoine Chambert-Loir)

## 4. Submonoid

### 4.1 Centers of monoids

*Source:* `Mathlib.GroupTheory.Submonoid.Center` (208 lines; 13 definitions/instances, 12 results; Eric Wieser)

### 4.2 Centralizers of magmas and monoids

*Source:* `Mathlib.GroupTheory.Submonoid.Centralizer` (116 lines; 3 definitions/instances, 11 results; Thomas Browning)

### 4.3 Submonoid of inverses

*Source:* `Mathlib.GroupTheory.Submonoid.Inverses` (220 lines; 6 definitions/instances, 18 results; Andrew Yang)

## 5. Subgroup

### 5.1 Saturated subgroups

*Source:* `Mathlib.GroupTheory.Subgroup.Saturated` (59 lines; 1 definitions/instances, 3 results; Johan Commelin)

### 5.2 Centers of subgroups

*Source:* `Mathlib.GroupTheory.Subgroup.Center` (182 lines; 8 definitions/instances, 16 results; Kexing Ying)

### 5.3 Centralizers of subgroups

*Source:* `Mathlib.GroupTheory.Subgroup.Centralizer` (204 lines; 7 definitions/instances, 23 results; Kexing Ying)

### 5.4 Simple groups

*Source:* `Mathlib.GroupTheory.Subgroup.Simple` (105 lines; 3 definitions/instances, 6 results; Aaron Anderson)

## 6. Archimedean groups

### 6.1 Archimedean groups

*Source:* `Mathlib.GroupTheory.Archimedean` (101 lines; 0 definitions/instances, 2 results; Heather Macbeth, Patrick Massot)

## 7. Congruence

### 7.1 Congruence relations

*Source:* `Mathlib.GroupTheory.Congruence.Defs` (756 lines; 37 definitions/instances, 55 results; Amelia Livingston)

### 7.2 Congruences on the opposite of a group

*Source:* `Mathlib.GroupTheory.Congruence.Opposite` (63 lines; 3 definitions/instances, 0 results; Amelia Livingston)

### 7.3 Congruence relations and homomorphisms

*Source:* `Mathlib.GroupTheory.Congruence.Hom` (314 lines; 9 definitions/instances, 21 results; Amelia Livingston)

### 7.4 Congruence relations

*Source:* `Mathlib.GroupTheory.Congruence.Basic` (318 lines; 18 definitions/instances, 15 results; Amelia Livingston)

### 7.5 Helpers for working with star operators on quotients.

*Source:* `Mathlib.GroupTheory.Congruence.Star` (57 lines; 0 definitions/instances, 4 results; Eric Wieser)

### 7.6 Interactions between `∑, ∏` and `(Add)Con`

*Source:* `Mathlib.GroupTheory.Congruence.BigOperators` (127 lines; 0 definitions/instances, 12 results; Amelia Livingston)

## 8. Coproduct (free product) of two monoids or groups

### 8.1 Coproduct (free product) of two monoids or groups

*Source:* `Mathlib.GroupTheory.Coprod.Basic` (716 lines; 24 definitions/instances, 95 results; Yury Kudryashov)

- 8.1.1 Types
- 8.1.2 Instances
- 8.1.3 Monoid homomorphisms
- 8.1.4 Monoid isomorphisms

## 9. Class Equation

### 9.1 Class Equation

*Source:* `Mathlib.GroupTheory.ClassEquation` (85 lines; 0 definitions/instances, 4 results; Johan Commelin, Eric Rodriguez)

## 10. Ore Localization

### 10.1 (Left) Ore sets

*Source:* `Mathlib.GroupTheory.OreLocalization.OreSet` (139 lines; 7 definitions/instances, 4 results; Jakob von Raumer, Kevin Klinge)

### 10.2 Localization over left Ore sets.

*Source:* `Mathlib.GroupTheory.OreLocalization.Basic` (660 lines; 30 definitions/instances, 42 results; Jakob von Raumer, Kevin Klinge, Andrew Yang) · *cites* [skoda2006]

- 10.2.1 Implementation detail

### 10.3 Cardinality of Ore localizations

*Source:* `Mathlib.GroupTheory.OreLocalization.Cardinality` (108 lines; 0 definitions/instances, 6 results; Jz Pan)

## 11. Eckmann-Hilton argument

### 11.1 Eckmann-Hilton argument

*Source:* `Mathlib.GroupTheory.EckmannHilton` (105 lines; 3 definitions/instances, 5 results; Johan Commelin, Kenny Lau, Robert Y. Lewis)

## 12. Divisible Hull of an abelian group

### 12.1 Divisible Hull of an abelian group

*Source:* `Mathlib.GroupTheory.DivisibleHull` (436 lines; 19 definitions/instances, 29 results; Weiyi Wang)

## 13. Minimum order of an element

### 13.1 Minimum order of an element

*Source:* `Mathlib.GroupTheory.Order.Min` (111 lines; 1 definitions/instances, 8 results; Yaël Dillies)

## 14. Finite Abelian

### 14.1 Structure of finite(ly generated) abelian groups

*Source:* `Mathlib.GroupTheory.FiniteAbelian.Basic` (251 lines; 4 definitions/instances, 12 results; Pierre-Alexandre Bazin)

### 14.2 Duality for finite abelian groups

*Source:* `Mathlib.GroupTheory.FiniteAbelian.Duality` (215 lines; 2 definitions/instances, 13 results; Michael Stoll)

## 15. Coset

### 15.1 Cosets

*Source:* `Mathlib.GroupTheory.Coset.Defs` (296 lines; 11 definitions/instances, 23 results; Mitchell Rowett, Kim Morrison)

### 15.2 Cosets

*Source:* `Mathlib.GroupTheory.Coset.Basic` (568 lines; 18 definitions/instances, 45 results; Mitchell Rowett, Kim Morrison)

### 15.3 Lagrange's theorem: the order of a subgroup divides the order of the group.

*Source:* `Mathlib.GroupTheory.Coset.Card` (103 lines; 4 definitions/instances, 8 results; Mitchell Rowett, Kim Morrison)

## 16. Double cosets

### 16.1 Double cosets

*Source:* `Mathlib.GroupTheory.DoubleCoset` (289 lines; 6 definitions/instances, 28 results; Chris Birkbeck)

## 17. Quotient Group

### 17.1 Quotients of groups by normal subgroups

*Source:* `Mathlib.GroupTheory.QuotientGroup.Defs` (443 lines; 11 definitions/instances, 54 results; Kevin Buzzard, Patrick Massot)

### 17.2 Congruence modulo multiples and congruence modulo `AddSubgroup.zmultiples _`

*Source:* `Mathlib.GroupTheory.QuotientGroup.ModEq` (39 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 17.3 Quotients of groups by normal subgroups

*Source:* `Mathlib.GroupTheory.QuotientGroup.Basic` (508 lines; 21 definitions/instances, 30 results; Kevin Buzzard, Patrick Massot)

### 17.4 Simplicity of quotient groups

*Source:* `Mathlib.GroupTheory.QuotientGroup.Simple` (47 lines; 0 definitions/instances, 2 results; Xavier Roblot)

### 17.5 Units modulo `n`-th powers

*Source:* `Mathlib.GroupTheory.QuotientGroup.UnitsModPow` (168 lines; 4 definitions/instances, 16 results; Michael Stoll)

### 17.6 Deducing finiteness of a group.

*Source:* `Mathlib.GroupTheory.QuotientGroup.Finite` (68 lines; 4 definitions/instances, 2 results; Kevin Buzzard, Patrick Massot)

## 18. Goursat's lemma for subgroups

### 18.1 Goursat's lemma for subgroups

*Source:* `Mathlib.GroupTheory.Goursat` (180 lines; 2 definitions/instances, 8 results; Yaël Dillies)

## 19. Subnormal subgroups

### 19.1 Subnormal subgroups

*Source:* `Mathlib.GroupTheory.IsSubnormal` (297 lines; 2 definitions/instances, 17 results; Inna Capdeboscq, Damiano Testa)

## 20. Divisible Group and rootable group

### 20.1 Divisible Group and rootable group

*Source:* `Mathlib.GroupTheory.Divisible` (268 lines; 12 definitions/instances, 2 results; Jujian Zhang)

## 21. Abelianization

### 21.1 The abelianization of a group

*Source:* `Mathlib.GroupTheory.Abelianization.Defs` (367 lines; 12 definitions/instances, 29 results; Kenny Lau, Michael Howes, Antoine Chambert-Loir, Osman Safa)

### 21.2 The abelianization of a finite group is finite

*Source:* `Mathlib.GroupTheory.Abelianization.Finite` (27 lines; 2 definitions/instances, 0 results; Kenny Lau, Michael Howes, Antoine Chambert-Loir)

## 22. Solvable Groups

### 22.1 Solvable Groups

*Source:* `Mathlib.GroupTheory.Solvable` (373 lines; 10 definitions/instances, 24 results; Jordan Brown, Thomas Browning, Patrick Lutz)

## 23. The coproduct (a.k.a. the free product) of groups or monoids

### 23.1 The coproduct (a.k.a. the free product) of groups or monoids

*Source:* `Mathlib.GroupTheory.CoprodI` (1059 lines; 35 definitions/instances, 68 results; David Wärn, Joachim Breitner) · *cites* [MR25465]

- 23.1.1 Remarks

## 24. Finitely generated monoids and groups

### 24.1 Finitely generated monoids and groups

*Source:* `Mathlib.GroupTheory.Finiteness` (898 lines; 34 definitions/instances, 89 results; Riccardo Brasca)

- 24.1.1 Monoids and submonoids
- 24.1.2 Groups and subgroups

## 25. Group generators as data

### 25.1 Group generators as data

*Source:* `Mathlib.GroupTheory.Generators` (169 lines; 7 definitions/instances, 10 results; Hang Lu Su) · *cites* [HoltReesRover2017]

## 26. Rank of a group

### 26.1 Rank of a group

*Source:* `Mathlib.GroupTheory.Rank` (117 lines; 1 definitions/instances, 12 results; Thomas Browning)

## 27. Monoid Localization

### 27.1 Localizations of commutative monoids

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Basic` (929 lines; 30 definitions/instances, 87 results; Amelia Livingston)

### 27.2 Divisibility in localizations of commutative monoids

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Divisibility` (44 lines; 0 definitions/instances, 2 results; Junyan Xu)

### 27.3 Mapping properties of monoid localizations

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Maps` (659 lines; 7 definitions/instances, 66 results; Amelia Livingston)

### 27.4 Ordered structures on localizations of commutative monoids

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Order` (125 lines; 8 definitions/instances, 2 results; Amelia Livingston)

### 27.5 Localizing commutative monoids away from an element

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Away` (181 lines; 11 definitions/instances, 5 results; Amelia Livingston)

### 27.6 Submonoid of pairs with quotient in a submonoid

*Source:* `Mathlib.GroupTheory.MonoidLocalization.DivPairs` (47 lines; 1 definitions/instances, 2 results; Yaël Dillies, Michał Mrugała)

### 27.7 Grothendieck group

*Source:* `Mathlib.GroupTheory.MonoidLocalization.GrothendieckGroup` (93 lines; 5 definitions/instances, 4 results; Alex J. Best, Yaël Dillies)

### 27.8 Lemmas about localizations of commutative monoids

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Lemmas` (53 lines; 0 definitions/instances, 2 results; Junyan Xu)

### 27.9 Localizations of commutative monoids with zeroes

*Source:* `Mathlib.GroupTheory.MonoidLocalization.MonoidWithZero` (152 lines; 3 definitions/instances, 17 results; Amelia Livingston)

### 27.10 Localization preserves unique factorization

*Source:* `Mathlib.GroupTheory.MonoidLocalization.UniqueFactorization` (85 lines; 1 definitions/instances, 4 results; Yongle Hu, Junyan Xu)

### 27.11 Cardinality of localizations of commutative monoids

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Cardinality` (35 lines; 0 definitions/instances, 1 results; Jz Pan)

### 27.12 Localization of a finitely generated submonoid

*Source:* `Mathlib.GroupTheory.MonoidLocalization.Finite` (46 lines; 1 definitions/instances, 1 results; Yaël Dillies, Patrick Luo)

## 28. Free abelian groups

### 28.1 Free abelian groups

*Source:* `Mathlib.GroupTheory.FreeAbelianGroup` (826 lines; 20 definitions/instances, 52 results; Kenny Lau)

## 29. Defining a group given by generators and relations

### 29.1 Defining a group given by generators and relations

*Source:* `Mathlib.GroupTheory.PresentedGroup` (255 lines; 10 definitions/instances, 18 results; Michael Howes, Newell Jensen, Osman Safa)

## 30. Coxeter

### 30.1 Coxeter matrices

*Source:* `Mathlib.GroupTheory.Coxeter.Matrix` (285 lines; 14 definitions/instances, 2 results; Newell Jensen, Mitchell Lee) · *cites* [bourbaki1968]

### 30.2 Coxeter groups and Coxeter systems

*Source:* `Mathlib.GroupTheory.Coxeter.Basic` (516 lines; 18 definitions/instances, 42 results; Newell Jensen, Mitchell Lee, Óscar Álvarez) · *cites* [bourbaki1968]

- 30.2.1 Coxeter groups
- 30.2.2 Coxeter systems
- 30.2.3 Simple reflections
- 30.2.4 Induction principles for Coxeter systems
- 30.2.5 Homomorphisms from a Coxeter group
- 30.2.6 Words

### 30.3 The length function, reduced words, and descents

*Source:* `Mathlib.GroupTheory.Coxeter.Length` (325 lines; 5 definitions/instances, 38 results; Mitchell Lee) · *cites* [bjorner2005]

- 30.3.1 Length
- 30.3.2 Reduced words
- 30.3.3 Descents

### 30.4 Reflections, inversions, and inversion sequences

*Source:* `Mathlib.GroupTheory.Coxeter.Inversion` (481 lines; 5 definitions/instances, 49 results; Mitchell Lee, Óscar Álvarez) · *cites* [bjorner2005]

## 31. Index of a Subgroup

### 31.1 Index of a Subgroup

*Source:* `Mathlib.GroupTheory.Index` (1010 lines; 20 definitions/instances, 139 results; Thomas Browning)

## 32. Commensurability for subgroups

### 32.1 Commensurability for subgroups

*Source:* `Mathlib.GroupTheory.Commensurable` (172 lines; 4 definitions/instances, 21 results; Chris Birkbeck)

## 33. Complements

### 33.1 Complements

*Source:* `Mathlib.GroupTheory.Complement` (725 lines; 13 definitions/instances, 91 results; Thomas Browning)

## 34. Finite-index normal subgroups

### 34.1 Finite-index normal subgroups

*Source:* `Mathlib.GroupTheory.FiniteIndexNormalSubgroup` (163 lines; 16 definitions/instances, 7 results; Adam Topaz)

## 35. Residually Finite Groups

### 35.1 Residually Finite Groups

*Source:* `Mathlib.GroupTheory.ResiduallyFinite` (123 lines; 5 definitions/instances, 9 results; Thomas Browning)

## 36. Semidirect product

### 36.1 Semidirect product

*Source:* `Mathlib.GroupTheory.SemidirectProduct` (320 lines; 17 definitions/instances, 40 results; Chris Hughes)

- 36.1.1 Key definitions

## 37. Group Extension

### 37.1 Group Extensions

*Source:* `Mathlib.GroupTheory.GroupExtension.Defs` (346 lines; 22 definitions/instances, 17 results; Yudai Yamazaki)

### 37.2 Basic lemmas about group extensions

*Source:* `Mathlib.GroupTheory.GroupExtension.Basic` (231 lines; 10 definitions/instances, 12 results; Yudai Yamazaki)

## 38. HNN Extensions of Groups

### 38.1 HNN Extensions of Groups

*Source:* `Mathlib.GroupTheory.HNNExtension` (694 lines; 29 definitions/instances, 42 results; Chris Hughes)

## 39. Commutator

### 39.1 Commutators of Subgroups

*Source:* `Mathlib.GroupTheory.Commutator.Basic` (582 lines; 10 definitions/instances, 79 results; Jordan Brown, Thomas Browning, Patrick Lutz)

### 39.2 Commutators of finite direct products

*Source:* `Mathlib.GroupTheory.Commutator.Finite` (112 lines; 5 definitions/instances, 6 results; Jordan Brown, Thomas Browning, Patrick Lutz)

## 40. Pushouts of Monoids and Groups

### 40.1 Pushouts of Monoids and Groups

*Source:* `Mathlib.GroupTheory.PushoutI` (689 lines; 30 definitions/instances, 32 results; Chris Hughes)

## 41. Order of an element

### 41.1 Order of an element

*Source:* `Mathlib.GroupTheory.OrderOfElement` (1499 lines; 14 definitions/instances, 193 results; Johannes Hölzl, Julian Kuelshammer)

## 42. Canonical homomorphism from a finite family of monoids

### 42.1 Canonical homomorphism from a finite family of monoids

*Source:* `Mathlib.GroupTheory.NoncommPiCoprod` (358 lines; 3 definitions/instances, 15 results; Joachim Breitner)

## 43. Exponent of a group

### 43.1 Exponent of a group

*Source:* `Mathlib.GroupTheory.Exponent` (709 lines; 4 definitions/instances, 62 results; Julian Kuelshammer)

- 43.1.1 Properties of monoids with exponent two

## 44. Lemma of B. H. Neumann on coverings of a group by cosets.

### 44.1 Lemma of B. H. Neumann on coverings of a group by cosets.

*Source:* `Mathlib.GroupTheory.CosetCover` (410 lines; 0 definitions/instances, 16 results; Antoine Chambert-Loir, Richard Copley) · *cites* [Neumann-1954]

## 45. Subgroups of small index are normal

### 45.1 Subgroups of small index are normal

*Source:* `Mathlib.GroupTheory.IndexNormal` (107 lines; 0 definitions/instances, 7 results; Antoine Chambert-Loir)

## 46. Lemmas about index and multiplication-by-n

### 46.1 Lemmas about index and multiplication-by-n

*Source:* `Mathlib.GroupTheory.IndexNSmul` (99 lines; 0 definitions/instances, 6 results; Michael Stoll)

## 47. Fixed-point-free automorphisms

### 47.1 Fixed-point-free automorphisms

*Source:* `Mathlib.GroupTheory.FixedPointFree` (106 lines; 3 definitions/instances, 10 results; Thomas Browning)

## 48. Archimedean groups are either discrete or densely ordered

### 48.1 Archimedean groups are either discrete or densely ordered

*Source:* `Mathlib.GroupTheory.ArchimedeanDensely` (576 lines; 14 definitions/instances, 32 results; Yakov Pechersky)

## 49. Commuting Probability

### 49.1 Commuting Probability

*Source:* `Mathlib.GroupTheory.CommutingProbability` (215 lines; 3 definitions/instances, 21 results; Thomas Browning)

## 50. p-groups

### 50.1 p-groups

*Source:* `Mathlib.GroupTheory.PGroup` (588 lines; 4 definitions/instances, 64 results; Chris Hughes, Thomas Browning, Snir Broshi)

## 51. Sylow theorems

### 51.1 Sylow theorems

*Source:* `Mathlib.GroupTheory.Sylow` (945 lines; 26 definitions/instances, 80 results; Chris Hughes, Thomas Browning)

## 52. Torsion groups

### 52.1 Torsion groups

*Source:* `Mathlib.GroupTheory.Torsion` (556 lines; 11 definitions/instances, 41 results; Julian Berman)

- 52.1.1 Implementation

## 53. The Transfer Homomorphism

### 53.1 The Transfer Homomorphism

*Source:* `Mathlib.GroupTheory.Transfer` (358 lines; 7 definitions/instances, 24 results; Thomas Browning)

## 54. The Schur-Zassenhaus Theorem

### 54.1 The Schur-Zassenhaus Theorem

*Source:* `Mathlib.GroupTheory.SchurZassenhaus` (302 lines; 3 definitions/instances, 17 results; Thomas Browning)

- 54.1.1 Proof of the Schur-Zassenhaus theorem

## 55. Focal Subgroup Theorem

### 55.1 Focal Subgroup Theorem

*Source:* `Mathlib.GroupTheory.Focal` (227 lines; 7 definitions/instances, 15 results; Boyang Hu) · *cites* [Gorenstein1968]

## 56. Descent Theorem

### 56.1 Descent Theorem

*Source:* `Mathlib.GroupTheory.Descent` (217 lines; 0 definitions/instances, 6 results; Michael Stoll)

## 57. Schreier's Lemma

### 57.1 Schreier's Lemma

*Source:* `Mathlib.GroupTheory.Schreier` (244 lines; 3 definitions/instances, 10 results; Thomas Browning)

## 58. Finitely Presented Groups

### 58.1 Finitely Presented Groups

*Source:* `Mathlib.GroupTheory.FinitelyPresentedGroup` (176 lines; 9 definitions/instances, 8 results; Riccardo Brasca, Fabrizio Barroero, Stefano Francaviglia,)

## 59. Regular wreath product

### 59.1 Regular wreath product

*Source:* `Mathlib.GroupTheory.RegularWreathProduct` (262 lines; 20 definitions/instances, 19 results; Francisco Silva)

## 60. Nilpotent

### 60.1 Lower Central Series

*Source:* `Mathlib.GroupTheory.Nilpotent.LowerCentralSeries` (257 lines; 5 definitions/instances, 23 results; Kevin Buzzard, Ines Wright, Joachim Breitner)

### 60.2 Nilpotent groups

*Source:* `Mathlib.GroupTheory.Nilpotent` (1166 lines; 23 definitions/instances, 73 results; Kevin Buzzard, Ines Wright, Joachim Breitner)

- 60.2.1 Warning

## 61. Group presentations as data

### 61.1 Group presentations as data

*Source:* `Mathlib.GroupTheory.Presentation` (110 lines; 3 definitions/instances, 6 results; Hang Lu Su, Valerio Proietti) · *cites* [HoltReesRover2017]

## 62. Perfect groups

### 62.1 Perfect groups

*Source:* `Mathlib.GroupTheory.IsPerfect` (174 lines; 5 definitions/instances, 17 results; Inna Capdeboscq, Damiano Testa)

## 63. The Frattini subgroup

### 63.1 The Frattini subgroup

*Source:* `Mathlib.GroupTheory.Frattini` (74 lines; 2 definitions/instances, 4 results; Colva Roney-Dougal, Inna Capdeboscq, Susanna Fishel, Kim Morrison)

## 64. Perm

### 64.1 `Equiv.Perm.viaEmbedding`, a noncomputable analogue of `Equiv.Perm.viaFintypeEmbedding`.

*Source:* `Mathlib.GroupTheory.Perm.ViaEmbedding` (58 lines; 2 definitions/instances, 4 results; Leonardo de Moura, Mario Carneiro)

### 64.2 support of a permutation

*Source:* `Mathlib.GroupTheory.Perm.Support` (599 lines; 3 definitions/instances, 82 results; Chris Hughes, Aaron Anderson, Yakov Pechersky)

- 64.2.1 Fixed points

### 64.3 Permutations from a list

*Source:* `Mathlib.GroupTheory.Perm.List` (380 lines; 1 definitions/instances, 38 results; Yakov Pechersky)

### 64.4 Subgroup of `Equiv.Perm α` preserving a function

*Source:* `Mathlib.GroupTheory.Perm.DomMulAct` (149 lines; 3 definitions/instances, 7 results; Junyan Xu, Antoine Chambert-Loir)

### 64.5 Lemmas about subgroups within the permutations (self-equivalences) of a type `α`

*Source:* `Mathlib.GroupTheory.Perm.Subgroup` (79 lines; 4 definitions/instances, 3 results; Eric Wieser)

### 64.6 Sign of a permutation

*Source:* `Mathlib.GroupTheory.Perm.Sign` (630 lines; 12 definitions/instances, 52 results; Chris Hughes)

### 64.7 Permutations of `Option α`

*Source:* `Mathlib.GroupTheory.Perm.Option` (85 lines; 1 definitions/instances, 7 results; Eric Wieser)

### 64.8 Extra lemmas about permutations

*Source:* `Mathlib.GroupTheory.Perm.Basic` (72 lines; 0 definitions/instances, 7 results; Leonardo de Moura, Mario Carneiro)

### 64.9 Subgroups generated by transpositions

*Source:* `Mathlib.GroupTheory.Perm.ClosureSwap` (159 lines; 0 definitions/instances, 11 results; Thomas Browning, Junyan Xu)

### 64.10 Permutations on `Fintype`s

*Source:* `Mathlib.GroupTheory.Perm.Finite` (298 lines; 1 definitions/instances, 21 results; Chris Hughes)

### 64.11 Cycles of a permutation

*Source:* `Mathlib.GroupTheory.Perm.Cycle.Basic` (1092 lines; 9 definitions/instances, 111 results; Chris Hughes, Yaël Dillies)

- 64.11.1 Notes
- 64.11.2 `SameCycle`
- 64.11.3 `IsCycle`
- 64.11.4 `IsCycleOn`

### 64.12 Closure results for permutation groups

*Source:* `Mathlib.GroupTheory.Perm.Closure` (128 lines; 0 definitions/instances, 4 results; Chris Hughes, Yaël Dillies)

### 64.13 Cycle factors of a permutation

*Source:* `Mathlib.GroupTheory.Perm.Cycle.Factors` (894 lines; 6 definitions/instances, 81 results; Chris Hughes, Yaël Dillies)

- 64.13.1 `cycleOf`
- 64.13.2 `cycleFactors`

### 64.14 Some lemmas pertaining to the action of `ConjAct (Perm α)` on `Perm α`

*Source:* `Mathlib.GroupTheory.Perm.ConjAct` (72 lines; 0 definitions/instances, 6 results; Antoine Chambert-Loir)

### 64.15 Cycle Types

*Source:* `Mathlib.GroupTheory.Perm.Cycle.Type` (793 lines; 10 definitions/instances, 79 results; Thomas Browning)

- 64.15.1 3-cycles

### 64.16 Properties of cyclic permutations constructed from lists/cycles

*Source:* `Mathlib.GroupTheory.Perm.Cycle.Concrete` (532 lines; 6 definitions/instances, 42 results; Yakov Pechersky)

### 64.17 Possible cycle types of permutations

*Source:* `Mathlib.GroupTheory.Perm.Cycle.PossibleTypes` (120 lines; 0 definitions/instances, 2 results; Antoine Chambert-Loir)

### 64.18 Centralizer of a permutation and cardinality of conjugacy classes in the symmetric groups

*Source:* `Mathlib.GroupTheory.Perm.Centralizer` (727 lines; 9 definitions/instances, 44 results; Antoine Chambert-Loir)

### 64.19 Permutations of `Fin n`

*Source:* `Mathlib.GroupTheory.Perm.Fin` (624 lines; 5 definitions/instances, 72 results; Eric Wieser, Yi Yuan)

- 64.19.1 `cycleRange` section
- 64.19.2 The permutation `cycleIcc`

### 64.20 Maximal subgroups of the symmetric groups

*Source:* `Mathlib.GroupTheory.Perm.MaximalSubgroups` (406 lines; 1 definitions/instances, 16 results; Antoine Chambert-Loir) · *cites* [LiebeckPraegerSaxl-1987]

## 65. Group Action

### 65.1 Commutativity and associativity of action of integers on rings

*Source:* `Mathlib.GroupTheory.GroupAction.Ring` (49 lines; 3 definitions/instances, 0 results; Eric Wieser)

### 65.2 Equivariant homomorphisms

*Source:* `Mathlib.GroupTheory.GroupAction.Hom` (1061 lines; 66 definitions/instances, 66 results; Kenny Lau, Antoine Chambert-Loir)

### 65.3 Support of an element under an action

*Source:* `Mathlib.GroupTheory.GroupAction.Support` (68 lines; 1 definitions/instances, 3 results; Yaël Dillies)

### 65.4 Type tags for right action on the domain of a function

*Source:* `Mathlib.GroupTheory.GroupAction.DomAct.Basic` (269 lines; 24 definitions/instances, 16 results; Yury Kudryashov)

- 65.4.1 Motivation
- 65.4.2 Action on bundled homomorphisms
- 65.4.3 Left action vs right action
- 65.4.4 Copy instances from `Mᵐᵒᵖ`

### 65.5 Pointwise actions of equivariant maps

*Source:* `Mathlib.GroupTheory.GroupAction.Pointwise` (155 lines; 0 definitions/instances, 13 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 65.6 Action of `Mᵈᵐᵃ` on `α →[N] β` and `A →+[N] B`

*Source:* `Mathlib.GroupTheory.GroupAction.DomAct.ActionHom` (92 lines; 6 definitions/instances, 4 results; Yury Kudryashov)

### 65.7 Definition of `orbit`, `fixedPoints` and `stabilizer`

*Source:* `Mathlib.GroupTheory.GroupAction.Defs` (562 lines; 18 definitions/instances, 55 results; Chris Hughes)

### 65.8 Complements to pretransitive actions

*Source:* `Mathlib.GroupTheory.GroupAction.Transitive` (89 lines; 0 definitions/instances, 4 results; Antoine Chambert-Loir)

### 65.9 Sets invariant to a `MulAction`

*Source:* `Mathlib.GroupTheory.GroupAction.SubMulAction` (616 lines; 44 definitions/instances, 49 results; Eric Wieser)

### 65.10 Pointwise monoid structures on SubMulAction

*Source:* `Mathlib.GroupTheory.GroupAction.SubMulAction.Pointwise` (124 lines; 5 definitions/instances, 7 results; Eric Wieser)

### 65.11 Conjugation action of a group on itself

*Source:* `Mathlib.GroupTheory.GroupAction.ConjAct` (303 lines; 21 definitions/instances, 30 results; Chris Hughes)

### 65.12 Closure and finiteness of `SubMulAction` and `SubAddAction`

*Source:* `Mathlib.GroupTheory.GroupAction.SubMulAction.Closure` (57 lines; 2 definitions/instances, 6 results; Dexin Zhang)

### 65.13 Basic properties of group actions

*Source:* `Mathlib.GroupTheory.GroupAction.Basic` (398 lines; 5 definitions/instances, 36 results; Chris Hughes)

### 65.14 MulAction and MulDistribMulAction of quotient group on fixed points

*Source:* `Mathlib.GroupTheory.GroupAction.OfQuotient` (68 lines; 3 definitions/instances, 2 results; Bryan Wang)

### 65.15 Group actions on embeddings

*Source:* `Mathlib.GroupTheory.GroupAction.Embedding` (84 lines; 6 definitions/instances, 5 results; Eric Wieser)

### 65.16 Monoid action by iterates of a map

*Source:* `Mathlib.GroupTheory.GroupAction.IterateAct` (67 lines; 5 definitions/instances, 1 results; Yury Kudryashov)

### 65.17 The SubMulAction of the stabilizer of a point on the complement of that point

*Source:* `Mathlib.GroupTheory.GroupAction.SubMulAction.OfStabilizer` (250 lines; 5 definitions/instances, 21 results; Antoine Chambert-Loir)

### 65.18 Properties of `fixedPoints` and `fixedBy`

*Source:* `Mathlib.GroupTheory.GroupAction.FixedPoints` (300 lines; 0 definitions/instances, 25 results; Emilie Burgun)

- 65.18.1 Pointwise group action and `fixedBy (Set α) g`
- 65.18.2 `fixedBy` sets of the pointwise group action
- 65.18.3 Pointwise image of the `fixedBy` set by a commuting group element

### 65.19 Fixing submonoid, fixing subgroup of an action

*Source:* `Mathlib.GroupTheory.GroupAction.FixingSubgroup` (184 lines; 2 definitions/instances, 20 results; Antoine Chambert-Loir)

### 65.20 Properties of group actions involving quotient groups

*Source:* `Mathlib.GroupTheory.GroupAction.Quotient` (472 lines; 23 definitions/instances, 20 results; Chris Hughes, Thomas Browning)

### 65.21 Properties of group actions involving quotient groups

*Source:* `Mathlib.GroupTheory.GroupAction.CardCommute` (96 lines; 1 definitions/instances, 3 results; Chris Hughes, Thomas Browning)

### 65.22 Blocks

*Source:* `Mathlib.GroupTheory.GroupAction.Blocks` (756 lines; 9 definitions/instances, 60 results; Antoine Chambert-Loir) · *cites* [Wielandt-1964]

- 65.22.1 Results for actions on finite sets

### 65.23 Primitive actions

*Source:* `Mathlib.GroupTheory.GroupAction.Primitive` (404 lines; 5 definitions/instances, 14 results; Antoine Chambert-Loir)

- 65.23.1 Relation with stabilizers
- 65.23.2 Relation with normal subgroups
- 65.23.3 Particular results for actions on finite types

### 65.24 Iwasawa criterion for simplicity

*Source:* `Mathlib.GroupTheory.GroupAction.Iwasawa` (98 lines; 1 definitions/instances, 2 results; Antoine Chambert-Loir)

### 65.25 SubMulActions on complements of invariant subsets

*Source:* `Mathlib.GroupTheory.GroupAction.SubMulAction.OfFixingSubgroup` (538 lines; 12 definitions/instances, 30 results; Antoine Chambert-Loir)

### 65.26 Period of a group action

*Source:* `Mathlib.GroupTheory.GroupAction.Period` (128 lines; 0 definitions/instances, 14 results; Emilie Burgun)

- 65.26.1 `MulAction.period` for common group elements
- 65.26.2 `MulAction.period` and group exponents

### 65.27 Multiple transitivity

*Source:* `Mathlib.GroupTheory.GroupAction.MultipleTransitivity` (662 lines; 5 definitions/instances, 33 results; Antoine Chambert-Loir) · *cites* [Wielandt-1964]

- 65.27.1 Results for `SubMulAction`
- 65.27.2 Results for permutation groups
- 65.27.3 Remarks on implementation

### 65.28 Multiply preprimitive actions

*Source:* `Mathlib.GroupTheory.GroupAction.MultiplePrimitivity` (352 lines; 3 definitions/instances, 12 results; Antoine Chambert-Loir)

### 65.29 Theorems of Jordan

*Source:* `Mathlib.GroupTheory.GroupAction.Jordan` (447 lines; 0 definitions/instances, 10 results; Antoine Chambert-Loir) · *cites* [Wielandt-1964]

### 65.30 Combinations

*Source:* `Mathlib.GroupTheory.GroupAction.SubMulAction.Combination` (292 lines; 5 definitions/instances, 17 results; Antoine Chambert-Loir)

## 66. Specific Groups

### 66.1 Cyclic groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.Cyclic.Basic` (110 lines; 6 definitions/instances, 6 results; Johannes Hölzl)

### 66.2 Subgroups of cyclic groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.Cyclic.Subgroup` (341 lines; 4 definitions/instances, 30 results; Johannes Hölzl)

### 66.3 Further properties of cyclic groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.Cyclic` (1012 lines; 20 definitions/instances, 76 results; Johannes Hölzl)

- 66.3.1 Groups with a given generator

### 66.4 Klein Four Group

*Source:* `Mathlib.GroupTheory.SpecificGroups.KleinFour` (174 lines; 7 definitions/instances, 8 results; Newell Jensen)

- 66.4.1 Klein four-groups as a mixin class

### 66.5 Dihedral Groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.Dihedral` (353 lines; 12 definitions/instances, 29 results; Shing Tak Lam)

### 66.6 Quaternion Groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.Quaternion` (269 lines; 10 definitions/instances, 16 results; Julian Kuelshammer)

### 66.7 Alternating Groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.Alternating` (459 lines; 8 definitions/instances, 38 results; Aaron Anderson, Antoine Chambert-Loir)

- 66.7.1 Instances

### 66.8 Centralizer of an element in the alternating group

*Source:* `Mathlib.GroupTheory.SpecificGroups.Alternating.Centralizer` (302 lines; 0 definitions/instances, 15 results; Antoine Chambert-Loir)

### 66.9 Virtually cyclic groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.VirtuallyCyclic` (104 lines; 6 definitions/instances, 4 results; Octavian Halmaghi)

- 66.9.1 Main definitions and results

### 66.10 The Klein Four subgroup of an alternating group on 4 letters

*Source:* `Mathlib.GroupTheory.SpecificGroups.Alternating.KleinFour` (233 lines; 1 definitions/instances, 13 results; Antoine Chambert-Loir)

- 66.10.1 Remark on implementation

### 66.11 Maximal subgroups of the alternating group

*Source:* `Mathlib.GroupTheory.SpecificGroups.Alternating.MaximalSubgroups` (307 lines; 0 definitions/instances, 13 results; Antoine Chambert-Loir) · *cites* [LiebeckPraegerSaxl-1987]

### 66.12 The alternating group is simple

*Source:* `Mathlib.GroupTheory.SpecificGroups.Alternating.Simple` (230 lines; 3 definitions/instances, 9 results; Antoine Chambert-Loir)

### 66.13 Z-Groups

*Source:* `Mathlib.GroupTheory.SpecificGroups.ZGroup` (338 lines; 8 definitions/instances, 16 results; Thomas Browning)

## 67. Free Group

### 67.1 Free groups

*Source:* `Mathlib.GroupTheory.FreeGroup.Basic` (1061 lines; 30 definitions/instances, 116 results; Kenny Lau)

- 67.1.1 Reduced words

### 67.2 Free groups structures on arbitrary types

*Source:* `Mathlib.GroupTheory.FreeGroup.IsFreeGroup` (364 lines; 24 definitions/instances, 18 results; David Wärn, Eric Wieser, Joachim Breitner)

### 67.3 The maximal reduction of a word in a free group

*Source:* `Mathlib.GroupTheory.FreeGroup.Reduce` (491 lines; 9 definitions/instances, 61 results; Kenny Lau)

### 67.4 Orbits of `FreeGroup.startsWith`

*Source:* `Mathlib.GroupTheory.FreeGroup.Orbit` (106 lines; 2 definitions/instances, 6 results; Christian Krause)

### 67.5 Cyclically reduced words in free groups

*Source:* `Mathlib.GroupTheory.FreeGroup.CyclicallyReduced` (255 lines; 5 definitions/instances, 17 results; Amir Livne Bar-on, Bernhard Reinke)

### 67.6 The Nielsen-Schreier theorem

*Source:* `Mathlib.GroupTheory.FreeGroup.NielsenSchreier` (338 lines; 13 definitions/instances, 6 results; David Wärn)

- 67.6.1 Proof overview

### 67.7 Isomorphisms between free groups imply equivalences of their generators

*Source:* `Mathlib.GroupTheory.FreeGroup.GeneratorEquiv` (59 lines; 6 definitions/instances, 0 results; Johan Commelin)

### 67.8 Center and centralizers of free groups

*Source:* `Mathlib.GroupTheory.FreeGroup.Center` (163 lines; 0 definitions/instances, 11 results; Vlad Tsyrklevich)

- 67.8.1 Implementation

