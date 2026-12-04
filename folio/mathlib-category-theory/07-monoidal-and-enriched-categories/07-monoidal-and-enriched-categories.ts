import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Monoidal and enriched categories",
  label: "chap:07-monoidal-and-enriched-categories",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-monoidal-and-enriched-categories-overview", "blocks": ["07-monoidal-and-enriched-categories-overview"]}),
    section({"title": "Key results", "label": "sec:07-monoidal-and-enriched-categories-key-results", "blocks": ["thm-coherence"]}),
    section({"title": "Examples", "label": "sec:07-monoidal-and-enriched-categories-examples", "blocks": ["ex-vector-tensor"]}),
    section({"title": "How the modules fit together", "label": "sec:07-monoidal-and-enriched-categories-guide", "blocks": ["guide-monoidal", "guide-braided", "guide-internal", "guide-enriched", "guide-bicat"]}),
    section({"title": "Modules", "label": "sec:07-monoidal-and-enriched-categories-modules", "blocks": ["07-monoidal-and-enriched-categories-modules"]}),
  ],
});
