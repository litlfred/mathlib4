import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Extensions, intermediate fields and towers",
  label: "chap:01-extensions-intermediate-fields-and-towers",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-extensions-intermediate-fields-and-towers-overview", "blocks": ["01-extensions-intermediate-fields-and-towers-overview"]}),
    section({"title": "Intermediate fields, adjunction and degrees", "label": "sec:01-extensions-intermediate-fields-and-towers-intermediate", "blocks": ["nar-intermediate-1", "def-intermediate-field", "nar-intermediate-2", "thm-tower-law", "prf-tower-law", "nar-intermediate-3", "ex-cube-root", "nar-intermediate-4", "thm-adjoin-finrank", "prf-adjoin-finrank", "nar-intermediate-5", "ex-doubling-cube", "nar-intermediate-6", "guide-intermediate"]}),
    section({"title": "Embeddings, fixed fields and cardinality", "label": "sec:01-extensions-intermediate-fields-and-towers-embeddings", "blocks": ["nar-embeddings-1", "thm-artin", "prf-artin", "nar-embeddings-2", "ex-conjugation", "nar-embeddings-3", "guide-embeddings"]}),
    section({"title": "Modules", "label": "sec:01-extensions-intermediate-fields-and-towers-modules", "blocks": ["01-extensions-intermediate-fields-and-towers-modules"]}),
  ],
});
