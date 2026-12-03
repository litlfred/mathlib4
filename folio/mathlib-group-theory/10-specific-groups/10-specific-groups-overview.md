Cyclic, dihedral, quaternion and other named groups are defined concretely, with their orders and subgroup structure.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Alternating Groups** (`Mathlib.GroupTheory.SpecificGroups.Alternating`): The alternating group on a finite type `α` is the subgroup of the permutation group `Perm α` consisting of the even permutations.
- **Further properties of cyclic groups** (`Mathlib.GroupTheory.SpecificGroups.Cyclic`): * `isSimpleGroup_of_prime_card`, `IsSimpleGroup.isCyclic`,   and `IsSimpleGroup.prime_card` classify finite simple abelian groups.
- **Subgroups of cyclic groups** (`Mathlib.GroupTheory.SpecificGroups.Cyclic.Subgroup`): Develop properties of finite cyclic groups and subgroups of cyclic groups.
- **Dihedral Groups** (`Mathlib.GroupTheory.SpecificGroups.Dihedral`): We define the dihedral groups `DihedralGroup n`, with elements `r i` and `sr i` for `i : ZMod n`.

The chapter gathers 13 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.
