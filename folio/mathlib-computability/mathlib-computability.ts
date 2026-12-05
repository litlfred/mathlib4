import { paper, chapterRef } from "../schema/builders";

/**
 * Computability — the narration of Mathlib's `Computability` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Computability/structure.md.
 */
export default paper({
  title: "Computability",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-encodings-and-primitive-recursion" }),
    chapterRef({ dir: "02-partial-recursive-functions" }),
    chapterRef({ dir: "03-turing-machines" }),
    chapterRef({ dir: "04-automata-and-formal-languages" }),
    chapterRef({ dir: "05-analysis-of-algorithms" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
