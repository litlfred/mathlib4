import { paper, chapterRef } from "../schema/builders";

/**
 * Algebraic Topology — the narration of Mathlib's `AlgebraicTopology` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/AlgebraicTopology/structure.md.
 */
export default paper({
  title: "Algebraic Topology",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-the-fundamental-groupoid" }),
    chapterRef({ dir: "02-simplicial-objects" }),
    chapterRef({ dir: "03-chain-complexes-from-simplicial-objects" }),
    chapterRef({ dir: "04-model-categories" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
