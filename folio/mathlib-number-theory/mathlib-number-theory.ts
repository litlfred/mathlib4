import { paper, chapterRef } from "../schema/builders";

/**
 * Number Theory — the narration of Mathlib's `NumberTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/NumberTheory/structure.md.
 */
export default paper({
  title: "Number Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-elementary-number-theory" }),
    chapterRef({ dir: "02-quadratic-reciprocity-and-characters" }),
    chapterRef({ dir: "03-analytic-number-theory" }),
    chapterRef({ dir: "04-diophantine-approximation-and-transcendence" }),
    chapterRef({ dir: "05-algebraic-number-theory" }),
    chapterRef({ dir: "06-p-adic-numbers" }),
    chapterRef({ dir: "07-modular-forms" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
