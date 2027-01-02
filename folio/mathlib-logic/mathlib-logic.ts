import { paper, chapterRef } from "../schema/builders";

/**
 * Logic — the narration of Mathlib's `Logic` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Logic/structure.md.
 */
export default paper({
  title: "Logic",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-propositional-logic-and-basic-relations" }),
    chapterRef({ dir: "02-functions" }),
    chapterRef({ dir: "03-equivalences-between-types" }),
    chapterRef({ dir: "04-encodable-and-countable-types" }),
    chapterRef({ dir: "05-size-of-types-universe-levels" }),
    chapterRef({ dir: "06-g-del-s-incompleteness-and-the-hydra" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
