import { paper, chapterRef } from "../schema/builders";

/**
 * Geometry — the narration of Mathlib's `Geometry` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Geometry/structure.md.
 */
export default paper({
  title: "Geometry",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-euclidean-geometry" }),
    chapterRef({ dir: "02-convex-geometry" }),
    chapterRef({ dir: "03-smooth-manifolds" }),
    chapterRef({ dir: "04-ringed-spaces" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
