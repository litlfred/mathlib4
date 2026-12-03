This chapter is part of *Geometry*. Its order of subjects follows Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71), §5–§9; Lee chap. 1–8.

Its principal modules describe themselves as follows.

- **Basic properties of the manifold Fréchet derivative** (`Mathlib.Geometry.Manifold.MFDeriv.Basic`): In this file, we show various properties of the manifold Fréchet derivative, mimicking the API for Fréchet derivatives.
- **Differentiability of specific functions** (`Mathlib.Geometry.Manifold.MFDeriv.SpecificFunctions`): In this file, we establish differentiability results for - continuous linear maps and continuous linear equivalences - the identity - constant functions - products - arithmetic operations (such as addition and scalar multiplication).
- **Elaborators for differential geometry** (`Mathlib.Geometry.Manifold.Notation`): This file defines custom elaborators for differential geometry to allow for more compact notation.
- **Lie brackets of vector fields on manifolds** (`Mathlib.Geometry.Manifold.VectorField.LieBracket`): We define the Lie bracket of two vector fields, denoted with `VectorField.mlieBracket I V W x`, as the pullback in the manifold of the corresponding notion in the model space (through `extChartAt I x`).

The chapter gathers 85 modules of `Mathlib.Geometry`, listed with links to their Lean documentation at the end of the chapter.
