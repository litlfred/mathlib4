Fourier (1807) proposed expanding any periodic function in sines and cosines. The modern theory places this in the Hilbert space $L^2$ of the circle, where the exponentials form an orthonormal basis and Parseval's identity holds; the Riemann–Lebesgue lemma says high frequencies of an integrable function fade out.

**Key results.** [Parseval's identity](#thm:parseval); [The Riemann–Lebesgue lemma](#thm:riemann-lebesgue).

Convolution, the Fourier transform and Fourier series are defined, with the inversion and Plancherel theorems.

This chapter is part of *Complex and harmonic analysis*. Its order of subjects follows Bourbaki, *Théories spectrales*, chap. I–II (Hermann 1967; Springer 2019), chap. II.

Its principal modules describe themselves as follows.

- **Convolution of functions** (`Mathlib.Analysis.Convolution`): This file defines the convolution on two functions, i.e.
- **Continuously differentiable functions supported in a given compact set** (`Mathlib.Analysis.Distribution.ContDiffMapSupportedIn`): This file develops the basic theory of bundled `n`-times continuously differentiable functions with support contained in a given compact set.
- **Schwartz space** (`Mathlib.Analysis.Distribution.SchwartzSpace.Basic`): This file defines the Schwartz space.
- **Derivatives of the Fourier transform** (`Mathlib.Analysis.Fourier.FourierTransformDeriv`): In this file we compute the Fréchet derivative of the Fourier transform of `f`, where `f` is a function such that both `f` and `v ↦ ‖v‖ * ‖f v‖` are integrable.

The chapter gathers 33 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.
