Fourier (1807) proposed expanding any periodic function in sines and cosines. The modern theory places this in the Hilbert space $L^2$ of the circle, where the exponentials form an orthonormal [basis](../mathlib-linear-algebra/index.html#term-basis) and Parseval's identity holds; the Riemann–Lebesgue lemma says high frequencies of an integrable function fade out.

**Key results.** [Parseval's identity](#thm:parseval); [The Riemann–Lebesgue lemma](#thm:riemann-lebesgue).

Convolution, the Fourier transform and Fourier series are defined, with the inversion and Plancherel theorems.

This chapter is part of *Complex and harmonic analysis*. Its order of subjects follows *Théories spectrales* \cite[chap. II]{bourbaki-ts}.

It follows 4 threads in turn: [the Fourier transform](#sec:11-fourier-analysis-convolution-and-transforms-fourier), [convolution](#sec:11-fourier-analysis-convolution-and-transforms-convolution), [schwartz functions and distributions](#sec:11-fourier-analysis-convolution-and-transforms-distributions) and [the Mellin transform](#sec:11-fourier-analysis-convolution-and-transforms-mellin). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 33 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.
