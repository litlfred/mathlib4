import { paper, chapterRef } from "../schema/builders";

/**
 * Group Theory — the narration of Mathlib's `GroupTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/GroupTheory/structure.md.
 */
export default paper({
  title: "Group Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-submonoids-subgroups-and-generators" }),
    chapterRef({ dir: "02-cosets-quotients-and-normal-subgroups" }),
    chapterRef({ dir: "03-commutators-solvable-and-nilpotent-groups" }),
    chapterRef({ dir: "04-group-actions" }),
    chapterRef({ dir: "05-sylow-theory-and-p-groups" }),
    chapterRef({ dir: "06-permutation-groups" }),
    chapterRef({ dir: "07-extensions-products-and-free-constructions" }),
    chapterRef({ dir: "08-finite-abelian-groups" }),
    chapterRef({ dir: "09-coxeter-groups" }),
    chapterRef({ dir: "10-specific-groups" }),
    chapterRef({ dir: "11-localisation-of-monoids" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
