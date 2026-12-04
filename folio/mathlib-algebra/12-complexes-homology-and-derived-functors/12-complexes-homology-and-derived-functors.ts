import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Complexes, homology and derived functors",
  label: "chap:12-complexes-homology-and-derived-functors",
  tabLabel: "12",
  sections: [
    section({"title": "Overview", "label": "sec:12-complexes-homology-and-derived-functors-overview", "blocks": ["12-complexes-homology-and-derived-functors-overview"]}),
    section({"title": "Chain complexes and complex shapes", "label": "sec:12-complexes-homology-and-derived-functors-complexes", "blocks": ["guide-complexes"]}),
    section({"title": "Short complexes and homology", "label": "sec:12-complexes-homology-and-derived-functors-short", "blocks": ["nar-short-1", "thm-snake", "nar-short-2", "ex-multiplication-by-n", "nar-short-3", "thm-homology-exact", "nar-short-4", "guide-short"]}),
    section({"title": "Chain homotopies and the homotopy category", "label": "sec:12-complexes-homology-and-derived-functors-homotopy", "blocks": ["guide-homotopy"]}),
    section({"title": "The derived category and Ext", "label": "sec:12-complexes-homology-and-derived-functors-derived", "blocks": ["guide-derived"]}),
    section({"title": "Spectral objects and spectral sequences", "label": "sec:12-complexes-homology-and-derived-functors-spectral", "blocks": ["guide-spectral"]}),
    section({"title": "Modules", "label": "sec:12-complexes-homology-and-derived-functors-modules", "blocks": ["12-complexes-homology-and-derived-functors-modules"]}),
  ],
});
