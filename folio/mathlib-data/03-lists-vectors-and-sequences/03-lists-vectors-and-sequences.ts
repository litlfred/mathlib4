import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Lists, vectors and sequences",
  label: "chap:03-lists-vectors-and-sequences",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-lists-vectors-and-sequences-overview", "blocks": ["03-lists-vectors-and-sequences-overview"]}),
    section({"title": "Lists and permutations", "label": "sec:03-lists-vectors-and-sequences-lists", "blocks": ["nar-lists-1", "def-list-perm", "nar-lists-2", "thm-perm-count", "prf-perm-count", "nar-lists-3", "thm-multiset-coe", "prf-multiset-coe", "nar-lists-4", "thm-length-permutations", "prf-length-permutations", "nar-lists-5", "ex-three-permutations", "nar-lists-6", "thm-insertion-sort", "prf-insertion-sort", "nar-lists-7", "ex-sort-example", "nar-lists-8", "guide-lists"]}),
    section({"title": "Vectors, trees, strings and machine types", "label": "sec:03-lists-vectors-and-sequences-vectors", "blocks": ["nar-vectors-1", "guide-vectors"]}),
    section({"title": "Infinite sequences and polynomial functors", "label": "sec:03-lists-vectors-and-sequences-sequences", "blocks": ["nar-sequences-1", "def-seq", "nar-sequences-2", "guide-sequences"]}),
    section({"title": "Modules", "label": "sec:03-lists-vectors-and-sequences-modules", "blocks": ["03-lists-vectors-and-sequences-modules"]}),
  ],
});
