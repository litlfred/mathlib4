An element is integral over a ring when it is a root of a monic polynomial over it. Integral extensions satisfy going-up and lying-over, which relate their prime ideals.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. V.

Its principal modules describe themselves as follows.

- **Restriction of various maps between fields to integrally closed subrings.** (`Mathlib.RingTheory.IntegralClosure.IntegralRestrict`): In this file, we assume `A` is an integrally closed domain; `K` is the fraction ring of `A`; `L` is a finite extension of `K`; `B` is the integral closure of `A` in `L`.
- **# Integral closure as a characteristic predicate** (`Mathlib.RingTheory.IntegralClosure.IsIntegralClosure.Basic`): We prove basic properties of `IsIntegralClosure`.
- **Quasi-finite algebras** (`Mathlib.RingTheory.QuasiFinite.Basic`): In this file, we define the notion of quasi-finite algebras and prove basic properties about them - `Algebra.QuasiFinite`: The class of quasi-finite algebras.
- **Algebraic Zariski's Main Theorem** (`Mathlib.RingTheory.ZariskisMainTheorem`): The statement of Zariski's main theorem is the following: Given a finite type `R`-algebra `S`, and `p` a prime of `S` such that `S` is quasi-finite at `R`, then there exists a `f ∉ p` such that `S[1/f]` is isomorphic to `R'[1/f]` where `R'` is the integral closure of `R` in `S`.

The chapter gathers 17 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.
