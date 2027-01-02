import { paper, chapterRef } from "../schema/builders";

/**
 * Probability — the narration of Mathlib's `Probability` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Probability/structure.md.
 */
export default paper({
  title: "Probability",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-probability-spaces-and-distributions" }),
    chapterRef({ dir: "02-independence-and-laws-of-large-numbers" }),
    chapterRef({ dir: "03-central-limit-theorems" }),
    chapterRef({ dir: "04-conditional-expectation-and-kernels" }),
    chapterRef({ dir: "05-martingales" }),
    chapterRef({ dir: "06-stochastic-processes-and-brownian-motion" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
