import { paper, chapterRef } from "../schema/builders";

/**
 * Basic Notions — the narration of Mathlib's `Basic` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Basic/structure.md.
 */
export default paper({
  title: "Basic Notions",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-nonemptiness-uniqueness-and-finiteness" }),
    chapterRef({ dir: "02-function-like-and-set-like-structures" }),
    chapterRef({ dir: "03-the-basic-number-systems" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
