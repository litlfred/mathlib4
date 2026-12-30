/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Carl Leitner
-/
import Mathlib

/-!
# `det (1 + X)` as a trace on antisymmetric tensors

`det (1 + X) = ∑ k, tr (P_k * X^{⊗k})`, with `P_k` the projection on antisymmetric `k`-tensors
(`Matrix.det_one_add_eq_sum_trace`). In this form `det (1 + X)` is the trace of a multiplicative
function of `X`, so trace inequalities apply to it.

TODO upstream: `Mathlib.LinearAlgebra.Matrix.Charpoly.Coeff`
-/

set_option autoImplicit false

open Finset
open scoped Matrix.Norms.L2Operator ComplexOrder
namespace Matrix
variable {n : Type*} [Fintype n] [DecidableEq n]

/-- The `k`-th tensor power of a matrix, on index maps `Fin k → n`. -/
def tensorPow (k : ℕ) (X : Matrix n n ℂ) : Matrix (Fin k → n) (Fin k → n) ℂ :=
  of fun f g => ∏ i, X (f i) (g i)

/-- The permutation of the tensor factors. -/
def permFactors (k : ℕ) (σ : Equiv.Perm (Fin k)) : Matrix (Fin k → n) (Fin k → n) ℂ :=
  of fun f g => if f ∘ σ = g then 1 else 0

variable (n) in
/-- The projection on antisymmetric `k`-tensors. -/
noncomputable def antisymm (k : ℕ) : Matrix (Fin k → n) (Fin k → n) ℂ :=
  ((k.factorial : ℂ)⁻¹) • ∑ σ : Equiv.Perm (Fin k), ((Equiv.Perm.sign σ : ℤ) : ℂ) • permFactors k σ

/-- Tensor powers are multiplicative. -/
theorem tensorPow_mul (k : ℕ) (X Y : Matrix n n ℂ) :
    tensorPow k (X * Y) = tensorPow k X * tensorPow k Y := by
  ext f g
  simp only [tensorPow, of_apply, mul_apply, ← prod_mul_distrib]
  rw [prod_univ_sum, Fintype.piFinset_univ]

/-- The tensor power of the identity. -/
theorem tensorPow_one (k : ℕ) : tensorPow k (1 : Matrix n n ℂ) = 1 := by
  ext f g
  simp only [tensorPow, of_apply, one_apply]
  by_cases h : f = g
  · subst h; simp
  · rw [ite_eq_right h]
    obtain ⟨i, hi⟩ := Function.ne_iff.1 h
    exact prod_eq_zero (mem_univ i) (ite_eq_right hi)

/-- Tensor powers commute with the adjoint. -/
theorem tensorPow_conjTranspose (k : ℕ) (X : Matrix n n ℂ) :
    tensorPow k Xᴴ = (tensorPow k X)ᴴ := by
  ext f g
  simp [tensorPow, conjTranspose_apply]

/-- Tensor powers commute with powers. -/
theorem tensorPow_pow (k : ℕ) (X : Matrix n n ℂ) (N : ℕ) :
    tensorPow k (X ^ N) = tensorPow k X ^ N := by
  induction N with
  | zero => simp [tensorPow_one]
  | succ N ih => rw [pow_succ, pow_succ, tensorPow_mul, ih]

/-- Permutations of the factors compose. -/
theorem permFactors_mul (k : ℕ) (σ π : Equiv.Perm (Fin k)) :
    (permFactors k σ * permFactors k π : Matrix (Fin k → n) (Fin k → n) ℂ) =
      permFactors k (σ * π) := by
  ext f g
  simp only [permFactors, mul_apply, of_apply, ite_mul, one_mul, zero_mul, sum_ite_eq, mem_univ,
    ite_true]
  rfl

/-- The adjoint of a permutation of the factors is its inverse. -/
theorem permFactors_conjTranspose (k : ℕ) (σ : Equiv.Perm (Fin k)) :
    (permFactors k σ : Matrix (Fin k → n) (Fin k → n) ℂ)ᴴ = permFactors k σ⁻¹ := by
  ext f g
  simp only [permFactors, conjTranspose_apply, of_apply]
  have : (g ∘ σ = f) ↔ (f ∘ ⇑σ⁻¹ = g) := by
    constructor
    · rintro rfl; funext i; simp
    · rintro rfl; funext i; simp
  simp only [this]
  split_ifs <;> simp

/-- Permutations of the factors commute with tensor powers. -/
theorem permFactors_tensorPow (k : ℕ) (σ : Equiv.Perm (Fin k)) (X : Matrix n n ℂ) :
    permFactors k σ * tensorPow k X = tensorPow k X * permFactors k σ := by
  ext f g
  simp only [permFactors, tensorPow, mul_apply, of_apply, ite_mul, one_mul, zero_mul, mul_ite,
    mul_one, mul_zero]
  have : ∀ h : Fin k → n, (h ∘ σ = g) ↔ (h = g ∘ ⇑σ⁻¹) := fun h => by
    constructor
    · rintro rfl; funext i; simp
    · rintro rfl; funext i; simp
  simp only [this, sum_ite_eq, sum_ite_eq', mem_univ, ite_true, Function.comp_apply]
  refine Eq.trans ?_ (Equiv.prod_comp σ fun i => X (f i) (g (σ⁻¹ i)))
  exact prod_congr rfl fun i _ => by simp

/-- The antisymmetriser commutes with tensor powers. -/
theorem antisymm_tensorPow (k : ℕ) (X : Matrix n n ℂ) :
    antisymm n k * tensorPow k X = tensorPow k X * antisymm n k := by
  simp only [antisymm, Matrix.smul_mul, Matrix.mul_smul, Matrix.sum_mul, Matrix.mul_sum,
    permFactors_tensorPow]

/-- The antisymmetriser is Hermitian. -/
theorem antisymm_conjTranspose (k : ℕ) : (antisymm n k)ᴴ = antisymm n k := by
  simp only [antisymm, conjTranspose_smul, conjTranspose_sum, permFactors_conjTranspose]
  congr 1
  · simp
  · rw [← Equiv.sum_comp (Equiv.inv _)]
    refine sum_congr rfl fun σ _ => ?_
    simp

/-- The antisymmetriser is a projection. -/
theorem antisymm_mul_self (k : ℕ) : antisymm n k * antisymm n k = antisymm n k := by
  simp only [antisymm, Matrix.smul_mul, Matrix.mul_smul, Matrix.sum_mul, Matrix.mul_sum,
    permFactors_mul, smul_smul]
  have h : ∀ σ : Equiv.Perm (Fin k), ∑ π : Equiv.Perm (Fin k),
      (((Equiv.Perm.sign π : ℤ) : ℂ) * ((Equiv.Perm.sign σ : ℤ) : ℂ)) •
        (permFactors k (π * σ) : Matrix (Fin k → n) (Fin k → n) ℂ) =
      ∑ π : Equiv.Perm (Fin k), ((Equiv.Perm.sign π : ℤ) : ℂ) • permFactors k π := fun σ => by
    rw [← Equiv.sum_comp (Equiv.mulRight σ) fun π : Equiv.Perm (Fin k) =>
      ((Equiv.Perm.sign π : ℤ) : ℂ) • (permFactors k π : Matrix (Fin k → n) (Fin k → n) ℂ)]
    refine sum_congr rfl fun π _ => ?_
    simp [Equiv.Perm.sign_mul]
  have h' : ∀ σ : Equiv.Perm (Fin k), ∑ π : Equiv.Perm (Fin k),
      (((k.factorial : ℂ)⁻¹ * ((Equiv.Perm.sign σ : ℤ) : ℂ)) *
        ((k.factorial : ℂ)⁻¹ * ((Equiv.Perm.sign π : ℤ) : ℂ))) •
        (permFactors k (π * σ) : Matrix (Fin k → n) (Fin k → n) ℂ) =
      ((k.factorial : ℂ)⁻¹ * (k.factorial : ℂ)⁻¹) •
        ∑ π : Equiv.Perm (Fin k), ((Equiv.Perm.sign π : ℤ) : ℂ) • permFactors k π := fun σ => by
    rw [← h σ, smul_sum]
    refine sum_congr rfl fun π _ => ?_
    rw [smul_smul]; congr 1; ring
  simp only [smul_sum, smul_smul] at h' ⊢
  refine (sum_congr rfl fun σ _ => (sum_congr rfl fun π _ => by congr 1; ring).trans
    (h' σ)).trans ?_
  rw [sum_const, card_univ, Fintype.card_perm, Fintype.card_fin, ← Nat.cast_smul_eq_nsmul ℂ,
    smul_sum]
  refine sum_congr rfl fun π _ => ?_
  rw [smul_smul]
  congr 1
  have : (k.factorial : ℂ) ≠ 0 := by exact_mod_cast k.factorial_ne_zero
  field_simp

/-- The trace on antisymmetric tensors, as a sum of minors over index maps. -/
theorem trace_antisymm_tensorPow (k : ℕ) (X : Matrix n n ℂ) :
    trace (antisymm n k * tensorPow k X) =
      (k.factorial : ℂ)⁻¹ * ∑ f : Fin k → n, (X.submatrix f f).det := by
  simp only [antisymm, Matrix.smul_mul, Matrix.sum_mul, trace_smul, trace_sum, smul_eq_mul]
  congr 1
  simp only [det_apply', trace, diag, permFactors, tensorPow, mul_apply, of_apply, ite_mul,
    one_mul, zero_mul, sum_ite_eq, mem_univ, ite_true, submatrix_apply, mul_sum]
  rw [sum_comm]
  rfl

/-- Every principal minor of size `k` occurs `k!` times among the index maps. -/
theorem sum_det_submatrix (k : ℕ) (X : Matrix n n ℂ) :
    ∑ f : Fin k → n, (X.submatrix f f).det = (k.factorial : ℂ) *
      ∑ s ∈ univ.powersetCard k, (X.submatrix (Subtype.val : s → n) Subtype.val).det := by
  classical
  have h1 : ∑ f : Fin k → n, (X.submatrix f f).det =
      ∑ f ∈ univ.filter (fun f : Fin k → n => Function.Injective f), (X.submatrix f f).det := by
    refine (sum_filter_of_ne fun f _ hf => ?_).symm
    by_contra hinj
    simp only [Function.Injective, not_forall] at hinj
    obtain ⟨i, j, hij, hne⟩ := hinj
    exact hf (det_zero_of_row_eq hne (by funext l; simp [submatrix_apply, hij]))
  rw [h1, ← sum_fiberwise_of_maps_to (t := univ.powersetCard k) (g := fun f => univ.image f)
    (fun f hf => by
      rw [mem_powersetCard]
      exact ⟨subset_univ _, by rw [card_image_of_injective _ (mem_filter.1 hf).2]; simp⟩), mul_sum]
  refine sum_congr rfl fun s hs => ?_
  have hsc : Fintype.card s = k := by simpa using (mem_powersetCard.1 hs).2
  have hcard : #((univ.filter (fun f : Fin k → n => Function.Injective f)).filter
      fun f => univ.image f = s) = k.factorial := by
    have h2 : Fintype.card (Fin k ≃ s) = k.factorial := by
      rw [Fintype.card_equiv (Fintype.equivOfCardEq (by simp [hsc])), Fintype.card_fin]
    rw [← h2, ← card_univ]
    symm
    refine card_bij (fun a _ => fun x => (a x : n)) (fun a _ => ?_) (fun a _ b _ h => ?_)
      (fun f hf => ?_)
    · simp only [mem_filter, mem_univ, true_and]
      refine ⟨Subtype.val_injective.comp a.injective, ?_⟩
      ext x
      simp only [mem_image, mem_univ, true_and]
      constructor
      · rintro ⟨i, rfl⟩; exact (a i).2
      · intro hx; exact ⟨a.symm ⟨x, hx⟩, by simp⟩
    · ext i; exact congrFun h i
    · simp only [mem_filter, mem_univ, true_and] at hf
      obtain ⟨hinj, him⟩ := hf
      have hm : ∀ i, f i ∈ s := fun i => him ▸ mem_image_of_mem f (mem_univ i)
      refine ⟨Equiv.ofBijective (fun i => ⟨f i, hm i⟩)
        ⟨fun i j h => hinj (congrArg Subtype.val h), fun y => ?_⟩, mem_univ _, ?_⟩
      · obtain ⟨i, _, hi⟩ := mem_image.1 (him.symm ▸ y.2 : (y : n) ∈ univ.image f)
        exact ⟨i, Subtype.ext hi⟩
      · funext i; rfl
  rw [← hcard, ← nsmul_eq_mul, ← sum_const]
  refine sum_congr rfl fun f hf => ?_
  simp only [mem_filter, mem_univ, true_and] at hf
  obtain ⟨hinj, him⟩ := hf
  have hm : ∀ i, f i ∈ s := fun i => him ▸ mem_image_of_mem f (mem_univ i)
  let a : Fin k ≃ s := Equiv.ofBijective (fun i => ⟨f i, hm i⟩)
    ⟨fun i j h => hinj (congrArg Subtype.val h), fun y => by
      obtain ⟨i, _, hi⟩ := mem_image.1 (him.symm ▸ y.2 : (y : n) ∈ univ.image f)
      exact ⟨i, Subtype.ext hi⟩⟩
  rw [← det_submatrix_equiv_self a (X.submatrix (Subtype.val : s → n) Subtype.val)]
  rfl

/-- `det (1 + X)` is the sum over `k` of the trace of `X` on antisymmetric `k`-tensors. -/
theorem det_one_add_eq_sum_trace (X : Matrix n n ℂ) :
    det (1 + X) = ∑ k ∈ range (Fintype.card n + 1), trace (antisymm n k * tensorPow k X) := by
  have h1 : det (1 + X) = ((1 + (Polynomial.X : Polynomial ℂ) • X.map Polynomial.C).det).eval 1 := by
    rw [← Polynomial.coe_evalRingHom, RingHom.map_det]
    congr 1
    ext i j
    by_cases h : i = j
    · subst h; simp
    · simp [h]
  have h2 : ((1 + (Polynomial.X : Polynomial ℂ) • X.map Polynomial.C).det).natDegree <
      Fintype.card n + 1 := by
    have := Polynomial.natDegree_det_X_add_C_le X 1
    rw [add_comm] at this
    exact Nat.lt_succ_of_le (by simpa using this)
  rw [h1, Polynomial.eval_eq_sum_range' h2]
  refine sum_congr rfl fun k _ => ?_
  rw [coeff_det_one_add_X_smul_eq_sum_minors, trace_antisymm_tensorPow, sum_det_submatrix,
    inv_mul_cancel_left₀ (by exact_mod_cast k.factorial_ne_zero), one_pow, mul_one]

end Matrix
