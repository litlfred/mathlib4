/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Carl Leitner
-/
import Mathlib

/-!
# Hölder's inequality for the trace of a product of `N` matrices

For positive semidefinite `H₁, …, H_N` and contractions `W₁, …, W_N`,

`|tr (H₁ W₁ ⋯ H_N W_N)| ^ N ≤ ∏ s, tr (H_s ^ N)` (`Matrix.norm_trace_prod_pow_le`).

Proof: write each `H_s`, in its eigenbasis with decreasing eigenvalues, as a positive combination of
projections on the first `j` levels. A product of such projections and contractions passes through
`min j` dimensions, so its trace is at most `min j`. Summing up gives the trace of the product of the
ordered diagonal matrices, and Hölder's inequality for sums finishes. No interpolation is used.

TODO upstream: `Mathlib.Analysis.Matrix.Order`
-/

set_option autoImplicit false

open Finset
open scoped Matrix.Norms.L2Operator ComplexOrder

/-- Hölder's inequality for `N` functions, without roots: if `b k ^ N ≤ ∏ s, t s k` for every `k`,
then the same holds for the sums over `k`. -/
theorem Real.sum_pow_le_prod_sum {κ : Type*} (S : Finset κ) {N : ℕ} (hN : N ≠ 0) (b : κ → ℝ)
    (t : Fin N → κ → ℝ) (hb : ∀ k, 0 ≤ b k) (ht : ∀ s k, 0 ≤ t s k)
    (h : ∀ k ∈ S, b k ^ N ≤ ∏ s, t s k) :
    (∑ k ∈ S, b k) ^ N ≤ ∏ s, ∑ k ∈ S, t s k := by
  have hT : ∀ s, 0 ≤ ∑ k ∈ S, t s k := fun s => sum_nonneg fun k _ => ht s k
  by_cases h0 : ∃ s, ∑ k ∈ S, t s k = 0
  · obtain ⟨s, hs⟩ := h0
    have hb0 : ∀ k ∈ S, b k = 0 := fun k hk => by
      have h1 := (sum_eq_zero_iff_of_nonneg fun k _ => ht s k).1 hs k hk
      have h2 := h k hk
      rw [prod_eq_zero (mem_univ s) h1] at h2
      exact pow_eq_zero_iff hN |>.1 (le_antisymm h2 (pow_nonneg (hb k) _))
    rw [sum_eq_zero hb0, zero_pow hN]
    exact prod_nonneg fun s _ => hT s
  push Not at h0
  have hT' : ∀ s, 0 < ∑ k ∈ S, t s k := fun s => lt_of_le_of_ne (hT s) (h0 s).symm
  set T : Fin N → ℝ := fun s => ∑ k ∈ S, t s k with hTdef
  have hN' : (0 : ℝ) < N := by positivity
  set g : ℝ := ∏ s, T s ^ ((N : ℝ)⁻¹) with hg
  have hg0 : 0 ≤ g := prod_nonneg fun s _ => Real.rpow_nonneg (hT s) _
  have hgN : g ^ N = ∏ s, T s := by
    rw [hg, ← prod_pow]
    exact prod_congr rfl fun s _ => Real.rpow_inv_natCast_pow (hT s) hN
  have key : ∀ k ∈ S, b k ≤ g * ∑ s, (N : ℝ)⁻¹ * (t s k / T s) := fun k hk => by
    have h1 : b k ≤ ∏ s, t s k ^ ((N : ℝ)⁻¹) := by
      refine le_of_pow_le_pow_left₀ hN (prod_nonneg fun s _ => Real.rpow_nonneg (ht s k) _) ?_
      rw [← prod_pow]
      refine (h k hk).trans_eq (prod_congr rfl fun s _ => ?_)
      exact (Real.rpow_inv_natCast_pow (ht s k) hN).symm
    have h2 : ∏ s, t s k ^ ((N : ℝ)⁻¹) = g * ∏ s, (t s k / T s) ^ ((N : ℝ)⁻¹) := by
      rw [hg, ← prod_mul_distrib]
      refine prod_congr rfl fun s _ => ?_
      rw [← Real.mul_rpow (hT s) (div_nonneg (ht s k) (hT s)), mul_div_cancel₀ _ (h0 s)]
    rw [h2] at h1
    refine h1.trans (mul_le_mul_of_nonneg_left ?_ hg0)
    exact Real.geom_mean_le_arith_mean_weighted univ _ _ (fun _ _ => by positivity)
      (by simp [hN]) (fun s _ => div_nonneg (ht s k) (hT s))
  have h3 : ∑ k ∈ S, b k ≤ g := by
    refine (sum_le_sum key).trans_eq ?_
    rw [← mul_sum, sum_comm]
    have : ∀ s, ∑ k ∈ S, (N : ℝ)⁻¹ * (t s k / T s) = (N : ℝ)⁻¹ := fun s => by
      rw [← mul_sum, ← sum_div, div_self (h0 s), mul_one]
    simp [this, hN]
  rw [← hgN]
  exact pow_le_pow_left₀ (sum_nonneg fun k _ => hb k) h3 N

namespace Matrix

variable {I : Type*} [Fintype I] [DecidableEq I]

/-- A product of contractions is a contraction. -/
theorem l2_opNorm_mul_le_one {m n l : Type*} [Fintype m] [Fintype n] [Fintype l] [DecidableEq n]
    [DecidableEq l] {A : Matrix m n ℂ} {B : Matrix n l ℂ} (hA : ‖A‖ ≤ 1) (hB : ‖B‖ ≤ 1) :
    ‖A * B‖ ≤ 1 :=
  (l2_opNorm_mul A B).trans <| by nlinarith [norm_nonneg A, norm_nonneg B]

/-- `X Xᴴ = 1` makes `X` a contraction. -/
theorem l2_opNorm_le_one_of_mul_conjTranspose {m n : Type*} [Fintype m] [Fintype n]
    [DecidableEq m] [DecidableEq n] {X : Matrix m n ℂ} (hX : X * Xᴴ = 1) : ‖X‖ ≤ 1 := by
  have h1 := l2_opNorm_conjTranspose_mul_self Xᴴ
  rw [conjTranspose_conjTranspose, hX, l2_opNorm_conjTranspose] at h1
  have h2 : ‖(1 : Matrix m m ℂ)‖ ≤ 1 := by
    rw [← diagonal_one, l2_opNorm_diagonal]
    exact (pi_norm_le_iff_of_nonneg zero_le_one).2 fun i => by simp
  nlinarith [norm_nonneg X]

/-- The trace of a power is the sum of the powers of the eigenvalues. -/
theorem PosSemidef.trace_pow_eq {A : Matrix I I ℂ} (hA : A.PosSemidef) (N : ℕ) :
    (trace (A ^ N)).re = ∑ i, hA.1.eigenvalues i ^ N := by
  set U : Matrix I I ℂ := hA.1.eigenvectorUnitary.1 with hU
  have hU1 : U * Uᴴ = 1 := mem_unitaryGroup_iff.1 hA.1.eigenvectorUnitary.2
  have hU2 : Uᴴ * U = 1 := mem_unitaryGroup_iff'.1 hA.1.eigenvectorUnitary.2
  set D : Matrix I I ℂ := diagonal (RCLike.ofReal ∘ hA.1.eigenvalues) with hD
  have hs : A = U * D * Uᴴ := hA.1.spectral_theorem
  have hpow : ∀ k : ℕ, A ^ k = U * D ^ k * Uᴴ := fun k => by
    induction k with
    | zero => simp [hU1]
    | succ k ih =>
      rw [pow_succ, ih]
      calc U * D ^ k * Uᴴ * A = U * D ^ k * Uᴴ * (U * D * Uᴴ) := by rw [← hs]
        _ = U * D ^ k * (Uᴴ * U) * D * Uᴴ := by simp only [Matrix.mul_assoc]
        _ = _ := by rw [hU2, pow_succ]; simp only [Matrix.mul_assoc, Matrix.one_mul]
  rw [hpow, trace_mul_cycle, hU2, one_mul, hD, diagonal_pow, trace_diagonal, Complex.re_sum]
  refine sum_congr rfl fun i _ => ?_
  simp only [Pi.pow_apply, Function.comp_apply]
  rw [← map_pow]; exact Complex.ofReal_re _

/-- A product of two contractions through `r` dimensions has trace at most `r`. -/
theorem norm_trace_mul_le_card {r : ℕ} (K₁ : Matrix I (Fin r) ℂ) (K₂ : Matrix (Fin r) I ℂ)
    (h₁ : ‖K₁‖ ≤ 1) (h₂ : ‖K₂‖ ≤ 1) : ‖trace (K₁ * K₂)‖ ≤ r := by
  rw [trace_mul_comm]
  have h : ‖K₂ * K₁‖ ≤ 1 := l2_opNorm_mul_le_one h₂ h₁
  refine (norm_sum_le _ _).trans ?_
  have : ∀ i, ‖(K₂ * K₁).diag i‖ ≤ 1 := fun i => by
    have h3 := l2_opNorm_mulVec (K₂ * K₁) (EuclideanSpace.single i 1)
    have h4 : ‖(EuclideanSpace.single i 1 : EuclideanSpace ℂ (Fin r))‖ = 1 := by simp
    rw [h4, mul_one] at h3
    refine le_trans ?_ (h3.trans h)
    refine le_trans (le_of_eq ?_) (PiLp.norm_apply_le _ i)
    simp [diag]
  exact (sum_le_sum fun i _ => this i).trans (by simp)

/-- The trace of `∏ s, A s * diag (p s) * B s`, with contractions `A s`, `B s` and decreasing `p s`,
is at most the trace of `∏ s, diag (p s)`; after a contraction through `r` dimensions only the first
`r` levels count. Each `diag (p s)` is a positive combination of cut-offs at the levels `j`. -/
theorem norm_trace_prod_core {M : ℕ} {N : ℕ} (p : Fin N → ℕ → ℝ) (hp : ∀ s, Antitone (p s))
    (h0 : ∀ s j, M ≤ j → p s j = 0)
    (A : Fin N → Matrix I (Fin M) ℂ) (B : Fin N → Matrix (Fin M) I ℂ)
    (hA : ∀ s, ‖A s‖ ≤ 1) (hB : ∀ s, ‖B s‖ ≤ 1) :
    ∀ (r : ℕ) (K₁ : Matrix I (Fin r) ℂ) (K₂ : Matrix (Fin r) I ℂ), ‖K₁‖ ≤ 1 → ‖K₂‖ ≤ 1 →
      ‖trace (K₁ * K₂ *
        (List.ofFn fun s => A s * diagonal (fun i : Fin M => (p s i : ℂ)) * B s).prod)‖ ≤
        ∑ i ∈ range r, ∏ s, p s i := by
  induction N with
  | zero =>
    intro r K₁ K₂ h₁ h₂
    simpa using norm_trace_mul_le_card K₁ K₂ h₁ h₂
  | succ N ih =>
    intro r K₁ K₂ h₁ h₂
    have ih' := ih (fun s => p s.succ) (fun s => hp _) (fun s => h0 _) (fun s => A s.succ)
      (fun s => B s.succ) (fun s => hA _) (fun s => hB _)
    set L := (List.ofFn fun s : Fin N =>
      A s.succ * diagonal (fun i : Fin M => (p s.succ i : ℂ)) * B s.succ).prod with hL
    set P : ℕ → ℝ := fun i => ∏ s : Fin N, p s.succ i with hP
    have hpn : ∀ s j, 0 ≤ p s j := fun s j => by
      rw [← h0 s (max j M) (le_max_right _ _)]; exact hp s (le_max_left _ _)
    have hPn : ∀ i, 0 ≤ P i := fun i => prod_nonneg fun s _ => hpn _ _
    set c : ℕ → ℝ := fun j => p 0 j - p 0 (j + 1) with hc
    have hcn : ∀ j, 0 ≤ c j := fun j => sub_nonneg.2 (hp 0 (Nat.le_succ j))
    have tele : ∀ i ≤ M, ∑ j ∈ range M, (if i ≤ j then c j else 0) = p 0 i := fun i hi => by
      rw [← sum_filter]
      have : (range M).filter (fun j => i ≤ j) = Ico i M := by ext j; simp [and_comm]
      rw [this]
      have := Finset.sum_Ico_sub (p 0) hi
      rw [h0 0 M le_rfl] at this
      have h2 : ∑ j ∈ Ico i M, c j = - ∑ j ∈ Ico i M, (p 0 (j + 1) - p 0 j) := by
        rw [← sum_neg_distrib]; exact sum_congr rfl fun j _ => by simp [hc]
      rw [h2, this]; ring
    -- the cut-offs
    let E₁ : (j : ℕ) → Matrix (Fin M) (Fin (j + 1)) ℂ := fun j =>
      of fun a b => if (a : ℕ) = b then 1 else 0
    have hE : ∀ j, E₁ j * (E₁ j)ᴴ = diagonal fun i : Fin M => if (i : ℕ) ≤ j then (1 : ℂ) else 0 := by
      intro j
      ext a b
      simp only [mul_apply, conjTranspose_apply, of_apply, E₁, diagonal_apply]
      by_cases ha : (a : ℕ) ≤ j
      · rw [Finset.sum_eq_single (⟨a, by omega⟩ : Fin (j + 1))]
        · by_cases hab : a = b
          · subst hab; simp [ha]
          · have : ¬ (b : ℕ) = a := fun h => hab (Fin.ext h.symm)
            simp [hab, this]
        · intro x _ hx
          have : ¬ (a : ℕ) = x := fun h => hx (Fin.ext h.symm)
          simp [this]
        · simp
      · rw [Finset.sum_eq_zero]
        · simp [ha]
        · intro x _
          have : ¬ (a : ℕ) = x := fun h => ha (by have := x.2; omega)
          simp [this]
    have hE1 : ∀ j, ‖E₁ j‖ ≤ 1 := fun j => by
      have h1 := l2_opNorm_conjTranspose_mul_self (E₁ j)ᴴ
      rw [conjTranspose_conjTranspose, hE, l2_opNorm_diagonal, l2_opNorm_conjTranspose] at h1
      have h2 : ‖fun i : Fin M => if (i : ℕ) ≤ j then (1 : ℂ) else 0‖ ≤ 1 :=
        (pi_norm_le_iff_of_nonneg zero_le_one).2 fun i => by split_ifs <;> simp
      rw [h1] at h2
      nlinarith [norm_nonneg (E₁ j)]
    have hE2 : ∀ j, ‖(E₁ j)ᴴ‖ ≤ 1 := fun j => by rw [l2_opNorm_conjTranspose]; exact hE1 j
    have hD : diagonal (fun i : Fin M => (p 0 i : ℂ)) =
        ∑ j ∈ range M, (c j : ℂ) • (E₁ j * (E₁ j)ᴴ) := by
      simp only [hE]
      ext a b
      rw [Matrix.sum_apply]
      by_cases hab : a = b
      · subst hab
        simp only [diagonal_apply_eq, smul_apply, smul_eq_mul, mul_ite, mul_one, mul_zero]
        rw [← tele a a.2.le]
        push_cast
        exact sum_congr rfl fun j _ => by split_ifs <;> simp
      · simp [hab]
    have hexp : trace (K₁ * K₂ * (List.ofFn fun s =>
        A s * diagonal (fun i : Fin M => (p s i : ℂ)) * B s).prod) =
        ∑ j ∈ range M, (c j : ℂ) * trace (K₁ * K₂ * (A 0 * (E₁ j * (E₁ j)ᴴ) * B 0) * L) := by
      rw [List.ofFn_succ, List.prod_cons, ← hL, hD]
      simp only [Matrix.mul_sum, Matrix.sum_mul, Matrix.mul_smul, Matrix.smul_mul, trace_sum,
        trace_smul, smul_eq_mul, ← Matrix.mul_assoc]
    rw [hexp]
    have hterm : ∀ j, ‖trace (K₁ * K₂ * (A 0 * (E₁ j * (E₁ j)ᴴ) * B 0) * L)‖ ≤
        ∑ i ∈ range r, if i ≤ j then P i else 0 := fun j => by
      rcases le_total r (j + 1) with hrj | hrj
      · have h3 : K₁ * K₂ * (A 0 * (E₁ j * (E₁ j)ᴴ) * B 0) * L =
            K₁ * (K₂ * A 0 * E₁ j * (E₁ j)ᴴ * B 0) * L := by simp only [Matrix.mul_assoc]
        rw [h3]
        refine (ih' r _ _ h₁ ?_).trans_eq (sum_congr rfl fun i hi => ?_)
        · refine l2_opNorm_mul_le_one ?_ (hB 0)
          refine l2_opNorm_mul_le_one ?_ (hE2 j)
          refine l2_opNorm_mul_le_one ?_ (hE1 j)
          exact l2_opNorm_mul_le_one h₂ (hA 0)
        · rw [ite_eq_left (by have := mem_range.1 hi; omega)]
      · have h3 : K₁ * K₂ * (A 0 * (E₁ j * (E₁ j)ᴴ) * B 0) * L =
            (K₁ * K₂ * A 0 * E₁ j) * ((E₁ j)ᴴ * B 0) * L := by simp only [Matrix.mul_assoc]
        rw [h3]
        refine (ih' (j + 1) _ _ ?_ ?_).trans_eq ?_
        · refine l2_opNorm_mul_le_one ?_ (hE1 j)
          refine l2_opNorm_mul_le_one ?_ (hA 0)
          exact l2_opNorm_mul_le_one h₁ h₂
        · exact l2_opNorm_mul_le_one (hE2 j) (hB 0)
        · rw [← sum_filter]
          refine sum_congr ?_ fun _ _ => rfl
          ext i; simp only [mem_range, mem_filter]; omega
    calc _ ≤ ∑ j ∈ range M, c j * ∑ i ∈ range r, (if i ≤ j then P i else 0) := by
          refine (norm_sum_le _ _).trans (sum_le_sum fun j _ => ?_)
          rw [norm_mul, Complex.norm_real, Real.norm_of_nonneg (hcn j)]
          exact mul_le_mul_of_nonneg_left (hterm j) (hcn j)
      _ = ∑ i ∈ range r, (∑ j ∈ range M, if i ≤ j then c j else 0) * P i := by
          simp only [mul_sum, sum_mul]
          rw [sum_comm]
          exact sum_congr rfl fun i _ => sum_congr rfl fun j _ => by split_ifs <;> simp
      _ = _ := by
          refine sum_congr rfl fun i _ => ?_
          rw [Fin.prod_univ_succ]
          congr 1
          rcases le_total i M with hi | hi
          · exact tele i hi
          · rw [h0 0 i hi]
            exact sum_eq_zero fun j hj => ite_eq_right (by have := mem_range.1 hj; omega)

/-- **Hölder's inequality for traces.** For positive semidefinite `H s` and contractions `W s`,
`|tr ∏ s, H s * W s| ^ N ≤ ∏ s, tr (H s ^ N)`. -/
theorem norm_trace_prod_pow_le {N : ℕ} (hN : N ≠ 0) (H W : Fin N → Matrix I I ℂ)
    (hH : ∀ s, (H s).PosSemidef) (hW : ∀ s, ‖W s‖ ≤ 1) :
    ‖trace (List.ofFn fun s => H s * W s).prod‖ ^ N ≤ ∏ s, (trace (H s ^ N)).re := by
  set M := Fintype.card I
  let e : Fin M ≃ I := Fintype.equivOfCardEq (Fintype.card_fin _)
  let U : Fin N → Matrix I I ℂ := fun s => (hH s).1.eigenvectorUnitary
  have hU : ∀ s, U s ∈ unitaryGroup I ℂ := fun s => (hH s).1.eigenvectorUnitary.2
  have hU1 : ∀ s, U s * (U s)ᴴ = 1 := fun s => mem_unitaryGroup_iff.1 (hU s)
  have hU2 : ∀ s, (U s)ᴴ * U s = 1 := fun s => mem_unitaryGroup_iff'.1 (hU s)
  let lam : Fin N → Fin M → ℝ := fun s => (hH s).1.eigenvalues₀
  let p : Fin N → ℕ → ℝ := fun s j => if h : j < M then lam s ⟨j, h⟩ else 0
  have hlam : ∀ s i, (hH s).1.eigenvalues i = lam s (e.symm i) := fun s i => rfl
  have hlam0 : ∀ s i, 0 ≤ lam s i := fun s i => by
    have := (hH s).eigenvalues_nonneg (e i)
    rwa [hlam, e.symm_apply_apply] at this
  have hp0 : ∀ s j, 0 ≤ p s j := fun s j => by
    dsimp only [p]; split_ifs; exacts [hlam0 _ _, le_rfl]
  have hp : ∀ s, Antitone (p s) := fun s i j hij => by
    by_cases hj : j < M
    · have hi : i < M := lt_of_le_of_lt hij hj
      simp only [p, hi, hj, dite_true]
      exact (hH s).1.eigenvalues₀_antitone hij
    · have : p s j = 0 := by simp [p, hj]
      rw [this]; exact hp0 s i
  let R : Matrix I (Fin M) ℂ := of fun a b => if a = e b then 1 else 0
  have hR1 : R * Rᴴ = 1 := by
    ext a b
    simp only [mul_apply, conjTranspose_apply, of_apply, R, one_apply]
    rw [Finset.sum_eq_single (e.symm a)]
    · by_cases h : a = b
      · subst h; simp
      · have : ¬ b = a := fun h' => h h'.symm
        simp [h, this]
    · intro x _ hx
      have : ¬ a = e x := fun h => hx (by simp [h])
      simp [this]
    · simp
  have hRn := l2_opNorm_le_one_of_mul_conjTranspose hR1
  have hUn : ∀ s, ‖U s‖ ≤ 1 := fun s => l2_opNorm_le_one_of_mul_conjTranspose (hU1 s)
  have hdiag : ∀ s, R * diagonal (fun i : Fin M => (p s i : ℂ)) * Rᴴ =
      diagonal (RCLike.ofReal ∘ (hH s).1.eigenvalues) := fun s => by
    ext a b
    simp only [mul_apply, conjTranspose_apply, of_apply, R, diagonal_apply]
    rw [Finset.sum_eq_single (e.symm a)]
    · by_cases h : a = b
      · subst h; simp [p, hlam]
      · have : ¬ b = a := fun h' => h h'.symm
        simp [h, this]
    · intro x _ hx
      have : ¬ a = e x := fun h => hx (by simp [h])
      simp [this]
    · simp
  have hspec : ∀ s, H s = U s * diagonal (RCLike.ofReal ∘ (hH s).1.eigenvalues) * (U s)ᴴ :=
    fun s => by
      conv_lhs => rw [(hH s).1.spectral_theorem]
      rfl
  have hfac : ∀ s, H s * W s =
      (U s * R) * diagonal (fun i : Fin M => (p s i : ℂ)) * (Rᴴ * (U s)ᴴ * W s) := fun s => by
    conv_lhs => rw [hspec s, ← hdiag s]
    simp only [Matrix.mul_assoc]
  have core := norm_trace_prod_core (M := M) p hp (fun s j hj => by simp [p, not_lt.2 hj])
    (fun s => U s * R) (fun s => Rᴴ * (U s)ᴴ * W s)
    (fun s => l2_opNorm_mul_le_one (hUn s) hRn)
    (fun s => by
      refine l2_opNorm_mul_le_one ?_ (hW s)
      refine l2_opNorm_mul_le_one ?_ ?_
      · rw [l2_opNorm_conjTranspose]; exact hRn
      · rw [l2_opNorm_conjTranspose]; exact hUn s)
    M R Rᴴ hRn (by rw [l2_opNorm_conjTranspose]; exact hRn)
  simp only [← hfac, hR1, one_mul] at core
  have htr : ∀ s, (trace (H s ^ N)).re = ∑ i ∈ range M, p s i ^ N := fun s => by
    rw [(hH s).trace_pow_eq, ← Fin.sum_univ_eq_sum_range, ← e.sum_comp]
    exact sum_congr rfl fun i _ => by simp [hlam, p]
  simp only [htr]
  refine (pow_le_pow_left₀ (norm_nonneg _) core N).trans ?_
  exact Real.sum_pow_le_prod_sum _ hN _ _ (fun k => prod_nonneg fun s _ => hp0 s k)
    (fun s k => pow_nonneg (hp0 s k) _) (fun k _ => (prod_pow _ _ _).ge)

end Matrix
