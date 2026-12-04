import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Properties of schemes",
  label: "chap:03-properties-of-schemes",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-properties-of-schemes-overview", "blocks": ["03-properties-of-schemes-overview"]}),
    section({"title": "Reduced, integral and Noetherian schemes", "label": "sec:03-properties-of-schemes-properties", "blocks": ["nar-properties-1", "def-integral-scheme", "nar-properties-2", "thm-integral-iff", "prf-integral-iff", "nar-properties-3", "ex-nonreduced", "nar-properties-4", "def-function-field", "nar-properties-5", "ex-function-field-line", "nar-properties-6", "thm-closed-points", "prf-closed-points", "nar-properties-7", "thm-noetherian-space", "prf-noetherian-space", "nar-properties-8", "guide-properties"]}),
    section({"title": "Ideal sheaves and closed subschemes", "label": "sec:03-properties-of-schemes-subschemes", "blocks": ["nar-subschemes-1", "guide-subschemes"]}),
    section({"title": "Geometric properties", "label": "sec:03-properties-of-schemes-geometric", "blocks": ["nar-geometric-1", "guide-geometric"]}),
    section({"title": "Modules", "label": "sec:03-properties-of-schemes-modules", "blocks": ["03-properties-of-schemes-modules"]}),
  ],
});
