/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Carl Leitner
-/
import MathlibContrib.Analysis.LinearAlgebra.DetOneAddHolder
import MathlibContrib.LinearAlgebra.Matrix.DetTwistedCycle

/-!
# Two-component chains on a circle

The matrix `D - E S⁻¹ - (1 - E) S` on `N` points of a circle, `S` a unitary step with a sign `-1` at the
closure, `E` a projection, and `D s = B s + C s` with `B s` positive definite, commuting with `E`, and
`C s` skew-Hermitian, exchanging `E` and `1 - E`. This is the shape of a lattice Dirac operator with one
axis singled out; the positive step is Lüscher's transfer matrix.

* `Matrix.norm_det_twoComponentChain`: its determinant is a product over the points times
  `det (1 + ∏ s, τ s * U s)` with `τ s` positive semidefinite.
* `Matrix.norm_det_twoComponentChain_pow_le`: replacing the blocks by copies of a single one bounds it.

M. Lüscher, "Construction of a selfadjoint, strictly positive transfer matrix for Euclidean lattice gauge
theories", Comm. Math. Phys. 54 (1977) 283-292.

TODO upstream: `Mathlib.Analysis.Matrix.Order`
-/

set_option autoImplicit false

open Finset
open scoped Kronecker ComplexOrder Matrix.Norms.L2Operator
namespace Matrix
variable {n : Type*} [Fintype n] [DecidableEq n]

/-- The signed step along the circle, dressed by `U`. -/
noncomputable def covariantShift {N : ℕ} [NeZero N] (U : Fin N → Matrix n n ℂ) :
    Matrix (n × Fin N) (n × Fin N) ℂ :=
  blockDiagonal U * ((1 : Matrix n n ℂ) ⊗ₖ twistedShift ℂ N)

/-- A chain on a circle whose blocks split by a projection `E`: the part in `E` is coupled to the
previous point, the part in `1 - E` to the next one. -/
noncomputable def twoComponentChain {N : ℕ} [NeZero N] (E : Matrix n n ℂ)
    (D U : Fin N → Matrix n n ℂ) : Matrix (n × Fin N) (n × Fin N) ℂ :=
  blockDiagonal D - blockDiagonal (fun _ => E) * (covariantShift U)ᴴ -
    blockDiagonal (fun _ => 1 - E) * covariantShift U

/-- The step from one point to the next, a matrix of the form `K * P * Kᴴ`. -/
noncomputable def chainStep (E B C : Matrix n n ℂ) : Matrix n n ℂ :=
  (1 + E * C * (1 - E)) * (B⁻¹ * (1 - E) + B * E) * (1 - (1 - E) * C * E)

/-- The closed step is unitary. -/
theorem twistedShift_mul_conjTranspose (N : ℕ) [NeZero N] :
    twistedShift ℂ N * (twistedShift ℂ N)ᴴ = 1 := by
  ext s t
  simp only [twistedShift, mul_apply, conjTranspose_apply, of_apply, ite_mul, zero_mul,
    sum_ite_eq', mem_univ, ite_true, one_apply]
  by_cases h : s = t
  · subst h; by_cases hz : s + 1 = 0 <;> simp [hz]
  · have : ¬ s + 1 = t + 1 := fun h' => h (add_right_cancel h')
    simp [h, this]

section
variable {N : ℕ} [NeZero N] {E : Matrix n n ℂ} {U : Fin N → Matrix n n ℂ}

/-- The dressed step is unitary. -/
theorem covariantShift_mul_conjTranspose (hU : ∀ s, U s * (U s)ᴴ = 1) :
    covariantShift U * (covariantShift U)ᴴ = 1 := by
  have h1 : ((1 : Matrix n n ℂ) ⊗ₖ twistedShift ℂ N) * ((1 : Matrix n n ℂ) ⊗ₖ twistedShift ℂ N)ᴴ = 1 := by
    rw [conjTranspose_kronecker, ← mul_kronecker_mul, twistedShift_mul_conjTranspose]
    simp
  rw [covariantShift, conjTranspose_mul, Matrix.mul_assoc, ← Matrix.mul_assoc _ _ (blockDiagonal U)ᴴ,
    h1, one_mul, blockDiagonal_conjTranspose, ← blockDiagonal_mul]
  simp only [hU]
  exact blockDiagonal_one

/-- The dressed step commutes with `E`. -/
theorem covariantShift_comm (hE : ∀ s, U s * E = E * U s) :
    covariantShift U * blockDiagonal (fun _ => E) = blockDiagonal (fun _ => E) * covariantShift U := by
  have h1 : (blockDiagonal fun _ : Fin N => E) = E ⊗ₖ (1 : Matrix (Fin N) (Fin N) ℂ) := by
    rw [kronecker_one]
  have h2 : ((1 : Matrix n n ℂ) ⊗ₖ twistedShift ℂ N) * blockDiagonal (fun _ => E) =
      blockDiagonal (fun _ => E) * ((1 : Matrix n n ℂ) ⊗ₖ twistedShift ℂ N) := by
    rw [h1, ← mul_kronecker_mul, ← mul_kronecker_mul]; simp
  rw [covariantShift, Matrix.mul_assoc, h2, ← Matrix.mul_assoc, ← blockDiagonal_mul,
    ← Matrix.mul_assoc, ← blockDiagonal_mul]
  simp only [hE]
end

section
variable {E B C : Matrix n n ℂ}

/-- `chainStep` solves the equation of the chain at one point. -/
theorem chain_factor (hE : E * E = E) (hB : IsUnit B.det) (hBE : B * E = E * B)
    (hC : E * C = C * (1 - E)) :
    ((B + C) * (1 - E) - E) * chainStep E B C = (1 - E) - (B + C) * E := by
  have hb : B * B⁻¹ = 1 := mul_nonsing_inv B hB
  have hFE : (1 - E) * E = 0 := by rw [sub_mul, hE, one_mul, sub_self]
  have hEF : E * (1 - E) = 0 := by rw [mul_sub, hE, mul_one, sub_self]
  have hFF : (1 - E) * (1 - E) = 1 - E := by rw [mul_sub, hFE, mul_one, sub_zero]
  have hCE : C * E = (1 - E) * C := by
    rw [sub_mul, one_mul, hC, mul_sub, mul_one]; abel
  have hBF : B * (1 - E) = (1 - E) * B := by rw [mul_sub, sub_mul, hBE, mul_one, one_mul]
  have h1 : ((B + C) * (1 - E) - E) * (1 + E * C * (1 - E)) = B * (1 - E) - E := by
    calc _ = B * (1 - E) + C * (1 - E) - E + (B + C) * ((1 - E) * E) * C * (1 - E)
          - (E * E) * C * (1 - E) := by noncomm_ring
      _ = B * (1 - E) + C * (1 - E) - E - E * C * (1 - E) := by rw [hFE, hE]; noncomm_ring
      _ = _ := by rw [hC, Matrix.mul_assoc, hFF]; noncomm_ring
  have h2 : (B * (1 - E) - E) * (B⁻¹ * (1 - E) + B * E) = (1 - E) - B * E := by
    have h3 : E * B⁻¹ = B⁻¹ * E := by
      have hb' : B⁻¹ * B = 1 := nonsing_inv_mul B hB
      calc E * B⁻¹ = (B⁻¹ * B) * E * B⁻¹ := by rw [hb', one_mul]
        _ = B⁻¹ * (E * B) * B⁻¹ := by rw [← hBE]; simp only [Matrix.mul_assoc]
        _ = B⁻¹ * E := by rw [Matrix.mul_assoc, Matrix.mul_assoc E, hb, mul_one]
    calc _ = B * (1 - E) * B⁻¹ * (1 - E) + (B * (1 - E)) * (B * E) - E * B⁻¹ * (1 - E)
          - E * (B * E) := by noncomm_ring
      _ = (1 - E) * (B * B⁻¹) * (1 - E) + B * ((1 - E) * E) * B - B⁻¹ * (E * (1 - E))
          - B * (E * E) := by
            rw [h3, hBF, hBE, ← Matrix.mul_assoc E E B, hE]
            rw [show B * ((1 - E) * E) * B = B * (1 - E) * (E * B) by simp only [Matrix.mul_assoc],
              hBF, ← hBE]
            simp only [Matrix.mul_assoc]
      _ = _ := by rw [hb, hFE, hEF, hE, mul_one, hFF]; simp
  rw [chainStep, ← Matrix.mul_assoc, ← Matrix.mul_assoc, h1, h2]
  calc _ = (1 - E) - B * E - ((1 - E) * (1 - E)) * C * E + B * (E * (1 - E)) * C * E := by
        noncomm_ring
    _ = (1 - E) - B * E - ((1 - E) * C) * E := by rw [hFF, hEF]; simp
    _ = (1 - E) - B * E - C * (E * E) := by rw [← hCE, Matrix.mul_assoc]
    _ = _ := by rw [hE]; noncomm_ring

/-- The step is positive semidefinite. -/
theorem posSemidef_chainStep (hE : E * E = E) (hEh : Eᴴ = E) (hB : B.PosDef)
    (hBE : B * E = E * B) (hC : Cᴴ = -C) : (chainStep E B C).PosSemidef := by
  have hu := hB.isUnit
  have hFh : (1 - E)ᴴ = 1 - E := by simp [hEh]
  have hFE : (1 - E) * E = 0 := by rw [sub_mul, hE, one_mul, sub_self]
  have hFF : (1 - E) * (1 - E) = 1 - E := by rw [mul_sub, hFE, mul_one, sub_zero]
  have hb : B * B⁻¹ = 1 := mul_nonsing_inv B hB.det_pos.ne'.isUnit
  have hb' : B⁻¹ * B = 1 := nonsing_inv_mul B hB.det_pos.ne'.isUnit
  have h3 : E * B⁻¹ = B⁻¹ * E := by
    calc E * B⁻¹ = (B⁻¹ * B) * E * B⁻¹ := by rw [hb', one_mul]
      _ = B⁻¹ * (E * B) * B⁻¹ := by rw [← hBE]; simp only [Matrix.mul_assoc]
      _ = B⁻¹ * E := by rw [Matrix.mul_assoc, Matrix.mul_assoc E, hb, mul_one]
  have hm : (B⁻¹ * (1 - E) + B * E).PosSemidef := by
    have e1 : B⁻¹ * (1 - E) = (1 - E)ᴴ * B⁻¹ * (1 - E) := by
      rw [hFh, sub_mul 1 E B⁻¹, h3, one_mul, sub_mul, Matrix.mul_assoc, mul_sub, mul_sub, mul_sub,
        hE]; simp
    have e2 : B * E = Eᴴ * B * E := by rw [hEh, ← hBE, Matrix.mul_assoc, hE]
    rw [e1, e2]
    exact (hB.inv.posSemidef.conjTranspose_mul_mul_same _).add
      (hB.posSemidef.conjTranspose_mul_mul_same _)
  have h4 : 1 + E * C * (1 - E) = (1 - (1 - E) * C * E)ᴴ := by
    rw [conjTranspose_sub, conjTranspose_mul, conjTranspose_mul, hFh, hEh, hC]
    simp [Matrix.mul_assoc]
  rw [chainStep, h4]
  exact hm.conjTranspose_mul_mul_same _
end

variable {N : ℕ} [NeZero N] {E : Matrix n n ℂ} {B C U : Fin N → Matrix n n ℂ}

/-- The determinant of the chain as a product over the steps. -/
theorem norm_det_twoComponentChain (hE : E * E = E) (hEh : Eᴴ = E) (hB : ∀ s, IsUnit (B s).det)
    (hBE : ∀ s, B s * E = E * B s) (hC : ∀ s, E * C s = C s * (1 - E))
    (hU : ∀ s, U s * (U s)ᴴ = 1) (hUE : ∀ s, U s * E = E * U s) :
    ‖det (twoComponentChain E (fun s => B s + C s) U)‖ =
      (∏ s, ‖det ((B s + C s) * (1 - E) - E)‖) *
        ‖det (1 + (List.ofFn fun s => chainStep E (B s) (C s) * U s).prod)‖ := by
  set S := covariantShift U with hS
  set e : Matrix (n × Fin N) (n × Fin N) ℂ := blockDiagonal (fun _ => E) with he
  set D := blockDiagonal (fun s => B s + C s) with hD
  set P := blockDiagonal (fun s => (B s + C s) * (1 - E) - E) with hP
  set T := blockDiagonal (fun s => chainStep E (B s) (C s)) with hT
  have hf : blockDiagonal (fun _ : Fin N => 1 - E) = 1 - e := by
    rw [he, ← blockDiagonal_one, ← blockDiagonal_sub]; rfl
  have hee : e * e = e := by rw [he, ← blockDiagonal_mul]; simp only [hE]
  have heh : eᴴ = e := by rw [he, blockDiagonal_conjTranspose]; simp only [hEh]
  have hSe : S * e = e * S := covariantShift_comm hUE
  have hSS : S * Sᴴ = 1 := covariantShift_mul_conjTranspose hU
  have hSS' : Sᴴ * S = 1 := mul_eq_one_comm.1 hSS
  have hSe' : Sᴴ * e = e * Sᴴ := by
    have := congrArg conjTranspose hSe
    rw [conjTranspose_mul, conjTranspose_mul, heh] at this
    exact this.symm
  have hP' : P = D * (1 - e) - e := by
    rw [hP, hD, ← hf, he, ← blockDiagonal_mul, ← blockDiagonal_sub]; rfl
  have hPT : P * T = (1 - e) - D * e := by
    rw [hP, hT, ← hf, hD, he, ← blockDiagonal_mul, ← blockDiagonal_mul, ← blockDiagonal_sub]
    congr 1
    funext s
    exact chain_factor hE (hB s) (hBE s) (hC s)
  have hfe : (1 - e) * e = 0 := by rw [sub_mul, hee, one_mul, sub_self]
  have hef : e * (1 - e) = 0 := by rw [mul_sub, hee, mul_one, sub_self]
  have hff : (1 - e) * (1 - e) = 1 - e := by rw [mul_sub, hfe, mul_one, sub_zero]
  have hSf : S * (1 - e) = (1 - e) * S := by rw [mul_sub, sub_mul, hSe, mul_one, one_mul]
  set J := (1 - e) + e * S with hJ
  have hJJ : J * Jᴴ = 1 := by
    have : Jᴴ = (1 - e) + Sᴴ * e := by simp [hJ, heh]
    rw [this, hJ]
    calc _ = (1 - e) * (1 - e) + (1 - e) * Sᴴ * e + e * S * (1 - e) + e * (S * Sᴴ) * e := by
          noncomm_ring
      _ = (1 - e) + ((1 - e) * e) * Sᴴ + (e * (1 - e)) * S + e * e := by
          rw [hff, hSS, mul_one, Matrix.mul_assoc (1 - e), hSe', Matrix.mul_assoc e, hSf]
          simp only [Matrix.mul_assoc]
      _ = 1 := by rw [hfe, hef, hee]; simp
  have hJn : ‖det J‖ = 1 := by
    have h := congrArg (fun X => ‖det X‖) hJJ
    simp only [det_mul, det_conjTranspose, norm_mul, norm_star, det_one, norm_one] at h
    nlinarith [norm_nonneg (det J)]
  have key : twoComponentChain E (fun s => B s + C s) U * J = P * (1 - T * S) := by
    rw [twoComponentChain, hf, ← hS, ← hD, ← he]
    calc (D - e * Sᴴ - (1 - e) * S) * J
        = D * (1 - e) + D * e * S - e * (Sᴴ * (1 - e)) - e * (Sᴴ * e) * S
          - (1 - e) * (S * (1 - e)) - (1 - e) * (S * e) * S := by rw [hJ]; noncomm_ring
      _ = D * (1 - e) + D * e * S - (e * (1 - e)) * Sᴴ - (e * e) * (Sᴴ * S)
          - ((1 - e) * (1 - e)) * S - ((1 - e) * e) * S * S := by
          rw [hSe', hSf, hSe, mul_sub Sᴴ, mul_one, hSe']
          noncomm_ring
      _ = D * (1 - e) + D * e * S - e - (1 - e) * S := by
          rw [hef, hee, hSS', hff, hfe]; simp
      _ = P - (P * T) * S := by rw [hPT, hP']; noncomm_ring
      _ = _ := by noncomm_ring
  have hdet := congrArg (fun X => ‖det X‖) key
  simp only [det_mul, norm_mul, hJn, mul_one] at hdet
  rw [hdet, hP, det_blockDiagonal, norm_prod]
  congr 2
  rw [hT, hS, covariantShift, ← Matrix.mul_assoc, ← blockDiagonal_mul,
    det_one_sub_blockDiagonal_mul_twistedShift]

/-- **Reduction to equal points.** The determinant of the chain, to the power `N`, is at most the
product over `s` of the determinants of the chains that repeat the block `s` at every point and have
trivial links. -/
theorem norm_det_twoComponentChain_pow_le (hE : E * E = E) (hEh : Eᴴ = E)
    (hB : ∀ s, (B s).PosDef) (hBE : ∀ s, B s * E = E * B s)
    (hCh : ∀ s, (C s)ᴴ = -C s) (hC : ∀ s, E * C s = C s * (1 - E))
    (hU : ∀ s, U s * (U s)ᴴ = 1) (hUE : ∀ s, U s * E = E * U s) :
    ‖det (twoComponentChain E (fun s => B s + C s) U)‖ ^ N ≤
      ∏ s, ‖det (twoComponentChain (N := N) E (fun _ => B s + C s) (fun _ => 1))‖ := by
  have hu : ∀ s, IsUnit (B s).det := fun s => (hB s).det_pos.ne'.isUnit
  rw [norm_det_twoComponentChain hE hEh hu hBE hC hU hUE, mul_pow]
  have h1 : ∀ s, ‖det (twoComponentChain (N := N) E (fun _ => B s + C s) (fun _ => 1))‖ =
      ‖det ((B s + C s) * (1 - E) - E)‖ ^ N * ‖det (1 + chainStep E (B s) (C s) ^ N)‖ := fun s => by
    rw [norm_det_twoComponentChain (B := fun _ => B s) (C := fun _ => C s) hE hEh (fun _ => hu s)
      (fun _ => hBE s) (fun _ => hC s) (fun _ => by simp) (fun _ => by simp)]
    simp [List.ofFn_const]
  simp only [h1]
  rw [prod_mul_distrib, prod_pow]
  refine mul_le_mul_of_nonneg_left ?_ (pow_nonneg (prod_nonneg fun _ _ => norm_nonneg _) _)
  refine (norm_det_one_add_prod_pow_le (NeZero.ne N) _ U
    (fun s => posSemidef_chainStep hE hEh (hB s) (hBE s) (hCh s)) hU).trans ?_
  have hps : ∀ s, (1 + chainStep E (B s) (C s) ^ N).PosSemidef := fun s =>
    PosSemidef.one.add ((posSemidef_chainStep hE hEh (hB s) (hBE s) (hCh s)).pow N)
  exact Finset.prod_le_prod₀ (fun s _ => (Complex.le_def.1 (hps s).det_nonneg).1)
    fun s _ => Complex.re_le_norm _
end Matrix
