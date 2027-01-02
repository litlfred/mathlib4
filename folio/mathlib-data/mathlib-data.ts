import { paper, chapterRef } from "../schema/builders";

/**
 * Data Types and Numbers — the narration of Mathlib's `Data` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Data/structure.md.
 */
export default paper({
  title: "Data Types and Numbers",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-sets" }),
    chapterRef({ dir: "02-finite-sets-and-finite-types" }),
    chapterRef({ dir: "03-lists-vectors-and-sequences" }),
    chapterRef({ dir: "04-finitely-supported-functions" }),
    chapterRef({ dir: "05-natural-numbers" }),
    chapterRef({ dir: "06-integers-and-integers-mod-n" }),
    chapterRef({ dir: "07-rational-numbers" }),
    chapterRef({ dir: "08-real-and-extended-real-numbers" }),
    chapterRef({ dir: "09-complex-numbers" }),
    chapterRef({ dir: "10-matrices" }),
    chapterRef({ dir: "11-inequalities-and-analysis-helpers" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
