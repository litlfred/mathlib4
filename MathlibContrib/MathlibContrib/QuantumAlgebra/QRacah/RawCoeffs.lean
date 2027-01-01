/-
Copyright (c) 2027 Carl Leitner. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
-/
import MathlibContrib.QuantumAlgebra.QRacah.CoeffLeads

/-!
# The normalised coefficients are those of the `q`-Racah recurrence

In the base `b = X`, with `Xi` the inverse of `X` and `α = Xi^N`, `N = m + y + 1`
(depth `n = m + y`, row `y`), the `q`-Racah recurrence at `α = β = γ = δ` has

* `A = (1 − α X^(y+1))² (1 − α² X^(y+1))² / ((1 − α² X^(2y+1)) (1 − α² X^(2y+2)))`,
* `C = X (1 − X^y) (1 − α X^y) (α − α² X^y) (α − α X^y) / ((1 − α² X^(2y)) (1 − α² X^(2y+1)))`.

`cc_eq` shows, with denominators cleared, that `A · cc = C` for the normalised
`QRacahLeads.cc`. Ring-first: only `X * Xi = 1` and the inverses of the `1 − X^k` are used.

TODO upstream: Mathlib.RingTheory.Polynomial.Racah
-/

namespace QRacahLeads

variable {A : Type*} [CommRing A] {X Xi : A}

theorem xi_pow_mul (hX : X * Xi = 1) (a j : ℕ) : Xi ^ (a + j) * X ^ j = Xi ^ a := by
  rw [pow_add, mul_assoc, ← mul_pow, mul_comm Xi X, hX, one_pow, mul_one]

/-- `1 − Xi^(a+j) X^j = −Xi^a (1 − X^a)`. -/
theorem one_sub_xi (hX : X * Xi = 1) (a j : ℕ) :
    1 - Xi ^ (a + j) * X ^ j = -(Xi ^ a) * (1 - X ^ a) := by
  rw [xi_pow_mul hX]
  have h : Xi ^ a * X ^ a = 1 := by rw [← mul_pow, mul_comm Xi X, hX, one_pow]
  linear_combination (-1 : A) * h

/-- The numerator and denominator of `A` and `C`, with `α = Xi^N`. -/
def Anum (m y : ℕ) : A :=
  (1 - Xi ^ (m + y + 1) * X ^ (y + 1)) ^ 2 * (1 - Xi ^ (2 * (m + y + 1)) * X ^ (y + 1)) ^ 2
def Aden (m y : ℕ) : A :=
  (1 - Xi ^ (2 * (m + y + 1)) * X ^ (2 * y + 1)) * (1 - Xi ^ (2 * (m + y + 1)) * X ^ (2 * y + 2))
def Cnum (m y : ℕ) : A :=
  X * (1 - X ^ y) * (1 - Xi ^ (m + y + 1) * X ^ y) *
    (Xi ^ (m + y + 1) - Xi ^ (2 * (m + y + 1)) * X ^ y) * (Xi ^ (m + y + 1) - Xi ^ (m + y + 1) * X ^ y)
def Cden (m y : ℕ) : A :=
  (1 - Xi ^ (2 * (m + y + 1)) * X ^ (2 * y)) * (1 - Xi ^ (2 * (m + y + 1)) * X ^ (2 * y + 1))

theorem Anum_eq (hX : X * Xi = 1) (m y : ℕ) :
    Anum (X := X) (Xi := Xi) m y =
      Xi ^ (2 * m) * Xi ^ (2 * (m + (m + y + 1))) * (1 - X ^ m) ^ 2 *
        (1 - X ^ (m + (m + y + 1))) ^ 2 := by
  unfold Anum
  rw [show m + y + 1 = m + (y + 1) by ring, one_sub_xi hX,
    show 2 * (m + (y + 1)) = (m + (m + (y + 1))) + (y + 1) by ring, one_sub_xi hX]
  ring

theorem Aden_eq (hX : X * Xi = 1) (m y : ℕ) :
    Aden (X := X) (Xi := Xi) m y =
      Xi ^ (2 * m + 1) * Xi ^ (2 * m) * (1 - X ^ (2 * m + 1)) * (1 - X ^ (2 * m)) := by
  unfold Aden
  rw [show 2 * (m + y + 1) = (2 * m + 1) + (2 * y + 1) by ring, one_sub_xi hX,
    show (2 * m + 1) + (2 * y + 1) = 2 * m + (2 * y + 2) by ring, one_sub_xi hX]
  ring

theorem Cnum_eq (hX : X * Xi = 1) (m y : ℕ) :
    Cnum (X := X) (Xi := Xi) m y =
      X * Xi ^ (2 * (m + 1)) * Xi ^ (2 * (m + y + 1)) * (1 - X ^ y) ^ 2 * (1 - X ^ (m + 1)) ^ 2 := by
  unfold Cnum
  have e1 : Xi ^ (m + y + 1) - Xi ^ (2 * (m + y + 1)) * X ^ y =
      Xi ^ (m + y + 1) * (1 - Xi ^ (m + y + 1) * X ^ y) := by ring
  have e2 : Xi ^ (m + y + 1) - Xi ^ (m + y + 1) * X ^ y = Xi ^ (m + y + 1) * (1 - X ^ y) := by ring
  rw [e1, e2, show m + y + 1 = (m + 1) + y by ring, one_sub_xi hX]
  ring

theorem Cden_eq (hX : X * Xi = 1) (m y : ℕ) :
    Cden (X := X) (Xi := Xi) m y =
      Xi ^ (2 * m + 2) * Xi ^ (2 * m + 1) * (1 - X ^ (2 * m + 2)) * (1 - X ^ (2 * m + 1)) := by
  unfold Cden
  rw [show 2 * (m + y + 1) = (2 * m + 2) + 2 * y by ring, one_sub_xi hX,
    show (2 * m + 2) + 2 * y = (2 * m + 1) + (2 * y + 1) by ring, one_sub_xi hX]
  ring

variable (inv : ℕ → A)

/-- `A · cc = C`, denominators cleared: `Anum · Cden · cc = Cnum · Aden`. -/
theorem cc_eq (hX : X * Xi = 1) (hinv : ∀ k, 1 ≤ k → (1 - X ^ k) * inv k = 1) (m y : ℕ)
    (hm : 1 ≤ m) :
    Anum (X := X) (Xi := Xi) m y * Cden (X := X) (Xi := Xi) m y *
        cc (X := X) inv y m (m + y + 1) =
      Cnum (X := X) (Xi := Xi) m y * Aden (X := X) (Xi := Xi) m y := by
  rw [Anum_eq hX, Cden_eq hX, Cnum_eq hX, Aden_eq hX]
  unfold cc
  have i1 := hinv m hm
  have i2 := hinv (m + (m + y + 1)) (by omega)
  have i3 := hinv (2 * m + 2) (by omega)
  have hp : Xi ^ (2 * m + 1) * X ^ (2 * m + 1) = 1 := by
    rw [← mul_pow, mul_comm Xi X, hX, one_pow]
  set a := inv m; set d := inv (m + (m + y + 1)); set e := inv (2 * m + 2)
  set P := 1 - X ^ m; set Q := 1 - X ^ (m + (m + y + 1)); set S := 1 - X ^ (2 * m + 2)
  -- both sides equal Xi^(6m+2N+2) X (1−X^y)² (1−X^(m+1))² (1−X^(2m+1)) (1−X^(2m))
  have key : (P * a) ^ 2 * (Q * d) ^ 2 * (S * e) = 1 := by rw [i1, i2, i3]; ring
  set Rest : A := (1 - X ^ (2 * m + 1)) * (1 - X ^ y) ^ 2 * (1 - X ^ (m + 1)) ^ 2 *
    (1 - X ^ (2 * m)) with hRest
  linear_combination
    (Xi ^ (2 * m) * Xi ^ (2 * (m + (m + y + 1))) * Xi ^ (2 * m + 2) * Xi ^ (2 * m + 1) *
      X ^ (2 * m + 1) * Rest) * key +
    (Rest * Xi ^ (6 * m + 2 * (m + y + 1) + 2)) * hp - (Rest * Xi ^ (6 * m + 2 * (m + y + 1) + 2)) * hX

theorem W_eq (hX : X * Xi = 1) (hinv : ∀ k, 1 ≤ k → (1 - X ^ k) * inv k = 1) (m y : ℕ)
    (hm : 1 ≤ m) :
    Anum (X := X) (Xi := Xi) m y * W (X := X) inv m (m + y + 1) =
      Xi ^ (2 * m + 2 * y + 1) * Aden (X := X) (Xi := Xi) m y := by
  rw [Anum_eq hX, Aden_eq hX]
  unfold W
  have i1 := hinv m hm
  have i2 := hinv (m + (m + y + 1)) (by omega)
  have key : ((1 - X ^ m) * inv m) ^ 2 * ((1 - X ^ (m + (m + y + 1))) * inv (m + (m + y + 1))) ^ 2
      = 1 := by rw [i1, i2]; ring
  linear_combination (Xi ^ (2 * m) * Xi ^ (2 * (m + (m + y + 1))) * (1 - X ^ (2 * m + 1)) *
    (1 - X ^ (2 * m))) * key

/-- The `μ` term of the recurrence at the point `x ≤ m + y`. -/
def mu (m y x : ℕ) : A := -((1 - Xi ^ x) * (1 - Xi ^ (2 * (m + y + 1)) * X ^ (x + 1)))

theorem mu_eq (hX : X * Xi = 1) (m y x : ℕ) (hx : x ≤ m + y) :
    mu (X := X) (Xi := Xi) m y x =
      -(Xi ^ (2 * m + 2 * y + 1) *
        (1 - X ^ x - X ^ (2 * (m + y + 1) - 1 - x) + X ^ (2 * (m + y + 1) - 1))) := by
  unfold mu
  have h1 : 1 - Xi ^ x = -(Xi ^ x) * (1 - X ^ x) := by
    have := one_sub_xi hX x 0; simpa using this
  set K := 2 * (m + y + 1) - 1 - x with hK
  have h2 : 1 - Xi ^ (2 * (m + y + 1)) * X ^ (x + 1) = -(Xi ^ K) * (1 - X ^ K) := by
    rw [show 2 * (m + y + 1) = K + (x + 1) by omega, one_sub_xi hX]
  rw [h1, h2, show 2 * (m + y + 1) - 1 = x + K by omega,
    show 2 * m + 2 * y + 1 = x + K by omega]
  ring

/-- `A · P = A + C + μ`, denominators cleared. -/
theorem PP_eq (hX : X * Xi = 1) (hinv : ∀ k, 1 ≤ k → (1 - X ^ k) * inv k = 1) (m y x : ℕ)
    (hm : 1 ≤ m) (hx : x ≤ m + y) :
    Anum (X := X) (Xi := Xi) m y * Cden (X := X) (Xi := Xi) m y *
        PP (X := X) inv x y m (m + y + 1) =
      Anum (X := X) (Xi := Xi) m y * Cden (X := X) (Xi := Xi) m y +
        Cnum (X := X) (Xi := Xi) m y * Aden (X := X) (Xi := Xi) m y +
        mu (X := X) (Xi := Xi) m y x * Aden (X := X) (Xi := Xi) m y *
          Cden (X := X) (Xi := Xi) m y := by
  have hc := cc_eq inv hX hinv m y hm
  have hw := W_eq inv hX hinv m y hm
  rw [mu_eq hX m y x hx]
  unfold PP
  linear_combination hc - (Cden (X := X) (Xi := Xi) m y *
    (1 - X ^ x - X ^ (2 * (m + y + 1) - 1 - x) + X ^ (2 * (m + y + 1) - 1))) * hw

/-! ## Invariance under `X ↦ X⁻¹`

With `inv' k = −X^k · inv k`, an inverse of `1 − Xi^k`, the normalised coefficients built
from `Xi` equal those built from `X`. So the lowest-term theorems applied to `Xi` give the
highest terms in `X`. -/

/-- `inv' k = −X^k · inv k` is an inverse of `1 − Xi^k`. -/
theorem inv'_spec (hX : X * Xi = 1) (hinv : ∀ k, 1 ≤ k → (1 - X ^ k) * inv k = 1) (k : ℕ)
    (hk : 1 ≤ k) : (1 - Xi ^ k) * (-(X ^ k) * inv k) = 1 := by
  have h := hinv k hk
  have hp : Xi ^ k * X ^ k = 1 := by rw [← mul_pow, mul_comm Xi X, hX, one_pow]
  linear_combination (inv k) * hp + h

theorem xi_one_sub (hX : X * Xi = 1) (k : ℕ) : 1 - Xi ^ k = -(Xi ^ k) * (1 - X ^ k) := by
  have := one_sub_xi hX k 0; simpa using this

theorem xx_pow (hX : X * Xi = 1) (k : ℕ) : Xi ^ k * X ^ k = 1 := by
  rw [← mul_pow, mul_comm Xi X, hX, one_pow]

theorem W_invariant (hX : X * Xi = 1) (m N : ℕ) :
    W (X := Xi) (fun k => -(X ^ k) * inv k) m (N + 1) =
      X ^ (2 * N + 1) * W (X := X) inv m (N + 1) := by
  unfold W
  rw [xi_one_sub hX, xi_one_sub hX]
  have hp := xx_pow hX (4 * m + 1)
  linear_combination ((1 - X ^ (2 * m + 1)) * (1 - X ^ (2 * m)) * inv m * inv m *
    inv (m + (N + 1)) * inv (m + (N + 1)) * X ^ (2 * N + 1)) * hp

theorem cc_invariant (hX : X * Xi = 1) (y m : ℕ) :
    cc (X := Xi) (fun k => -(X ^ k) * inv k) y m (m + y + 1) = cc (X := X) inv y m (m + y + 1) := by
  unfold cc
  simp only []
  rw [xi_one_sub hX y, xi_one_sub hX (m + 1), xi_one_sub hX (2 * m)]
  have hp := xx_pow hX (6 * m + 2 * y + 3)
  linear_combination ((1 - X ^ y) ^ 2 * (1 - X ^ (m + 1)) ^ 2 * (1 - X ^ (2 * m)) *
    inv (2 * m + 2) * inv m ^ 2 * inv (m + (m + y + 1)) ^ 2 * X ^ (2 * m + 1)) * hp

theorem PP_invariant (hX : X * Xi = 1) (x y m : ℕ) (hx : x ≤ m + y) :
    PP (X := Xi) (fun k => -(X ^ k) * inv k) x y m (m + y + 1) =
      PP (X := X) inv x y m (m + y + 1) := by
  unfold PP
  rw [cc_invariant inv hX y m, show m + y + 1 = (m + y) + 1 by ring, W_invariant inv hX m (m + y)]
  set K := 2 * (m + y + 1) - 1 - x with hK
  have hK' : 2 * (m + y + 1) - 1 = x + K := by omega
  rw [hK', show 2 * (m + y) + 1 = x + K by omega]
  have hx' := xx_pow hX x
  have hk' := xx_pow hX K
  linear_combination (W (X := X) inv m (m + y + 1)) *
    ((X ^ K - Xi ^ K * X ^ K) * hx' + (X ^ x - 1) * hk')

/-- The highest terms: the same entries, expanded in `Xi = X⁻¹`, have the same lowest terms.
So the top coefficient of every entry, and of the block determinant, is the lowest one. -/
theorem qRacah_entry_top (hX : X * Xi = 1) (hinv : ∀ k, 1 ≤ k → (1 - X ^ k) * inv k = 1)
    (n x : ℕ) (hx : x ≤ n) (R : ℕ → A) (h0 : R 0 = 1)
    (h1 : R 1 = PP (X := X) inv x 0 n (n + 1))
    (hrec : ∀ y, y + 2 ≤ n → R (y + 2) = PP (X := X) inv x (y + 1) (n - (y + 1)) (n + 1) * R (y + 1) -
      cc (X := X) inv (y + 1) (n - (y + 1)) (n + 1) * R y) :
    ∀ y, y ≤ n → LowestTerm.HasLead Xi (R y) (LowestTerm.ex n x y) (LowestTerm.sgn n x y) := by
  apply qRacah_entry_lead (X := Xi) (fun k => -(X ^ k) * inv k)
    (fun k hk => inv'_spec inv hX hinv k hk) n x hx R h0
  · rw [h1]
    have := PP_invariant inv hX x 0 n (by omega)
    simp only [add_zero] at this
    exact this.symm
  · intro y hy
    rw [hrec y hy]
    have e : n + 1 = (n - (y + 1)) + (y + 1) + 1 := by omega
    rw [e, PP_invariant inv hX x (y + 1) (n - (y + 1)) (by omega),
      cc_invariant inv hX (y + 1) (n - (y + 1))]

end QRacahLeads
