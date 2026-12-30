/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Carl Leitner
-/
import MathlibContrib.Analysis.LinearAlgebra.TwoComponentChain

/-!
# The charges of the filled sea of a lattice fermion

* `conj_chainStep_mul`: a spin matrix that exchanges the two halves turns one time step into its inverse,
  so it exchanges the levels above one and those below one.
* `half_filling`: a projection that such a matrix turns into its complement is half filled at every site,
  for every field.
* `charge_cost_le`, `charge_cost_le_sites`: the sum of `R x y |P(x,y)|²` with `R x y ≤ r` is at most `r` times
  the number of filled levels, which is half the number of components per site. No gap is used.

That the projection on the levels above one is turned into its complement is a hypothesis here.
By hand: litlfred/qou, `docs/audits/2026-12-29-fine-structure-spin-half-near-one-loop.md`, section 2,
steps 1 and 3.

TODO upstream: none, lattice field theory
-/

set_option autoImplicit false

open Finset Matrix
open scoped Kronecker ComplexOrder
namespace LatticeFermion

/-- **The time step and its inverse.** A spin matrix `Γ` that exchanges the two halves and commutes with
the mass part and the spin part turns the time step into its inverse. -/
theorem conj_chainStep_mul {n : Type*} [Fintype n] [DecidableEq n] {E B C Γ : Matrix n n ℂ}
    (hE : E * E = E) (hB : IsUnit B.det) (hBE : B * E = E * B)
    (hΓ : Γ * Γ = 1) (hΓE : Γ * E = (1 - E) * Γ) (hΓB : Γ * B = B * Γ) (hΓC : Γ * C = C * Γ) :
    (Γ * chainStep E B C * Γ) * chainStep E B C = 1 := by
  have hb : B * B⁻¹ = 1 := mul_nonsing_inv B hB
  have hb' : B⁻¹ * B = 1 := nonsing_inv_mul B hB
  have hFE : (1 - E) * E = 0 := by rw [sub_mul, hE, one_mul, sub_self]
  have hEF : E * (1 - E) = 0 := by rw [mul_sub, hE, mul_one, sub_self]
  have hFF : (1 - E) * (1 - E) = 1 - E := by rw [mul_sub, hFE, mul_one, sub_zero]
  have inv_comm : ∀ X : Matrix n n ℂ, X * B = B * X → X * B⁻¹ = B⁻¹ * X := fun X hX => by
    calc X * B⁻¹ = (B⁻¹ * B) * X * B⁻¹ := by rw [hb', one_mul]
      _ = B⁻¹ * (X * B) * B⁻¹ := by rw [hX]; simp only [Matrix.mul_assoc]
      _ = B⁻¹ * X := by rw [Matrix.mul_assoc, Matrix.mul_assoc X, hb, mul_one]
  have hΓF : Γ * (1 - E) = E * Γ := by rw [mul_sub, hΓE, mul_one, sub_mul, one_mul]; abel
  have hEi := inv_comm E hBE.symm
  have hΓi := inv_comm Γ hΓB
  have hFi : (1 - E) * B⁻¹ = B⁻¹ * (1 - E) := by rw [sub_mul, mul_sub, hEi, one_mul, mul_one]
  have hFB : (1 - E) * B = B * (1 - E) := by rw [sub_mul, mul_sub, hBE, one_mul, mul_one]
  have key : Γ * chainStep E B C * Γ =
      (1 + (1 - E) * C * E) * (B⁻¹ * E + B * (1 - E)) * (1 - E * C * (1 - E)) := by
    have k1 : Γ * (1 + E * C * (1 - E)) = (1 + (1 - E) * C * E) * Γ := by
      rw [mul_add, add_mul, mul_one, one_mul]
      congr 1
      rw [← Matrix.mul_assoc, ← Matrix.mul_assoc, hΓE, Matrix.mul_assoc (1 - E), hΓC]
      simp only [Matrix.mul_assoc, hΓF]
    have k2 : Γ * (B⁻¹ * (1 - E) + B * E) = (B⁻¹ * E + B * (1 - E)) * Γ := by
      rw [mul_add, add_mul, ← Matrix.mul_assoc, ← Matrix.mul_assoc, hΓi, hΓB]
      simp only [Matrix.mul_assoc, hΓF, hΓE]
    have k3 : Γ * (1 - (1 - E) * C * E) = (1 - E * C * (1 - E)) * Γ := by
      have : Γ * ((1 - E) * C * E) = E * C * (1 - E) * Γ := by
        rw [← Matrix.mul_assoc, ← Matrix.mul_assoc, hΓF, Matrix.mul_assoc E, hΓC]
        simp only [Matrix.mul_assoc, hΓE]
      rw [Matrix.mul_sub Γ 1, Matrix.sub_mul 1 _ Γ, mul_one, one_mul, this]
    rw [chainStep, ← Matrix.mul_assoc, ← Matrix.mul_assoc, k1, Matrix.mul_assoc _ Γ, k2,
      Matrix.mul_assoc _ _ (1 - (1 - E) * C * E), Matrix.mul_assoc _ Γ (1 - _), k3]
    simp only [Matrix.mul_assoc, hΓ, mul_one]
  have m1 : (1 - E * C * (1 - E)) * (1 + E * C * (1 - E)) = 1 := by
    calc _ = 1 - E * C * ((1 - E) * E) * C * (1 - E) := by noncomm_ring
      _ = 1 := by rw [hFE]; simp
  have m2 : (B⁻¹ * E + B * (1 - E)) * (B⁻¹ * (1 - E) + B * E) = 1 := by
    calc _ = B⁻¹ * (E * B⁻¹) * (1 - E) + B⁻¹ * (E * B) * E + B * ((1 - E) * B⁻¹) * (1 - E)
          + B * ((1 - E) * B) * E := by noncomm_ring
      _ = B⁻¹ * B⁻¹ * (E * (1 - E)) + (B⁻¹ * B) * (E * E) + (B * B⁻¹) * ((1 - E) * (1 - E))
          + B * B * ((1 - E) * E) := by rw [hEi, ← hBE, hFi, hFB]; simp only [Matrix.mul_assoc]
      _ = 1 := by rw [hEF, hFE, hb, hb', hE, hFF]; simp
  have m3 : (1 + (1 - E) * C * E) * (1 - (1 - E) * C * E) = 1 := by
    calc _ = 1 - (1 - E) * C * (E * (1 - E)) * C * E := by noncomm_ring
      _ = 1 := by rw [hEF]; simp
  rw [key, chainStep]
  calc _ = (1 + (1 - E) * C * E) * ((B⁻¹ * E + B * (1 - E)) * (((1 - E * C * (1 - E)) *
        (1 + E * C * (1 - E))) * (B⁻¹ * (1 - E) + B * E))) * (1 - (1 - E) * C * E) := by
        simp only [Matrix.mul_assoc]
    _ = 1 := by rw [m1, one_mul, m2, mul_one, m3]

variable {X s : Type*} [Fintype X] [DecidableEq X] [Fintype s] [DecidableEq s]

/-- **The filled sea is neutral at every site.** If a spin matrix `g` turns the projection `P` on the filled
levels into the projection on the empty ones, half of the components are filled at each site. -/
theorem half_filling {P : Matrix (X × s) (X × s) ℂ} {g : Matrix s s ℂ} (hg : g * g = 1)
    (hP : ((1 : Matrix X X ℂ) ⊗ₖ g) * P * ((1 : Matrix X X ℂ) ⊗ₖ g) = 1 - P) (x : X) :
    2 * ∑ i, P (x, i) (x, i) = Fintype.card s := by
  have h1 : ∑ i, (((1 : Matrix X X ℂ) ⊗ₖ g) * P * ((1 : Matrix X X ℂ) ⊗ₖ g)) (x, i) (x, i) =
      ∑ i, P (x, i) (x, i) := by
    let p : Matrix s s ℂ := of fun i j => P (x, i) (x, j)
    have h2 : ∀ i, (((1 : Matrix X X ℂ) ⊗ₖ g) * P * ((1 : Matrix X X ℂ) ⊗ₖ g)) (x, i) (x, i) =
        (g * p * g) i i := fun i => by
      simp [mul_apply, Fintype.sum_prod_type, one_apply, p, sum_mul]
    simp only [h2]
    change trace (g * p * g) = trace p
    rw [trace_mul_cycle, hg, one_mul]
  rw [hP] at h1
  simp only [Matrix.sub_apply, one_apply_eq, sum_sub_distrib, sum_const, card_univ, nsmul_eq_mul,
    mul_one] at h1
  linear_combination -h1

/-- **The charges of the filled sea cost at most one unit per site.** For weights `R x y ≤ r` and a
Hermitian projection `P`, the sum of `R x y |P(x,y)|²` is at most `r` times the number of filled levels.
No gap is used: `P² = P` bounds the sum. -/
theorem charge_cost_le {P : Matrix (X × s) (X × s) ℂ} (hP : P * P = P) (hPh : Pᴴ = P)
    {R : X → X → ℝ} {r : ℝ} (hR : ∀ x y, R x y ≤ r) :
    ∑ x, ∑ y, R x y * ∑ i, ∑ j, ‖P (x, i) (y, j)‖ ^ 2 ≤ r * (trace P).re := by
  have h1 : (trace P).re = ∑ x, ∑ y, ∑ i, ∑ j, ‖P (x, i) (y, j)‖ ^ 2 := by
    have h2 : trace P = trace (P * Pᴴ) := by rw [hPh, hP]
    have h3 : trace (P * Pᴴ) = ∑ x, ∑ i, ∑ y, ∑ j, ((‖P (x, i) (y, j)‖ ^ 2 : ℝ) : ℂ) := by
      simp only [trace, Matrix.diag, mul_apply, conjTranspose_apply, Fintype.sum_prod_type]
      refine sum_congr rfl fun x _ => sum_congr rfl fun i _ => sum_congr rfl fun y _ =>
        sum_congr rfl fun j _ => ?_
      rw [Complex.star_def, Complex.mul_conj, Complex.normSq_eq_norm_sq]
    rw [h2, h3]
    simp only [← Complex.ofReal_sum, Complex.ofReal_re]
    exact sum_congr rfl fun x _ => sum_comm
  rw [h1, mul_sum]
  refine sum_le_sum fun x _ => ?_
  rw [mul_sum]
  exact sum_le_sum fun y _ => mul_le_mul_of_nonneg_right (hR x y)
    (sum_nonneg fun _ _ => sum_nonneg fun _ _ => by positivity)

/-- Both facts together: at half filling the cost is at most `r` times half the number of components, per
site. With four components this is `2 r` per site. -/
theorem charge_cost_le_sites {P : Matrix (X × s) (X × s) ℂ} (hP : P * P = P) (hPh : Pᴴ = P)
    {g : Matrix s s ℂ} (hg : g * g = 1)
    (hPg : ((1 : Matrix X X ℂ) ⊗ₖ g) * P * ((1 : Matrix X X ℂ) ⊗ₖ g) = 1 - P)
    {R : X → X → ℝ} {r : ℝ} (hR : ∀ x y, R x y ≤ r) :
    2 * ∑ x, ∑ y, R x y * ∑ i, ∑ j, ‖P (x, i) (y, j)‖ ^ 2 ≤
      r * (Fintype.card s * Fintype.card X) := by
  have h := charge_cost_le hP hPh hR
  have h2 : 2 * trace P = ((Fintype.card s * Fintype.card X : ℝ) : ℂ) := by
    simp only [trace, Matrix.diag, Fintype.sum_prod_type, mul_sum]
    simp only [← mul_sum, half_filling hg hPg]
    push_cast; rw [sum_const, card_univ, nsmul_eq_mul]; ring
  have h3 : 2 * (trace P).re = Fintype.card s * Fintype.card X := by
    have := congrArg Complex.re h2
    rw [Complex.ofReal_re] at this
    simpa using this
  rw [← h3]; linarith
end LatticeFermion
