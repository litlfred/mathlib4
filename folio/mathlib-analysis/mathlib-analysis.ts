import { paper, chapterRef } from "../schema/builders";

/**
 * Analysis — the narration of Mathlib's `Analysis` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Analysis/structure.md.
 */
export default paper({
  title: "Analysis",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-normed-groups-spaces-and-algebras" }),
    chapterRef({ dir: "02-convexity-and-locally-convex-spaces" }),
    chapterRef({ dir: "03-inner-product-spaces" }),
    chapterRef({ dir: "04-c-algebras-and-operator-algebras" }),
    chapterRef({ dir: "05-asymptotic-comparison" }),
    chapterRef({ dir: "06-differential-calculus" }),
    chapterRef({ dir: "07-analytic-functions-and-power-series" }),
    chapterRef({ dir: "08-differential-equations" }),
    chapterRef({ dir: "09-elementary-and-special-functions" }),
    chapterRef({ dir: "10-complex-analysis" }),
    chapterRef({ dir: "11-fourier-analysis-convolution-and-transforms" }),
    chapterRef({ dir: "12-box-integrals" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
