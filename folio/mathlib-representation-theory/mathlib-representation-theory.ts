import { paper, chapterRef } from "../schema/builders";

/**
 * Representation Theory — the narration of Mathlib's `RepresentationTheory` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/RepresentationTheory/structure.md.
 */
export default paper({
  title: "Representation Theory",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-representations-and-their-morphisms" }),
    chapterRef({ dir: "02-finite-groups-maschke-and-characters" }),
    chapterRef({ dir: "03-invariants-coinvariants-induction" }),
    chapterRef({ dir: "04-group-cohomology" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
