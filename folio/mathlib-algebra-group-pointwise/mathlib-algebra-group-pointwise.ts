import { paper, chapterRef } from "../schema/builders";

/**
 * Pointwise operations — a library-group page of the Algebra volume: it explains the modules
 * under `Mathlib.Algebra.Group.Pointwise` at revision 22d79a1, one by one. Companion to
 * folio/mathlib-algebra/03-actions (pointwise operations).
 */
export default paper({
  title: "Pointwise operations: Mathlib.Algebra.Group.Pointwise",
  authors: ["The mathlib Community"],
  date: "2026-12-05",
  meta: { partOf: "mathlib-algebra" },
  chapters: [
    chapterRef({ dir: "01-overview" }),
    chapterRef({ dir: "02-products" }),
    chapterRef({ dir: "03-scalar" }),
    chapterRef({ dir: "04-size" }),
    chapterRef({ dir: "05-unions-products" }),
    chapterRef({ dir: "06-symmetric-sets" }),
    chapterRef({ dir: "07-modules" }),
  ],
});
