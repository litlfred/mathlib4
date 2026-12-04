An order ideal is a nonempty lower set closed under joins, and a filter is the dual notion. Filters on the power set of a set are the language Mathlib uses for limits: a sequence converges when the preimages of the neighbourhoods of its limit belong to the filter of cofinite sets, and every notion of limit in analysis and topology is phrased with filters. The chapter develops filters, their bases, the filters at infinity and the eventual properties they express, ultrafilters, which decide every subset, and the prime ideals of distributive lattices, which separate ideals from filters and give the representation theorems of Stone and Priestley.

**Key results.** [The ultrafilter lemma](#thm:ultrafilter-exists); [Separating filters from ideals by prime ideals](#thm:prime-separation).

Filters are upward-closed families closed under finite meets. They are the order-theoretic tool behind limits in topology.

This chapter is part of *Lattices*. Its order of subjects follows B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 10.

It follows 2 threads in turn: [filters and limits](#sec:10-ideals-and-filters-filters) and [order ideals, prime ideals and related constructions](#sec:10-ideals-and-filters-ideals). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 68 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.
