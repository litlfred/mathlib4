/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Carl Leitner
-/
import MathlibContrib.Analysis.LinearAlgebra.TraceHolder
import MathlibContrib.LinearAlgebra.Matrix.AntisymmetricTensorPower

/-!
# Hölder's inequality for `det (1 + ·)`

For positive semidefinite `τ₁, …, τ_N` and unitary `G₁, …, G_N`,

`|det (1 + τ₁ G₁ ⋯ τ_N G_N)| ^ N ≤ ∏ s, det (1 + τ_s ^ N)` (`Matrix.norm_det_one_add_prod_pow_le`).

It is Hölder's inequality for traces, on antisymmetric tensors of every degree.

TODO upstream: `Mathlib.Analysis.Matrix.Order`
-/

set_option autoImplicit false

open Finset
open scoped Matrix.Norms.L2Operator ComplexOrder MatrixOrder
namespace Matrix
variable {n : Type*} [Fintype n] [DecidableEq n]

/-- The projection on antisymmetric tensors can be put in front of every factor. -/
theorem antisymm_mul_prod_ofFn (k : ℕ) {N : ℕ} (τ G : Fin N → Matrix n n ℂ) :
    antisymm n k * (List.ofFn fun s =>
      (antisymm n k * tensorPow k (τ s)) * tensorPow k (G s)).prod =
      antisymm n k * tensorPow k (List.ofFn fun s => τ s * G s).prod := by
  induction N with
  | zero => simp [tensorPow_one]
  | succ N ih =>
    have ih' := ih (fun s => τ s.succ) (fun s => G s.succ)
    simp only [List.ofFn_succ, List.prod_cons, tensorPow_mul]
    set L := (List.ofFn fun s : Fin N =>
      (antisymm n k * tensorPow k (τ s.succ)) * tensorPow k (G s.succ)).prod
    set L' := tensorPow k (List.ofFn fun s : Fin N => τ s.succ * G s.succ).prod
    calc _ = (antisymm n k * antisymm n k) * tensorPow k (τ 0) * tensorPow k (G 0) * L := by
          simp only [Matrix.mul_assoc]
      _ = tensorPow k (τ 0) * tensorPow k (G 0) * (antisymm n k * L) := by
          rw [antisymm_mul_self, antisymm_tensorPow, Matrix.mul_assoc (tensorPow k (τ 0)),
            antisymm_tensorPow]
          simp only [Matrix.mul_assoc]
      _ = tensorPow k (τ 0) * tensorPow k (G 0) * (antisymm n k * L') := by rw [ih']
      _ = _ := by
          simp only [← Matrix.mul_assoc]
          rw [antisymm_tensorPow, Matrix.mul_assoc (tensorPow k (τ 0)) (antisymm n k),
            antisymm_tensorPow]
          simp only [Matrix.mul_assoc]

/-- For at least one factor the projection in front is not needed. -/
theorem antisymm_mul_prod_ofFn' (k : ℕ) {N : ℕ} (hN : N ≠ 0) (τ G : Fin N → Matrix n n ℂ) :
    (List.ofFn fun s =>
      (antisymm n k * tensorPow k (τ s)) * tensorPow k (G s)).prod =
      antisymm n k * tensorPow k (List.ofFn fun s => τ s * G s).prod := by
  rw [← antisymm_mul_prod_ofFn]
  obtain ⟨M, rfl⟩ := Nat.exists_eq_succ_of_ne_zero hN
  simp only [List.ofFn_succ, List.prod_cons, ← Matrix.mul_assoc, antisymm_mul_self]

/-- Powers on antisymmetric tensors. -/
theorem antisymm_mul_tensorPow_pow (k : ℕ) {N : ℕ} (hN : N ≠ 0) (τ : Matrix n n ℂ) :
    (antisymm n k * tensorPow k τ) ^ N = antisymm n k * tensorPow k (τ ^ N) := by
  have := antisymm_mul_prod_ofFn' k hN (fun _ => τ) (fun _ => 1)
  simpa [tensorPow_one, List.ofFn_const] using this

/-- A positive semidefinite matrix acts on antisymmetric tensors by a positive semidefinite one. -/
theorem posSemidef_antisymm_mul_tensorPow (k : ℕ) {τ : Matrix n n ℂ} (hτ : τ.PosSemidef) :
    (antisymm n k * tensorPow k τ).PosSemidef := by
  obtain ⟨B, rfl⟩ := CStarAlgebra.nonneg_iff_eq_star_mul_self.1 hτ.nonneg
  change (antisymm n k * tensorPow k (Bᴴ * B)).PosSemidef
  have : antisymm n k * tensorPow k (Bᴴ * B) =
      (tensorPow k B * antisymm n k)ᴴ * (tensorPow k B * antisymm n k) := by
    rw [conjTranspose_mul, antisymm_conjTranspose, ← tensorPow_conjTranspose, Matrix.mul_assoc,
      ← Matrix.mul_assoc (tensorPow k Bᴴ), ← tensorPow_mul, ← antisymm_tensorPow,
      ← Matrix.mul_assoc, antisymm_mul_self]
  rw [this]
  exact posSemidef_conjTranspose_mul_self _

/-- **Hölder's inequality for `det (1 + ·)`.** For positive semidefinite `τ s` and unitary `G s`,
`|det (1 + ∏ s, τ s * G s)| ^ N ≤ ∏ s, det (1 + τ s ^ N)`. -/
theorem norm_det_one_add_prod_pow_le {N : ℕ} (hN : N ≠ 0) (τ G : Fin N → Matrix n n ℂ)
    (hτ : ∀ s, (τ s).PosSemidef) (hG : ∀ s, G s * (G s)ᴴ = 1) :
    ‖det (1 + (List.ofFn fun s => τ s * G s).prod)‖ ^ N ≤ ∏ s, (det (1 + τ s ^ N)).re := by
  simp only [det_one_add_eq_sum_trace, Complex.re_sum]
  refine (pow_le_pow_left₀ (norm_nonneg _) (norm_sum_le _ _) N).trans ?_
  refine Real.sum_pow_le_prod_sum _ hN _ (fun s k => (trace (antisymm n k * tensorPow k (τ s ^ N))).re)
    (fun k => norm_nonneg _) (fun s k => ?_) (fun k _ => ?_)
  · exact (Complex.le_def.1 (posSemidef_antisymm_mul_tensorPow k ((hτ s).pow N)).trace_nonneg).1
  · rw [← antisymm_mul_prod_ofFn' k hN]
    refine (norm_trace_prod_pow_le hN _ _ (fun s => posSemidef_antisymm_mul_tensorPow k (hτ s))
      (fun s => l2_opNorm_le_one_of_mul_conjTranspose ?_)).trans_eq ?_
    · rw [← tensorPow_conjTranspose, ← tensorPow_mul, hG, tensorPow_one]
    · simp only [antisymm_mul_tensorPow_pow k hN]
end Matrix
