This chapter is part of *Formal language and logic*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Instances and theorems for `Small`.** (`Mathlib.Logic.Small.Basic`): In particular we prove `small_of_injective` and `small_of_surjective`.
- **Small types** (`Mathlib.Logic.Small.Defs`): A type is `w`-small if there exists an equivalence to some `S : Type w`.
- **Instances for `Small (List α)` and `Small (Vector α)`.** (`Mathlib.Logic.Small.List`): These must not be in `Logic.Small.Basic` as this is very low in the import hierarchy, and is used by category theory files which do not need everything imported by `Data.Vector.Basic`.
- **Results about `Small` on coerced sets** (`Mathlib.Logic.Small.Set`).

The chapter gathers 4 modules of `Mathlib.Logic`, listed with links to their Lean documentation at the end of the chapter.
