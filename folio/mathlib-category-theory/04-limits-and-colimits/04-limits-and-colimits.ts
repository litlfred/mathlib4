import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Limits and colimits",
  label: "chap:04-limits-and-colimits",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-limits-and-colimits-overview", "blocks": ["04-limits-and-colimits-overview"]}),
    section({"title": "Cones, limits and how to have them", "label": "sec:04-limits-and-colimits-cones", "blocks": ["nar-cones-1", "def-limit", "nar-cones-2", "thm-limit-unique", "prf-limit-unique", "nar-cones-3", "thm-limits-from-products", "prf-limits-from-products", "nar-cones-4", "ex-pullback-sets", "nar-cones-5", "ex-limits-poset", "nar-cones-6", "guide-cones"]}),
    section({"title": "Special shapes", "label": "sec:04-limits-and-colimits-shapes", "blocks": ["guide-shapes"]}),
    section({"title": "Functors preserving, reflecting and creating limits", "label": "sec:04-limits-and-colimits-preserves", "blocks": ["guide-preserves"]}),
    section({"title": "Limits in the category of types", "label": "sec:04-limits-and-colimits-types", "blocks": ["guide-types"]}),
    section({"title": "Filtered colimits, final functors and ind-objects", "label": "sec:04-limits-and-colimits-filtered", "blocks": ["guide-filtered"]}),
    section({"title": "Classes of morphisms, lifting properties and the small object argument", "label": "sec:04-limits-and-colimits-morprop", "blocks": ["guide-morprop"]}),
    section({"title": "Regular, extensive and adhesive categories", "label": "sec:04-limits-and-colimits-regular", "blocks": ["guide-regular"]}),
    section({"title": "Modules", "label": "sec:04-limits-and-colimits-modules", "blocks": ["04-limits-and-colimits-modules"]}),
  ],
});
