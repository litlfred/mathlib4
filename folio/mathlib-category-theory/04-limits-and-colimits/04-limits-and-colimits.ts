import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Limits and colimits",
  label: "chap:04-limits-and-colimits",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-limits-and-colimits-overview", "blocks": ["04-limits-and-colimits-overview"]}),
    section({"title": "Definitions", "label": "sec:04-limits-and-colimits-definitions", "blocks": ["def-limit"]}),
    section({"title": "Key results", "label": "sec:04-limits-and-colimits-key-results", "blocks": ["thm-limit-unique", "prf-limit-unique", "thm-limits-from-products", "prf-limits-from-products"]}),
    section({"title": "Examples", "label": "sec:04-limits-and-colimits-examples", "blocks": ["ex-pullback-sets", "ex-limits-poset"]}),
    section({"title": "How the modules fit together", "label": "sec:04-limits-and-colimits-guide", "blocks": ["guide-cones", "guide-shapes", "guide-preserves", "guide-types", "guide-filtered", "guide-morprop", "guide-regular"]}),
    section({"title": "Modules", "label": "sec:04-limits-and-colimits-modules", "blocks": ["04-limits-and-colimits-modules"]}),
  ],
});
