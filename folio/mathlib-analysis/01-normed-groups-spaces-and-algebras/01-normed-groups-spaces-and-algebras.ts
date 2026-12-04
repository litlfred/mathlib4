import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Normed groups, spaces and algebras",
  label: "chap:01-normed-groups-spaces-and-algebras",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-normed-groups-spaces-and-algebras-overview", "blocks": ["01-normed-groups-spaces-and-algebras-overview"]}),
    section({"title": "Definitions", "label": "sec:01-normed-groups-spaces-and-algebras-definitions", "blocks": ["def-normed-space"]}),
    section({"title": "Key results", "label": "sec:01-normed-groups-spaces-and-algebras-key-results", "blocks": ["thm-triangle", "thm-hahn-banach", "thm-open-mapping", "thm-banach-steinhaus"]}),
    section({"title": "Examples", "label": "sec:01-normed-groups-spaces-and-algebras-examples", "blocks": ["ex-three-norms"]}),
    section({"title": "Modules", "label": "sec:01-normed-groups-spaces-and-algebras-modules", "blocks": ["01-normed-groups-spaces-and-algebras-modules"]}),
  ],
});
