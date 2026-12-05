import { paper, chapterRef } from "../schema/builders";

/**
 * Group actions — a module-group page of the Algebra volume: it explains the modules under
 * `Mathlib.Algebra.Group.Action` at revision 22d79a1, one by one. Companion to
 * folio/mathlib-algebra/03-actions. Pilot for per-module-group pages (owner, 2026-12-05).
 */
export default paper({
  title: "Group actions: Mathlib.Algebra.Group.Action",
  authors: ["The mathlib Community"],
  date: "2026-12-05",
  meta: { partOf: "mathlib-algebra" },
  chapters: [
    chapterRef({ dir: "01-overview" }),
    chapterRef({ dir: "02-action-classes" }),
    chapterRef({ dir: "03-homomorphisms" }),
    chapterRef({ dir: "04-faithful-pretransitive" }),
    chapterRef({ dir: "05-constructions" }),
    chapterRef({ dir: "06-equidecompositions" }),
    chapterRef({ dir: "07-pointwise" }),
    chapterRef({ dir: "08-modules" }),
  ],
});
