import { paper, chapterRef } from "../schema/builders";

/**
 * Measure Theory — the narration of Mathlib's `MeasureTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/MeasureTheory/structure.md.
 */
export default paper({
  title: "Measure Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-measurable-spaces-and-set-systems" }),
    chapterRef({ dir: "02-outer-measures-and-measures" }),
    chapterRef({ dir: "03-measurable-functions-and-l-p-spaces" }),
    chapterRef({ dir: "04-integration" }),
    chapterRef({ dir: "05-haar-measure-and-measures-on-groups" }),
    chapterRef({ dir: "06-vector-measures" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
