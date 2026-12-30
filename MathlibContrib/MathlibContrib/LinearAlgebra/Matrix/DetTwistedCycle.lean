/-
Copyright (c) 2026 QOU contributors. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Carl Leitner
-/
import Mathlib

/-!
# The determinant of a closed chain of blocks

A block matrix that couples each point of a circle to the next one, with a sign `-1` where the circle
closes, has determinant `det (1 + X₀ X₁ ⋯ X_{N-1})`
(`Matrix.det_one_sub_blockDiagonal_mul_twistedShift`). Over any commutative ring, `N = 1` included.

TODO upstream: `Mathlib.LinearAlgebra.Matrix.SchurComplement`
-/

set_option autoImplicit false

open Finset
open scoped Kronecker
namespace Matrix
variable {n R : Type*} [Fintype n] [DecidableEq n] [CommRing R]

/-- One step along a circle of `N` points, with a sign `-1` on the step that closes the circle. -/
def twistedShift (R : Type*) [CommRing R] (N : ℕ) [NeZero N] : Matrix (Fin N) (Fin N) R :=
  of fun s t => if t = s + 1 then (if s + 1 = 0 then -1 else 1) else 0

/-- `det (1 - X S)` for a block diagonal `X` and the closed step `S` with sign `-1` at the closure:
it is `det (1 + X₀ X₁ ⋯ X_{N-1})`. -/
theorem det_one_sub_blockDiagonal_mul_twistedShift (N : ℕ) [NeZero N] (X : Fin N → Matrix n n R) :
    det (1 - blockDiagonal X * ((1 : Matrix n n R) ⊗ₖ twistedShift R N)) =
      det (1 + (List.ofFn X).prod) := by
  obtain ⟨M, rfl⟩ := Nat.exists_eq_succ_of_ne_zero (NeZero.ne N)
  let Y : ℕ → Matrix n n R := fun s => if h : s < M + 1 then X ⟨s, h⟩ else 0
  have hY : ∀ s : Fin (M + 1), Y s = X s := fun s => dite_eq_left s.2
  let v : ℕ → Matrix n n R := fun s => ((List.range' s (M - s)).map Y).prod
  have hvM : v M = 1 := by simp [v]
  have hv : ∀ s < M, v s = Y s * v (s + 1) := fun s hs => by
    simp only [v]
    rw [show M - s = (M - (s + 1)) + 1 by omega, List.range'_succ, List.map_cons, List.prod_cons]
  let L : Matrix (n × Fin (M + 1)) (n × Fin (M + 1)) R := of fun x y =>
    (if x = y then 1 else 0) - if (y.2 : ℕ) = x.2 + 1 then Y x.2 x.1 y.1 else 0
  let V : Matrix (n × Fin (M + 1)) n R := of fun x b => v x.2 x.1 b
  let EM : Matrix (n × Fin (M + 1)) n R := of fun x b => if x = (b, Fin.last M) then 1 else 0
  let E0 : Matrix n (n × Fin (M + 1)) R := of fun a y => if y = (a, 0) then 1 else 0
  have hL : det L = 1 := by
    have ht : L.BlockTriangular Prod.snd := by
      intro x y hxy
      have h1 : x ≠ y := fun h => by subst h; exact lt_irrefl _ hxy
      have h2 : ¬ (y.2 : ℕ) = x.2 + 1 := fun h => by
        have : (y.2 : ℕ) < x.2 := hxy
        omega
      simp [L, h1, h2]
    rw [ht.det_fintype]
    refine prod_eq_one fun k _ => ?_
    have : L.toSquareBlock Prod.snd k = 1 := by
      ext x y
      have hx := x.2; have hy := y.2
      have h2 : ¬ ((y : n × Fin (M + 1)).2 : ℕ) = (x : n × Fin (M + 1)).2 + 1 := by
        rw [hx, hy]; omega
      simp [L, toSquareBlock_def, h2, one_apply, Subtype.ext_iff]
    rw [this, det_one]
  have hLV : L * V = EM := by
    ext x b
    obtain ⟨a, s⟩ := x
    simp only [L, V, EM, mul_apply, of_apply, sub_mul, ite_mul, one_mul, zero_mul,
      sum_sub_distrib, sum_ite_eq, mem_univ, ite_true]
    rw [Fintype.sum_prod_type]
    by_cases hs : (s : ℕ) = M
    · have h1 : s = Fin.last M := Fin.ext hs
      have h2 : ∀ (c : n) (t : Fin (M + 1)), ¬ (t : ℕ) = s + 1 := fun c t => by omega
      simp only [h2 a, ite_false, sum_const_zero, sub_zero]
      subst h1
      simp [hvM, one_apply]
    · have hs' : (s : ℕ) < M := by omega
      have h1 : ¬ s = Fin.last M := fun h => hs (by rw [h]; rfl)
      rw [ite_eq_right (by simp [h1]), hv s hs', mul_apply, sub_eq_zero]
      refine sum_congr rfl fun c _ => ?_
      rw [Finset.sum_eq_single (⟨s + 1, by omega⟩ : Fin (M + 1))]
      · simp
      · intro t _ ht
        exact ite_eq_right fun h => ht (Fin.ext h)
      · simp
  have hsum : 1 - blockDiagonal X * ((1 : Matrix n n R) ⊗ₖ twistedShift R (M + 1)) =
      L * (1 + V * (X (Fin.last M) * E0)) := by
    rw [mul_add, ← Matrix.mul_assoc L, hLV, mul_one]
    ext x y
    obtain ⟨a, s⟩ := x
    obtain ⟨b, t⟩ := y
    have e1 : (blockDiagonal X * ((1 : Matrix n n R) ⊗ₖ twistedShift R (M + 1))) (a, s) (b, t) =
        X s a b * twistedShift R (M + 1) s t := by
      rw [mul_apply, Fintype.sum_prod_type, Finset.sum_eq_single b, Finset.sum_eq_single s]
      · simp [blockDiagonal_apply, one_apply]
      · intro u _ hu; simp [blockDiagonal_apply, hu.symm]
      · simp
      · intro c _ hc; simp [one_apply, hc]
      · simp
    have e2 : (EM * (X (Fin.last M) * E0)) (a, s) (b, t) =
        if s = Fin.last M ∧ t = 0 then X (Fin.last M) a b else 0 := by
      simp only [EM, E0, mul_apply, of_apply, Prod.mk.injEq, ite_mul, one_mul, zero_mul, mul_ite,
        mul_one, mul_zero, ite_and]
      by_cases hs : s = Fin.last M <;> by_cases ht : t = 0 <;> simp [hs, ht]
    rw [sub_apply, add_apply, e1, e2]
    simp only [L, of_apply, one_apply, hY, twistedShift]
    by_cases hs : s = Fin.last M
    · subst hs
      have h2 : ¬ (t : ℕ) = (Fin.last M : Fin (M + 1)) + 1 := by simp; omega
      by_cases ht : t = 0
      · subst ht; simp
      · have h2' : ¬ (t : ℕ) = M + 1 := h2
        simp [ht, h2']
    · have hs' : (s : ℕ) < M := by
        have := s.2
        have : (s : ℕ) ≠ M := fun h => hs (Fin.ext h)
        omega
      have hv : ((s + 1 : Fin (M + 1)) : ℕ) = s + 1 := by
        rw [Fin.val_add_one, ite_eq_right hs]
      have h0 : ¬ s + 1 = 0 := fun h => by rw [h] at hv; simp at hv
      have h3 : t = s + 1 ↔ (t : ℕ) = s + 1 := by rw [Fin.ext_iff, hv]
      simp [hs, h0, h3]
  rw [hsum, det_mul, hL, one_mul, det_one_add_mul_comm, Matrix.mul_assoc]
  have h5 : E0 * V = v 0 := by
    ext a b
    simp [E0, V, mul_apply]
  have h6 : List.ofFn X = (List.range' 0 (M + 1)).map Y :=
    List.ext_getElem (by simp) fun i h1 h2 => by
      have : i < M + 1 := by simpa using h1
      rw [List.getElem_ofFn, List.getElem_map, List.getElem_range']
      simp [Y, Nat.lt_succ_iff.1 this]
  rw [h5, det_one_add_mul_comm, h6, List.range'_concat, List.map_append, List.prod_append]
  congr 2
  simp [v, Y, Fin.last]
end Matrix
