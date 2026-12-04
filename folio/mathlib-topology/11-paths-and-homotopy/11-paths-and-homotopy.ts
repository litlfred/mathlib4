import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Paths and homotopy",
  label: "chap:11-paths-and-homotopy",
  tabLabel: "11",
  sections: [
    section({"title": "Overview", "label": "sec:11-paths-and-homotopy-overview", "blocks": ["11-paths-and-homotopy-overview"]}),
    section({"title": "Paths and homotopies", "label": "sec:11-paths-and-homotopy-homotopy", "blocks": ["guide-homotopy"]}),
    section({"title": "Covering spaces", "label": "sec:11-paths-and-homotopy-covering", "blocks": ["nar-covering-1", "thm-path-lifting", "prf-path-lifting", "nar-covering-2", "ex-winding", "nar-covering-3", "thm-map-lifting", "nar-covering-4", "guide-covering"]}),
    section({"title": "Modules", "label": "sec:11-paths-and-homotopy-modules", "blocks": ["11-paths-and-homotopy-modules"]}),
  ],
});
