import { paper, chapterRef } from "../schema/builders";

/**
 * Set Theory — the narration of Mathlib's `SetTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/SetTheory/structure.md.
 */
export default paper({
  title: "Set Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-cardinal-numbers" }),
    chapterRef({ dir: "02-ordinal-numbers" }),
    chapterRef({ dir: "03-models-of-set-theory" }),
    chapterRef({ dir: "04-descriptive-set-theory" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
