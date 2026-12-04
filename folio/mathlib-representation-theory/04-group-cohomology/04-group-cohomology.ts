import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Group cohomology",
  label: "chap:04-group-cohomology",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-group-cohomology-overview", "blocks": ["04-group-cohomology-overview"]}),
    section({"title": "Cochains, resolutions and low degrees", "label": "sec:04-group-cohomology-cochains", "blocks": ["nar-cochains-1", "def-group-cohomology", "nar-cochains-2", "thm-h1-trivial", "nar-cochains-3", "guide-cochains"]}),
    section({"title": "Long exact sequences and Shapiro’s lemma", "label": "sec:04-group-cohomology-long-exact", "blocks": ["nar-long-exact-1", "thm-long-exact", "nar-long-exact-2", "thm-shapiro", "nar-long-exact-3", "guide-long-exact"]}),
    section({"title": "Cyclic groups and Hilbert’s Theorem 90", "label": "sec:04-group-cohomology-cyclic", "blocks": ["nar-cyclic-1", "thm-cyclic", "nar-cyclic-2", "ex-z2-sign", "nar-cyclic-3", "thm-hilbert-90", "nar-cyclic-4", "thm-hilbert-90-cyclic", "nar-cyclic-5", "ex-pythagoras", "nar-cyclic-6", "guide-cyclic"]}),
    section({"title": "Continuous cohomology", "label": "sec:04-group-cohomology-continuous-cohomology", "blocks": ["nar-continuous-cohomology-1", "guide-continuous-cohomology"]}),
    section({"title": "Modules", "label": "sec:04-group-cohomology-modules", "blocks": ["04-group-cohomology-modules"]}),
  ],
});
