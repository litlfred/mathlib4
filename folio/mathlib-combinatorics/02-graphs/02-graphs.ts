import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Graphs",
  label: "chap:02-graphs",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-graphs-overview", "blocks": ["02-graphs-overview"]}),
    section({"title": "Definitions", "label": "sec:02-graphs-definitions", "blocks": ["def-simple-graph"]}),
    section({"title": "Modules", "label": "sec:02-graphs-modules", "blocks": ["02-graphs-modules"]}),
  ],
});
