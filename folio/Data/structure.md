# Data — volume structure

> Mathlib library `Mathlib.Data` at revision `22d79a1`. 663 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **A**: Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- **BP**: best practice (definitions before use; one subject per chapter)
- **E**: Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006)
- **TG**: Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Sets and functions

## 1. Sets

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. II, §1–§4 · 125 modules

- `Mathlib.Data.Bool.AllAny` — Boolean quantifiers
- `Mathlib.Data.Bool.Basic` — Booleans
- `Mathlib.Data.Bool.Count` — List of Booleans
- `Mathlib.Data.Bool.Set` — Booleans and set operations
- `Mathlib.Data.Bracket`
- `Mathlib.Data.Bundle` — Bundle
- `Mathlib.Data.Countable.Basic`
- `Mathlib.Data.Countable.Defs`
- `Mathlib.Data.Countable.Small`
- `Mathlib.Data.Erased` — A type for VM-erased data
- `Mathlib.Data.Finite.Card`
- `Mathlib.Data.Finite.Defs`
- `Mathlib.Data.Finite.Perm` — Properties of `Equiv.Perm` on `Finite` types
- `Mathlib.Data.Finite.Prod`
- `Mathlib.Data.Finite.Set`
- `Mathlib.Data.Finite.Sigma`
- `Mathlib.Data.Finite.Sum`
- `Mathlib.Data.Finite.Vector`
- `Mathlib.Data.FunLike.Basic`
- `Mathlib.Data.FunLike.Embedding`
- `Mathlib.Data.FunLike.Equiv`
- `Mathlib.Data.FunLike.Fintype` — Finiteness of `DFunLike` types
- `Mathlib.Data.FunLike.Graded`
- `Mathlib.Data.FunLike.Group`
- `Mathlib.Data.FunLike.IsApply`
- `Mathlib.Data.FunLike.Module`
- `Mathlib.Data.FunLike.Ring`
- `Mathlib.Data.Opposite`
- `Mathlib.Data.Option.Basic` — Option of a type
- `Mathlib.Data.Option.Defs` — Extra definitions on `Option`
- `Mathlib.Data.Option.NAry` — Binary map of options
- `Mathlib.Data.Ordering.Basic` — Helper definitions and instances for `Ordering`
- `Mathlib.Data.Ordering.Lemmas` — Some `Ordering` lemmas
- `Mathlib.Data.PEquiv`
- `Mathlib.Data.PFun` — Partial functions
- `Mathlib.Data.PSigma.Order`
- `Mathlib.Data.Part` — Partial values of a type
- `Mathlib.Data.Pi.Interval` — Intervals in a pi type
- `Mathlib.Data.Prod.Basic` — Extra facts about `Prod`
- `Mathlib.Data.Prod.Lex`
- `Mathlib.Data.Prod.PProd` — Extra facts about `PProd`
- `Mathlib.Data.Prod.TProd` — Finite products of types
- `Mathlib.Data.Quot` — Quotient types
- `Mathlib.Data.Rel`
- `Mathlib.Data.Rel.Cover`
- `Mathlib.Data.Rel.Separated`
- `Mathlib.Data.SProd`
- `Mathlib.Data.Set.Accumulate`
- `Mathlib.Data.Set.Basic` — Basic properties of sets
- `Mathlib.Data.Set.BoolIndicator` — Indicator function valued in bool
- `Mathlib.Data.Set.BooleanAlgebra` — Sets are a complete atomic Boolean algebra.
- `Mathlib.Data.Set.Card` — Noncomputable Set Cardinality
- `Mathlib.Data.Set.Card.Arithmetic` — Results using cardinal arithmetic
- `Mathlib.Data.Set.CoeSort` — Coercing sets to types.
- `Mathlib.Data.Set.Constructions` — Constructions involving sets of sets.
- `Mathlib.Data.Set.Countable` — Countable sets
- `Mathlib.Data.Set.Defs` — Sets
- `Mathlib.Data.Set.Disjoint` — Theorems about the `Disjoint` relation on `Set`.
- `Mathlib.Data.Set.Dissipate`
- `Mathlib.Data.Set.Enumerate` — Set enumeration
- `Mathlib.Data.Set.Equitable` — Equitable functions
- `Mathlib.Data.Set.Finite.Basic` — Finite sets
- `Mathlib.Data.Set.Finite.Lattice` — Finiteness of unions and intersections
- `Mathlib.Data.Set.Finite.Lemmas` — Lemmas on finiteness of sets
- `Mathlib.Data.Set.Finite.List` — Finiteness of sets of lists
- `Mathlib.Data.Set.Finite.Monad` — Finiteness of the Set monad operations
- `Mathlib.Data.Set.Finite.Powerset` — Finiteness of the powerset of a finite set
- `Mathlib.Data.Set.Finite.Range` — Finiteness of `Set.range`
- `Mathlib.Data.Set.FiniteExhaustion` — Finite Exhaustions
- `Mathlib.Data.Set.Function` — Functions over sets
- `Mathlib.Data.Set.Functor` — Functoriality of `Set`
- `Mathlib.Data.Set.Image` — Images and preimages of sets
- `Mathlib.Data.Set.Inclusion` — Lemmas about `inclusion`, the injection of subtypes induced by `⊆`
- `Mathlib.Data.Set.Insert` — Lemmas about insertion, singleton, and pairs
- `Mathlib.Data.Set.Lattice`
- `Mathlib.Data.Set.Lattice.Bounded` — Bounded and set-indexed unions and intersections
- `Mathlib.Data.Set.Lattice.Disjoint` — Disjoint indexed families of sets
- `Mathlib.Data.Set.Lattice.Image` — The set lattice and (pre)images of functions
- `Mathlib.Data.Set.Lattice.Indexed` — Indexed unions and intersections of sets
- `Mathlib.Data.Set.Lattice.Order` — Set unions, intersections, and order
- `Mathlib.Data.Set.List` — Lemmas about `List`s and `Set.range`
- `Mathlib.Data.Set.MemPartition` — Partitions based on membership of a sequence of sets
- `Mathlib.Data.Set.Monotone` — Monotone functions over sets
- `Mathlib.Data.Set.MulAntidiagonal` — Multiplication antidiagonal
- `Mathlib.Data.Set.NAry` — N-ary images of sets
- `Mathlib.Data.Set.Notation` — Set Notation
- `Mathlib.Data.Set.Operations` — Basic definitions about sets
- `Mathlib.Data.Set.Opposite` — The opposite of a set
- `Mathlib.Data.Set.Order` — Order structures and monotonicity lemmas for `Set`
- `Mathlib.Data.Set.Pairwise.Basic` — Relations holding pairwise
- `Mathlib.Data.Set.Pairwise.Chain`
- `Mathlib.Data.Set.Pairwise.Lattice` — Relations holding pairwise
- `Mathlib.Data.Set.Pairwise.List` — Translating pairwise relations on sets to lists
- `Mathlib.Data.Set.Piecewise` — Piecewise functions
- `Mathlib.Data.Set.Pointwise.Support` — Support of a function composed with a scalar action
- `Mathlib.Data.Set.PowersetCard` — Combinations
- `Mathlib.Data.Set.Prod` — Sets in product and pi types
- `Mathlib.Data.Set.Restrict` — Restrict the domain of a function to a set
- `Mathlib.Data.Set.SMulAntidiagonal` — Antidiagonal for scalar multiplication
- `Mathlib.Data.Set.Semiring` — Sets as a semiring under union
- `Mathlib.Data.Set.Sigma` — Sets in sigma types
- `Mathlib.Data.Set.Subset` — Sets in subtypes
- `Mathlib.Data.Set.Subsingleton` — Subsingleton
- `Mathlib.Data.Set.Sups` — Set family operations
- `Mathlib.Data.Set.SymmDiff` — Symmetric differences of sets
- `Mathlib.Data.Set.UnionLift` — Union lift
- `Mathlib.Data.SetLike.Basic`
- `Mathlib.Data.SetLike.Fintype` — Set-like fintype
- `Mathlib.Data.Setoid.Basic`
- `Mathlib.Data.Setoid.Partition`
- `Mathlib.Data.Setoid.Partition.Card`
- `Mathlib.Data.Sigma.Basic` — Sigma types
- `Mathlib.Data.Sigma.Interval` — Finite intervals in a sigma type
- `Mathlib.Data.Sigma.Lex`
- `Mathlib.Data.Sigma.Order`
- `Mathlib.Data.Sign.Basic`
- `Mathlib.Data.Sign.Defs`
- `Mathlib.Data.Subtype` — Subtypes
- `Mathlib.Data.SubtypeNeLift` — Extending a function from the complement of a singleton
- `Mathlib.Data.Sum.Basic` — Additional lemmas about sum types
- `Mathlib.Data.Sum.Interval` — Finite intervals in a disjoint union
- `Mathlib.Data.Sum.Lattice`
- `Mathlib.Data.Sum.Order`
- `Mathlib.Data.TwoPointing`
- `Mathlib.Data.ULift` — Extra lemmas about `ULift` and `PLift`

## 2. Finite sets and finite types

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §5 · 146 modules

- `Mathlib.Data.Fin.Basic` — The finite type with `n` elements
- `Mathlib.Data.Fin.Embedding` — Embeddings of `Fin n`
- `Mathlib.Data.Fin.EquivOfInjective`
- `Mathlib.Data.Fin.Fin2` — Inductive type variant of `Fin`
- `Mathlib.Data.Fin.FlagRange` — Range of `f : Fin (n + 1) → α` as a `Flag`
- `Mathlib.Data.Fin.Init` — Basic operations on bounded natural numbers.
- `Mathlib.Data.Fin.Parity` — Parity in `Fin n`
- `Mathlib.Data.Fin.Pigeonhole` — Pigeonhole-like results for Fin
- `Mathlib.Data.Fin.Rev` — Reverse on `Fin n`
- `Mathlib.Data.Fin.SuccPred` — Successors and predecessor operations of `Fin n`
- `Mathlib.Data.Fin.SuccPredOrder`
- `Mathlib.Data.Fin.Tuple.Basic` — Operation on tuples
- `Mathlib.Data.Fin.Tuple.BubbleSortInduction` — "Bubble sort" induction
- `Mathlib.Data.Fin.Tuple.Curry` — Currying and uncurrying of n-ary functions
- `Mathlib.Data.Fin.Tuple.Embedding` — Constructions of embeddings of `Fin n` into a type
- `Mathlib.Data.Fin.Tuple.Finset` — Fin-indexed tuples of finsets
- `Mathlib.Data.Fin.Tuple.NatAntidiagonal` — Collections of tuples of naturals with the same sum
- `Mathlib.Data.Fin.Tuple.Reflection` — Lemmas for tuples `Fin m → α`
- `Mathlib.Data.Fin.Tuple.Sort` — Sorting tuples by their values
- `Mathlib.Data.Fin.Tuple.Take` — Take operations on tuples
- `Mathlib.Data.Fin.VecNotation` — Matrix and vector notation
- `Mathlib.Data.FinEnum` — Finitely enumerable types
- `Mathlib.Data.FinEnum.Option` — FinEnum instance for Option
- `Mathlib.Data.Finmap` — Finite maps over `Multiset`
- `Mathlib.Data.Finset.Attach` — Attaching a proof of membership to a finite set
- `Mathlib.Data.Finset.Attr` — Aesop rule set for finsets
- `Mathlib.Data.Finset.Basic` — Basic lemmas on finite sets
- `Mathlib.Data.Finset.BooleanAlgebra` — `Finset`s are a Boolean algebra
- `Mathlib.Data.Finset.Card` — Cardinality of a finite set
- `Mathlib.Data.Finset.CastCard` — Cardinality of a finite set and subtraction
- `Mathlib.Data.Finset.Dedup` — Deduplicating Multisets to make Finsets
- `Mathlib.Data.Finset.Defs` — Finite sets
- `Mathlib.Data.Finset.DenselyOrdered` — Dense orders and finsets
- `Mathlib.Data.Finset.Density` — Density of a finite set
- `Mathlib.Data.Finset.Disjoint` — Disjoint finite sets
- `Mathlib.Data.Finset.Empty` — Empty and nonempty finite sets
- `Mathlib.Data.Finset.Erase` — Erasing an element from a finite set
- `Mathlib.Data.Finset.Filter` — Filtering a finite set
- `Mathlib.Data.Finset.Fin` — Finsets in `Fin n`
- `Mathlib.Data.Finset.Finsupp` — Finitely supported product of finsets
- `Mathlib.Data.Finset.Fold` — The fold operation for a commutative associative operation over a finset.
- `Mathlib.Data.Finset.Functor` — Functoriality of `Finset`
- `Mathlib.Data.Finset.Grade` — Finsets and multisets form a graded order
- `Mathlib.Data.Finset.Image` — Image and map operations on finite sets
- `Mathlib.Data.Finset.Insert` — Constructing finite sets by adding one element
- `Mathlib.Data.Finset.Interval` — Intervals of finsets as finsets
- `Mathlib.Data.Finset.Lattice.Basic` — Lattice structure on finite sets
- `Mathlib.Data.Finset.Lattice.Fold` — Lattice operations on finsets
- `Mathlib.Data.Finset.Lattice.Lemmas` — Lemmas about the lattice structure of finite sets
- `Mathlib.Data.Finset.Lattice.Pi` — Lattice operations on finsets of functions
- `Mathlib.Data.Finset.Lattice.Prod` — Lattice operations on finsets of products
- `Mathlib.Data.Finset.Lattice.Union` — Relating `Finset.biUnion` with lattice operations
- `Mathlib.Data.Finset.Max` — Maximum and minimum of finite sets
- `Mathlib.Data.Finset.MulAntidiagonal` — Multiplication antidiagonal as a `Finset`.
- `Mathlib.Data.Finset.NAry` — N-ary images of finsets
- `Mathlib.Data.Finset.NatAntidiagonal` — Antidiagonals in ℕ × ℕ as finsets
- `Mathlib.Data.Finset.NatDivisors` — `Nat.divisors` as a multiplicative homomorphism
- `Mathlib.Data.Finset.NoncommProd` — Products (respectively, sums) over a finset or a multiset.
- `Mathlib.Data.Finset.Option` — Finite sets in `Option α`
- `Mathlib.Data.Finset.Order` — Finsets of ordered types
- `Mathlib.Data.Finset.PImage` — Image of a `Finset α` under a partially defined function
- `Mathlib.Data.Finset.Pairwise` — Relations holding pairwise on finite sets
- `Mathlib.Data.Finset.Pi` — The Cartesian product of finsets
- `Mathlib.Data.Finset.PiInduction` — Induction principles for `∀ i, Finset (α i)`
- `Mathlib.Data.Finset.Piecewise` — Functions defined piecewise on a finset
- `Mathlib.Data.Finset.Powerset` — The powerset of a finset
- `Mathlib.Data.Finset.Preimage` — Preimage of a `Finset` under an injective map.
- `Mathlib.Data.Finset.Prod` — Finsets in product types
- `Mathlib.Data.Finset.Range` — Finite sets made of a range of elements.
- `Mathlib.Data.Finset.SDiff` — Difference of finite sets
- `Mathlib.Data.Finset.SMulAntidiagonal` — Antidiagonal for scalar multiplication as a `Finset`.
- `Mathlib.Data.Finset.Sigma` — Finite sets in a sigma type
- `Mathlib.Data.Finset.Slice` — `r`-sets and slice
- `Mathlib.Data.Finset.Sort` — Construct a sorted list from a finset.
- `Mathlib.Data.Finset.Sum` — Disjoint sum of finsets
- `Mathlib.Data.Finset.Sups` — Set family operations
- `Mathlib.Data.Finset.Sym` — Symmetric powers of a finset
- `Mathlib.Data.Finset.SymmDiff` — Symmetric difference of finite sets
- `Mathlib.Data.Finset.Union` — Unions of finite sets
- `Mathlib.Data.Finset.Update` — Update a function on a set of values
- `Mathlib.Data.Fintype.Basic` — Instances for finite types
- `Mathlib.Data.Fintype.BigOperators` — Big operators over a fintype
- `Mathlib.Data.Fintype.Card` — Cardinalities of finite types
- `Mathlib.Data.Fintype.CardEmbedding` — Number of embeddings
- `Mathlib.Data.Fintype.Defs` — Finite types
- `Mathlib.Data.Fintype.EquivFin` — Equivalences between `Fintype`, `Fin` and `Finite`
- `Mathlib.Data.Fintype.Fin` — The structure of `Fintype (Fin n)`
- `Mathlib.Data.Fintype.Inv` — Computable inverses for injective/surjective functions on finite types
- `Mathlib.Data.Fintype.Lattice` — Lemmas relating fintypes and order/lattice structure.
- `Mathlib.Data.Fintype.List` — Fintype instance for nodup lists
- `Mathlib.Data.Fintype.OfMap` — Constructors for `Fintype`
- `Mathlib.Data.Fintype.Option` — Fintype instances for `Option`
- `Mathlib.Data.Fintype.Order` — Order structures on finite types
- `Mathlib.Data.Fintype.Parity` — The cardinality of `Fin 2` is even.
- `Mathlib.Data.Fintype.Perm` — `Fintype` instances for `Equiv` and `Perm`
- `Mathlib.Data.Fintype.Pi` — Fintype instances for pi types
- `Mathlib.Data.Fintype.Pigeonhole` — Pigeonhole principles in finite types
- `Mathlib.Data.Fintype.Powerset` — fintype instance for `Set α`, when `α` is a fintype
- `Mathlib.Data.Fintype.Prod` — fintype instance for the product of two fintypes.
- `Mathlib.Data.Fintype.Quotient` — Quotients of families indexed by a finite type
- `Mathlib.Data.Fintype.Sets` — Subsets of finite types
- `Mathlib.Data.Fintype.Shrink` — Fintype instance for `Shrink`
- `Mathlib.Data.Fintype.Sigma` — fintype instances for sigma types
- `Mathlib.Data.Fintype.Sort` — Sorting a finite type
- `Mathlib.Data.Fintype.Sum` — Fintypes and sum types
- `Mathlib.Data.Fintype.Units`
- `Mathlib.Data.Fintype.Vector` — `Vector α n` and `Sym α n` are fintypes when `α` is.
- `Mathlib.Data.Fintype.WithTopBot` — Fintype instances for `WithTop α` and `WithBot α`
- `Mathlib.Data.Multiset.AddSub` — Sum and difference of multisets
- `Mathlib.Data.Multiset.Antidiagonal` — The antidiagonal on a multiset.
- `Mathlib.Data.Multiset.Basic` — Basic results on multisets
- `Mathlib.Data.Multiset.Bind` — Bind operation for multisets
- `Mathlib.Data.Multiset.Count` — Counting multiplicity in a multiset
- `Mathlib.Data.Multiset.Dedup` — Erasing duplicates in a multiset.
- `Mathlib.Data.Multiset.Defs` — Multisets
- `Mathlib.Data.Multiset.DershowitzManna` — Dershowitz-Manna ordering
- `Mathlib.Data.Multiset.Filter` — Filtering multisets by a predicate
- `Mathlib.Data.Multiset.Find` — Finding subsingleton elements within multisets
- `Mathlib.Data.Multiset.FinsetOps` — Preparations for defining operations on `Finset`.
- `Mathlib.Data.Multiset.Fintype` — Multiset coercion to type
- `Mathlib.Data.Multiset.Fold` — The fold operation for a commutative associative operation over a multiset.
- `Mathlib.Data.Multiset.Functor` — Functoriality of `Multiset`.
- `Mathlib.Data.Multiset.Interval` — Finite intervals of multisets
- `Mathlib.Data.Multiset.Lattice` — Lattice operations on multisets
- `Mathlib.Data.Multiset.MapFold` — Mapping and folding multisets
- `Mathlib.Data.Multiset.NatAntidiagonal` — Antidiagonals in ℕ × ℕ as multisets
- `Mathlib.Data.Multiset.OrderedMonoid`
- `Mathlib.Data.Multiset.Pairwise` — Pairwise relations on a multiset
- `Mathlib.Data.Multiset.Pi` — The Cartesian product of multisets
- `Mathlib.Data.Multiset.Powerset` — The powerset of a multiset
- `Mathlib.Data.Multiset.Range` — `Multiset.range n` gives `{0, 1, ..., n-1}` as a multiset.
- `Mathlib.Data.Multiset.Replicate` — Repeating elements in multisets
- `Mathlib.Data.Multiset.Sections` — Sections of a multiset
- `Mathlib.Data.Multiset.Sort` — Construct a sorted list from a multiset.
- `Mathlib.Data.Multiset.Sum` — Disjoint sum of multisets
- `Mathlib.Data.Multiset.Sym` — Unordered tuples of elements of a multiset
- `Mathlib.Data.Multiset.UnionInter` — Distributive lattice structure on multisets
- `Mathlib.Data.Multiset.ZeroCons` — Definition of `0` and `::ₘ`
- `Mathlib.Data.Sym.Basic` — Symmetric powers
- `Mathlib.Data.Sym.Card` — Stars and bars
- `Mathlib.Data.Sym.NatCard` — `Nat.card` versions of `Fintype.card` lemmas on `Sym`
- `Mathlib.Data.Sym.Sym2` — The symmetric square
- `Mathlib.Data.Sym.Sym2.Card` — Cardinality of `Sym2`
- `Mathlib.Data.Sym.Sym2.Finsupp` — Finitely supported functions from the symmetric square
- `Mathlib.Data.Sym.Sym2.Init` — Sym2 Rule Set
- `Mathlib.Data.Sym.Sym2.Order`

## 3. Lists, vectors and sequences

*Source:* best practice (definitions before use; one subject per chapter) · 118 modules

- `Mathlib.Data.BitVec` — Basic Theorems About Bitvectors
- `Mathlib.Data.Char` — More `Char` instances
- `Mathlib.Data.DList.Instances` — Traversable instance for DLists
- `Mathlib.Data.Holor` — Basic properties of holors
- `Mathlib.Data.LawfulXor.Basic` — The `LawfulXor` typeclass
- `Mathlib.Data.LawfulXor.Equiv` — LawfulXor equivalences
- `Mathlib.Data.List.AList` — Association Lists
- `Mathlib.Data.List.Basic` — Basic properties of lists
- `Mathlib.Data.List.Chain` — Relation chain
- `Mathlib.Data.List.ChainOfFn` — Lemmas about `IsChain` and `ofFn`
- `Mathlib.Data.List.Count` — Counting in lists
- `Mathlib.Data.List.Cycle` — Cycles of a list
- `Mathlib.Data.List.Dedup` — Erasure of duplicates in a list
- `Mathlib.Data.List.Defs` — Definitions on lists
- `Mathlib.Data.List.Destutter` — Destuttering of Lists
- `Mathlib.Data.List.DropRight` — Dropping or taking from lists on the right
- `Mathlib.Data.List.Duplicate` — List duplicates
- `Mathlib.Data.List.Enum` — Properties of `List.enum`
- `Mathlib.Data.List.FinRange` — Lists of elements of `Fin n`
- `Mathlib.Data.List.Find` — Lemmas about `List.find?`
- `Mathlib.Data.List.Flatten` — Join of a list of lists
- `Mathlib.Data.List.Fold` — Bird–Wadler duality of list folds
- `Mathlib.Data.List.Forall2` — Double universal quantification on a list
- `Mathlib.Data.List.GetD` — getD and getI
- `Mathlib.Data.List.Indexes` — Lemmas about `List.*Idx` functions.
- `Mathlib.Data.List.Induction` — Induction principles for lists
- `Mathlib.Data.List.Infix` — Prefixes, suffixes, infixes
- `Mathlib.Data.List.InsertIdx` — insertIdx
- `Mathlib.Data.List.Interleave` — Interleaving lists
- `Mathlib.Data.List.Intervals` — Intervals in ℕ
- `Mathlib.Data.List.Iterate` — iterate
- `Mathlib.Data.List.Lattice` — Lattice structure of lists
- `Mathlib.Data.List.Lemmas` — Some lemmas about lists involving sets
- `Mathlib.Data.List.Lex` — Lexicographic ordering of lists.
- `Mathlib.Data.List.Lookmap` — `List.lookmap`
- `Mathlib.Data.List.Map2` — Map₂ Lemmas
- `Mathlib.Data.List.MinMax` — Minimum and maximum of lists
- `Mathlib.Data.List.ModifyLast` — `List.modifyLast`
- `Mathlib.Data.List.Monad` — Monad instances for `List`
- `Mathlib.Data.List.NatAntidiagonal` — Antidiagonals in ℕ × ℕ as lists
- `Mathlib.Data.List.Nodup` — Lists with no duplicates
- `Mathlib.Data.List.NodupEquivFin` — Equivalence between `Fin (length l)` and elements of a list
- `Mathlib.Data.List.OfFn` — Lists from functions
- `Mathlib.Data.List.OffDiag` — Definition and basic properties of `List.offDiag`
- `Mathlib.Data.List.Pairwise` — Pairwise relations on a list
- `Mathlib.Data.List.Palindrome` — Palindromes
- `Mathlib.Data.List.PeriodicityLemma` — Periods of words (Lists)
- `Mathlib.Data.List.Perm.Basic` — List Permutations
- `Mathlib.Data.List.Perm.Lattice` — List Permutations and list lattice operations.
- `Mathlib.Data.List.Perm.Subperm` — List Sub-permutations
- `Mathlib.Data.List.Permutation` — Permutations of a list
- `Mathlib.Data.List.Pi` — The Cartesian product of lists
- `Mathlib.Data.List.Prime` — Products of lists of prime elements.
- `Mathlib.Data.List.ProdSigma` — Lists in product and sigma types
- `Mathlib.Data.List.Range` — Ranges of naturals as lists
- `Mathlib.Data.List.ReduceOption` — Properties of `List.reduceOption`
- `Mathlib.Data.List.Rotate` — List rotation
- `Mathlib.Data.List.Sections` — List sections
- `Mathlib.Data.List.Shortlex` — Shortlex ordering of lists.
- `Mathlib.Data.List.Sigma` — Utilities for lists of sigmas
- `Mathlib.Data.List.SignVariations` — Sign variations of a list
- `Mathlib.Data.List.Sort` — Sorting algorithms on lists
- `Mathlib.Data.List.SplitBy` — Split a list into contiguous runs of elements which pairwise satisfy a relation.
- `Mathlib.Data.List.SplitLengths` — Splitting a list to chunks of specified lengths
- `Mathlib.Data.List.Sublists` — sublists
- `Mathlib.Data.List.Sym` — Unordered tuples of elements of a list
- `Mathlib.Data.List.TFAE` — The Following Are Equivalent
- `Mathlib.Data.List.TakeDrop` — `Take` and `Drop` lemmas for lists
- `Mathlib.Data.List.TakeWhile` — `List.takeWhile` and `List.dropWhile`
- `Mathlib.Data.List.ToFinsupp` — Lists as finsupp
- `Mathlib.Data.List.Triplewise` — Triplewise predicates on list.
- `Mathlib.Data.List.Zip` — zip & unzip
- `Mathlib.Data.Ordmap.Invariants` — Invariants for the verification of `Ordnode`
- `Mathlib.Data.Ordmap.Ordnode` — Ordered sets
- `Mathlib.Data.Ordmap.Ordset` — Verification of `Ordnode`
- `Mathlib.Data.PFunctor.Multivariate.Basic` — Multivariate polynomial functors.
- `Mathlib.Data.PFunctor.Multivariate.M` — The M construction as a multivariate polynomial functor.
- `Mathlib.Data.PFunctor.Multivariate.W` — The W construction as a multivariate polynomial functor.
- `Mathlib.Data.PFunctor.Univariate.Basic` — Polynomial Functors
- `Mathlib.Data.PFunctor.Univariate.M` — M-types
- `Mathlib.Data.QPF.Multivariate.Basic` — Multivariate quotients of polynomial functors.
- `Mathlib.Data.QPF.Multivariate.Constructions.Cofix` — The final co-algebra of a multivariate qpf is again a qpf.
- `Mathlib.Data.QPF.Multivariate.Constructions.Comp` — The composition of QPFs is itself a QPF
- `Mathlib.Data.QPF.Multivariate.Constructions.Const` — Constant functors are QPFs
- `Mathlib.Data.QPF.Multivariate.Constructions.Fix` — The initial algebra of a multivariate qpf is again a qpf.
- `Mathlib.Data.QPF.Multivariate.Constructions.Prj` — Projection functors as QPFs
- `Mathlib.Data.QPF.Multivariate.Constructions.Quot` — The quotient of QPF is itself a QPF
- `Mathlib.Data.QPF.Multivariate.Constructions.Sigma` — Dependent product and sum of QPFs are QPFs
- `Mathlib.Data.QPF.Univariate.Basic` — Quotients of Polynomial Functors
- `Mathlib.Data.Semiquot` — Semiquotients
- `Mathlib.Data.Seq.Basic` — Basic properties of sequences (possibly infinite lists)
- `Mathlib.Data.Seq.Computation` — Coinductive formalization of unbounded computations.
- `Mathlib.Data.Seq.Defs` — Possibly infinite lists
- `Mathlib.Data.Seq.Parallel` — Parallel computation
- `Mathlib.Data.Stream.Defs` — Definition of `Stream'` and functions on streams
- `Mathlib.Data.Stream.Init` — Streams a.k.a. infinite lists a.k.a. infinite sequences
- `Mathlib.Data.String.Basic` — Strings
- `Mathlib.Data.String.Defs` — Definitions for `String`
- `Mathlib.Data.String.Lemmas` — Miscellaneous lemmas about strings
- `Mathlib.Data.Tree.Basic` — Binary tree
- `Mathlib.Data.Tree.Get` — Binary tree get operation
- `Mathlib.Data.Tree.Traversable` — Traversable Binary Tree
- `Mathlib.Data.TypeVec` — Tuples of types, and their categorical structure.
- `Mathlib.Data.UInt` — Adds Mathlib specific instances to the `UIntX` data types.
- `Mathlib.Data.Vector.Basic` — Additional theorems and definitions about the `Vector` type
- `Mathlib.Data.Vector.Defs` — The type `List.Vector`
- `Mathlib.Data.Vector.MapLemmas` — Normalization lemmas for `map` and `mapAccumr` on vectors
- `Mathlib.Data.Vector.Mem` — Theorems about membership of elements in vectors
- `Mathlib.Data.Vector.Snoc` — Appending to the back of a vector
- `Mathlib.Data.Vector.Zip` — The `zipWith` operation on vectors.
- `Mathlib.Data.Vector3` — Alternate definition of `Vector` in terms of `Fin2`
- `Mathlib.Data.W.Basic` — W types
- `Mathlib.Data.W.Cardinal` — Cardinality of W-types
- `Mathlib.Data.W.Constructions` — Examples of W-types
- `Mathlib.Data.WSeq.Basic` — Partially defined possibly infinite lists
- `Mathlib.Data.WSeq.Defs` — Miscellaneous definitions concerning weak sequences
- `Mathlib.Data.WSeq.Productive` — Productive weak sequences
- `Mathlib.Data.WSeq.Relation` — Relations between and equivalence of weak sequences

## 4. Finitely supported functions

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §1, no. 11 (direct sums) · 45 modules

- `Mathlib.Data.DFinsupp.BigOperators` — Dependent functions with finite support
- `Mathlib.Data.DFinsupp.Defs` — Dependent functions with finite support
- `Mathlib.Data.DFinsupp.Encodable` — `Encodable` and `Countable` instances for `Π₀ i, α i`
- `Mathlib.Data.DFinsupp.Ext` — Extensionality principles for `DFinsupp`
- `Mathlib.Data.DFinsupp.FiniteInfinite` — Finiteness and infiniteness of the `DFinsupp` type
- `Mathlib.Data.DFinsupp.Interval` — Finite intervals of finitely supported functions
- `Mathlib.Data.DFinsupp.Lex` — Lexicographic order on finitely supported dependent functions
- `Mathlib.Data.DFinsupp.Module` — Group actions on `DFinsupp`
- `Mathlib.Data.DFinsupp.Multiset` — Equivalence between `Multiset` and `ℕ`-valued finitely supported functions
- `Mathlib.Data.DFinsupp.NeLocus` — Locus of unequal values of finitely supported dependent functions
- `Mathlib.Data.DFinsupp.Notation` — Notation for `DFinsupp`
- `Mathlib.Data.DFinsupp.Order` — Pointwise order on finitely supported dependent functions
- `Mathlib.Data.DFinsupp.Sigma` — `DFinsupp` on `Sigma` types
- `Mathlib.Data.DFinsupp.Small` — Smallness of the `DFinsupp` type
- `Mathlib.Data.DFinsupp.Submonoid` — `DFinsupp` and submonoids
- `Mathlib.Data.DFinsupp.WellFounded` — Well-foundedness of the lexicographic and product orders on `DFinsupp` and `Pi`
- `Mathlib.Data.Finsupp.AList` — Connections between `Finsupp` and `AList`
- `Mathlib.Data.Finsupp.Antidiagonal` — The `Finsupp` counterpart of `Multiset.antidiagonal`.
- `Mathlib.Data.Finsupp.Basic` — Miscellaneous definitions, lemmas, and constructions using finsupp
- `Mathlib.Data.Finsupp.BigOperators` — Sums of collections of Finsupp, and their support
- `Mathlib.Data.Finsupp.Defs` — Type of functions with finite support
- `Mathlib.Data.Finsupp.Encodable` — `Encodable` and `Countable` instances for `α →₀ β`
- `Mathlib.Data.Finsupp.Ext` — Extensionality for maps on `Finsupp`
- `Mathlib.Data.Finsupp.Fin` — `cons` and `tail` for maps `Fin n →₀ M`
- `Mathlib.Data.Finsupp.Fintype` — Finiteness and infiniteness of `Finsupp`
- `Mathlib.Data.Finsupp.Indicator` — Building finitely supported functions off finsets
- `Mathlib.Data.Finsupp.Interval` — Finite intervals of finitely supported functions
- `Mathlib.Data.Finsupp.Lex` — Lexicographic order on finitely supported functions
- `Mathlib.Data.Finsupp.MonomialOrder` — Monomial orders
- `Mathlib.Data.Finsupp.MonomialOrder.DegLex` — Homogeneous lexicographic monomial ordering
- `Mathlib.Data.Finsupp.Multiset` — Equivalence between `Multiset` and `ℕ`-valued finitely supported functions
- `Mathlib.Data.Finsupp.NeLocus` — Locus of unequal values of finitely supported functions
- `Mathlib.Data.Finsupp.Notation` — Notation for `Finsupp`
- `Mathlib.Data.Finsupp.Option` — Operations on `Finsupp`s with an `Option` domain
- `Mathlib.Data.Finsupp.Order` — Pointwise order on finitely supported functions
- `Mathlib.Data.Finsupp.PWO` — Partial well ordering on finsupps
- `Mathlib.Data.Finsupp.Pointwise` — The pointwise product on `Finsupp`.
- `Mathlib.Data.Finsupp.Quotient` — Lifts a `Finsupp` from an underlying type to a `Finsupp` on a quotient
- `Mathlib.Data.Finsupp.SMul` — Declarations about scalar multiplication on `Finsupp`
- `Mathlib.Data.Finsupp.SMulWithZero` — Scalar multiplication on `Finsupp`
- `Mathlib.Data.Finsupp.Sigma` — Embedding a finitely supported function into a sigma type summand
- `Mathlib.Data.Finsupp.Single` — Finitely supported functions on exactly one point
- `Mathlib.Data.Finsupp.ToDFinsupp` — Conversion between `Finsupp` and homogeneous `DFinsupp`
- `Mathlib.Data.Finsupp.Weight` — weights of Finsupp functions
- `Mathlib.Data.Finsupp.WellFounded` — Well-foundedness of the lexicographic and product orders on `Finsupp`

# Part 2. Numbers

## 5. Natural numbers

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §3–§5 · 111 modules

- `Mathlib.Data.ENat.Basic` — Definition and basic properties of extended natural numbers
- `Mathlib.Data.ENat.BigOperators` — Sum of suprema in `ENat`
- `Mathlib.Data.ENat.Defs` — Definition and notation for extended natural numbers
- `Mathlib.Data.ENat.Lattice` — Extended natural numbers form a complete linear order
- `Mathlib.Data.ENat.Monoid` — `LinearOrderedAddCommMonoidWithTop` structure on `ENat`
- `Mathlib.Data.ENat.Pow` — Powers of extended natural numbers
- `Mathlib.Data.ENat.SuccOrder`
- `Mathlib.Data.Nat.Basic` — Basic operations on the natural numbers
- `Mathlib.Data.Nat.BinaryRec` — Binary recursion on `Nat`
- `Mathlib.Data.Nat.BitIndices` — Bit Indices
- `Mathlib.Data.Nat.Bits` — Additional properties of binary recursion on `Nat`
- `Mathlib.Data.Nat.Bitwise` — Bitwise operations on natural numbers
- `Mathlib.Data.Nat.Cast.Basic` — Cast of natural numbers (additional theorems)
- `Mathlib.Data.Nat.Cast.Commute` — Cast of natural numbers: lemmas about `Commute`
- `Mathlib.Data.Nat.Cast.Defs` — Cast of natural numbers
- `Mathlib.Data.Nat.Cast.Field` — Cast of naturals into fields
- `Mathlib.Data.Nat.Cast.NeZero` — Lemmas about nonzero elements of an `AddMonoidWithOne`
- `Mathlib.Data.Nat.Cast.Order.Basic` — Cast of natural numbers: lemmas about order
- `Mathlib.Data.Nat.Cast.Order.Field` — Cast of naturals into ordered fields
- `Mathlib.Data.Nat.Cast.Order.Ring` — Cast of natural numbers: lemmas about bundled ordered semirings
- `Mathlib.Data.Nat.Cast.Pi` — Cast of natural numbers to function types
- `Mathlib.Data.Nat.Cast.Prod` — The product of two `AddMonoidWithOne`s.
- `Mathlib.Data.Nat.Cast.SetInterval` — Images of intervals under `Nat.cast : ℕ → ℤ`
- `Mathlib.Data.Nat.Cast.Synonym`
- `Mathlib.Data.Nat.Cast.WithTop` — Lemma about the coercion `ℕ → WithBot ℕ`.
- `Mathlib.Data.Nat.ChineseRemainder` — Chinese Remainder Theorem
- `Mathlib.Data.Nat.Choose.Basic` — Binomial coefficients
- `Mathlib.Data.Nat.Choose.Bounds` — Inequalities for binomial coefficients
- `Mathlib.Data.Nat.Choose.Cast` — Cast of binomial coefficients
- `Mathlib.Data.Nat.Choose.Central` — Central binomial coefficients
- `Mathlib.Data.Nat.Choose.Consecutive` — Binomial coefficients and consecutive products
- `Mathlib.Data.Nat.Choose.Dvd` — Divisibility properties of binomial coefficients
- `Mathlib.Data.Nat.Choose.Factorization` — Factorization of Binomial Coefficients
- `Mathlib.Data.Nat.Choose.Lucas` — Lucas's theorem
- `Mathlib.Data.Nat.Choose.Multinomial` — Multinomial
- `Mathlib.Data.Nat.Choose.Sum` — Sums of binomial coefficients
- `Mathlib.Data.Nat.Choose.Vandermonde` — Vandermonde's identity
- `Mathlib.Data.Nat.Count` — Counting on ℕ
- `Mathlib.Data.Nat.Digits.Defs` — Digits of a natural number
- `Mathlib.Data.Nat.Digits.Div` — Divisibility tests for natural numbers in terms of digits.
- `Mathlib.Data.Nat.Digits.Lemmas` — Digits of a natural number
- `Mathlib.Data.Nat.Dist` — Distance function on ℕ
- `Mathlib.Data.Nat.DvdSequence` — Divisibility sequences
- `Mathlib.Data.Nat.EvenOddRec` — A recursion principle based on even and odd numbers.
- `Mathlib.Data.Nat.Factorial.Basic` — Factorial and variants
- `Mathlib.Data.Nat.Factorial.BigOperators` — Factorial with big operators
- `Mathlib.Data.Nat.Factorial.Cast` — Cast of factorials
- `Mathlib.Data.Nat.Factorial.DoubleFactorial` — Double factorials
- `Mathlib.Data.Nat.Factorial.NatCast` — Invertibility of factorials
- `Mathlib.Data.Nat.Factorial.SuperFactorial` — Superfactorial
- `Mathlib.Data.Nat.Factorization.Basic` — Basic lemmas on prime factorizations
- `Mathlib.Data.Nat.Factorization.Defs` — Prime factorizations
- `Mathlib.Data.Nat.Factorization.Divisors` — Results about divisors and factorizations
- `Mathlib.Data.Nat.Factorization.Induction` — Induction principles involving factorizations
- `Mathlib.Data.Nat.Factorization.LCM` — Lemmas about `factorizationLCMLeft`
- `Mathlib.Data.Nat.Factorization.PrimePow` — Prime powers and factorizations
- `Mathlib.Data.Nat.Factorization.Root` — Roots of natural numbers, rounded up and down
- `Mathlib.Data.Nat.Factors` — Prime numbers
- `Mathlib.Data.Nat.Fib.Basic` — Fibonacci numbers
- `Mathlib.Data.Nat.Fib.Zeckendorf` — Zeckendorf's Theorem
- `Mathlib.Data.Nat.Find` — `Nat.find` and `Nat.findGreatest`
- `Mathlib.Data.Nat.GCD.Basic` — Properties of `Nat.gcd`, `Nat.lcm`, and `Nat.Coprime`
- `Mathlib.Data.Nat.GCD.BigOperators` — Lemmas about coprimality with big products.
- `Mathlib.Data.Nat.GCD.Prime` — Lemmas related to `Nat.Prime` and `lcm`
- `Mathlib.Data.Nat.Hyperoperation` — Hyperoperation sequence
- `Mathlib.Data.Nat.Init` — Basic operations on the natural numbers
- `Mathlib.Data.Nat.Lattice`
- `Mathlib.Data.Nat.Log` — Natural number logarithms
- `Mathlib.Data.Nat.MaxPowDiv` — The maximal power of one natural number dividing another
- `Mathlib.Data.Nat.MaxPrimeFac` — Greatest prime factor of a natural number
- `Mathlib.Data.Nat.ModEq` — Congruences modulo a natural number
- `Mathlib.Data.Nat.Multiplicity` — Natural number multiplicity
- `Mathlib.Data.Nat.Notation` — Notation `ℕ` for the natural numbers.
- `Mathlib.Data.Nat.Nth` — The `n`th Number Satisfying a Predicate
- `Mathlib.Data.Nat.NthRoot.Defs` — Definition of `Nat.nthRoot`
- `Mathlib.Data.Nat.Order.Lemmas` — Further lemmas about the natural numbers
- `Mathlib.Data.Nat.PSub` — Partial predecessor and partial subtraction on the natural numbers
- `Mathlib.Data.Nat.PadicValNat` — The p-adic valuation on natural numbers
- `Mathlib.Data.Nat.Pairing` — Naturals pairing function
- `Mathlib.Data.Nat.Periodic` — Periodic Functions on ℕ
- `Mathlib.Data.Nat.Prime.Basic` — Prime numbers
- `Mathlib.Data.Nat.Prime.Defs` — Prime numbers
- `Mathlib.Data.Nat.Prime.Factorial` — Prime natural numbers and the factorial operator
- `Mathlib.Data.Nat.Prime.Infinite` — Infinitude of the primes
- `Mathlib.Data.Nat.Prime.Int` — Prime numbers in the naturals and the integers
- `Mathlib.Data.Nat.Prime.Nth` — The Nth primes
- `Mathlib.Data.Nat.Prime.Pow` — Prime numbers
- `Mathlib.Data.Nat.PrimeFin` — Prime numbers
- `Mathlib.Data.Nat.Set` — Recursion on the natural numbers and `Set.range`
- `Mathlib.Data.Nat.Size` — Lemmas about `Nat.size` and `Nat.shiftLeft`
- `Mathlib.Data.Nat.Sqrt` — Properties of the natural number square root function.
- `Mathlib.Data.Nat.Squarefree` — Lemmas about squarefreeness of natural numbers
- `Mathlib.Data.Nat.SuccPred`
- `Mathlib.Data.Nat.Totient` — Euler's totient function
- `Mathlib.Data.Nat.Upto` — `Nat.Upto`
- `Mathlib.Data.Nat.WithBot` — `WithBot ℕ`
- `Mathlib.Data.Num.Basic` — Binary representation of integers using inductive types
- `Mathlib.Data.Num.Bitwise` — Bitwise operations using binary representation of integers
- `Mathlib.Data.Num.Lemmas` — Properties of the binary representation of integers
- `Mathlib.Data.Num.Prime` — Primality for binary natural numbers
- `Mathlib.Data.Num.ZNum` — Properties of the `ZNum` representation of integers
- `Mathlib.Data.PNat.Basic` — The positive natural numbers
- `Mathlib.Data.PNat.Defs` — The positive natural numbers
- `Mathlib.Data.PNat.Equiv` — The equivalence between `ℕ+` and `ℕ`
- `Mathlib.Data.PNat.Factors` — Prime factors of nonzero naturals
- `Mathlib.Data.PNat.Find` — Explicit least witnesses to existentials on positive natural numbers
- `Mathlib.Data.PNat.Interval` — Finite intervals of positive naturals
- `Mathlib.Data.PNat.Notation` — Definition and notation for positive natural numbers
- `Mathlib.Data.PNat.Order`
- `Mathlib.Data.PNat.Prime` — Primality and GCD on pnat
- `Mathlib.Data.PNat.Xgcd` — Euclidean algorithm for ℕ

## 6. Integers and integers mod n

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §2 and §9 · 44 modules

- `Mathlib.Data.Int.AbsoluteValue`
- `Mathlib.Data.Int.Associated` — Associated elements and the integers
- `Mathlib.Data.Int.Basic` — Basic operations on the integers
- `Mathlib.Data.Int.Bitwise` — Bitwise operations on integers
- `Mathlib.Data.Int.CardIntervalMod` — Counting elements in an interval with given residue
- `Mathlib.Data.Int.Cast.Basic` — Cast of integers (additional theorems)
- `Mathlib.Data.Int.Cast.Defs` — Cast of integers
- `Mathlib.Data.Int.Cast.Field` — Cast of integers into fields
- `Mathlib.Data.Int.Cast.Lemmas` — Cast of integers (additional theorems)
- `Mathlib.Data.Int.Cast.Pi` — Cast of integers to function types
- `Mathlib.Data.Int.Cast.Prod` — The product of two `AddGroupWithOne`s.
- `Mathlib.Data.Int.CharZero` — Injectivity of `Int.Cast` into characteristic zero rings and fields.
- `Mathlib.Data.Int.ConditionallyCompleteOrder`
- `Mathlib.Data.Int.DivMod` — Basic lemmas about division and modulo for integers
- `Mathlib.Data.Int.Fib.Basic` — Fibonacci numbers extended onto the integers
- `Mathlib.Data.Int.Fib.Lemmas` — Cassini and Catalan identities for the Fibonacci numbers
- `Mathlib.Data.Int.GCD` — Extended GCD and divisibility over ℤ
- `Mathlib.Data.Int.Init` — Basic operations on the integers
- `Mathlib.Data.Int.Interval` — Finite intervals of integers
- `Mathlib.Data.Int.LeastGreatest`
- `Mathlib.Data.Int.Lemmas` — Miscellaneous lemmas about the integers
- `Mathlib.Data.Int.Log` — Integer logarithms in a field with respect to a natural base
- `Mathlib.Data.Int.ModEq` — Congruences modulo an integer
- `Mathlib.Data.Int.NatAbs` — Lemmas about `Int.natAbs`
- `Mathlib.Data.Int.NatPrime` — Lemmas about `Nat.Prime` using `Int`s
- `Mathlib.Data.Int.Notation` — Notation `ℤ` for the integers.
- `Mathlib.Data.Int.Order.Basic` — The order relation on the integers
- `Mathlib.Data.Int.Order.Lemmas` — Further lemmas about the integers
- `Mathlib.Data.Int.Order.Units` — Lemmas about units in `ℤ`, which interact with the order structure.
- `Mathlib.Data.Int.Range` — Intervals in ℤ
- `Mathlib.Data.Int.Sqrt` — Square root of integers
- `Mathlib.Data.Int.Star`
- `Mathlib.Data.Int.SuccPred`
- `Mathlib.Data.Int.WithZero` — WithZero
- `Mathlib.Data.ZMod.Aut` — Automorphism Group of `ZMod`.
- `Mathlib.Data.ZMod.Basic` — Integers mod `n`
- `Mathlib.Data.ZMod.Coprime` — Coprimality and vanishing
- `Mathlib.Data.ZMod.Defs` — Definition of `ZMod n` + basic results.
- `Mathlib.Data.ZMod.Factorial` — Facts about factorials in ZMod
- `Mathlib.Data.ZMod.IntUnitsPower` — The power operator on `ℤˣ` by `ZMod 2`, `ℕ`, and `ℤ`
- `Mathlib.Data.ZMod.QuotientGroup` — `ZMod n` and quotient groups / rings
- `Mathlib.Data.ZMod.QuotientRing` — `ZMod n` and quotient groups / rings
- `Mathlib.Data.ZMod.Units` — Lemmas about units in `ZMod`.
- `Mathlib.Data.ZMod.ValMinAbs` — Absolute value in `ZMod n`

## 7. Rational numbers

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §9 · 25 modules

- `Mathlib.Data.Dyadic`
- `Mathlib.Data.Dyadic.Basic` — Dyadic rationals form an ordered ring
- `Mathlib.Data.NNRat.BigOperators` — Casting lemmas for non-negative rational numbers involving sums and products
- `Mathlib.Data.NNRat.Defs` — Nonnegative rationals
- `Mathlib.Data.NNRat.Encodable` — The nonnegative rationals are `Encodable`.
- `Mathlib.Data.NNRat.Floor` — Floor Function for Non-negative Rational Numbers
- `Mathlib.Data.NNRat.Lemmas` — Field and action structures on the nonnegative rationals
- `Mathlib.Data.Rat.BigOperators` — Casting lemmas for rational numbers involving sums and products
- `Mathlib.Data.Rat.Cardinal`
- `Mathlib.Data.Rat.Cast.CharZero` — Casts of rational numbers into characteristic zero fields (or division rings).
- `Mathlib.Data.Rat.Cast.Defs` — Casts for Rational Numbers
- `Mathlib.Data.Rat.Cast.Lemmas` — Some exiled lemmas about casting
- `Mathlib.Data.Rat.Cast.OfScientific` — Scientific notation for characteristic-zero fields
- `Mathlib.Data.Rat.Cast.Order` — Casts of rational numbers into linear ordered fields.
- `Mathlib.Data.Rat.Defs` — Basics for the Rational Numbers
- `Mathlib.Data.Rat.Denumerable` — Denumerability of ℚ
- `Mathlib.Data.Rat.Encodable` — The rationals are `Encodable`.
- `Mathlib.Data.Rat.Floor` — Floor Function for Rational Numbers
- `Mathlib.Data.Rat.Init` — Basic definitions around the rational numbers
- `Mathlib.Data.Rat.Lemmas` — Further lemmas for the Rational Numbers
- `Mathlib.Data.Rat.NatSqrt.Defs` — Rational approximations to square roots of naturals
- `Mathlib.Data.Rat.NatSqrt.Real`
- `Mathlib.Data.Rat.Sqrt` — Square root on rational numbers
- `Mathlib.Data.Rat.Squarefree` — Squarefree rationals
- `Mathlib.Data.Rat.Star`

## 8. Real and extended real numbers

*Source:* Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. IV · 28 modules

- `Mathlib.Data.ENNReal.Action`
- `Mathlib.Data.ENNReal.Basic`
- `Mathlib.Data.ENNReal.BigOperators`
- `Mathlib.Data.ENNReal.Holder`
- `Mathlib.Data.ENNReal.Inv`
- `Mathlib.Data.ENNReal.Lemmas`
- `Mathlib.Data.ENNReal.Operations`
- `Mathlib.Data.ENNReal.Real`
- `Mathlib.Data.EReal.Basic` — The extended real numbers
- `Mathlib.Data.EReal.BigOperators` — Big operators on extended real numbers
- `Mathlib.Data.EReal.DedekindCut` — The Dedekind completion of the rationals
- `Mathlib.Data.EReal.Inv` — Absolute value, sign, inversion and division on extended real numbers
- `Mathlib.Data.EReal.Operations` — Addition, negation, subtraction and multiplication on extended real numbers
- `Mathlib.Data.FP.Basic` — Implementation of floating-point numbers (experimental).
- `Mathlib.Data.NNReal.Basic`
- `Mathlib.Data.NNReal.Defs`
- `Mathlib.Data.NNReal.Star`
- `Mathlib.Data.Real.Archimedean`
- `Mathlib.Data.Real.Basic`
- `Mathlib.Data.Real.ConjExponents`
- `Mathlib.Data.Real.ENatENNReal`
- `Mathlib.Data.Real.Embedding`
- `Mathlib.Data.Real.Hom`
- `Mathlib.Data.Real.Pointwise`
- `Mathlib.Data.Real.Sign`
- `Mathlib.Data.Real.Sqrt`
- `Mathlib.Data.Real.Star`
- `Mathlib.Data.Real.StarOrdered`

## 9. Complex numbers

*Source:* Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. VIII · 2 modules

- `Mathlib.Data.Complex.Basic`
- `Mathlib.Data.Complex.BigOperators`

## 10. Matrices

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §10 · 16 modules

- `Mathlib.Data.Matrix.Action`
- `Mathlib.Data.Matrix.Auto` — Automatically generated lemmas for working with concrete matrices
- `Mathlib.Data.Matrix.Basic` — Matrices
- `Mathlib.Data.Matrix.Basis` — Matrices with a single non-zero element.
- `Mathlib.Data.Matrix.Bilinear`
- `Mathlib.Data.Matrix.Block` — Block Matrices
- `Mathlib.Data.Matrix.Cartan`
- `Mathlib.Data.Matrix.ColumnRowPartitioned` — Block Matrices from Rows and Columns
- `Mathlib.Data.Matrix.Composition` — Composition of matrices
- `Mathlib.Data.Matrix.DMatrix` — Dependent-typed matrices
- `Mathlib.Data.Matrix.Diagonal` — Diagonal matrices
- `Mathlib.Data.Matrix.DualNumber`
- `Mathlib.Data.Matrix.Invertible`
- `Mathlib.Data.Matrix.Mul` — Matrix multiplication
- `Mathlib.Data.Matrix.PEquiv` — partial equivalences for matrices
- `Mathlib.Data.Matrix.Reflection` — Lemmas for concrete matrices `Matrix (Fin m) (Fin n) α`

## 11. Inequalities and analysis helpers

*Source:* best practice (definitions before use; one subject per chapter) · 3 modules

- `Mathlib.Data.Analysis.Filter` — Computational realization of filters (experimental)
- `Mathlib.Data.Analysis.Topology` — Computational realization of topological spaces (experimental)
- `Mathlib.Data.Ineq` — `Ineq` datatype

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.

