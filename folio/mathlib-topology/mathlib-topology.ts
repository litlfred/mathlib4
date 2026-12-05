import { paper, chapterRef } from "../schema/builders";

/**
 * Topology — the narration of Mathlib's `Topology` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Topology/structure.md.
 */
export default paper({
  title: "Topology",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-topological-spaces-open-and-closed-sets" }),
    chapterRef({ dir: "02-continuous-maps-and-homeomorphisms" }),
    chapterRef({ dir: "03-subspaces-quotients-and-products" }),
    chapterRef({ dir: "04-separation-axioms" }),
    chapterRef({ dir: "05-compactness" }),
    chapterRef({ dir: "06-connectedness" }),
    chapterRef({ dir: "07-uniform-spaces" }),
    chapterRef({ dir: "08-metric-spaces" }),
    chapterRef({ dir: "09-topological-groups-rings-and-modules" }),
    chapterRef({ dir: "10-spaces-of-continuous-maps" }),
    chapterRef({ dir: "11-paths-and-homotopy" }),
    chapterRef({ dir: "12-fibre-and-vector-bundles" }),
    chapterRef({ dir: "13-cw-complexes" }),
    chapterRef({ dir: "14-sheaves-on-spaces" }),
    chapterRef({ dir: "15-the-category-of-topological-spaces" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
