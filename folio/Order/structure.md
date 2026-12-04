# Order — volume structure

> Mathlib library `Mathlib.Order` at revision `22d79a1`. 335 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **DP**: B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents
- **E**: Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006)
- **RIEHL**: E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Ordered sets

## 1. Preorders and partial orders

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §1 · 40 modules

- `Mathlib.Order.Antisymmetrization` — Turning a preorder into a partial order
- `Mathlib.Order.Basic` — Basic definitions about `≤` and `<`
- `Mathlib.Order.Comparable` — Comparability and incomparability relations
- `Mathlib.Order.Compare` — Comparison
- `Mathlib.Order.Copy` — Tooling to make copies of lattice structures
- `Mathlib.Order.Defs.Lattice` — (Semi-)lattices
- `Mathlib.Order.Defs.LinearOrder` — Orders
- `Mathlib.Order.Defs.PartialOrder` — Orders
- `Mathlib.Order.Defs.Prop` — Order definitions for propositions
- `Mathlib.Order.Defs.Unbundled` — Orders
- `Mathlib.Order.Lex` — Type synonyms
- `Mathlib.Order.Notation` — Notation classes for lattice operations
- `Mathlib.Order.OrderDual` — Order dual
- `Mathlib.Order.PSigma` — Lexicographic order on a sigma type
- `Mathlib.Order.Part` — Monotonicity of monadic operations on `Part`
- `Mathlib.Order.PiLex` — Lexicographic order on Pi types
- `Mathlib.Order.Preorder.Chain` — Chains and flags
- `Mathlib.Order.Preorder.Finite` — Finite preorders and finite sets in a preorder
- `Mathlib.Order.Preorder.Finsupp` — Pointwise order on finitely supported functions
- `Mathlib.Order.Preorder.PairwiseChain` — Pairwise results for chains
- `Mathlib.Order.Prod.Lex.Basic` — Lexicographic order
- `Mathlib.Order.Prod.Lex.Hom` — Order homomorphism for `Prod.Lex`
- `Mathlib.Order.PropInstances` — The order on `Prop`
- `Mathlib.Order.Rel.GaloisConnection` — The Galois Connection Induced by a Relation
- `Mathlib.Order.RelClasses` — Unbundled relation classes
- `Mathlib.Order.Restriction` — Restriction of a function indexed by a preorder
- `Mathlib.Order.Set` — `Set.range` on `WithBot` and `WithTop`
- `Mathlib.Order.SetNotation` — Notation classes for set supremum and infimum
- `Mathlib.Order.Shrink` — Order instances on Shrink
- `Mathlib.Order.Sigma` — Orders on a sigma type
- `Mathlib.Order.Sigma.Lex` — Lexicographic order on a sigma type
- `Mathlib.Order.Std` — Converting Std order typeclasses into Mathlib ones
- `Mathlib.Order.Sum.Lattice` — Lexicographic sum of lattices
- `Mathlib.Order.Sum.Order` — Orders on a sum type
- `Mathlib.Order.TypeTags` — Order-related type synonyms
- `Mathlib.Order.Types.Arithmetic` — Arithmetic on `OrderType`s
- `Mathlib.Order.Types.Defs` — Order types
- `Mathlib.Order.ULift` — Ordered structures on `ULift.{v} α`
- `Mathlib.Order.WithBot` — `WithBot`, `WithTop`
- `Mathlib.Order.WithBotTop` — Adding both `⊥` and `⊤` to a type

## 2. Monotone maps, order embeddings and isomorphisms

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §1, no. 5 · 23 modules

- `Mathlib.Order.Hom.Basic` — Order homomorphisms
- `Mathlib.Order.Hom.Bounded` — Bounded order homomorphisms
- `Mathlib.Order.Hom.BoundedLattice` — Bounded lattice homomorphisms
- `Mathlib.Order.Hom.CompleteLattice` — Complete lattice homomorphisms
- `Mathlib.Order.Hom.Lattice` — Unbounded lattice homomorphisms
- `Mathlib.Order.Hom.Lex` — Lexicographic order and order isomorphisms
- `Mathlib.Order.Hom.Order` — Lattice structure on order homomorphisms
- `Mathlib.Order.Hom.PowersetCard` — Finite sets of an ordered type
- `Mathlib.Order.Hom.Set` — Order homomorphisms and sets
- `Mathlib.Order.Hom.WithTopBot` — Adjoining `⊤` and `⊥` to order maps and lattice homomorphisms
- `Mathlib.Order.Iterate` — Inequalities on iterates
- `Mathlib.Order.Monotone.Basic` — Monotonicity
- `Mathlib.Order.Monotone.Defs` — Monotonicity
- `Mathlib.Order.Monotone.Extension` — Extension of a monotone function from a set to the whole space
- `Mathlib.Order.Monotone.Monovary` — Monovariance of functions
- `Mathlib.Order.Monotone.MonovaryOrder` — Interpreting monovarying functions as monotone functions
- `Mathlib.Order.Monotone.Odd` — Monotonicity of odd functions
- `Mathlib.Order.Monotone.Union` — Monotonicity on intervals
- `Mathlib.Order.OrdContinuous` — Order continuity
- `Mathlib.Order.OrderIsoNat` — Relation embeddings from the naturals
- `Mathlib.Order.RelIso.Basic` — Relation homomorphisms, embeddings, isomorphisms
- `Mathlib.Order.RelIso.Set` — Interactions between relation homomorphisms and sets
- `Mathlib.Order.SemiconjSup` — Semiconjugate by `sSup`

## 3. Bounds, maxima and minima

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §1, nos. 7–9 · 16 modules

- `Mathlib.Order.BoundedOrder.Basic` — ⊤ and ⊥, bounded lattices and variants
- `Mathlib.Order.BoundedOrder.Lattice` — Bounded lattices
- `Mathlib.Order.BoundedOrder.Monotone` — Monotone functions on bounded orders
- `Mathlib.Order.Bounds.Basic` — Upper / lower bounds
- `Mathlib.Order.Bounds.Defs` — Definitions about upper/lower bounds
- `Mathlib.Order.Bounds.Image` — Images of upper/lower bounds under monotone functions
- `Mathlib.Order.Bounds.Lattice` — Unions and intersections of bounds
- `Mathlib.Order.Bounds.OrderIso` — Order isomorphisms and bounds.
- `Mathlib.Order.Cofinal` — Cofinal sets
- `Mathlib.Order.DirSupClosed` — Sets closed under directed suprema
- `Mathlib.Order.Directed` — Directed indexed families and sets
- `Mathlib.Order.DirectedInverseSystem` — Definition of direct systems, inverse systems, and cardinalities in specific inverse systems
- `Mathlib.Order.Max` — Minimal/maximal and bottom/top elements
- `Mathlib.Order.MinMax` — `max` and `min`
- `Mathlib.Order.Minimal` — Minimality and Maximality
- `Mathlib.Order.SetIsMax` — Maximal elements of subsets

## 4. Intervals

*Source:* B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 1 · 50 modules

- `Mathlib.Order.CompleteLatticeIntervals` — Subtypes of conditionally complete linear orders
- `Mathlib.Order.Interval.Basic` — Order intervals
- `Mathlib.Order.Interval.Finset.Basic` — Intervals as finsets
- `Mathlib.Order.Interval.Finset.Box` — Decomposing a locally finite ordered ring into boxes
- `Mathlib.Order.Interval.Finset.Defs` — Locally finite orders
- `Mathlib.Order.Interval.Finset.DenselyOrdered` — Linear locally finite orders are densely ordered iff they are trivial
- `Mathlib.Order.Interval.Finset.Fin` — Finite intervals in `Fin n`
- `Mathlib.Order.Interval.Finset.Floor` — Membership in intervals via `Int.floor` / `Nat.floor` / `Int.ceil` / `Nat.ceil`
- `Mathlib.Order.Interval.Finset.Gaps` — Gaps of disjoint closed intervals
- `Mathlib.Order.Interval.Finset.Nat` — Finite intervals of naturals
- `Mathlib.Order.Interval.Finset.SuccPred` — Finset intervals in a successor-predecessor order
- `Mathlib.Order.Interval.Lex` — The lexicographic order on intervals
- `Mathlib.Order.Interval.Multiset` — Intervals as multisets
- `Mathlib.Order.Interval.Set.Basic` — Intervals
- `Mathlib.Order.Interval.Set.Card` — Cardinalities of intervals
- `Mathlib.Order.Interval.Set.Defs` — Intervals
- `Mathlib.Order.Interval.Set.Disjoint` — Extra lemmas about intervals
- `Mathlib.Order.Interval.Set.Fin` — (Pre)images of set intervals under `Fin` operations
- `Mathlib.Order.Interval.Set.Final` — Final functors between intervals
- `Mathlib.Order.Interval.Set.Image` — Monotone functions on intervals
- `Mathlib.Order.Interval.Set.Infinite` — Infinitude of intervals
- `Mathlib.Order.Interval.Set.InitialSeg` — Intervals as initial segments
- `Mathlib.Order.Interval.Set.IsoIoo` — Order isomorphism between a linear ordered field and `(-1, 1)`
- `Mathlib.Order.Interval.Set.Limit` — Limit elements in Set.Ici
- `Mathlib.Order.Interval.Set.LinearOrder` — Interval properties in linear orders
- `Mathlib.Order.Interval.Set.Monotone` — Monotonicity on intervals
- `Mathlib.Order.Interval.Set.Nat` — Finite intervals of naturals
- `Mathlib.Order.Interval.Set.OrdConnected` — Order-connected sets
- `Mathlib.Order.Interval.Set.OrdConnectedComponent` — Order connected components of a set
- `Mathlib.Order.Interval.Set.OrdConnectedLinear` — Order-connected subsets of linear orders
- `Mathlib.Order.Interval.Set.OrderEmbedding` — Preimages of intervals under order embeddings
- `Mathlib.Order.Interval.Set.OrderIso` — Lemmas about images of intervals under order isomorphisms.
- `Mathlib.Order.Interval.Set.Pi` — Intervals in `pi`-space
- `Mathlib.Order.Interval.Set.ProjIcc` — Projection of a line onto a closed interval
- `Mathlib.Order.Interval.Set.SuccOrder` — Successors in intervals
- `Mathlib.Order.Interval.Set.SuccPred` — Set intervals in a successor-predecessor order
- `Mathlib.Order.Interval.Set.SurjOn` — Monotone surjective functions are surjective on intervals
- `Mathlib.Order.Interval.Set.Union` — Extra lemmas about unions of intervals
- `Mathlib.Order.Interval.Set.UnorderedInterval` — Intervals without endpoints ordering
- `Mathlib.Order.Interval.Set.WithBotTop` — Intervals in `WithTop α` and `WithBot α`
- `Mathlib.Order.LatticeIntervals` — Intervals in Lattices
- `Mathlib.Order.UpperLower.Basic` — Properties of unbundled upper/lower sets
- `Mathlib.Order.UpperLower.Closure` — Upper and lower closures
- `Mathlib.Order.UpperLower.CompleteLattice` — The complete lattice structure on `UpperSet`/`LowerSet`
- `Mathlib.Order.UpperLower.Fibration` — Upper/lower sets and fibrations
- `Mathlib.Order.UpperLower.Hom` — `UpperSet.Ici` etc. as `Sup`/`sSup`/`Inf`/`sInf`-homomorphisms
- `Mathlib.Order.UpperLower.LocallyFinite` — Upper and lower sets in a locally finite order
- `Mathlib.Order.UpperLower.Principal` — Principal upper/lower sets
- `Mathlib.Order.UpperLower.Prod` — Upper and lower set product
- `Mathlib.Order.UpperLower.Relative` — Properties of relative upper/lower sets

## 5. Well-founded orders and well-orders

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §2 · 36 modules

- `Mathlib.Order.Cover` — The covering relation
- `Mathlib.Order.Fin.Basic` — `Fin n` forms a bounded linear order
- `Mathlib.Order.Fin.Clamp` — Lemmas about `Fin.clamp`
- `Mathlib.Order.Fin.Finset` — Order isomorphisms from Fin to finsets
- `Mathlib.Order.Fin.InsertNth` — Conditions for `Fin.insertNth` to be monotone or strictly monotone
- `Mathlib.Order.Fin.Prod` — Properties of the order on a binary product of `Fin` types
- `Mathlib.Order.Fin.SuccAboveOrderIso` — The order isomorphism `Fin (n + 1) ≃o {i}ᶜ`
- `Mathlib.Order.Fin.Tuple` — Order properties on tuples
- `Mathlib.Order.GameAdd` — Game addition relation
- `Mathlib.Order.Grade` — Graded orders
- `Mathlib.Order.Height` — Maximal length of chains
- `Mathlib.Order.InitialSeg` — Initial and principal segments
- `Mathlib.Order.Int.ConditionallyCompleteOrder` — `ℤ` forms a conditionally complete linear order
- `Mathlib.Order.Int.LeastGreatest` — Least upper bound and greatest lower bound properties for integers
- `Mathlib.Order.KrullDimension` — Krull dimension of a preordered set and height of an element
- `Mathlib.Order.Nat` — The natural numbers form a linear order
- `Mathlib.Order.RelSeries` — Series of a relation
- `Mathlib.Order.SuccPred.Archimedean` — Archimedean successor and predecessor
- `Mathlib.Order.SuccPred.Basic` — Successor and predecessor
- `Mathlib.Order.SuccPred.CompleteLinearOrder` — Relation between `IsSuccPrelimit` and `iSup` in (conditionally) complete linear orders.
- `Mathlib.Order.SuccPred.ENat` — `SuccOrder` structure on `ENat`
- `Mathlib.Order.SuccPred.Fin` — `SuccOrder` and `PredOrder` of `Fin n`
- `Mathlib.Order.SuccPred.InitialSeg` — Initial segments and successors
- `Mathlib.Order.SuccPred.Int` — Successors and predecessors of integers
- `Mathlib.Order.SuccPred.IntervalSucc` — Intervals `Ixx (f x) (f (Order.succ x))`
- `Mathlib.Order.SuccPred.Limit` — Successor and predecessor limits
- `Mathlib.Order.SuccPred.LinearLocallyFinite` — Linear locally finite orders
- `Mathlib.Order.SuccPred.Nat` — Successors and predecessors of naturals
- `Mathlib.Order.SuccPred.PNat` — Order related instances for `ℕ+`
- `Mathlib.Order.SuccPred.Relation` — Relations on types with a `SuccOrder`
- `Mathlib.Order.SuccPred.Tree` — Rooted trees
- `Mathlib.Order.SuccPred.WithBot` — Successor function on `WithBot`
- `Mathlib.Order.TransfiniteIteration` — Transfinite iteration of a function `I → I`
- `Mathlib.Order.WellFounded` — Well-founded relations
- `Mathlib.Order.WellFoundedSet` — Well-founded sets
- `Mathlib.Order.WellQuasiOrder` — Well quasi-orders

## 6. Zorn's lemma and the axiom of choice

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §2, no. 4 · 6 modules

- `Mathlib.Order.BourbakiWitt` — Bourbaki-Witt Theorem
- `Mathlib.Order.KonigLemma` — Kőnig's infinity lemma
- `Mathlib.Order.NonemptyFiniteChains` — Nonempty finite chains in a partially ordered type
- `Mathlib.Order.TeichmullerTukey` — Teichmuller-Tukey
- `Mathlib.Order.Zorn` — Zorn's lemmas
- `Mathlib.Order.ZornAtoms` — Zorn lemma for (co)atoms

# Part 2. Lattices

## 7. Lattices and semilattices

*Source:* B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 2 · 27 modules

- `Mathlib.Order.Antichain` — Antichains
- `Mathlib.Order.Atoms` — Atoms, Coatoms, and Simple Lattices
- `Mathlib.Order.Atoms.Finite` — Atoms, Coatoms, Simple Lattices, and Finiteness
- `Mathlib.Order.CountableSupClosed` — Sets closed under countable join/meet
- `Mathlib.Order.Disjoint` — Disjointness and complements
- `Mathlib.Order.Disjointed` — Making a sequence disjoint
- `Mathlib.Order.Extension.Linear` — Extend a partial order to a linear order
- `Mathlib.Order.Extension.Well` — Extend a well-founded order to a well-order
- `Mathlib.Order.Irreducible` — Irreducible and prime elements in an order
- `Mathlib.Order.JordanHolder` — Jordan-Hölder Theorem
- `Mathlib.Order.Lattice` — Basic properties of lattices
- `Mathlib.Order.Lattice.Congruence` — Lattice Congruences
- `Mathlib.Order.Lattice.Nat` — Conditionally complete linear order structure on `ℕ`
- `Mathlib.Order.ModularLattice` — Modular Lattices
- `Mathlib.Order.PartialSups` — The monotone sequence of partial supremums of a sequence
- `Mathlib.Order.Partition.Basic` — Partitions
- `Mathlib.Order.Partition.Equipartition` — Finite equipartitions
- `Mathlib.Order.Partition.Finpartition` — Finite partitions
- `Mathlib.Order.Quotient`
- `Mathlib.Order.Setoid.Basic` — Equivalence relations
- `Mathlib.Order.Setoid.Partition` — Equivalence relations: partitions
- `Mathlib.Order.Setoid.Partition.Card` — Cardinality of parts of partitions
- `Mathlib.Order.Sublattice` — Sublattices
- `Mathlib.Order.SupClosed` — Sets closed under join/meet
- `Mathlib.Order.SupIndep` — Supremum independence
- `Mathlib.Order.Sym2` — Sorting the elements of `Sym2`
- `Mathlib.Order.SymmDiff` — Symmetric difference and bi-implication

## 8. Complete lattices

*Source:* B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 2 and 7 · 37 modules

- `Mathlib.Order.Circular` — Circular order hierarchy
- `Mathlib.Order.Circular.ZMod` — The circular order on `ZMod n`
- `Mathlib.Order.Closure` — Closure operators between preorders
- `Mathlib.Order.CompactlyGenerated.Basic` — Compactness properties for complete lattices
- `Mathlib.Order.CompactlyGenerated.Intervals` — Results about compactness properties for intervals in complete lattices
- `Mathlib.Order.CompleteLattice.Basic` — Theory of complete lattices
- `Mathlib.Order.CompleteLattice.Chain` — Hausdorff's maximality principle
- `Mathlib.Order.CompleteLattice.Defs` — Definition of complete lattices
- `Mathlib.Order.CompleteLattice.Finset` — Lattice operations on finsets
- `Mathlib.Order.CompleteLattice.Group` — Complete lattices and groups
- `Mathlib.Order.CompleteLattice.Lemmas` — Theory of complete lattices
- `Mathlib.Order.CompleteLattice.MulticoequalizerDiagram` — Multicoequalizer diagrams in complete lattices
- `Mathlib.Order.CompleteLattice.PiLex` — Complete linear order instance on lexicographically ordered pi types
- `Mathlib.Order.CompleteLattice.SetLike` — `SetLike` instance for elements of `CompleteSublattice (Set X)`
- `Mathlib.Order.CompletePartialOrder` — Complete Partial Orders
- `Mathlib.Order.CompleteSublattice` — Complete Sublattices
- `Mathlib.Order.Completion` — Dedekind-MacNeille completion
- `Mathlib.Order.Concept` — Formal concept analysis
- `Mathlib.Order.ConditionallyCompleteLattice.Basic` — Theory of conditionally complete lattices
- `Mathlib.Order.ConditionallyCompleteLattice.Defs` — Definitions of conditionally complete lattices
- `Mathlib.Order.ConditionallyCompleteLattice.Finset` — Conditionally complete lattices and finite sets.
- `Mathlib.Order.ConditionallyCompleteLattice.Group` — Conditionally complete lattices and groups.
- `Mathlib.Order.ConditionallyCompleteLattice.Indexed` — Indexed sup / inf in conditionally complete lattices
- `Mathlib.Order.ConditionallyCompleteLattice.WithTop` — Conditionally complete lattice structure on `WithTop` and `WithBot`
- `Mathlib.Order.ConditionallyCompletePartialOrder.Basic` — Basic results on conditionally complete partial orders
- `Mathlib.Order.ConditionallyCompletePartialOrder.Defs` — Conditionally complete partial orders
- `Mathlib.Order.ConditionallyCompletePartialOrder.Indexed` — Indexed sup / inf in conditionally complete lattices
- `Mathlib.Order.CountableDenseLinearOrder` — The back and forth method and countable dense linear orders
- `Mathlib.Order.FixedPoints` — Fixed point construction on complete lattices
- `Mathlib.Order.GaloisConnection.Basic` — Galois connections, insertions and coinsertions
- `Mathlib.Order.GaloisConnection.Defs` — Galois connections, insertions and coinsertions
- `Mathlib.Order.Nucleus` — Nucleus
- `Mathlib.Order.OmegaCompletePartialOrder` — Omega Complete Partial Orders
- `Mathlib.Order.ScottContinuity` — Scott continuity
- `Mathlib.Order.ScottContinuity.Complete` — Scott continuity on complete lattices
- `Mathlib.Order.ScottContinuity.Prod` — Scott continuity on product spaces
- `Mathlib.Order.Sublocale` — Sublocale

## 9. Boolean and Heyting algebras

*Source:* B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 4 · 12 modules

- `Mathlib.Order.Birkhoff` — Birkhoff representation
- `Mathlib.Order.BooleanAlgebra.Basic` — Basic properties of Boolean algebras
- `Mathlib.Order.BooleanAlgebra.Defs` — (Generalized) Boolean algebras
- `Mathlib.Order.BooleanAlgebra.Set` — Boolean algebra of sets
- `Mathlib.Order.BooleanGenerators` — Generators for Boolean algebras
- `Mathlib.Order.BooleanSubalgebra` — Boolean subalgebras
- `Mathlib.Order.Booleanisation` — Adding complements to a generalized Boolean algebra
- `Mathlib.Order.CompleteBooleanAlgebra` — Frames, completely distributive lattices and complete Boolean algebras
- `Mathlib.Order.Heyting.Basic` — Heyting algebras
- `Mathlib.Order.Heyting.Boundary` — Co-Heyting boundary
- `Mathlib.Order.Heyting.Hom` — Heyting algebra morphisms
- `Mathlib.Order.Heyting.Regular` — Heyting regular elements

## 10. Ideals and filters

*Source:* B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 10 · 68 modules

- `Mathlib.Order.Filter.AtTopBot.Archimedean` — `Filter.atTop` filter and archimedean (semi)rings/fields
- `Mathlib.Order.Filter.AtTopBot.Basic` — Basic results on `Filter.atTop` and `Filter.atBot` filters
- `Mathlib.Order.Filter.AtTopBot.BigOperators` — Two lemmas about limit of `Π b ∈ s, f b` along
- `Mathlib.Order.Filter.AtTopBot.CompleteLattice` — `Filter.atTop` and `Filter.atBot` in (conditionally) complete lattices
- `Mathlib.Order.Filter.AtTopBot.CountablyGenerated` — Convergence to infinity and countably generated filters
- `Mathlib.Order.Filter.AtTopBot.Defs` — Definition of `Filter.atTop` and `Filter.atBot` filters
- `Mathlib.Order.Filter.AtTopBot.Disjoint` — Disjointness of `Filter.atTop` and `Filter.atBot`
- `Mathlib.Order.Filter.AtTopBot.Field` — Convergence to ±infinity in linear ordered (semi)fields
- `Mathlib.Order.Filter.AtTopBot.Finite` — Finiteness and `Filter.atTop` and `Filter.atBot` filters
- `Mathlib.Order.Filter.AtTopBot.Finset` — `Filter.atTop` and `Filter.atBot` filters and finite sets.
- `Mathlib.Order.Filter.AtTopBot.Floor` — `a * c ^ n < (n - d)!` holds true for sufficiently large `n`.
- `Mathlib.Order.Filter.AtTopBot.Group` — Convergence to ±infinity in ordered commutative groups
- `Mathlib.Order.Filter.AtTopBot.Interval` — Limits of intervals along filters
- `Mathlib.Order.Filter.AtTopBot.Map` — Map and comap of `Filter.atTop` and `Filter.atBot`
- `Mathlib.Order.Filter.AtTopBot.ModEq` — Numbers are frequently ModEq to fixed numbers
- `Mathlib.Order.Filter.AtTopBot.Monoid` — Convergence to ±infinity in ordered commutative monoids
- `Mathlib.Order.Filter.AtTopBot.Prod` — `Filter.atTop` and `Filter.atBot` filters on products
- `Mathlib.Order.Filter.AtTopBot.Ring` — Convergence to ±infinity in ordered rings
- `Mathlib.Order.Filter.AtTopBot.Tendsto` — Limits of `Filter.atTop` and `Filter.atBot`
- `Mathlib.Order.Filter.Bases.Basic` — Basic results on filter bases
- `Mathlib.Order.Filter.Bases.Finite` — Finiteness results on filter bases
- `Mathlib.Order.Filter.Basic` — Theory of filters on sets
- `Mathlib.Order.Filter.CardinalInter` — Filters with a cardinal intersection property
- `Mathlib.Order.Filter.Cocardinal` — The cocardinal filter
- `Mathlib.Order.Filter.Cofinite` — The cofinite filter
- `Mathlib.Order.Filter.CountableInter` — Filters with countable intersection property
- `Mathlib.Order.Filter.CountableSeparatingOn` — Filters with countable intersections and countable separating families
- `Mathlib.Order.Filter.CountablyGenerated` — Countably generated filters
- `Mathlib.Order.Filter.Curry` — Curried Filters
- `Mathlib.Order.Filter.Defs` — Definitions about filters
- `Mathlib.Order.Filter.ENNReal` — Limsup and liminf of reals
- `Mathlib.Order.Filter.EventuallyConst` — Functions that are eventually constant along a filter
- `Mathlib.Order.Filter.Extr` — Minimum and maximum w.r.t. a filter and on a set
- `Mathlib.Order.Filter.FilterProduct` — Ultraproducts
- `Mathlib.Order.Filter.Finite` — Results relating filters to finiteness
- `Mathlib.Order.Filter.Germ.Basic` — Germ of a function at a filter
- `Mathlib.Order.Filter.Germ.OrderedMonoid` — Ordered monoid instances on the space of germs of a function at a filter
- `Mathlib.Order.Filter.IndicatorFunction` — Indicator function and filters
- `Mathlib.Order.Filter.Interval` — Convergence of intervals
- `Mathlib.Order.Filter.IsBounded` — Lemmas about `Is(Co)Bounded(Under)`
- `Mathlib.Order.Filter.Ker` — Kernel of a filter
- `Mathlib.Order.Filter.Lift` — Lift filters along filter and set functions
- `Mathlib.Order.Filter.ListTraverse` — Properties of `Traversable.traverse` on `List`s and `Filter`s
- `Mathlib.Order.Filter.Map` — Theorems about map and comap on filters.
- `Mathlib.Order.Filter.NAry` — N-ary maps of filter
- `Mathlib.Order.Filter.Partial` — `Tendsto` for relations and partial functions
- `Mathlib.Order.Filter.Pi` — (Co)product of a family of filters
- `Mathlib.Order.Filter.Pointwise` — Pointwise operations on filters
- `Mathlib.Order.Filter.Prod` — Product and coproduct filters
- `Mathlib.Order.Filter.Ring` — Lemmas about filters and ordered rings.
- `Mathlib.Order.Filter.SmallSets` — The filter of small sets
- `Mathlib.Order.Filter.Subsingleton` — Subsingleton filters
- `Mathlib.Order.Filter.Tendsto` — Convergence in terms of filters
- `Mathlib.Order.Filter.TendstoCofinite` — Functions tending to the cofinite filter
- `Mathlib.Order.Filter.Ultrafilter.Basic` — Ultrafilters
- `Mathlib.Order.Filter.Ultrafilter.Cardinality` — Cardinality of Ultrafilters
- `Mathlib.Order.Filter.Ultrafilter.Defs` — Ultrafilters
- `Mathlib.Order.Filter.ZeroAndBoundedAtFilter` — Zero and Bounded at filter
- `Mathlib.Order.Ideal` — Order ideals, cofinal sets, and the Rasiowa–Sikorski lemma
- `Mathlib.Order.LiminfLimsup` — liminfs and limsups of functions and filters
- `Mathlib.Order.Northcott` — Northcott Functions
- `Mathlib.Order.PFilter` — Order filters
- `Mathlib.Order.PrimeIdeal` — Prime ideals
- `Mathlib.Order.PrimeSeparator` — Separating prime filters and ideals
- `Mathlib.Order.Radical` — The radical of a lattice
- `Mathlib.Order.SaddlePoint` — Saddle points of a map
- `Mathlib.Order.SetAccumulate` — Accumulate
- `Mathlib.Order.SetDissipate` — Dissipate

## 11. The category of ordered sets

*Source:* E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), §1.1 (examples of categories) · 19 modules

- `Mathlib.Order.Category.BddDistLat` — The category of bounded distributive lattices
- `Mathlib.Order.Category.BddLat` — The category of bounded lattices
- `Mathlib.Order.Category.BddOrd` — The category of bounded orders
- `Mathlib.Order.Category.BoolAlg` — The category of Boolean algebras
- `Mathlib.Order.Category.CompleteLat` — The category of complete lattices
- `Mathlib.Order.Category.DistLat` — The category of distributive lattices
- `Mathlib.Order.Category.FinBddDistLat` — The category of finite bounded distributive lattices
- `Mathlib.Order.Category.FinBoolAlg` — The category of finite Boolean algebras
- `Mathlib.Order.Category.FinPartOrd` — The category of finite partial orders
- `Mathlib.Order.Category.Frm` — The category of frames
- `Mathlib.Order.Category.HeytAlg` — The category of Heyting algebras
- `Mathlib.Order.Category.Lat` — The category of lattices
- `Mathlib.Order.Category.LinOrd` — Category of linear orders
- `Mathlib.Order.Category.NonemptyFinLinOrd` — Nonempty finite linear orders
- `Mathlib.Order.Category.OmegaCompletePartialOrder` — Category of types with an omega complete partial order
- `Mathlib.Order.Category.PartOrd` — Category of partial orders
- `Mathlib.Order.Category.PartOrdEmb` — Category of partial orders, with order embeddings as morphisms
- `Mathlib.Order.Category.Preord` — Category of preorders
- `Mathlib.Order.Category.Semilat` — The categories of semilattices

# Unplaced

1 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.

- `Mathlib.Order.IsNormal` — Normal functions
