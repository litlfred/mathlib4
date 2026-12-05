import { paper, chapterRef } from "../schema/builders";

/**
 * Order — the narration of Mathlib's `Order` library at revision 22d79a1, overlaid on
 * the library. Structure: folio/Order/structure.md.
 */
export default paper({
  title: "Order",
  authors: ["The mathlib Community"],
  date: "2026-12-03",
  meta: { partsLabel: "Library groups" },
  chapters: [
    chapterRef({ dir: "front-matter" }),
    chapterRef({ dir: "01-preorders-and-partial-orders" }),
    chapterRef({ dir: "02-monotone-maps-order-embeddings-and-isomorphisms" }),
    chapterRef({ dir: "03-bounds-maxima-and-minima" }),
    chapterRef({ dir: "04-intervals" }),
    chapterRef({ dir: "05-well-founded-orders-and-well-orders" }),
    chapterRef({ dir: "06-zorn-s-lemma-and-the-axiom-of-choice" }),
    chapterRef({ dir: "07-lattices-and-semilattices" }),
    chapterRef({ dir: "08-complete-lattices" }),
    chapterRef({ dir: "09-boolean-and-heyting-algebras" }),
    chapterRef({ dir: "10-ideals-and-filters" }),
    chapterRef({ dir: "11-the-category-of-ordered-sets" }),
    chapterRef({ dir: "back-matter" }),
  ],
});
