import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Separability and perfect fields",
  label: "chap:03-separability-and-perfect-fields",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-separability-and-perfect-fields-overview", "blocks": ["03-separability-and-perfect-fields-overview"]}),
    section({"title": "Separable polynomials and the separable degree", "label": "sec:03-separability-and-perfect-fields-separable", "blocks": ["nar-separable-1", "def-separable-polynomial", "nar-separable-2", "thm-separable-iff-derivative", "prf-separable-iff-derivative", "nar-separable-3", "ex-inseparable", "nar-separable-4", "thm-separable-degree-tower", "prf-separable-degree-tower", "nar-separable-5", "thm-separable-degree-eq", "prf-separable-degree-eq", "nar-separable-6", "guide-separable"]}),
    section({"title": "Perfect fields and purely inseparable extensions", "label": "sec:03-separability-and-perfect-fields-inseparable", "blocks": ["nar-inseparable-1", "thm-perfect-separable", "prf-perfect-separable", "nar-inseparable-2", "ex-finite-perfect", "nar-inseparable-3", "guide-inseparable"]}),
    section({"title": "Modules", "label": "sec:03-separability-and-perfect-fields-modules", "blocks": ["03-separability-and-perfect-fields-modules"]}),
  ],
});
