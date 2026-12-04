## Motivation

Groups measure symmetry, and group theory asks what the abstract structure of symmetry can be. Its tools are few and powerful: cutting a group by a subgroup into cosets, letting it act on a set and counting orbits, and comparing it with commutative groups through commutators. With them one proves that subgroups of a finite group have orders dividing the order of the group, that prime-power subgroups always exist, and that the symmetric group on five letters cannot be built from commutative pieces, which is why the quintic cannot be solved by radicals. The library develops these tools in general, applies them to the families of groups that occur throughout mathematics, and supplies free groups, presentations and localisations for building new groups.

## Key results

The volume starts from [subgroups](#def:subgroup) and the fact that [the order of an element divides the order of the group](#thm:order-dvd-card), a consequence of [Lagrange's theorem](#thm:lagrange) in chapter 2, which also proves the [first isomorphism theorem](#thm:first-iso), its [second](#thm:second-iso) and [third](#thm:third-iso) companions and [Goursat's lemma](#thm:goursat). Chapter 3 defines [solvable groups](#def:solvable-group), proves that [solvability is closed under extensions](#thm:solvable-extension), that [$S_5$ is not solvable](#thm:s5-not-solvable) and that [$p$-groups are nilpotent](#thm:p-group-nilpotent). Chapter 4 proves the [orbit–stabiliser theorem](#thm:orbit-stabilizer), [Burnside's lemma](#thm:burnside) and the [class equation](#thm:class-equation).

Chapter 5 proves [Cauchy's theorem](#thm:cauchy), the three Sylow theorems on [existence](#thm:sylow-exists), [conjugacy](#thm:sylow-conjugate) and [number](#thm:sylow-count), that [$p$-groups have nontrivial centre](#thm:p-group-center) and the [Schur–Zassenhaus theorem](#thm:schur-zassenhaus). Chapter 6 shows that [transpositions generate the symmetric group](#thm:swaps-generate) and that [cycle type determines conjugacy](#thm:conj-cycle-type), chapter 7 proves the [Nielsen–Schreier theorem](#thm:nielsen-schreier), chapter 8 the [structure of finite abelian groups](#thm:structure) and their [self-duality](#thm:duality), chapter 9 the basic facts on [lengths in Coxeter groups](#thm:length-parity), chapter 10 the [simplicity of the alternating groups](#thm:alternating-simple), and chapter 11 that [cancellative monoids embed in their Grothendieck groups](#thm:grothendieck-injective).

## How to read this volume

Chapters 1 and 2 are the foundation of everything else. Chapter 4 on actions supplies the counting arguments used in chapter 5 on Sylow theory and chapter 3's results on $p$-groups. Chapters 6 and 10 on permutations and specific groups can be read after chapter 2, chapters 7, 8 and 9 are largely independent, and chapter 11 is a self-contained construction used in the commutative algebra volume. Each chapter ends with a guide to its modules.

## Connections to other volumes

- [Algebra](../mathlib-algebra/index.html#chap:front-matter): the algebraic hierarchy defines monoids, groups and homomorphisms, on which every chapter builds.
- [Representation theory](../mathlib-representation-theory/index.html#chap:front-matter): linear actions of groups, characters of finite groups and group cohomology extend the actions of chapter 4 and the duality of chapter 8.
- [Field theory](../mathlib-field-theory/index.html#chap:front-matter): Galois theory turns field extensions into groups, and the solvability of chapter 3 and simplicity of alternating groups in chapter 10 decide solvability by radicals.
- [Linear algebra](../mathlib-linear-algebra/index.html#chap:front-matter): the structure theorem for modules over a principal ideal domain gives the structure of finite abelian groups in chapter 8.
- [Ring theory](../mathlib-ring-theory/index.html#chap:front-matter): localisation of rings extends the monoid localisation of chapter 11, and Ore localisation gives rings of fractions of noncommutative domains.
- [Algebraic topology](../mathlib-algebraic-topology/index.html#chap:front-matter): fundamental groups of graphs are free, which is the geometric content of the Nielsen–Schreier theorem of chapter 7.
- [Combinatorics](../mathlib-combinatorics/index.html#chap:front-matter): Burnside's lemma counts objects up to symmetry, and partitions index the conjugacy classes of chapter 6.
- [Category theory](../mathlib-category-theory/index.html#chap:front-matter): free groups, products and coproducts are adjoints and limits in the category of groups.

## How this volume is made

This volume narrates Mathlib's `GroupTheory` library at revision `22d79a1`: 174 modules arranged in 11 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07); Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007); Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07); best practice (definitions before use; one subject per chapter).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/GroupTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/GroupTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
