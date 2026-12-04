import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite fields",
  label: "chap:05-finite-fields",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-finite-fields-overview", "blocks": ["05-finite-fields-overview"]}),
    section({"title": "Finite fields", "label": "sec:05-finite-fields-finite", "blocks": ["nar-finite-1", "def-finite-field-card", "nar-finite-2", "thm-finite-field-card", "prf-finite-field-card", "nar-finite-3", "thm-fermat", "prf-fermat", "nar-finite-4", "thm-galois-field", "prf-galois-field", "nar-finite-5", "thm-finite-field-unique", "prf-finite-field-unique", "nar-finite-6", "ex-f4", "nar-finite-7", "thm-chevalley-warning", "prf-chevalley-warning", "nar-finite-8", "ex-quadratic-forms", "nar-finite-9", "guide-finite"]}),
    section({"title": "Embeddings and division algebras", "label": "sec:05-finite-fields-embeddings", "blocks": ["nar-embeddings-1", "guide-embeddings"]}),
    section({"title": "Modules", "label": "sec:05-finite-fields-modules", "blocks": ["05-finite-fields-modules"]}),
  ],
});
