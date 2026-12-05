import { paper, chapterRef } from "../schema/builders";

/**
 * Category Theory — the narration of Mathlib's `CategoryTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/CategoryTheory/structure.md.
 */
export default paper({
  title: "Category Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-categories" }),
    chapterRef({ dir: "02-functors-and-natural-transformations" }),
    chapterRef({ dir: "03-universal-properties-and-the-yoneda-lemma" }),
    chapterRef({ dir: "04-limits-and-colimits" }),
    chapterRef({ dir: "05-adjunctions" }),
    chapterRef({ dir: "06-monads" }),
    chapterRef({ dir: "07-monoidal-and-enriched-categories" }),
    chapterRef({ dir: "08-additive-abelian-and-triangulated-categories" }),
    chapterRef({ dir: "09-sites-sheaves-and-topoi" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
