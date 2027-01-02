import { paper, chapterRef } from "../schema/builders";

/**
 * Ring Theory — the narration of Mathlib's `RingTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/RingTheory/structure.md.
 */
export default paper({
  title: "Ring Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-subrings-ideals-and-quotients" }),
    chapterRef({ dir: "02-factorisation" }),
    chapterRef({ dir: "03-algebras-adjunction-and-towers" }),
    chapterRef({ dir: "04-polynomials-and-power-series" }),
    chapterRef({ dir: "05-coalgebras-bialgebras-and-hopf-algebras" }),
    chapterRef({ dir: "06-graded-and-filtered-algebras" }),
    chapterRef({ dir: "07-flat-modules" }),
    chapterRef({ dir: "08-localisation" }),
    chapterRef({ dir: "09-integral-extensions" }),
    chapterRef({ dir: "10-valuations" }),
    chapterRef({ dir: "11-divisors-and-dedekind-domains" }),
    chapterRef({ dir: "12-dimension" }),
    chapterRef({ dir: "13-depth-and-regularity" }),
    chapterRef({ dir: "14-derivations-and-differentials" }),
    chapterRef({ dir: "15-tale-smooth-and-unramified-algebras" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
