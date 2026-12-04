import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Matroids",
  label: "chap:05-matroids",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-matroids-overview", "blocks": ["05-matroids-overview"]}),
    section({"title": "Matroids and their axioms", "label": "sec:05-matroids-axioms", "blocks": ["nar-axioms-1", "def-matroid", "nar-axioms-2", "ex-vector-matroid", "nar-axioms-3", "thm-bases-equicardinal", "prf-bases-equicardinal", "nar-axioms-4", "thm-dual-matroid", "prf-dual-matroid", "nar-axioms-5", "ex-uniform-matroid", "nar-axioms-6", "ex-planar-duality", "nar-axioms-7", "thm-circuit-elimination", "prf-circuit-elimination", "nar-axioms-8", "guide-axioms"]}),
    section({"title": "Minors and rank", "label": "sec:05-matroids-minors-rank", "blocks": ["nar-minors-rank-1", "thm-rank-submodular", "prf-rank-submodular", "nar-minors-rank-2", "guide-minors-rank"]}),
    section({"title": "Modules", "label": "sec:05-matroids-modules", "blocks": ["05-matroids-modules"]}),
  ],
});
