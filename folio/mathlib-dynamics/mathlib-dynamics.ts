import { paper, chapterRef } from "../schema/builders";

/**
 * Dynamics — the narration of Mathlib's `Dynamics` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Dynamics/structure.md.
 */
export default paper({
  title: "Dynamics",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-topological-dynamics" }),
    chapterRef({ dir: "02-ergodic-theory" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
