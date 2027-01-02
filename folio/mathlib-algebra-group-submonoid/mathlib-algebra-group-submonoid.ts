import { paper, chapterRef } from "../schema/builders";

/**
 * Submonoids — a library-group page of the Algebra volume: it explains the modules under
 * `Mathlib.Algebra.Group.Submonoid` at revision 22d79a1, one by one. Companion to
 * folio/mathlib-algebra/01-laws-of-composition-monoids-and-groups (submonoids and subgroups).
 */
export default paper({
  title: "Submonoids: Mathlib.Algebra.Group.Submonoid",
  authors: ["The mathlib Community"],
  date: "2026-12-05",
  meta: { partOf: "mathlib-algebra" },
  chapters: [
    chapterRef({ dir: "01-overview" }),
    chapterRef({ dir: "02-submonoids" }),
    chapterRef({ dir: "03-generation" }),
    chapterRef({ dir: "04-operations" }),
    chapterRef({ dir: "05-products" }),
    chapterRef({ dir: "06-saturation-units" }),
    chapterRef({ dir: "07-more" }),
    chapterRef({ dir: "08-modules" }),
  ],
});
