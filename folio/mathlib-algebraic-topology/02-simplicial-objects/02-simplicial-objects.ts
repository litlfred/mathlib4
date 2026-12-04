import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Simplicial objects",
  label: "chap:02-simplicial-objects",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-simplicial-objects-overview", "blocks": ["02-simplicial-objects-overview"]}),
    section({"title": "The simplex category", "label": "sec:02-simplicial-objects-simplex-category", "blocks": ["nar-simplex-category-1", "thm-epi-mono", "prf-epi-mono", "nar-simplex-category-2", "thm-simplicial-identity", "prf-simplicial-identity", "nar-simplex-category-3", "guide-simplex-category"]}),
    section({"title": "Simplicial objects and extra degeneracies", "label": "sec:02-simplicial-objects-simplicial-objects", "blocks": ["nar-simplicial-objects-1", "def-simplicial-object", "nar-simplicial-objects-2", "thm-extra-degeneracy", "prf-extra-degeneracy", "nar-simplicial-objects-3", "ex-standard-simplex", "nar-simplicial-objects-4", "ex-cech", "nar-simplicial-objects-5", "guide-simplicial-objects"]}),
    section({"title": "Simplicial sets and their combinatorics", "label": "sec:02-simplicial-objects-simplicial-sets", "blocks": ["nar-simplicial-sets-1", "def-simplicial-set", "nar-simplicial-sets-2", "def-horn", "nar-simplicial-sets-3", "guide-simplicial-sets"]}),
    section({"title": "Kan complexes, quasicategories and anodyne maps", "label": "sec:02-simplicial-objects-kan-quasicategories", "blocks": ["nar-kan-quasicategories-1", "def-kan-complex", "nar-kan-quasicategories-2", "ex-horn-two", "nar-kan-quasicategories-3", "thm-nerve-quasicategory", "prf-nerve-quasicategory", "nar-kan-quasicategories-4", "guide-kan-quasicategories"]}),
    section({"title": "Nerves, the homotopy category and spaces", "label": "sec:02-simplicial-objects-nerves-realisation", "blocks": ["nar-nerves-realisation-1", "thm-nerve-adjunction", "prf-nerve-adjunction", "nar-nerves-realisation-2", "thm-kan-fundamental-groupoid", "prf-kan-fundamental-groupoid", "nar-nerves-realisation-3", "thm-singular-adjunction", "prf-singular-adjunction", "nar-nerves-realisation-4", "ex-discrete-space", "nar-nerves-realisation-5", "guide-nerves-realisation"]}),
    section({"title": "Modules", "label": "sec:02-simplicial-objects-modules", "blocks": ["02-simplicial-objects-modules"]}),
  ],
});
