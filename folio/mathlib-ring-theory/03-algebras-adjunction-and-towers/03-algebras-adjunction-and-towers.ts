import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Algebras, adjunction and towers",
  label: "chap:03-algebras-adjunction-and-towers",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-algebras-adjunction-and-towers-overview", "blocks": ["03-algebras-adjunction-and-towers-overview"]}),
    section({"title": "Adjoining elements", "label": "sec:03-algebras-adjunction-and-towers-adjunction", "blocks": ["nar-adjunction-1", "thm-adjoin-singleton", "prf-adjoin-singleton", "nar-adjunction-2", "ex-adjoin-root", "nar-adjunction-3", "guide-adjunction"]}),
    section({"title": "Algebraic and transcendental elements", "label": "sec:03-algebras-adjunction-and-towers-algebraic", "blocks": ["nar-algebraic-1", "thm-transcendence-basis", "prf-transcendence-basis", "nar-algebraic-2", "ex-transcendence-degree", "nar-algebraic-3", "guide-algebraic"]}),
    section({"title": "Tensor products of algebras", "label": "sec:03-algebras-adjunction-and-towers-tensor", "blocks": ["nar-tensor-1", "guide-tensor"]}),
    section({"title": "Modules", "label": "sec:03-algebras-adjunction-and-towers-modules", "blocks": ["03-algebras-adjunction-and-towers-modules"]}),
  ],
});
