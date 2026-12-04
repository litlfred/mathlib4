import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ideals and filters",
  label: "chap:10-ideals-and-filters",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-ideals-and-filters-overview", "blocks": ["10-ideals-and-filters-overview"]}),
    section({"title": "Filters and limits", "label": "sec:10-ideals-and-filters-filters", "blocks": ["nar-filters-1", "def-filter", "nar-filters-2", "ex-cofinite-filter", "nar-filters-3", "thm-ultrafilter-exists", "prf-ultrafilter-exists", "nar-filters-4", "guide-filters"]}),
    section({"title": "Order ideals, prime ideals and related constructions", "label": "sec:10-ideals-and-filters-ideals", "blocks": ["nar-ideals-1", "thm-prime-separation", "prf-prime-separation", "nar-ideals-2", "ex-stone", "nar-ideals-3", "guide-ideals"]}),
    section({"title": "Modules", "label": "sec:10-ideals-and-filters-modules", "blocks": ["10-ideals-and-filters-modules"]}),
  ],
});
