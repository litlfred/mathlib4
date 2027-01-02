import { paper, chapterRef } from "../schema/builders";

/**
 * Linear Algebra — the narration of Mathlib's `LinearAlgebra` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/LinearAlgebra/structure.md.
 */
export default paper({
  title: "Linear Algebra",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-spans-bases-and-linear-independence" }),
    chapterRef({ dir: "02-duality" }),
    chapterRef({ dir: "03-matrices-and-determinants" }),
    chapterRef({ dir: "04-endomorphisms-trace-characteristic-polynomial-ei" }),
    chapterRef({ dir: "05-affine-and-projective-spaces" }),
    chapterRef({ dir: "06-tensor-products" }),
    chapterRef({ dir: "07-tensor-exterior-and-symmetric-algebras" }),
    chapterRef({ dir: "08-bilinear-sesquilinear-and-quadratic-forms" }),
    chapterRef({ dir: "09-root-systems" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
