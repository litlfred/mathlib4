## Motivation

Topology is the study of nearness without distance. Mathlib builds it on [filters](../mathlib-order/index.html#term-filter): the neighbourhoods of a point form a filter, and a [limit](../mathlib-category-theory/index.html#term-limit) is a statement that one filter maps into another. One definition then covers limits of sequences, of functions at a point and at infinity, and convergence in spaces of functions. This volume reads the library in the order of Bourbaki's *Topologie générale*, from open sets to the spaces on which the analysis, geometry and algebraic-topology volumes are built.

## Key results

The volume follows one question: which properties of a space make the arguments of analysis work, and what do they buy? Chapter 1 shows that [open sets are determined by neighbourhoods](#thm:open-iff-nhds), so that all of topology can be phrased with neighbourhood filters, and chapter 2 that [continuity is local](#thm:continuous-iff-at). Chapter 4 adds the :refterm[Hausdorff]{#hausdorff} axiom, under which [limits are unique](#thm:limits-unique), and normality, which yields :refterm[continuous]{#continuous} functions through [Urysohn's lemma](#thm:urysohn) and the [Tietze extension theorem](#thm:tietze).

Compactness in chapter 5 replaces infinite arguments by finite ones: [continuous images of compact sets are compact](#thm:compact-image), so [real](../mathlib-data/index.html#term-real) functions on them [attain their bounds](#thm:extreme-value); in Hausdorff spaces [compact sets are closed](#thm:compact-closed) and [continuous bijections from compact spaces are homeomorphisms](#thm:compact-to-t2); [Tychonoff's theorem](#thm:tychonoff) makes arbitrary products compact; and [Baire's theorem](#thm:baire) shows that countably many dense open sets have a dense intersection. Connectedness in chapter 6 gives the [intermediate value theorem](#thm:ivt), from the [connectedness of intervals](#thm:interval-connected) and of [continuous images](#thm:connected-image).

Chapters 7 and 8 add uniform and metric structure: [Heine–Cantor](#thm:heine-cantor) makes continuous functions on compact spaces uniformly continuous, [compactness is completeness plus total boundedness](#thm:compact-iff-complete), [Heine–Borel](#thm:heine-borel) characterises compact subsets of Euclidean space, [Banach's fixed point theorem](#thm:banach-fixed-point) solves equations by iteration, and [Urysohn's metrisation theorem](#thm:urysohn-metrization) says when a topology comes from a metric. In topological [algebra](../mathlib-algebra/index.html#term-algebra), [open subgroups are closed](#thm:open-subgroup-closed) (chapter 9).

Chapter 10 turns to spaces of functions, with the approximation theorems of [Weierstrass](#thm:weierstrass) and [Stone–Weierstrass](#thm:stone-weierstrass) and the compactness criterion of [Arzelà–Ascoli](#thm:arzela-ascoli). Chapter 11 starts algebraic topology with [path lifting](#thm:path-lifting) and [map lifting](#thm:map-lifting) for covering spaces, and the last four chapters describe bundles, CW complexes, sheaves and the [category](../mathlib-category-theory/index.html#term-category) of spaces in which this theory continues.

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:topology-open-problems) lists open problems and references.

## How this volume is made

This volume narrates Mathlib's `Topology` library at revision `22d79a1`: 709 modules arranged in 15 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are A. Hatcher, *Algebraic Topology* (CUP 2002; author's free edition); Bourbaki, *Topologie algébrique*, chap. 1–4 (Springer 2016); Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007); Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71); E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition); The Stacks Project (stacks.math.columbia.edu, GFDL).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Topology/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Topology/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.
