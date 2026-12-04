import { paper, chapterRef } from "../schema/builders";

/**
 * Information Theory — the textbook narration of Mathlib's `InformationTheory`
 * library at revision c3e54ab, in the lean-textbook and milnor voices. Chapter
 * order follows Cover and Thomas, Elements of Information Theory (relative
 * entropy, ch. 2; source coding, ch. 5; Hamming metric, ch. 7);
 * this order is consistent with the
 * imports, since the three subjects import nothing from one another.
 */
export default paper({
  title: "Information Theory",
  authors: ["The mathlib Community"],
  date: "2026-11-28",
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "kullback-leibler" }),
    chapterRef({ dir: "coding" }),
    chapterRef({ dir: "hamming" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
