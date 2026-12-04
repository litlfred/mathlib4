import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Monoidal and enriched categories",
  label: "chap:07-monoidal-and-enriched-categories",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-monoidal-and-enriched-categories-overview", "blocks": ["07-monoidal-and-enriched-categories-overview"]}),
    section({"title": "Monoidal categories and functors", "label": "sec:07-monoidal-and-enriched-categories-monoidal", "blocks": ["nar-monoidal-1", "thm-coherence", "nar-monoidal-2", "ex-vector-tensor", "nar-monoidal-3", "guide-monoidal"]}),
    section({"title": "Braided, symmetric, closed and rigid structure", "label": "sec:07-monoidal-and-enriched-categories-braided", "blocks": ["guide-braided"]}),
    section({"title": "Monoids, comonoids and modules inside a monoidal category", "label": "sec:07-monoidal-and-enriched-categories-internal", "blocks": ["guide-internal"]}),
    section({"title": "Enriched categories", "label": "sec:07-monoidal-and-enriched-categories-enriched", "blocks": ["guide-enriched"]}),
    section({"title": "Bicategories", "label": "sec:07-monoidal-and-enriched-categories-bicat", "blocks": ["guide-bicat"]}),
    section({"title": "Modules", "label": "sec:07-monoidal-and-enriched-categories-modules", "blocks": ["07-monoidal-and-enriched-categories-modules"]}),
  ],
});
