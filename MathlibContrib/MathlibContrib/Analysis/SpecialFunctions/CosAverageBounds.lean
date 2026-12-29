/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Deriv
import Mathlib.Analysis.SpecialFunctions.Sqrt
import Mathlib.Analysis.Calculus.Deriv.MeanValue
import Mathlib.Algebra.Order.Chebyshev
import Mathlib.Tactic

/-!
# Elementary bounds for averages of cosines under nearly Gaussian laws

* `one_sub_cos_sum_le`: `1 - cos (∑ x i) ≤ #s * ∑ (1 - cos (x i))`.
* `abs_one_sub_cos_sub_sq_le`: `|1 - cos x - x ^ 2 / 2| ≤ x ^ 4 / 24` for every real `x`.
* `cos_average_close`: the average of a cosine under a law that contains the fraction `r ≥ 1 - s` of a
  Gaussian narrower by `1 + s` is within `2 s` of the Gaussian value.
* `inv_sqrt_one_sub_sub_one_le`, `one_sub_inv_sqrt_one_add_le`: the size of `T' - 1` for a map `T` with
  `(1 + s)⁻¹ ≤ T' ^ 2 ≤ (1 - s)⁻¹`.

TODO upstream: `Mathlib.Analysis.SpecialFunctions.Trigonometric.Bounds`.
-/

set_option autoImplicit false

namespace Real.CosAverage

open Finset

theorem abs_sin_sum_le {ι : Type*} (s : Finset ι) (x : ι → ℝ) :
    |Real.sin (∑ i ∈ s, x i)| ≤ ∑ i ∈ s, |Real.sin (x i)| := by
  classical
  induction s using Finset.induction_on with
  | empty => simp
  | insert a s ha ih =>
    rw [sum_insert ha, sum_insert ha, Real.sin_add]
    refine (abs_add_le _ _).trans (add_le_add ?_ ?_)
    · rw [abs_mul]; exact mul_le_of_le_one_right (abs_nonneg _) (Real.abs_cos_le_one _)
    · rw [abs_mul]; exact (mul_le_of_le_one_left (abs_nonneg _) (Real.abs_cos_le_one _)).trans ih

theorem one_sub_cos_eq (x : ℝ) : 1 - Real.cos x = 2 * |Real.sin (x / 2)| ^ 2 := by
  have h := Real.cos_two_mul (x / 2)
  have h2 := Real.sin_sq_add_cos_sq (x / 2)
  rw [show 2 * (x / 2) = x by ring] at h
  rw [sq_abs]; linarith

/-- The cosine of a sum loses at most `#s` times what the cosines of the terms lose. -/
theorem one_sub_cos_sum_le {ι : Type*} (s : Finset ι) (x : ι → ℝ) :
    1 - Real.cos (∑ i ∈ s, x i) ≤ (#s : ℝ) * ∑ i ∈ s, (1 - Real.cos (x i)) := by
  simp only [one_sub_cos_eq]
  rw [sum_div, ← mul_sum]
  have h1 := abs_sin_sum_le s fun i => x i / 2
  have h2 := sq_sum_le_card_mul_sum_sq (s := s) (f := fun i => |Real.sin (x i / 2)|)
  have h3 := pow_le_pow_left₀ (abs_nonneg _) h1 2
  linarith

/-- The cosine, cut after two orders, errs by at most `x ^ 4 / 24`. -/
theorem abs_one_sub_cos_sub_sq_le (x : ℝ) : |1 - Real.cos x - x ^ 2 / 2| ≤ x ^ 4 / 24 := by
  have key : ∀ (f f' : ℝ → ℝ), (∀ y, HasDerivAt f (f' y) y) → (∀ y, 0 ≤ y → 0 ≤ f' y) → f 0 = 0 →
      ∀ y, 0 ≤ y → 0 ≤ f y := fun f f' hf hp h0 y hy => by
    have hm : MonotoneOn f (Set.Ici 0) := monotoneOn_of_deriv_nonneg (convex_Ici 0)
      (fun z _ => (hf z).continuousAt.continuousWithinAt)
      (fun z _ => (hf z).differentiableAt.differentiableWithinAt)
      (fun z hz => by rw [(hf z).deriv]; exact hp z (interior_subset hz))
    simpa [h0] using hm Set.self_mem_Ici hy hy
  have pw : ∀ (n : ℕ) (y : ℝ), HasDerivAt (fun y : ℝ => y ^ (n + 1)) (((n + 1 : ℕ) : ℝ) * y ^ n) y :=
    fun n y => by simpa using hasDerivAt_pow (n + 1) y
  have a1 : ∀ y : ℝ, 0 ≤ y → 0 ≤ y - Real.sin y :=
    key _ (fun y => 1 - Real.cos y) (fun y => (hasDerivAt_id y).sub (Real.hasDerivAt_sin y))
      (fun y _ => by linarith [Real.cos_le_one y]) (by simp)
  have a2 : ∀ y : ℝ, 0 ≤ y → 0 ≤ y ^ 2 / 2 - 1 + Real.cos y :=
    key _ (fun y => y - Real.sin y)
      (fun y => ((((pw 1 y).div_const 2).sub_const 1).add (Real.hasDerivAt_cos y)).congr_deriv
        (by push_cast; ring)) a1 (by simp)
  have a3 : ∀ y : ℝ, 0 ≤ y → 0 ≤ y ^ 3 / 6 - y + Real.sin y :=
    key _ (fun y => y ^ 2 / 2 - 1 + Real.cos y)
      (fun y => ((((pw 2 y).div_const 6).sub (hasDerivAt_id y)).add (Real.hasDerivAt_sin y)).congr_deriv
        (by push_cast; ring)) a2 (by simp)
  have a4 : ∀ y : ℝ, 0 ≤ y → 0 ≤ y ^ 4 / 24 - y ^ 2 / 2 + 1 - Real.cos y :=
    key _ (fun y => y ^ 3 / 6 - y + Real.sin y)
      (fun y => ((((pw 3 y).div_const 24).sub ((pw 1 y).div_const 2)).add_const 1 |>.sub
        (Real.hasDerivAt_cos y)).congr_deriv (by push_cast; ring)) a3 (by simp)
  have h2 := a2 |x| (abs_nonneg x)
  have h4 := a4 |x| (abs_nonneg x)
  have e4 : |x| ^ 4 = x ^ 4 := by rw [show (4 : ℕ) = 2 * 2 from rfl, pow_mul, pow_mul, sq_abs]
  rw [Real.cos_abs, sq_abs] at h2 h4
  rw [e4] at h4
  rw [abs_le]
  constructor <;> nlinarith [sq_nonneg (x ^ 2)]

/-- The mass of the largest multiple of a Gaussian that fits under a nearly Gaussian density. -/
theorem one_sub_le_sqrt_ratio (s : ℝ) (h0 : 0 ≤ s) (h1 : s < 1) : 1 - s ≤ √((1 - s) / (1 + s)) := by
  apply Real.le_sqrt_of_sq_le
  rw [le_div_iff₀ (by linarith)]
  nlinarith [mul_nonneg h0 h0, mul_nonneg (mul_nonneg h0 h0) (sub_nonneg.2 h1.le)]

/-- Narrowing a Gaussian by `1 + s` changes the average of a cosine by at most `s`. -/
theorem exp_neg_div_sub_le (s y : ℝ) (h0 : 0 ≤ s) (hy : 0 ≤ y) :
    Real.exp (-y) ≤ Real.exp (-(y / (1 + s))) ∧ Real.exp (-(y / (1 + s))) - Real.exp (-y) ≤ s := by
  have hp : 0 < 1 + s := by linarith
  obtain ⟨z, hz, rfl⟩ : ∃ z, 0 ≤ z ∧ y = z * (1 + s) := ⟨y / (1 + s), by positivity, by field_simp⟩
  rw [mul_div_cancel_right₀ _ hp.ne']
  refine ⟨Real.exp_le_exp.2 (by nlinarith), ?_⟩
  have e : Real.exp (-(z * (1 + s))) = Real.exp (-z) * Real.exp (-(s * z)) := by
    rw [← Real.exp_add]; congr 1; ring
  have a := Real.add_one_le_exp (-(s * z))
  have b : z * Real.exp (-z) ≤ 1 := by
    have h := Real.add_one_le_exp z
    rw [Real.exp_neg, ← div_eq_mul_inv, div_le_one (Real.exp_pos z)]; linarith
  have c := Real.exp_pos (-z)
  rw [e]
  nlinarith [mul_le_mul_of_nonneg_left b h0]

/-- If a law contains the fraction `r ≥ 1 - s` of a Gaussian narrower by `1 + s`, the average
of the cosine differs from the Gaussian value `exp (-y)` by at most `2 s`. -/
theorem cos_average_close (s y r c rest : ℝ) (h0 : 0 ≤ s) (hy : 0 ≤ y) (hr : 1 - s ≤ r) (hr1 : r ≤ 1)
    (hc : c = r * Real.exp (-(y / (1 + s))) + rest) (hrest : |rest| ≤ 1 - r) :
    |c - Real.exp (-y)| ≤ 2 * s := by
  obtain ⟨a, b⟩ := exp_neg_div_sub_le s y h0 hy
  have hp : 0 < 1 + s := by linarith
  have e1 : Real.exp (-(y / (1 + s))) ≤ 1 := Real.exp_le_one_iff.2 (by simp; positivity)
  have e0 := Real.exp_pos (-(y / (1 + s)))
  obtain ⟨p, q⟩ := abs_le.1 hrest
  have m : (1 - r) * Real.exp (-(y / (1 + s))) ≤ 1 - r := mul_le_of_le_one_right (by linarith) e1
  have m0 : 0 ≤ (1 - r) * Real.exp (-(y / (1 + s))) := mul_nonneg (by linarith) e0.le
  rw [hc, abs_le]
  constructor <;> nlinarith

theorem inv_sqrt_one_sub_sub_one_le (s : ℝ) (h0 : 0 ≤ s) (h1 : s < 1) :
    (√(1 - s))⁻¹ - 1 ≤ s / (2 * (1 - s)) := by
  have hp : 0 < 1 - s := by linarith
  have hr : 0 < √(1 - s) := Real.sqrt_pos.2 hp
  have hq := Real.sq_sqrt hp.le
  generalize √(1 - s) = r at hr hq
  obtain rfl : s = 1 - r ^ 2 := by linarith
  have h : (1 - r ^ 2) / (2 * (1 - (1 - r ^ 2))) - (r⁻¹ - 1) = (1 - r) ^ 2 / (2 * r ^ 2) := by
    rw [show 1 - (1 - r ^ 2) = r ^ 2 by ring]
    field_simp
    ring
  have : 0 ≤ (1 - r) ^ 2 / (2 * r ^ 2) := by positivity
  linarith

theorem one_sub_inv_sqrt_one_add_le (s : ℝ) (h0 : 0 ≤ s) : 1 - (√(1 + s))⁻¹ ≤ s / 2 := by
  have hp : 0 < 1 + s := by linarith
  have hr : 0 < √(1 + s) := Real.sqrt_pos.2 hp
  have hq := Real.sq_sqrt hp.le
  generalize √(1 + s) = r at hr hq
  have hr1 : 1 ≤ r := by nlinarith
  obtain rfl : s = r ^ 2 - 1 := by linarith
  have h : (r ^ 2 - 1) / 2 - (1 - r⁻¹) = (r - 1) ^ 2 * (r + 2) / (2 * r) := by
    field_simp
    ring
  have : 0 ≤ (r - 1) ^ 2 * (r + 2) / (2 * r) := by positivity
  linarith

end Real.CosAverage
