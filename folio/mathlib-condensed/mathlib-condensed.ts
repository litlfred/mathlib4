import { paper, chapterRef } from "../schema/builders";

/**
 * Condensed Mathematics — the narration of Mathlib's `Condensed` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Condensed/structure.md.
 */
export default paper({
  title: "Condensed Mathematics",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-condensed-sets-and-their-basic-properties" }),
    chapterRef({ dir: "02-condensed-abelian-groups-and-solid-modules" }),
    chapterRef({ dir: "03-light-condensed-sets" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
