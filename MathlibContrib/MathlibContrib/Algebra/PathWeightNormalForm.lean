/-
Copyright (c) 2026 litlfred. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
-/
import MathlibContrib.RingTheory.BergmanDiamondLemma
import Mathlib.LinearAlgebra.TensorProduct.Basis

/-!
# Path weights of a rewriting strategy

Let `R` be a commutative ring and `X` a type of words. A *strategy* `s : X → X →₀ R` rewrites a word
`x` into the combination `s x`; a word that is left alone has `s x = single x 1`. A path of length
`n` from `x` picks one term at each step, and its *weight* is the product of the coefficients.

* `sum_paths`: the paths of length `n` from `x`, each with its weight at its end, add up to the
  result of `n` rewriting steps.
* `total_eq`: if each step keeps the class `π x` in a module `M`, then for every linear map `φ` on
  `M` the sum over paths of weight times `φ (π end)` is `φ (π x)`. It does not depend on the
  strategy or on the length.
* `pathSum_eq_repr`: if the paths end in normal words, whose classes form a basis of `M`, then the
  sum of the weights of the paths from `x` to the normal word `i` is the `i`-th coordinate of `π x`.
  So two strategies give the same sums (`pathSum_independent`).
* `pathSum_prod`: for a pair of independent words the sums multiply.
* `total_mul`, `cost_mul`: a linear map that is multiplicative on independent parts gives totals
  that multiply, and every homomorphism from units to an additive group gives an additive cost.
  No logarithm is needed.
* `pathSum_eq_of_resolvable`, `exists_steps`: for a rewriting system in a free algebra with a
  compatible order and resolvable ambiguities (a Gröbner–Shirshov basis), every strategy reaches
  normal words, and the path sums do not depend on the strategy.
* `braid_weight_eq_one`: if `T₁² = a T₁ + 1`, `T₂² = a T₂ + 1` and `T₁T₂T₁ = c T₂T₁T₂`, then `c = 1`
  as soon as `a` is regular and `T₂T₁T₂`, `T₂T₁` are linearly independent.

*Why it holds.* `n` steps are the `n`-th power of one linear map, whose expansion is the sum over
paths. Each step keeps the class, so the class of the result is the class of the word, and the
coordinates of a class in a basis are unique.

The sum runs over the paths of one strategy. If all orders of the steps were added, a word with two
separate places to rewrite would be counted twice.

TODO upstream: Mathlib.Algebra.FreeAlgebra.PathWeight
-/

namespace PathWeight

open Finsupp

variable {R X Y M M' ι κ : Type*} [CommRing R] [AddCommGroup M] [Module R M]
  [AddCommGroup M'] [Module R M']

/-- The paths of length `n` from `x` under the strategy `s`, as pairs (end, weight). -/
noncomputable def paths (s : X → X →₀ R) : ℕ → X → Multiset (X × R)
  | 0, x => {(x, 1)}
  | n + 1, x => (s x).support.val.bind fun y => (paths s n y).map fun p => (p.1, s x y * p.2)

/-- One rewriting step on combinations of words. -/
noncomputable def step (s : X → X →₀ R) : (X →₀ R) →ₗ[R] (X →₀ R) := linearCombination R s

/-- The sum of the weights of the paths of length `n` from `x` to `v`. -/
noncomputable def pathSum (s : X → X →₀ R) (n : ℕ) (x v : X) : R :=
  ((paths s n x).map fun p => single p.1 p.2 v).sum

theorem step_single (s : X → X →₀ R) (x : X) : step s (single x 1) = s x := by simp [step]

/-- A linear map of the result of `n` steps is the weighted sum over paths. -/
theorem map_pow_step (s : X → X →₀ R) (f : (X →₀ R) →ₗ[R] M) (n : ℕ) (x : X) :
    ((paths s n x).map fun p => p.2 • f (single p.1 1)).sum = f ((step s ^ n) (single x 1)) := by
  induction n generalizing x with
  | zero => simp [paths]
  | succ n ih =>
    rw [pow_succ, Module.End.mul_apply, step_single]
    conv_rhs => rw [← Finsupp.sum_single (s x), Finsupp.sum, map_sum, map_sum]
    rw [paths, Multiset.map_bind, Multiset.sum_bind, Finset.sum]
    congr 1
    refine Multiset.map_congr rfl fun y _ => ?_
    rw [← mul_one (s x y), ← smul_eq_mul, ← smul_single, map_smul, map_smul, ← ih y,
      Multiset.smul_sum, Multiset.map_map, Multiset.map_map]
    simp [mul_smul]

/-- The paths, each with its weight at its end, add up to the result of `n` steps. -/
theorem sum_paths (s : X → X →₀ R) (n : ℕ) (x : X) :
    ((paths s n x).map fun p => single p.1 p.2).sum = (step s ^ n) (single x 1) := by
  simpa using map_pow_step s LinearMap.id n x

theorem pathSum_eq (s : X → X →₀ R) (n : ℕ) (x v : X) :
    pathSum s n x v = (step s ^ n) (single x 1) v := by
  have := map_pow_step s (lapply v) n x
  rw [lapply_apply] at this
  rw [← this, pathSum]
  congr 1
  refine Multiset.map_congr rfl fun p _ => ?_
  rw [lapply_apply, ← smul_apply, smul_single, smul_eq_mul, mul_one]

section Class

variable {s : X → X →₀ R} {π : X → M}

/-- If each step keeps the class of a word, then `n` steps keep the class of a combination. -/
theorem class_pow_step (hs : ∀ x, linearCombination R π (s x) = π x) (n : ℕ) (a : X →₀ R) :
    linearCombination R π ((step s ^ n) a) = linearCombination R π a := by
  have h1 : linearCombination R π ∘ₗ step s = linearCombination R π := by
    ext x
    simp [step, hs]
  induction n with
  | zero => simp
  | succ n ih =>
    rw [pow_succ', Module.End.mul_apply, ← ih]
    exact LinearMap.congr_fun h1 _

/-- **Order does not matter, for any end weights.** For every linear map `φ` the sum over paths of
the weight times `φ` of the end is `φ` of the class of the word. -/
theorem total_eq (hs : ∀ x, linearCombination R π (s x) = π x) (φ : M →ₗ[R] M') (n : ℕ) (x : X) :
    ((paths s n x).map fun p => p.2 • φ (π p.1)).sum = φ (π x) := by
  have := map_pow_step s (φ ∘ₗ linearCombination R π) n x
  rw [LinearMap.comp_apply, class_pow_step hs] at this
  simpa using this

/-- The path sums to the normal words `nf i` are the coordinates of the class of the word. -/
theorem pathSum_eq_repr (hs : ∀ x, linearCombination R π (s x) = π x) (b : Module.Basis ι R M)
    {nf : ι → X} (hnf : Function.Injective nf) (hb : ∀ i, π (nf i) = b i) {n : ℕ} {x : X}
    (hn : ∀ v, (step s ^ n) (single x 1) v ≠ 0 → v ∈ Set.range nf) (i : ι) :
    pathSum s n x (nf i) = b.repr (π x) i := by
  classical
  rw [pathSum_eq]
  set a := (step s ^ n) (single x 1) with ha
  have hc : linearCombination R π a = π x := by rw [ha, class_pow_step hs]; simp
  have hm : mapDomain nf (comapDomain nf a hnf.injOn) = a :=
    mapDomain_comapDomain nf hnf a fun v hv => hn v (mem_support_iff.1 hv)
  have : π x = linearCombination R b (comapDomain nf a hnf.injOn) := by
    rw [← hc, ← hm, linearCombination_mapDomain, hm]
    congr 2
    exact funext hb
  rw [this, b.repr_linearCombination, comapDomain_apply]

/-- **Order does not matter.** Two strategies that keep classes and have reached normal words give
the same sum of path weights to each normal word. -/
theorem pathSum_independent {t : X → X →₀ R} (hs : ∀ x, linearCombination R π (s x) = π x)
    (ht : ∀ x, linearCombination R π (t x) = π x) (b : Module.Basis ι R M)
    {nf : ι → X} (hnf : Function.Injective nf) (hb : ∀ i, π (nf i) = b i) {n m : ℕ} {x : X}
    (hn : ∀ v, (step s ^ n) (single x 1) v ≠ 0 → v ∈ Set.range nf)
    (hm : ∀ v, (step t ^ m) (single x 1) v ≠ 0 → v ∈ Set.range nf) (i : ι) :
    pathSum s n x (nf i) = pathSum t m x (nf i) := by
  rw [pathSum_eq_repr hs b hnf hb hn, pathSum_eq_repr ht b hnf hb hm]

open TensorProduct in
/-- **Independent parts multiply.** `u` is any strategy on pairs of words, for example one that
mixes steps in the two parts. Its path sums are the products of the path sums of the parts. -/
theorem pathSum_prod {t : Y → Y →₀ R} {ρ : Y → M'} {u : X × Y → X × Y →₀ R}
    (hs : ∀ x, linearCombination R π (s x) = π x) (ht : ∀ y, linearCombination R ρ (t y) = ρ y)
    (hu : ∀ p, linearCombination R (fun p : X × Y => π p.1 ⊗ₜ[R] ρ p.2) (u p) = π p.1 ⊗ₜ ρ p.2)
    (b : Module.Basis ι R M) (c : Module.Basis κ R M') {nf : ι → X} {ng : κ → Y}
    (hnf : Function.Injective nf) (hng : Function.Injective ng) (hb : ∀ i, π (nf i) = b i)
    (hc : ∀ j, ρ (ng j) = c j) {n m l : ℕ} {x : X} {y : Y}
    (hn : ∀ v, (step s ^ n) (single x 1) v ≠ 0 → v ∈ Set.range nf)
    (hm : ∀ v, (step t ^ m) (single y 1) v ≠ 0 → v ∈ Set.range ng)
    (hl : ∀ v, (step u ^ l) (single (x, y) 1) v ≠ 0 → v ∈ Set.range (Prod.map nf ng))
    (i : ι) (j : κ) :
    pathSum u l (x, y) (nf i, ng j) = pathSum s n x (nf i) * pathSum t m y (ng j) := by
  rw [pathSum_eq_repr hs b hnf hb hn, pathSum_eq_repr ht c hng hc hm]
  have := pathSum_eq_repr hu (b.tensorProduct c) (hnf.prodMap hng)
    (fun k => by simp [hb, hc, Module.Basis.tensorProduct_apply']) hl (i, j)
  rw [Prod.map_apply] at this
  rw [this, Module.Basis.tensorProduct_repr_tmul_apply, smul_eq_mul, mul_comm]

end Class

/-- If the end weights `φ` are multiplicative on the two parts, the totals multiply. -/
theorem total_mul {A : Type*} [Ring A] [Algebra R A] {s : X → X →₀ R} {π : X → A}
    (hs : ∀ x, linearCombination R π (s x) = π x) (φ : A →ₗ[R] R) {x y z : X}
    (hz : π z = π x * π y) (hφ : φ (π x * π y) = φ (π x) * φ (π y)) (n m l : ℕ) :
    ((paths s l z).map fun p => p.2 • φ (π p.1)).sum =
      ((paths s n x).map fun p => p.2 • φ (π p.1)).sum *
        ((paths s m y).map fun p => p.2 • φ (π p.1)).sum := by
  rw [total_eq hs, total_eq hs, total_eq hs, hz, hφ]

/-- A cost read from units by any homomorphism to an additive group is additive when weights
multiply. The logarithm of a positive real is one example; `E = id` needs no logarithm. -/
theorem cost_mul {G : Type*} [AddGroup G] (E : Rˣ →* Multiplicative G) {w w₁ w₂ : Rˣ}
    (h : (w : R) = w₁ * w₂) : (E w).toAdd = (E w₁).toAdd + (E w₂).toAdd := by
  have hw : w = w₁ * w₂ := Units.ext h
  rw [hw, map_mul, toAdd_mul]

/-! ### Gröbner–Shirshov bases -/

section GroebnerShirshov

open BergmanDiamond

variable {A : Type*} {k : Type*} [CommRing k] {S : Set (Rule A k)}
  {lt : FreeMonoid A → FreeMonoid A → Prop}

/-- A strategy of the rewriting system `S`: normal words stay, and any other word is rewritten at
one place by one rule. -/
def IsStrategy (S : Set (Rule A k)) (s : FreeMonoid A → FreeMonoid A →₀ k) : Prop :=
  ∀ w, (IrreducibleWord S w ∧ s w = single w 1) ∨
    ∃ r ∈ S, ∃ u v, w = u * r.W * v ∧ s w = (word k u * r.f * word k v).coeff

/-- The class of a word in the quotient by the rules. -/
noncomputable def cls (S : Set (Rule A k)) (w : FreeMonoid A) : (ruleIdeal S).ringCon.Quotient :=
  (ruleIdeal S).ringCon.mk' (word k w)

theorem linearCombination_cls (a : MonoidAlgebra k (FreeMonoid A)) :
    linearCombination k (cls S) a.coeff = (ruleIdeal S).ringCon.mk' a := by
  induction a using MonoidAlgebra.induction_linear with
  | zero => simp
  | add a b ha hb => rw [MonoidAlgebra.coeff_add, map_add, ha, hb, map_add]
  | single w c =>
    have : (MonoidAlgebra.single w c : MonoidAlgebra k (FreeMonoid A)) = c • word k w := by
      simp [word]
    rw [this, MonoidAlgebra.coeff_smul, map_smul]
    have h1 : (word k w).coeff = single w 1 := rfl
    rw [h1, linearCombination_single, one_smul]
    rfl

theorem IsStrategy.keeps {s : FreeMonoid A → FreeMonoid A →₀ k} (hs : IsStrategy S s)
    (w : FreeMonoid A) : linearCombination k (cls S) (s w) = cls S w := by
  rcases hs w with ⟨_, h⟩ | ⟨r, hr, u, v, rfl, h⟩
  · rw [h]; simp
  · rw [h, linearCombination_cls]
    refine ((RingCon.eq _).2 ?_).symm
    rw [TwoSidedIdeal.rel_iff, ← rel_eq]
    exact Compatible.rel_mem_ideal hr u v

theorem IsStrategy.fix {s : FreeMonoid A → FreeMonoid A →₀ k} (hs : IsStrategy S s)
    {w : FreeMonoid A} (hw : IrreducibleWord S w) : s w = single w 1 := by
  rcases hs w with ⟨_, h⟩ | ⟨r, hr, u, v, h, _⟩
  · exact h
  · exact absurd h (hw r hr u v)

/-- Combinations of normal words stay as they are. -/
theorem IsStrategy.pow_fix {s : FreeMonoid A → FreeMonoid A →₀ k} (hs : IsStrategy S s)
    {a : FreeMonoid A →₀ k} (ha : ∀ v, a v ≠ 0 → IrreducibleWord S v) (n : ℕ) :
    (step s ^ n) a = a := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [pow_succ', Module.End.mul_apply, ih, step, linearCombination_apply]
    conv_rhs => rw [← Finsupp.sum_single a]
    refine Finsupp.sum_congr fun v hv => ?_
    rw [hs.fix (ha v (mem_support_iff.1 hv)), smul_single, smul_eq_mul, mul_one]

/-- Every strategy reaches combinations of normal words after finitely many steps. -/
theorem exists_steps (h : Compatible S lt) {s : FreeMonoid A → FreeMonoid A →₀ k}
    (hs : IsStrategy S s) (w : FreeMonoid A) :
    ∃ N, ∀ n ≥ N, ∀ v, (step s ^ n) (single w 1) v ≠ 0 → IrreducibleWord S v := by
  classical
  induction w using h.wf.induction with
  | _ w ih =>
    rcases hs w with ⟨hw, _⟩ | ⟨r, hr, u, v, rfl, e⟩
    · refine ⟨0, fun n _ => ?_⟩
      have h1 : ∀ v, (single w (1 : k)) v ≠ 0 → IrreducibleWord S v := fun v hv => by
        by_cases hvw : w = v
        · exact hvw ▸ hw
        · exact absurd (single_eq_of_ne' hvw) hv
      rw [hs.pow_fix h1]
      exact h1
    · have hlt : ∀ y ∈ (s (u * r.W * v)).support, lt y (u * r.W * v) := fun y hy =>
        (mem_smaller lt).1 (h.value_mem hr u v) y (by rw [← e]; exact mem_support_iff.1 hy)
      choose! N hN using ih
      refine ⟨(s (u * r.W * v)).support.sup N + 1, fun n hn x hx => ?_⟩
      obtain ⟨n, rfl⟩ : ∃ m, n = m + 1 := ⟨n - 1, by omega⟩
      rw [pow_succ, Module.End.mul_apply, step_single] at hx
      rw [← Finsupp.sum_single (s (u * r.W * v)), Finsupp.sum, map_sum, Finsupp.finsetSum_apply]
        at hx
      obtain ⟨y, hy, hne⟩ := Finset.exists_ne_zero_of_sum_ne_zero hx
      refine hN y (hlt y hy) n ?_ x fun h0 => hne ?_
      · have := Finset.le_sup (f := N) hy
        omega
      · rw [← mul_one (s (u * r.W * v) y), ← smul_eq_mul, ← smul_single, map_smul, smul_apply, h0,
          smul_zero]

/-- **Order does not matter in a Gröbner–Shirshov basis.** If the ambiguities are resolvable, any
two strategies that have reached normal words give the same sum of path weights to each normal word.
By `exists_steps` every strategy gets there. -/
theorem pathSum_eq_of_resolvable (h : Compatible S lt) (ha : Resolvable S)
    {s t : FreeMonoid A → FreeMonoid A →₀ k} (hs : IsStrategy S s) (ht : IsStrategy S t)
    {n m : ℕ} {w : FreeMonoid A}
    (hn : ∀ v, (step s ^ n) (single w 1) v ≠ 0 → IrreducibleWord S v)
    (hm : ∀ v, (step t ^ m) (single w 1) v ≠ 0 → IrreducibleWord S v)
    {v : FreeMonoid A} (hv : IrreducibleWord S v) :
    pathSum s n w v = pathSum t m w v :=
  pathSum_independent (nf := Subtype.val) hs.keeps ht.keeps (irreducibleBasis h ha)
    Subtype.val_injective (fun i => (irreducibleBasis_apply h ha i).symm)
    (fun v h' => ⟨⟨v, hn v h'⟩, rfl⟩) (fun v h' => ⟨⟨v, hm v h'⟩, rfl⟩) ⟨v, hv⟩

end GroebnerShirshov

/-! ### Hecke words -/

/-- **A braid move costs nothing.** With the Hecke rule `T² = a T + 1`, a weight `c` on the braid
relation must be `1`. -/
theorem braid_weight_eq_one {A : Type*} [Ring A] [Algebra R A] {T₁ T₂ : A} {a c : R}
    (h₁ : T₁ * T₁ = a • T₁ + 1) (h₂ : T₂ * T₂ = a • T₂ + 1)
    (hb : T₁ * T₂ * T₁ = c • (T₂ * T₁ * T₂)) (ha : IsRegular a)
    (hi : LinearIndependent R ![T₂ * T₁ * T₂, T₂ * T₁]) : c = 1 := by
  have e₁ : T₁ * (T₁ * T₂ * T₁) = (a * c) • (T₂ * T₁ * T₂) + T₂ * T₁ := by
    calc T₁ * (T₁ * T₂ * T₁) = (T₁ * T₁) * (T₂ * T₁) := by noncomm_ring
      _ = a • (T₁ * T₂ * T₁) + T₂ * T₁ := by
        rw [h₁, add_mul, smul_mul_assoc, one_mul, mul_assoc]
      _ = _ := by rw [hb, smul_smul]
  have e₂ : T₁ * (T₁ * T₂ * T₁) = (c * (c * a)) • (T₂ * T₁ * T₂) + (c * c) • (T₂ * T₁) := by
    calc T₁ * (T₁ * T₂ * T₁) = c • (T₁ * T₂ * T₁ * T₂) := by
          conv_lhs => rw [hb]
          rw [mul_smul_comm]; congr 1; noncomm_ring
      _ = c • (c • (T₂ * T₁ * (T₂ * T₂))) := by
        rw [hb, smul_mul_assoc]; congr 2; noncomm_ring
      _ = _ := by
        rw [h₂, mul_add, mul_smul_comm, mul_one, smul_add, smul_add, smul_smul, smul_smul,
          smul_smul, mul_assoc]
  have := LinearIndependent.pair_iff.1 hi (a * c - c * (c * a)) (1 - c * c) (by
    rw [sub_smul, sub_smul, one_smul]
    have := e₁.symm.trans e₂
    rw [← sub_eq_zero] at this
    rw [← this]; abel)
  have hc : c * c = 1 := (sub_eq_zero.1 this.2).symm
  have h3 : a * c = a * 1 := by
    have := sub_eq_zero.1 this.1
    rw [this, ← mul_assoc, hc, one_mul, mul_one]
  exact ha.left h3

end PathWeight
