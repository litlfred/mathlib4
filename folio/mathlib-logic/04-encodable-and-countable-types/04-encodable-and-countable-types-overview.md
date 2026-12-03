This chapter is part of *Formal language and logic*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §6.

Its principal modules describe themselves as follows.

- **Encodable types** (`Mathlib.Logic.Encodable.Basic`): This file defines encodable (constructively countable) types as a typeclass.
- **Lattice operations on encodable types** (`Mathlib.Logic.Encodable.Lattice`): Lemmas about lattice and set operations on encodable types This is a separate file, to avoid unnecessary imports in basic files.
- **Encodability of Pi types** (`Mathlib.Logic.Encodable.Pi`): This file provides instances of `Encodable` for types of vectors and (dependent) functions: * `Encodable.List.Vector.encodable`: vectors of length `n` (represented by lists) are encodable * `Encodable.finArrow`: vectors of length `n` (represented by `Fin`-indexed functions) are encodable * `Encodabl

The chapter gathers 3 modules of `Mathlib.Logic`, listed with links to their Lean documentation at the end of the chapter.
