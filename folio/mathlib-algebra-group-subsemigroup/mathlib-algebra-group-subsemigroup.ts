import { paper, chapterRef } from "../schema/builders";

/**
 * Subsemigroups — a library-group page of the Algebra volume: it explains the modules under
 * `Mathlib.Algebra.Group.Subsemigroup` at revision 22d79a1, one by one. Companion to
 * folio/mathlib-algebra/01-laws-of-composition-monoids-and-groups (submonoids and subgroups).
 */
export default paper({
  title: "Subsemigroups: Mathlib.Algebra.Group.Subsemigroup",
  authors: ["The mathlib Community"],
  date: "2026-12-05",
  meta: { partOf: "mathlib-algebra" },
  chapters: [
    chapterRef({ dir: "01-overview" }),
    chapterRef({ dir: "02-subsemigroups" }),
    chapterRef({ dir: "03-generation" }),
    chapterRef({ dir: "04-operations" }),
    chapterRef({ dir: "05-opposite" }),
    chapterRef({ dir: "06-modules" }),
  ],
});
