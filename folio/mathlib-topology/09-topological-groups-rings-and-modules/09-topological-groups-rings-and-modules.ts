import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Topological groups, rings and modules",
  label: "chap:09-topological-groups-rings-and-modules",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-topological-groups-rings-and-modules-overview", "blocks": ["09-topological-groups-rings-and-modules-overview"]}),
    section({"title": "Topological groups", "label": "sec:09-topological-groups-rings-and-modules-groups", "blocks": ["nar-groups-1", "def-topological-group", "nar-groups-2", "thm-open-subgroup-closed", "prf-open-subgroup-closed", "nar-groups-3", "ex-padic-integers", "nar-groups-4", "guide-groups"]}),
    section({"title": "Infinite sums", "label": "sec:09-topological-groups-rings-and-modules-sums", "blocks": ["guide-sums"]}),
    section({"title": "Topological rings, fields and valuations", "label": "sec:09-topological-groups-rings-and-modules-rings", "blocks": ["guide-rings"]}),
    section({"title": "Topological modules and affine spaces", "label": "sec:09-topological-groups-rings-and-modules-modules", "blocks": ["guide-modules"]}),
    section({"title": "The standard spaces", "label": "sec:09-topological-groups-rings-and-modules-instances", "blocks": ["guide-instances"]}),
    section({"title": "Modules", "label": "sec:09-topological-groups-rings-and-modules-modules", "blocks": ["09-topological-groups-rings-and-modules-modules"]}),
  ],
});
