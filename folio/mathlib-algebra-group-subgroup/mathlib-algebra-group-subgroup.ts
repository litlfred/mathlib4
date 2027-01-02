import { paper, chapterRef } from "../schema/builders";

/**
 * Subgroups — a library-group page of the Algebra volume: it explains the modules under
 * `Mathlib.Algebra.Group.Subgroup` at revision 22d79a1, one by one. Companion to
 * folio/mathlib-algebra/01-laws-of-composition-monoids-and-groups (submonoids and subgroups).
 */
export default paper({
  title: "Subgroups: Mathlib.Algebra.Group.Subgroup",
  authors: ["The mathlib Community"],
  date: "2026-12-05",
  meta: { partOf: "mathlib-algebra" },
  chapters: [
    chapterRef({ dir: "01-overview" }),
    chapterRef({ dir: "02-subgroups" }),
    chapterRef({ dir: "03-lattice" }),
    chapterRef({ dir: "04-homomorphisms" }),
    chapterRef({ dir: "05-zpowers" }),
    chapterRef({ dir: "06-finite-and-more" }),
    chapterRef({ dir: "07-modules" }),
  ],
});
