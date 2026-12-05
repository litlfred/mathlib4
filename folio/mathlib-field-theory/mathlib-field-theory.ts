import { paper, chapterRef } from "../schema/builders";

/**
 * Field Theory — the narration of Mathlib's `FieldTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/FieldTheory/structure.md.
 */
export default paper({
  title: "Field Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-extensions-intermediate-fields-and-towers" }),
    chapterRef({ dir: "02-algebraic-extensions-and-minimal-polynomials" }),
    chapterRef({ dir: "03-separability-and-perfect-fields" }),
    chapterRef({ dir: "04-galois-theory" }),
    chapterRef({ dir: "05-finite-fields" }),
    chapterRef({ dir: "06-rational-functions-and-differential-fields" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
