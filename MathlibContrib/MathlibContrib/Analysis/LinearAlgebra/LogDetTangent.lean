/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Carl Leitner
-/
import Mathlib

/-!
# A positive definite matrix, its inverse and its determinant

* `Matrix.PosDef.norm_dotProduct_sq_le`: `|⟨h, f⟩|² ≤ ⟨h, S h⟩ ⟨f, S⁻¹ f⟩`.
* `Matrix.PosDef.log_det_le`: `log det B ≤ log det A + tr (A⁻¹ (B - A))`, the tangent bound for the
  concave function `log det`.

TODO upstream: `Mathlib.Analysis.Matrix.Order`
-/

set_option autoImplicit false

open Finset
open scoped ComplexOrder MatrixOrder
namespace Matrix
variable {n : Type*} [Fintype n] [DecidableEq n]

/-- Cauchy–Schwarz for a positive definite matrix and its inverse:
`|⟨h, f⟩|² ≤ ⟨h, S h⟩ ⟨f, S⁻¹ f⟩`. -/
theorem PosDef.norm_dotProduct_sq_le {S : Matrix n n ℂ} (hS : S.PosDef) (h f : n → ℂ) :
    ‖star h ⬝ᵥ f‖ ^ 2 ≤ (star h ⬝ᵥ S *ᵥ h).re * (star f ⬝ᵥ S⁻¹ *ᵥ f).re := by
  obtain ⟨K, hK⟩ := CStarAlgebra.nonneg_iff_eq_star_mul_self.1 hS.posSemidef.nonneg
  change S = Kᴴ * K at hK
  have hu : IsUnit S.det := hS.det_pos.ne'.isUnit
  have hKu : IsUnit K.det := by
    rw [hK, det_mul] at hu; exact isUnit_of_mul_isUnit_right hu
  have hK1 : K⁻¹ * K = 1 := nonsing_inv_mul K hKu
  have hK2 : Kᴴ * (K⁻¹)ᴴ = 1 := by rw [← conjTranspose_mul, hK1, conjTranspose_one]
  have hSi : S⁻¹ = K⁻¹ * (K⁻¹)ᴴ := by rw [hK, mul_inv_rev, conjTranspose_nonsing_inv]
  set u := WithLp.toLp 2 (K *ᵥ h)
  set v := WithLp.toLp 2 ((K⁻¹)ᴴ *ᵥ f)
  have e : ∀ a b : n → ℂ, inner ℂ (WithLp.toLp 2 a) (WithLp.toLp 2 b) = star a ⬝ᵥ b := fun a b => by
    rw [EuclideanSpace.inner_toLp_toLp, dotProduct_comm]
  have h1 : inner ℂ u v = star h ⬝ᵥ f := by
    rw [e, star_mulVec, ← dotProduct_mulVec, mulVec_mulVec, hK2, one_mulVec]
  have h2 : (star h ⬝ᵥ S *ᵥ h).re = ‖u‖ ^ 2 := by
    rw [← inner_self_eq_norm_sq (𝕜 := ℂ), e, star_mulVec, ← dotProduct_mulVec, mulVec_mulVec, ← hK]
    rfl
  have h3 : (star f ⬝ᵥ S⁻¹ *ᵥ f).re = ‖v‖ ^ 2 := by
    rw [← inner_self_eq_norm_sq (𝕜 := ℂ), e, star_mulVec, ← dotProduct_mulVec, mulVec_mulVec,
      conjTranspose_conjTranspose, ← hSi]
    rfl
  rw [← h1, h2, h3, ← mul_pow]
  exact pow_le_pow_left₀ (norm_nonneg _) (norm_inner_le_norm u v) 2

/-- The logarithm of the determinant lies below its tangent:
`log det B ≤ log det A + tr (A⁻¹ (B - A))`. -/
theorem PosDef.log_det_le {A B : Matrix n n ℂ} (hA : A.PosDef) (hB : B.PosDef) :
    Real.log B.det.re ≤ Real.log A.det.re + (trace (A⁻¹ * (B - A))).re := by
  have hu : IsUnit A.det := hA.det_pos.ne'.isUnit
  obtain ⟨K, hK⟩ := CStarAlgebra.nonneg_iff_eq_star_mul_self.1 hA.inv.posSemidef.nonneg
  change A⁻¹ = Kᴴ * K at hK
  have hKu : IsUnit K := by
    rw [isUnit_iff_isUnit_det]
    have := hA.inv.det_pos.ne'.isUnit
    rw [hK, det_mul] at this; exact isUnit_of_mul_isUnit_right this
  have hX : (K * B * Kᴴ).PosDef := by
    have := hB.conjTranspose_mul_mul_same (B := Kᴴ)
      (mulVec_injective_iff_isUnit.2 hKu.star)
    simpa using this
  have hre : ∀ {M : Matrix n n ℂ}, M.PosDef → M.det = ((M.det.re : ℝ) : ℂ) ∧ 0 < M.det.re :=
    fun hM => by
      have := Complex.lt_def.1 hM.det_pos
      exact ⟨Complex.ext rfl this.2.symm, this.1⟩
  have hdet : (K * B * Kᴴ).det.re * A.det.re = B.det.re := by
    have h1 : (K * B * Kᴴ).det * A.det = B.det := by
      have : A⁻¹.det * A.det = 1 := by rw [← det_mul, nonsing_inv_mul A hu, det_one]
      rw [hK, det_mul] at this
      rw [det_mul, det_mul]
      linear_combination B.det * this
    have h2 := congrArg Complex.re h1
    rwa [(hre hA).1, Complex.re_mul_ofReal] at h2
  have hprod : (K * B * Kᴴ).det.re = ∏ i, hX.1.eigenvalues i := by
    rw [hX.1.det_eq_prod_eigenvalues, ← RCLike.ofReal_prod]; exact Complex.ofReal_re _
  have htr : (trace (K * B * Kᴴ)).re = ∑ i, hX.1.eigenvalues i := by
    rw [hX.1.trace_eq_sum_eigenvalues, ← RCLike.ofReal_sum]; exact Complex.ofReal_re _
  have hlog : Real.log (K * B * Kᴴ).det.re ≤ (trace (K * B * Kᴴ)).re - Fintype.card n := by
    rw [hprod, htr, Real.log_prod fun i _ => (hX.eigenvalues_pos i).ne']
    have := sum_le_sum fun i (_ : i ∈ univ) =>
      Real.log_le_sub_one_of_pos (hX.eigenvalues_pos i)
    simpa [sum_sub_distrib] using this
  have ht : trace (A⁻¹ * (B - A)) = trace (K * B * Kᴴ) - Fintype.card n := by
    rw [mul_sub, trace_sub, nonsing_inv_mul A hu, trace_one, hK, trace_mul_cycle, trace_mul_comm,
      ← Matrix.mul_assoc]
  rw [← hdet, Real.log_mul (hre hX).2.ne' (hre hA).2.ne', ht]
  simp only [Complex.sub_re, Complex.natCast_re]
  linarith
end Matrix
