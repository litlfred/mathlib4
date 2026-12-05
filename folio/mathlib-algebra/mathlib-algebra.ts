import { paper, chapterRef } from "../schema/builders";

/**
 * Algebra — the narration of Mathlib's `Algebra` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Algebra/structure.md.
 */
export default paper({
  title: "Algebra",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-laws-of-composition-monoids-and-groups" }),
    chapterRef({ dir: "02-groups-with-zero" }),
    chapterRef({ dir: "03-actions" }),
    chapterRef({ dir: "04-rings-and-fields" }),
    chapterRef({ dir: "05-finite-sums-and-products" }),
    chapterRef({ dir: "06-modules" }),
    chapterRef({ dir: "07-algebras" }),
    chapterRef({ dir: "08-polynomials-in-one-variable" }),
    chapterRef({ dir: "09-polynomials-in-several-variables" }),
    chapterRef({ dir: "10-ordered-groups-rings-and-fields" }),
    chapterRef({ dir: "11-lie-algebras-and-lie-rinehart-algebras" }),
    chapterRef({ dir: "12-complexes-homology-and-derived-functors" }),
    chapterRef({ dir: "13-categories-of-algebraic-objects" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
