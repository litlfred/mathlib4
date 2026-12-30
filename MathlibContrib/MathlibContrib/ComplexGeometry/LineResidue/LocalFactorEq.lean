/-
Copyright (c) 2026 Frederick Leitner. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
-/
import Mathlib.Algebra.Polynomial.Eval.Degree
import Mathlib.Analysis.Analytic.IsolatedZeros
import Mathlib.Analysis.Calculus.DSlope
import Mathlib.Analysis.Complex.CauchyIntegral
import Mathlib.Analysis.SpecialFunctions.Complex.Analytic
import Mathlib.Analysis.SpecialFunctions.ExpDeriv
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Complex
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Deriv
import MathlibContrib.ComplexGeometry.LineResidue.Defs
import MathlibContrib.ComplexGeometry.LineResidue.ExpMulInvOneSubExp

/-!
# Residues along horizontal lines

Archimedean step: T3 `localFactor_eq`
-/

set_option autoImplicit false

open MeasureTheory Set Filter Topology Polynomial Asymptotics
open scoped Real

namespace Complex.LineResidue

/-- The local factor has a simple pole. -/
theorem localFactor_eq (α β : ℂ) {k : ℕ} (u : ℂ) :
    localFactor α β k u = ((k : ℂ) * u)⁻¹ * (bernoulliFactor α (k * u) * exp (β * k * u ^ 2)) := by
  rw [localFactor, mul_right_comm, exp_mul_inv_one_sub_exp]; ring

end Complex.LineResidue
