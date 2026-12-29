/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
-/
import Mathlib.Analysis.Convex.SpecificFunctions.Basic
import Mathlib.Analysis.Convex.Jensen
import Mathlib.Algebra.Order.BigOperators.Ring.Finset
import Mathlib.Tactic

/-!
# Two bounds on finite sums: Jensen with a reference weight, and a trace norm from a kernel

* `sum_mul_exp_ge`: `∑ r i * exp (y i)` is at least the total weight times the exponential of the mean of `y`.
* `sum_abs_eigen_le`: if the entries of a kernel are at most `Q p q` in size, the sum of `|⟨v i, K v i⟩|` over
  directions `v i` with `∑ i, v i p ^ 2 ≤ 1` is at most `∑ Q p q`. For an orthonormal eigenbasis of `K` this
  bounds the trace norm, also when `K` is restricted to a subspace.

TODO upstream: `Mathlib.Analysis.Convex.Jensen`, `Mathlib.Analysis.Matrix.Spectrum`.
-/

set_option autoImplicit false

namespace FiniteSum

open Finset

theorem sum_mul_exp_ge {ι : Type*} (S : Finset ι) (r y : ι → ℝ) (hr : ∀ i ∈ S, 0 ≤ r i)
    (hR : 0 < ∑ i ∈ S, r i) :
    (∑ i ∈ S, r i) * Real.exp ((∑ i ∈ S, r i * y i) / ∑ i ∈ S, r i) ≤ ∑ i ∈ S, r i * Real.exp (y i) := by
  set R := ∑ i ∈ S, r i with hRd
  have h := convexOn_exp.map_sum_le (t := S) (w := fun i => r i / R) (p := y)
    (fun i hi => div_nonneg (hr i hi) hR.le) (by rw [← sum_div, div_self hR.ne'])
    (fun i _ => Set.mem_univ _)
  simp only [smul_eq_mul] at h
  have e1 : ∑ i ∈ S, r i / R * y i = (∑ i ∈ S, r i * y i) / R := by
    rw [sum_div]; exact sum_congr rfl fun i _ => by ring
  have e2 : ∑ i ∈ S, r i / R * Real.exp (y i) = (∑ i ∈ S, r i * Real.exp (y i)) / R := by
    rw [sum_div]; exact sum_congr rfl fun i _ => by ring
  rw [e1, e2, le_div_iff₀ hR] at h
  linarith

theorem sum_abs_eigen_le {ι κ : Type*} (I : Finset ι) (P : Finset κ) (v : ι → κ → ℝ) (K Q : κ → κ → ℝ)
    (hQ : ∀ p ∈ P, ∀ q ∈ P, |K p q| ≤ Q p q) (hv : ∀ p ∈ P, ∑ i ∈ I, v i p ^ 2 ≤ 1) :
    ∑ i ∈ I, |∑ p ∈ P, ∑ q ∈ P, K p q * v i p * v i q| ≤ ∑ p ∈ P, ∑ q ∈ P, Q p q := by
  have cs : ∀ p ∈ P, ∀ q ∈ P, ∑ i ∈ I, |v i p| * |v i q| ≤ 1 := fun p hp q hq => by
    have h : ∀ i ∈ I, |v i p| * |v i q| ≤ (v i p ^ 2 + v i q ^ 2) / 2 := fun i _ => by
      nlinarith [sq_nonneg (|v i p| - |v i q|), sq_abs (v i p), sq_abs (v i q)]
    refine (sum_le_sum h).trans ?_
    rw [← sum_div, sum_add_distrib]
    linarith [hv p hp, hv q hq]
  calc ∑ i ∈ I, |∑ p ∈ P, ∑ q ∈ P, K p q * v i p * v i q|
      ≤ ∑ i ∈ I, ∑ p ∈ P, ∑ q ∈ P, Q p q * (|v i p| * |v i q|) := by
        refine sum_le_sum fun i _ => (abs_sum_le_sum_abs _ _).trans (sum_le_sum fun p hp =>
          (abs_sum_le_sum_abs _ _).trans (sum_le_sum fun q hq => ?_))
        rw [abs_mul, abs_mul, mul_assoc]
        exact mul_le_mul_of_nonneg_right (hQ p hp q hq) (by positivity)
    _ = ∑ p ∈ P, ∑ q ∈ P, Q p q * ∑ i ∈ I, |v i p| * |v i q| := by
        rw [sum_comm]
        refine sum_congr rfl fun p _ => ?_
        rw [sum_comm]
        exact sum_congr rfl fun q _ => (mul_sum _ _ _).symm
    _ ≤ ∑ p ∈ P, ∑ q ∈ P, Q p q := sum_le_sum fun p hp => sum_le_sum fun q hq =>
        mul_le_of_le_one_right ((abs_nonneg _).trans (hQ p hp q hq)) (cs p hp q hq)

end FiniteSum
