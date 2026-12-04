import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Chain complexes from simplicial objects",
  label: "chap:03-chain-complexes-from-simplicial-objects",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-chain-complexes-from-simplicial-objects-overview", "blocks": ["03-chain-complexes-from-simplicial-objects-overview"]}),
    section({"title": "The alternating face map and Moore complexes", "label": "sec:03-chain-complexes-from-simplicial-objects-alternating", "blocks": ["nar-alternating-1", "thm-d-squared", "prf-d-squared", "nar-alternating-2", "guide-alternating"]}),
    section({"title": "The Dold–Kan correspondence", "label": "sec:03-chain-complexes-from-simplicial-objects-dold-kan", "blocks": ["nar-dold-kan-1", "thm-normalised", "prf-normalised", "nar-dold-kan-2", "thm-dold-kan", "prf-dold-kan", "nar-dold-kan-3", "ex-dold-kan-single", "nar-dold-kan-4", "guide-dold-kan"]}),
    section({"title": "Singular homology and the Eilenberg–Steenrod axioms", "label": "sec:03-chain-complexes-from-simplicial-objects-singular", "blocks": ["nar-singular-1", "thm-singular-homotopy", "prf-singular-homotopy", "nar-singular-2", "thm-h-zero", "prf-h-zero", "nar-singular-3", "ex-point-homology", "nar-singular-4", "ex-totally-disconnected", "nar-singular-5", "def-homology-theory", "nar-singular-6", "guide-singular"]}),
    section({"title": "Modules", "label": "sec:03-chain-complexes-from-simplicial-objects-modules", "blocks": ["03-chain-complexes-from-simplicial-objects-modules"]}),
  ],
});
