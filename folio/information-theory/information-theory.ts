import { paper, chapterRef } from "../schema/builders";

/**
 * Information Theory — the textbook narration of Mathlib's `InformationTheory`
 * library at revision c3e54ab, in the lean-textbook and milnor voices. Chapter
 * order is the linearisation `lean-library-ingest` computed (folio/InformationTheory/outline.md).
 */
export default paper({
  title: "Information Theory",
  authors: ["The mathlib Community"],
  date: "2026-11-28",
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "hamming" }),
    chapterRef({ dir: "coding" }),
    chapterRef({ dir: "kullback-leibler" }),
  ],
});
