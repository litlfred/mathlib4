import { paper, chapterRef } from "../schema/builders";

/**
 * Combinatorics — the narration of Mathlib's `Combinatorics` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Combinatorics/structure.md.
 */
export default paper({
  title: "Combinatorics",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-enumerative-combinatorics" }),
    chapterRef({ dir: "02-graphs" }),
    chapterRef({ dir: "03-additive-combinatorics" }),
    chapterRef({ dir: "04-ramsey-theory" }),
    chapterRef({ dir: "05-matroids" }),
    chapterRef({ dir: "06-the-combinatorial-nullstellensatz" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
