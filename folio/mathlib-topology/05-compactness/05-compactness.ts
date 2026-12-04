import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Compactness",
  label: "chap:05-compactness",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-compactness-overview", "blocks": ["05-compactness-overview"]}),
    section({"title": "Compact sets", "label": "sec:05-compactness-compact", "blocks": ["nar-compact-1", "def-compact-set", "nar-compact-2", "ex-open-interval", "nar-compact-3", "thm-compact-image", "prf-compact-image", "nar-compact-4", "thm-extreme-value", "nar-compact-5", "thm-compact-closed", "prf-compact-closed", "nar-compact-6", "thm-compact-to-t2", "prf-compact-to-t2", "nar-compact-7", "thm-tychonoff", "prf-tychonoff", "nar-compact-8", "guide-compact"]}),
    section({"title": "Local compactness and its variants", "label": "sec:05-compactness-local", "blocks": ["guide-local"]}),
    section({"title": "Compactifications", "label": "sec:05-compactness-compactifications", "blocks": ["guide-compactifications"]}),
    section({"title": "The Baire category theorem", "label": "sec:05-compactness-baire", "blocks": ["nar-baire-1", "thm-baire", "nar-baire-2", "ex-baire-irrationals", "nar-baire-3", "guide-baire"]}),
    section({"title": "Modules", "label": "sec:05-compactness-modules", "blocks": ["05-compactness-modules"]}),
  ],
});
