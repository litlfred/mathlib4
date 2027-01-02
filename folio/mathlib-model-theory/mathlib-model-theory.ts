import { paper, chapterRef } from "../schema/builders";

/**
 * Model Theory — the narration of Mathlib's `ModelTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/ModelTheory/structure.md.
 */
export default paper({
  title: "Model Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-languages-structures-and-syntax" }),
    chapterRef({ dir: "02-semantics-and-satisfiability" }),
    chapterRef({ dir: "03-substructures-and-elementary-maps" }),
    chapterRef({ dir: "04-theories-of-particular-structures" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
