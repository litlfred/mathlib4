/-
Copyright (c) 2026 litlfred. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
-/
import Mathlib.CategoryTheory.Monoidal.Braided.Basic
import Mathlib.CategoryTheory.Monoidal.Rigid.Basic
import Mathlib.CategoryTheory.Monoidal.Preadditive
import Mathlib.CategoryTheory.Monoidal.Linear
import Mathlib.Tactic.CategoryTheory.Monoidal.Basic
import Mathlib.Tactic.Module
import Mathlib.Tactic.LinearCombination

/-!
# Endomorphisms of `W ⊗ W` and of the reduced adjoint object

`C` is a braided monoidal category, linear over a commutative ring `R`, and `W` an object with a
dual `D` and only scalar endomorphisms. Its loop value is `δ`: `η ≫ β ≫ ε = δ • 𝟙`. The reduced
adjoint object `A` of `W` is a complement of the unit in `W ⊗ D` (`ReducedAdjoint`,
`ReducedAdjoint.ofIsLimit`). It has no invariant state (`state_eq_zero`).

* `reducedAdjoint_scalar_iff`: for `δ` a unit, `A` has only scalar endomorphisms exactly when every
  endomorphism of `W ⊗ W` is a combination of the identity and the crossing.
* `halves_scalar_iff`: if `W ⊗ W` is the sum of an `x`- and a `y`-eigenobject of the crossing with
  `x - y` a unit, this holds exactly when both summands have only scalar endomorphisms and there
  are no nonzero maps between them.
* `endomorphism_eq_of_quadratic`: if `β² = (x + y) β - x y`, the scalar `x + y` can be cancelled
  and `(1 - δ x) (1 - δ y)` is a unit, then every endomorphism of `W ⊗ W` is such a combination.
* `degree_three_condition`: for the eigenvalues `r q`, `-r q⁻¹` and the loop value `r⁻¹ q⁻³ [3]`
  that product is a unit times `[2] [4]`.
* `reducedAdjoint_scalar`, `halves_scalar`: the two consequences.

No basis, fibre functor, semisimplicity or volume form is used.

TODO upstream: Mathlib.CategoryTheory.Monoidal.Braided.TensorSquare
-/

set_option autoImplicit false
set_option linter.unusedSectionVars false

namespace CategoryTheory.TensorSquare

open CategoryTheory MonoidalCategory BraidedCategory

universe v u w

variable {C : Type u} [Category.{v} C] [MonoidalCategory C] [BraidedCategory C]

section Naturality

variable (W : C)

/-- An operator on the first two of three copies. -/
def fst (f : W ⊗ W ⟶ W ⊗ W) : W ⊗ (W ⊗ W) ⟶ W ⊗ (W ⊗ W) :=
  (α_ W W W).inv ≫ f ▷ W ≫ (α_ W W W).hom

theorem fst_comp (f g : W ⊗ W ⟶ W ⊗ W) : fst W (f ≫ g) = fst W f ≫ fst W g := by
  simp [fst]

/-- The third strand passes over an operator on the first two. -/
theorem fst_natural (f : W ⊗ W ⟶ W ⊗ W) :
    fst W f ≫ W ◁ (β_ W W).hom ≫ fst W (β_ W W).hom
      = W ◁ (β_ W W).hom ≫ fst W (β_ W W).hom ≫ W ◁ f := by
  have h := braiding_naturality_left f W
  rw [braiding_tensor_left_hom] at h
  simp only [fst, Category.assoc] at h ⊢
  rw [h]
  simp

/-- The third strand passes under an operator on the first two. -/
theorem fst_natural_inv (f : W ⊗ W ⟶ W ⊗ W) :
    fst W f ≫ W ◁ (β_ W W).inv ≫ fst W (β_ W W).inv
      = W ◁ (β_ W W).inv ≫ fst W (β_ W W).inv ≫ W ◁ f := by
  have h := braiding_inv_naturality_left f W
  rw [braiding_tensor_right_inv] at h
  simp only [fst, Category.assoc] at h ⊢
  rw [h]
  simp

end Naturality

section Close

variable (W D : C) [ExactPairing W D]

/-- The loop `𝟙 ⟶ D ⊗ W`. -/
def opening : 𝟙_ C ⟶ D ⊗ W := η_ W D ≫ (β_ W D).hom

/-- Close the first strand. -/
def cl {X : C} (g : W ⊗ X ⟶ W ⊗ X) : X ⟶ X :=
  (λ_ X).inv ≫ opening W D ▷ X ≫ (α_ D W X).hom ≫ D ◁ g ≫ (α_ D W X).inv ≫ ε_ W D ▷ X ≫ (λ_ X).hom

theorem cl_comp_right {X : C} (g : W ⊗ X ⟶ W ⊗ X) (h : X ⟶ X) :
    cl W D (g ≫ W ◁ h) = cl W D g ≫ h := by
  simp only [cl, MonoidalCategory.whiskerLeft_comp, Category.assoc]
  rw [associator_inv_naturality_right_assoc, whisker_exchange_assoc, leftUnitor_naturality]

theorem cl_fst (f : W ⊗ W ⟶ W ⊗ W) : cl W D (fst W f) = cl W D f ▷ W := by
  simp only [cl, fst]
  monoidal

/-- Closing one crossing gives the identity. -/
theorem cl_braiding : cl W D (β_ W W).hom = 𝟙 W := by
  have h := braiding_naturality_right W (ε_ W D)
  rw [braiding_tensor_right_hom] at h
  have h' : (β_ W D).hom ▷ W ≫ (α_ D W W).hom ≫ D ◁ (β_ W W).hom ≫ (α_ D W W).inv ≫ ε_ W D ▷ W
      = (α_ W D W).hom ≫ W ◁ ε_ W D ≫ (β_ W (𝟙_ C)).hom := by
    rw [h]; simp
  have e := ExactPairing.evaluation_coevaluation W D
  simp only [cl, opening, comp_whiskerRight, Category.assoc]
  rw [reassoc_of% h', reassoc_of% e]
  simp

end Close

section Linear

variable [Preadditive C] [MonoidalPreadditive C] {R : Type w} [CommRing R] [Linear R C]
  [MonoidalLinear R C]

theorem fst_add (W : C) (f g : W ⊗ W ⟶ W ⊗ W) : fst W (f + g) = fst W f + fst W g := by
  simp [fst, MonoidalPreadditive.add_whiskerRight]

theorem fst_smul (W : C) (r : R) (f : W ⊗ W ⟶ W ⊗ W) : fst W (r • f) = r • fst W f := by
  simp [fst]

theorem fst_id (W : C) : fst W (𝟙 (W ⊗ W)) = 𝟙 _ := by simp [fst]

variable (W D : C) [ExactPairing W D]

theorem cl_add {X : C} (g h : W ⊗ X ⟶ W ⊗ X) : cl W D (g + h) = cl W D g + cl W D h := by
  simp [cl, MonoidalPreadditive.whiskerLeft_add]

theorem cl_smul {X : C} (r : R) (g : W ⊗ X ⟶ W ⊗ X) : cl W D (r • g) = r • cl W D g := by
  simp [cl]

variable {W D} {δ x y : R}

theorem cl_id (hδ : opening W D ≫ ε_ W D = δ • 𝟙 (𝟙_ C)) (X : C) :
    cl W D (𝟙 (W ⊗ X)) = δ • 𝟙 X := by
  have : cl W D (𝟙 (W ⊗ X)) = (λ_ X).inv ≫ (opening W D ≫ ε_ W D) ▷ X ≫ (λ_ X).hom := by
    simp [cl]
  rw [this, hδ]
  simp

/-- The relation between the two placements of an operator, before closing. -/
theorem slide_sum
    (hq : (β_ W W).hom ≫ (β_ W W).hom = (x + y) • (β_ W W).hom - (x * y) • 𝟙 (W ⊗ W))
    (hc : ∀ g : W ⊗ (W ⊗ W) ⟶ W ⊗ (W ⊗ W), (x + y) • g = 0 → g = 0) (f : W ⊗ W ⟶ W ⊗ W) :
    fst W (f ≫ (β_ W W).hom) + fst W f ≫ W ◁ (β_ W W).hom - (x + y) • fst W f
      = fst W (β_ W W).hom ≫ W ◁ f + W ◁ ((β_ W W).hom ≫ f) - (x + y) • W ◁ f := by
  have hi : (-(x * y)) • (β_ W W).inv = (β_ W W).hom - (x + y) • 𝟙 _ := by
    have := congrArg (fun g => g ≫ (β_ W W).inv) hq
    simp only [Category.assoc, Iso.hom_inv_id, Category.comp_id, Preadditive.sub_comp,
      Linear.smul_comp, Category.id_comp] at this
    rw [this]; module
  have h1 := fst_natural W f
  have h2 := congrArg (fun g => ((-(x * y)) * (-(x * y))) • g) (fst_natural_inv W f)
  have e : ∀ a b : W ⊗ (W ⊗ W) ⟶ W ⊗ (W ⊗ W),
      ((-(x * y)) * (-(x * y))) • (a ≫ W ◁ (β_ W W).inv ≫ fst W (β_ W W).inv ≫ b)
        = a ≫ W ◁ ((-(x * y)) • (β_ W W).inv) ≫ fst W ((-(x * y)) • (β_ W W).inv) ≫ b := by
    intro a b
    simp only [fst_smul, MonoidalLinear.whiskerLeft_smul, Linear.smul_comp, Linear.comp_smul,
      smul_smul]
  have e1 := e (fst W f) (𝟙 _)
  have e2 := e (𝟙 _) (W ◁ f)
  simp only [Category.comp_id, Category.id_comp] at e1 e2
  rw [e1, e2, hi] at h2
  rw [← sub_eq_zero]
  apply hc
  have s : ∀ g : W ⊗ W ⟶ W ⊗ W, fst W (g - (x + y) • 𝟙 _) = fst W g - (x + y) • 𝟙 _ := by
    intro g
    rw [sub_eq_add_neg, ← neg_smul, fst_add, fst_smul, fst_id]; module
  have s' : W ◁ ((β_ W W).hom - (x + y) • 𝟙 _) = W ◁ (β_ W W).hom - (x + y) • 𝟙 _ := by
    rw [sub_eq_add_neg, ← neg_smul, MonoidalPreadditive.whiskerLeft_add,
      MonoidalLinear.whiskerLeft_smul, MonoidalCategory.whiskerLeft_id]; module
  rw [s, s'] at h2
  simp only [Preadditive.sub_comp, Preadditive.comp_sub, Linear.smul_comp, Linear.comp_smul,
    Category.comp_id, Category.id_comp] at h2
  rw [fst_comp, MonoidalCategory.whiskerLeft_comp]
  linear_combination (norm := module) h1 - h2

/-- **Endomorphisms of the tensor square.** -/
theorem endomorphism_eq_of_quadratic (hW : ∀ g : W ⟶ W, ∃ r : R, g = r • 𝟙 W)
    (hδ : opening W D ≫ ε_ W D = δ • 𝟙 (𝟙_ C))
    (hq : (β_ W W).hom ≫ (β_ W W).hom = (x + y) • (β_ W W).hom - (x * y) • 𝟙 (W ⊗ W))
    (hc : ∀ g : W ⊗ (W ⊗ W) ⟶ W ⊗ (W ⊗ W), (x + y) • g = 0 → g = 0)
    (hu : IsUnit ((1 - δ * x) * (1 - δ * y))) (f : W ⊗ W ⟶ W ⊗ W) :
    ∃ s r : R, f = s • 𝟙 (W ⊗ W) + r • (β_ W W).hom := by
  obtain ⟨p, hp⟩ := hW (cl W D f)
  obtain ⟨m, hm⟩ := hW (cl W D (f ≫ (β_ W W).hom))
  obtain ⟨n, hn⟩ := hu.exists_left_inv
  have h := congrArg (cl W D) (slide_sum hq hc f)
  have c2 : cl W D (W ◁ ((β_ W W).hom ≫ f)) = δ • ((β_ W W).hom ≫ f) := by
    rw [← Category.id_comp (W ◁ _), cl_comp_right, cl_id hδ]; simp
  have c3 : cl W D (W ◁ f) = δ • f := by
    rw [← Category.id_comp (W ◁ _), cl_comp_right, cl_id hδ]; simp
  simp only [sub_eq_add_neg, ← neg_smul, cl_add, cl_smul] at h
  rw [cl_comp_right, cl_comp_right, cl_fst, cl_fst, cl_fst, cl_braiding, c2, c3, hp, hm] at h
  simp only [MonoidalLinear.smul_whiskerRight, id_whiskerRight, Linear.smul_comp,
    Category.id_comp] at h
  -- `h` reads `(m - t p) + p β = (1 - t δ + δ β) ≫ f`; multiply by `1 - δ β`
  have h' := congrArg (fun g => (𝟙 (W ⊗ W) - δ • (β_ W W).hom) ≫ g) h
  have hqf : (β_ W W).hom ≫ (β_ W W).hom ≫ f = (x + y) • ((β_ W W).hom ≫ f) - (x * y) • f := by
    rw [← Category.assoc, hq]; simp
  simp only [Preadditive.sub_comp, Preadditive.comp_add, Linear.smul_comp, Linear.comp_smul,
    Category.comp_id, Category.id_comp, hqf, hq] at h'
  have key : ((1 - δ * x) * (1 - δ * y)) • f
      = (m - (x + y) * p + δ * p * (x * y)) • 𝟙 (W ⊗ W)
        + (p - δ * m + δ * (x + y) * p - δ * p * (x + y)) • (β_ W W).hom := by
    linear_combination (norm := module) -h'
  refine ⟨n * (m - (x + y) * p + δ * p * (x * y)),
    n * (p - δ * m + δ * (x + y) * p - δ * p * (x + y)), ?_⟩
  calc f = (n * ((1 - δ * x) * (1 - δ * y))) • f := by rw [hn, one_smul]
    _ = _ := by rw [mul_smul, key]; module

end Linear

section Rotate

variable (W D : C) [ExactPairing W D]

/-- Turn one strand of an operator on `W ⊗ W`. -/
def rotate : (W ⊗ W ⟶ W ⊗ W) ≃ (D ⊗ W ⟶ W ⊗ D) :=
  ((tensorRightHomEquiv W W D (W ⊗ W)).trans (Iso.homToEquiv (α_ W W D))).trans
    (tensorLeftHomEquiv W W D (W ⊗ D)).symm

theorem rotate_apply (f : W ⊗ W ⟶ W ⊗ W) : rotate W D f =
    D ◁ ((ρ_ W).inv ≫ W ◁ η_ W D ≫ (α_ W W D).inv ≫ f ▷ D ≫ (α_ W W D).hom)
      ≫ (α_ D W (W ⊗ D)).inv ≫ ε_ W D ▷ (W ⊗ D) ≫ (λ_ (W ⊗ D)).hom := by
  simp [rotate, tensorRightHomEquiv, tensorLeftHomEquiv, Iso.homToEquiv]

theorem rotate_id : rotate W D (𝟙 _) = ε_ W D ≫ η_ W D := by
  rw [rotate_apply]
  simp only [id_whiskerRight, Category.id_comp, Iso.inv_hom_id, Category.comp_id,
    MonoidalCategory.whiskerLeft_comp, Category.assoc]
  rw [associator_inv_naturality_right_assoc, whisker_exchange_assoc, leftUnitor_naturality]
  simp [unitors_equal]

theorem rotate_braiding : rotate W D (β_ W W).hom = (β_ W D).inv := by
  have h := braiding_inv_naturality_left (η_ W D) W
  rw [braiding_tensor_right_inv] at h
  have h1 : W ◁ η_ W D ≫ (α_ W W D).inv ≫ (β_ W W).hom ▷ D ≫ (α_ W W D).hom
      = (β_ W (𝟙_ C)).hom ≫ η_ W D ▷ W ≫ (α_ W D W).hom ≫ W ◁ (β_ W D).inv := by
    have h2 := congrArg (fun g => (β_ W (𝟙_ C)).hom ≫ g ≫ (α_ W W D).inv ≫ (β_ W W).hom ▷ D
      ≫ (α_ W W D).hom) h
    simp only [Category.assoc, Iso.hom_inv_id_assoc] at h2
    rw [← h2]
    simp [← comp_whiskerRight_assoc]
  rw [rotate_apply, h1]
  have e := ExactPairing.coevaluation_evaluation W D
  have h3 : D ◁ ((ρ_ W).inv ≫ (β_ W (𝟙_ C)).hom ≫ η_ W D ▷ W ≫ (α_ W D W).hom ≫ W ◁ (β_ W D).inv)
      ≫ (α_ D W (W ⊗ D)).inv ≫ ε_ W D ▷ (W ⊗ D) ≫ (λ_ (W ⊗ D)).hom
      = ((ρ_ D).inv ≫ (D ◁ η_ W D ≫ (α_ D W D).inv ≫ ε_ W D ▷ D) ≫ (λ_ D).hom) ▷ W
        ≫ (β_ W D).inv := by
    have a : D ◁ (W ◁ (β_ W D).inv) ≫ (α_ D W (W ⊗ D)).inv ≫ ε_ W D ▷ (W ⊗ D)
        ≫ (λ_ (W ⊗ D)).hom = (α_ D W (D ⊗ W)).inv ≫ ε_ W D ▷ (D ⊗ W) ≫ (λ_ (D ⊗ W)).hom
          ≫ (β_ W D).inv := by
      rw [associator_inv_naturality_right_assoc, whisker_exchange_assoc, leftUnitor_naturality]
    have b : (ρ_ W).inv ≫ (β_ W (𝟙_ C)).hom = (λ_ W).inv := by simp
    simp only [MonoidalCategory.whiskerLeft_comp, Category.assoc, a]
    rw [← MonoidalCategory.whiskerLeft_comp_assoc, b]
    simp only [← Category.assoc]
    congr 1
    monoidal
  rw [h3, e]
  simp

variable [Preadditive C] [MonoidalPreadditive C] {R : Type w} [CommRing R] [Linear R C]
  [MonoidalLinear R C]

theorem rotate_comb (s r : R) : rotate W D (s • 𝟙 (W ⊗ W) + r • (β_ W W).hom)
    = s • (ε_ W D ≫ η_ W D) + r • (β_ W D).inv := by
  rw [← rotate_id, ← rotate_braiding, rotate_apply, rotate_apply, rotate_apply]
  simp [MonoidalPreadditive.add_whiskerRight, MonoidalPreadditive.whiskerLeft_add]

/-- `A` is a complement of the unit in `W ⊗ D`: the kernel of the closing map, split off by the
unit `δ`. -/
structure ReducedAdjoint (R : Type w) [CommRing R] [Linear R C] (A : C) where
  /-- the inclusion -/
  i : A ⟶ W ⊗ D
  /-- the projection -/
  p : W ⊗ D ⟶ A
  i_p : i ≫ p = 𝟙 A
  /-- the inverse of the loop value -/
  γ : R
  p_i : p ≫ i = 𝟙 _ - γ • (((β_ W D).hom ≫ ε_ W D) ≫ η_ W D)
  i_close : i ≫ (β_ W D).hom ≫ ε_ W D = 0

variable {W D}

/-- If the loop value is a unit, any kernel of the closing map is a complement of the unit. -/
def ReducedAdjoint.ofIsLimit {δ γ : R} (hδ : opening W D ≫ ε_ W D = δ • 𝟙 (𝟙_ C)) (hγ : γ * δ = 1)
    {A : C} {i : A ⟶ W ⊗ D} (w : i ≫ (β_ W D).hom ≫ ε_ W D = 0)
    (hA : Limits.IsLimit (Limits.KernelFork.ofι i w)) : ReducedAdjoint W D R A := by
  have h0 : (𝟙 (W ⊗ D) - γ • (((β_ W D).hom ≫ ε_ W D) ≫ η_ W D)) ≫ (β_ W D).hom ≫ ε_ W D = 0 := by
    have h1 : η_ W D ≫ (β_ W D).hom ≫ ε_ W D = δ • 𝟙 (𝟙_ C) := by simpa [opening] using hδ
    simp only [Preadditive.sub_comp, Linear.smul_comp, Category.assoc, h1, Linear.comp_smul,
      smul_smul, hγ, Category.comp_id, Category.id_comp, one_smul, sub_self]
  have hl := Limits.KernelFork.IsLimit.lift' hA _ h0
  exact
    { i := i
      p := hl.1
      i_p := by
        apply Limits.Fork.IsLimit.hom_ext hA
        have e : hl.1 ≫ i = _ := hl.2
        have z := congrArg (fun k => k ≫ η_ W D) w
        simp only [Category.assoc, Limits.zero_comp] at z
        simp only [Limits.Fork.ι_ofι, Category.assoc, e, Preadditive.comp_sub, Linear.comp_smul,
          z, smul_zero, Category.comp_id, Category.id_comp, sub_zero]
      γ := γ
      p_i := hl.2
      i_close := w }

/-- If the loop value can be cancelled, the reduced adjoint object has no invariant state. -/
theorem state_eq_zero {A : C} {δ : R} (hW : ∀ g : W ⟶ W, ∃ r : R, g = r • 𝟙 W)
    (hδ : opening W D ≫ ε_ W D = δ • 𝟙 (𝟙_ C))
    (hc : ∀ r : R, (r * δ) • 𝟙 (𝟙_ C) = 0 → r • 𝟙 (𝟙_ C) = 0)
    {i : A ⟶ W ⊗ D} [Mono i] (w : i ≫ (β_ W D).hom ≫ ε_ W D = 0) (s : 𝟙_ C ⟶ A) : s = 0 := by
  obtain ⟨r, hr⟩ : ∃ r : R, s ≫ i = r • η_ W D := by
    obtain ⟨r, hr⟩ := hW ((λ_ W).inv ≫ (tensorRightHomEquiv (𝟙_ C) W D W).symm (s ≫ i))
    refine ⟨r, ?_⟩
    apply (tensorRightHomEquiv (𝟙_ C) W D W).symm.injective
    rw [← cancel_epi (λ_ W).inv, hr]
    have e := ExactPairing.evaluation_coevaluation W D
    simp only [tensorRightHomEquiv, Equiv.coe_fn_symm_mk, MonoidalLinear.smul_whiskerRight,
      Linear.smul_comp, Linear.comp_smul]
    rw [reassoc_of% e]
    simp
  have h1 : η_ W D ≫ (β_ W D).hom ≫ ε_ W D = δ • 𝟙 (𝟙_ C) := by simpa [opening] using hδ
  have h2 := congrArg (fun k => k ≫ (β_ W D).hom ≫ ε_ W D) hr
  simp only [Category.assoc, w, Limits.comp_zero, Linear.smul_comp, h1, smul_smul] at h2
  have h3 := hc r h2.symm
  rw [← cancel_mono i, hr, Limits.zero_comp, ← Category.id_comp (η_ W D), ← Linear.smul_comp, h3,
    Limits.zero_comp]

/-- **The reduced adjoint object and the tensor square.** -/
theorem reducedAdjoint_scalar_iff {A : C} (hW : ∀ g : W ⟶ W, ∃ r : R, g = r • 𝟙 W)
    (a : ReducedAdjoint W D R A) :
    (∀ g : A ⟶ A, ∃ r : R, g = r • 𝟙 A) ↔
      ∀ f : W ⊗ W ⟶ W ⊗ W, ∃ s r : R, f = s • 𝟙 (W ⊗ W) + r • (β_ W W).hom := by
  constructor
  · intro hA f
    set g : W ⊗ D ⟶ W ⊗ D := (β_ W D).hom ≫ rotate W D f with hg
    obtain ⟨r, hr⟩ := hA (a.i ≫ g ≫ a.p)
    -- states of `W ⊗ D` and closings of `D ⊗ W` are scalar multiples of the standard ones
    obtain ⟨s, hs⟩ : ∃ s : R, η_ W D ≫ g = s • η_ W D := by
      obtain ⟨s, hs⟩ := hW ((λ_ W).inv ≫ (tensorRightHomEquiv (𝟙_ C) W D W).symm (η_ W D ≫ g))
      refine ⟨s, ?_⟩
      apply (tensorRightHomEquiv (𝟙_ C) W D W).symm.injective
      rw [← cancel_epi (λ_ W).inv, hs]
      have e := ExactPairing.evaluation_coevaluation W D
      simp only [tensorRightHomEquiv, Equiv.coe_fn_symm_mk, MonoidalLinear.smul_whiskerRight,
        Linear.smul_comp, Linear.comp_smul]
      rw [reassoc_of% e]
      simp
    obtain ⟨s', hs'⟩ : ∃ s' : R, g ≫ (β_ W D).hom ≫ ε_ W D = s' • ((β_ W D).hom ≫ ε_ W D) := by
      obtain ⟨s', hs'⟩ := hW ((tensorLeftHomEquiv W W D (𝟙_ C)
        (rotate W D f ≫ (β_ W D).hom ≫ ε_ W D)) ≫ (ρ_ W).hom)
      refine ⟨s', ?_⟩
      have : rotate W D f ≫ (β_ W D).hom ≫ ε_ W D = s' • ε_ W D := by
        apply (tensorLeftHomEquiv W W D (𝟙_ C)).injective
        rw [← cancel_mono (ρ_ W).hom, hs']
        have e := ExactPairing.evaluation_coevaluation W D
        simp only [tensorLeftHomEquiv, Equiv.coe_fn_mk, MonoidalLinear.whiskerLeft_smul,
          Linear.smul_comp, Linear.comp_smul, Category.assoc]
        rw [reassoc_of% e]
        simp
      rw [hg, Category.assoc, this]; simp
    have hQ : a.p ≫ a.i ≫ g ≫ a.p ≫ a.i = r • (a.p ≫ a.i) := by
      have := congrArg (fun k => a.p ≫ k ≫ a.i) hr
      simpa using this
    have hQP : a.i ≫ g ≫ (((β_ W D).hom ≫ ε_ W D) ≫ η_ W D) = 0 := by
      have := congrArg (fun k => a.i ≫ k ≫ η_ W D) hs'
      simp only [Category.assoc, Linear.smul_comp, Linear.comp_smul] at this ⊢
      rw [this]
      have z := congrArg (fun k => k ≫ η_ W D) a.i_close
      simp only [Category.assoc, Limits.zero_comp] at z
      rw [z, smul_zero]
    have hQ1 : a.p ≫ a.i ≫ g = r • (a.p ≫ a.i) := by
      rw [← hQ]
      have : a.i ≫ g ≫ a.p ≫ a.i = a.i ≫ g := by
        rw [a.p_i, Preadditive.comp_sub, Preadditive.comp_sub, Linear.comp_smul,
          Linear.comp_smul, hQP]
        simp
      rw [this]
    have hP : (((β_ W D).hom ≫ ε_ W D) ≫ η_ W D) ≫ g
        = s • (((β_ W D).hom ≫ ε_ W D) ≫ η_ W D) := by
      rw [Category.assoc, hs, Linear.comp_smul]
    have hg' : g = (a.γ * (s - r)) • (((β_ W D).hom ≫ ε_ W D) ≫ η_ W D) + r • 𝟙 _ := by
      rw [← Category.assoc, a.p_i, Preadditive.sub_comp, Linear.smul_comp, hP] at hQ1
      rw [Category.id_comp] at hQ1
      linear_combination (norm := module) hQ1
    refine ⟨a.γ * (s - r), r, (rotate W D).injective ?_⟩
    rw [rotate_comb, ← cancel_epi (β_ W D).hom, ← hg, hg']
    simp
  · intro h g
    obtain ⟨f, hf⟩ := (rotate W D).surjective ((β_ W D).inv ≫ a.p ≫ g ≫ a.i)
    obtain ⟨s, r, rfl⟩ := h f
    refine ⟨r, ?_⟩
    rw [rotate_comb] at hf
    have h1 := congrArg (fun k => a.i ≫ (β_ W D).hom ≫ k ≫ a.p) hf
    have z := congrArg (fun k => k ≫ η_ W D ≫ a.p) a.i_close
    simp only [Category.assoc, Limits.zero_comp] at z
    simp only [Preadditive.add_comp, Preadditive.comp_add, Linear.smul_comp, Linear.comp_smul,
      Category.assoc, Iso.hom_inv_id_assoc, z, smul_zero, zero_add, a.i_p, Category.comp_id] at h1
    rw [← Category.assoc a.i a.p, a.i_p, Category.id_comp] at h1
    exact h1.symm

end Rotate

section Halves

variable [Preadditive C] {R : Type w} [CommRing R] [Linear R C]

/-- `W ⊗ W` is the sum of an `x`-eigenobject `S` and a `y`-eigenobject `A` of the crossing. -/
structure Halves (W : C) (x y : R) (S A : C) where
  iS : S ⟶ W ⊗ W
  pS : W ⊗ W ⟶ S
  iA : A ⟶ W ⊗ W
  pA : W ⊗ W ⟶ A
  iS_pS : iS ≫ pS = 𝟙 S
  iA_pA : iA ≫ pA = 𝟙 A
  iS_pA : iS ≫ pA = 0
  iA_pS : iA ≫ pS = 0
  total : pS ≫ iS + pA ≫ iA = 𝟙 _
  braiding_S : iS ≫ (β_ W W).hom = x • iS
  braiding_A : iA ≫ (β_ W W).hom = y • iA

/-- **The two halves and the tensor square.** -/
theorem halves_scalar_iff {W S A : C} {x y : R} (hxy : IsUnit (x - y)) (h : Halves W x y S A) :
    (∀ f : W ⊗ W ⟶ W ⊗ W, ∃ s r : R, f = s • 𝟙 (W ⊗ W) + r • (β_ W W).hom) ↔
      (∀ g : S ⟶ S, ∃ r : R, g = r • 𝟙 S) ∧ (∀ g : A ⟶ A, ∃ r : R, g = r • 𝟙 A) ∧
        (∀ g : S ⟶ A, g = 0) ∧ ∀ g : A ⟶ S, g = 0 := by
  have hS : h.iS ≫ (β_ W W).hom = x • h.iS := h.braiding_S
  have hA : h.iA ≫ (β_ W W).hom = y • h.iA := h.braiding_A
  have hβ : (β_ W W).hom = x • (h.pS ≫ h.iS) + y • (h.pA ≫ h.iA) := by
    calc (β_ W W).hom = (h.pS ≫ h.iS + h.pA ≫ h.iA) ≫ (β_ W W).hom := by
          rw [h.total, Category.id_comp]
      _ = _ := by simp [hS, hA]
  constructor
  · intro H
    refine ⟨fun g => ?_, fun g => ?_, fun g => ?_, fun g => ?_⟩
    · obtain ⟨s, r, e⟩ := H (h.pS ≫ g ≫ h.iS)
      refine ⟨s + r * x, ?_⟩
      have := congrArg (fun k => h.iS ≫ k ≫ h.pS) e
      simp only [Category.assoc, h.iS_pS, Category.comp_id, Preadditive.add_comp,
        Preadditive.comp_add, Linear.smul_comp, Linear.comp_smul, Category.id_comp] at this
      rw [← Category.assoc h.iS h.pS, h.iS_pS, Category.id_comp, reassoc_of% hS,
        Linear.smul_comp, h.iS_pS] at this
      rw [this]; module
    · obtain ⟨s, r, e⟩ := H (h.pA ≫ g ≫ h.iA)
      refine ⟨s + r * y, ?_⟩
      have := congrArg (fun k => h.iA ≫ k ≫ h.pA) e
      simp only [Category.assoc, h.iA_pA, Category.comp_id, Preadditive.add_comp,
        Preadditive.comp_add, Linear.smul_comp, Linear.comp_smul, Category.id_comp] at this
      rw [← Category.assoc h.iA h.pA, h.iA_pA, Category.id_comp, reassoc_of% hA,
        Linear.smul_comp, h.iA_pA] at this
      rw [this]; module
    · obtain ⟨s, r, e⟩ := H (h.pS ≫ g ≫ h.iA)
      have := congrArg (fun k => h.iS ≫ k ≫ h.pA) e
      simp only [Category.assoc, h.iA_pA, Category.comp_id, Preadditive.add_comp,
        Preadditive.comp_add, Linear.smul_comp, Linear.comp_smul, Category.id_comp] at this
      rw [← Category.assoc h.iS h.pS, h.iS_pS, Category.id_comp, reassoc_of% hS,
        Linear.smul_comp, h.iS_pA] at this
      simpa using this
    · obtain ⟨s, r, e⟩ := H (h.pA ≫ g ≫ h.iS)
      have := congrArg (fun k => h.iA ≫ k ≫ h.pS) e
      simp only [Category.assoc, h.iS_pS, Category.comp_id, Preadditive.add_comp,
        Preadditive.comp_add, Linear.smul_comp, Linear.comp_smul, Category.id_comp] at this
      rw [← Category.assoc h.iA h.pA, h.iA_pA, Category.id_comp, reassoc_of% hA,
        Linear.smul_comp, h.iA_pS] at this
      simpa using this
  · rintro ⟨h1, h2, h3, h4⟩ f
    obtain ⟨n, hn⟩ := hxy.exists_left_inv
    obtain ⟨a, ha⟩ := h1 (h.iS ≫ f ≫ h.pS)
    obtain ⟨b, hb⟩ := h2 (h.iA ≫ f ≫ h.pA)
    have hf : f = a • (h.pS ≫ h.iS) + b • (h.pA ≫ h.iA) := by
      calc f = (h.pS ≫ h.iS + h.pA ≫ h.iA) ≫ f ≫ (h.pS ≫ h.iS + h.pA ≫ h.iA) := by
            rw [h.total, Category.id_comp, Category.comp_id]
        _ = h.pS ≫ (h.iS ≫ f ≫ h.pS) ≫ h.iS + h.pS ≫ (h.iS ≫ f ≫ h.pA) ≫ h.iA
            + (h.pA ≫ (h.iA ≫ f ≫ h.pS) ≫ h.iS + h.pA ≫ (h.iA ≫ f ≫ h.pA) ≫ h.iA) := by
            simp only [Preadditive.add_comp, Preadditive.comp_add, Category.assoc]; abel
        _ = _ := by rw [ha, hb, h3 (h.iS ≫ f ≫ h.pA), h4 (h.iA ≫ f ≫ h.pS)]; simp
    refine ⟨n * (b * x - a * y), n * (a - b), ?_⟩
    have k1 : n * (b * x - a * y) + n * (a - b) * x = a := by linear_combination a * hn
    have k2 : n * (b * x - a * y) + n * (a - b) * y = b := by linear_combination b * hn
    rw [hβ, ← h.total]
    calc f = (n * (b * x - a * y) + n * (a - b) * x) • (h.pS ≫ h.iS)
          + (n * (b * x - a * y) + n * (a - b) * y) • (h.pA ≫ h.iA) := by rw [k1, k2]; exact hf
      _ = _ := by module

end Halves

section Consequences

variable [Preadditive C] [MonoidalPreadditive C] {R : Type w} [CommRing R] [Linear R C]
  [MonoidalLinear R C] {W D : C} [ExactPairing W D] {δ x y : R}

omit [Preadditive C] [MonoidalPreadditive C] [Linear R C] [MonoidalLinear R C] in
/-- The unit condition for eigenvalues `r q`, `-r q⁻¹` and the loop value `r⁻¹ q⁻³ [3]` of a strand
of degree three: it is a unit times `[2] [4]`. -/
theorem degree_three_condition {q q' r r' : R} (hq : q * q' = 1) (hr : r * r' = 1) :
    (1 - r' * q' ^ 3 * (q ^ 2 + 1 + q' ^ 2) * (r * q)) *
        (1 - r' * q' ^ 3 * (q ^ 2 + 1 + q' ^ 2) * -(r * q'))
      = -q' ^ 6 * ((q + q') * (q ^ 3 + q + q' + q' ^ 3)) := by
  have h2 : q ^ 2 * q' ^ 2 = 1 := by rw [← mul_pow, hq, one_pow]
  have h3 : q ^ 3 * q' ^ 3 = 1 := by rw [← mul_pow, hq, one_pow]
  have a : 1 - r' * q' ^ 3 * (q ^ 2 + 1 + q' ^ 2) * (r * q) = -(q' ^ 3 * (q + q')) := by
    linear_combination (-(q' ^ 3 * (q ^ 2 + 1 + q' ^ 2) * q)) * hr - h3
      - q' ^ 4 * hq
  have b : 1 - r' * q' ^ 3 * (q ^ 2 + 1 + q' ^ 2) * -(r * q')
      = q' ^ 3 * (q ^ 3 + q + q' + q' ^ 3) := by
    linear_combination (q' ^ 4 * (q ^ 2 + 1 + q' ^ 2)) * hr - h3 + (q' ^ 3 * q) * hq
  rw [a, b]; ring

/-- **The reduced adjoint object has only scalar endomorphisms.** -/
theorem reducedAdjoint_scalar {A : C} (hW : ∀ g : W ⟶ W, ∃ r : R, g = r • 𝟙 W)
    (hδ : opening W D ≫ ε_ W D = δ • 𝟙 (𝟙_ C))
    (hq : (β_ W W).hom ≫ (β_ W W).hom = (x + y) • (β_ W W).hom - (x * y) • 𝟙 (W ⊗ W))
    (hc : ∀ g : W ⊗ (W ⊗ W) ⟶ W ⊗ (W ⊗ W), (x + y) • g = 0 → g = 0)
    (hu : IsUnit ((1 - δ * x) * (1 - δ * y))) (a : ReducedAdjoint W D R A) (g : A ⟶ A) :
    ∃ r : R, g = r • 𝟙 A :=
  (reducedAdjoint_scalar_iff hW a).2 (endomorphism_eq_of_quadratic hW hδ hq hc hu) g

/-- **Both halves of the tensor square have only scalar endomorphisms, and there are no maps
between them.** -/
theorem halves_scalar {S A : C} (hW : ∀ g : W ⟶ W, ∃ r : R, g = r • 𝟙 W)
    (hδ : opening W D ≫ ε_ W D = δ • 𝟙 (𝟙_ C))
    (hq : (β_ W W).hom ≫ (β_ W W).hom = (x + y) • (β_ W W).hom - (x * y) • 𝟙 (W ⊗ W))
    (hc : ∀ g : W ⊗ (W ⊗ W) ⟶ W ⊗ (W ⊗ W), (x + y) • g = 0 → g = 0)
    (hu : IsUnit ((1 - δ * x) * (1 - δ * y))) (hxy : IsUnit (x - y)) (h : Halves W x y S A) :
    (∀ g : S ⟶ S, ∃ r : R, g = r • 𝟙 S) ∧ (∀ g : A ⟶ A, ∃ r : R, g = r • 𝟙 A) ∧
      (∀ g : S ⟶ A, g = 0) ∧ ∀ g : A ⟶ S, g = 0 :=
  (halves_scalar_iff hxy h).1 (endomorphism_eq_of_quadratic hW hδ hq hc hu)

end Consequences

end CategoryTheory.TensorSquare
