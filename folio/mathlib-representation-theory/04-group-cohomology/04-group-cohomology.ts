import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Group cohomology",
  label: "chap:04-group-cohomology",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-group-cohomology-overview", "blocks": ["04-group-cohomology-overview"]}),
    section({"title": "Definitions", "label": "sec:04-group-cohomology-definitions", "blocks": ["def-group-cohomology"]}),
    section({"title": "Modules", "label": "sec:04-group-cohomology-modules", "blocks": ["04-group-cohomology-modules"]}),
  ],
});
