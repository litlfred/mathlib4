import { paper, chapterRef } from "../schema/builders";

/**
 * Algebraic Geometry — the narration of Mathlib's `AlgebraicGeometry` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/AlgebraicGeometry/structure.md.
 */
export default paper({
  title: "Algebraic Geometry",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-spectra-and-the-structure-sheaf" }),
    chapterRef({ dir: "02-schemes-and-gluing" }),
    chapterRef({ dir: "03-properties-of-schemes" }),
    chapterRef({ dir: "04-morphisms-of-schemes" }),
    chapterRef({ dir: "05-modules-cycles-and-orders-of-vanishing" }),
    chapterRef({ dir: "06-sites-and-group-schemes" }),
    chapterRef({ dir: "07-elliptic-curves" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
