/-
Copyright (c) 2026 Frederick Leitner. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
-/
import Mathlib.Algebra.Polynomial.Eval.Degree
import Mathlib.Analysis.Analytic.IsolatedZeros
import Mathlib.Analysis.Calculus.DSlope
import Mathlib.Analysis.SpecialFunctions.Complex.Analytic
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import MathlibContrib.ComplexGeometry.LineResidue.Defs
import MathlibContrib.ComplexGeometry.LineResidue.HasPolarPartAdd
import MathlibContrib.ComplexGeometry.LineResidue.HasPolarPartOfAnalyticAt

/-!
# Residues along horizontal lines

Archimedean step: T3 `HasPolarPart.sum`
-/

set_option autoImplicit false

open MeasureTheory Set Filter Topology Polynomial Asymptotics
open scoped Real

namespace Complex.LineResidue

variable {f g : ℂ → ℂ} {p : ℂ} {A B : ℂ[X]}

/-- Polar parts of a finite sum. -/
theorem HasPolarPart.sum {ι : Type*} (s : Finset ι) {f : ι → ℂ → ℂ} {A : ι → ℂ[X]}
    (h : ∀ i ∈ s, HasPolarPart (f i) p (A i)) : HasPolarPart (fun z => ∑ i ∈ s, f i z) p (∑ i ∈ s, A i) := by
  induction s using Finset.cons_induction with
  | empty => simpa using HasPolarPart.of_analyticAt (p := p) (f := fun _ => 0) analyticAt_const
  | cons a s ha ih =>
    simp only [Finset.sum_cons]
    exact (h a (Finset.mem_cons_self _ _)).add (ih fun i hi => h i (Finset.mem_cons_of_mem hi))

end Complex.LineResidue
