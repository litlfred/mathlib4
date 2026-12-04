import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Complete lattices",
  label: "chap:08-complete-lattices",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-complete-lattices-overview", "blocks": ["08-complete-lattices-overview"]}),
    section({"title": "Complete and conditionally complete lattices", "label": "sec:08-complete-lattices-complete", "blocks": ["nar-complete-1", "def-complete-lattice", "nar-complete-2", "thm-cantor-dense", "prf-cantor-dense", "nar-complete-3", "ex-rationals-dyadic", "nar-complete-4", "guide-complete"]}),
    section({"title": "Fixed points, Galois connections and closure", "label": "sec:08-complete-lattices-fixed-points", "blocks": ["nar-fixed-points-1", "thm-knaster-tarski", "prf-knaster-tarski", "nar-fixed-points-2", "thm-kleene", "prf-kleene", "nar-fixed-points-3", "ex-inductive-definition", "nar-fixed-points-4", "thm-galois-sup", "prf-galois-sup", "nar-fixed-points-5", "guide-fixed-points"]}),
    section({"title": "Modules", "label": "sec:08-complete-lattices-modules", "blocks": ["08-complete-lattices-modules"]}),
  ],
});
