import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Topological dynamics",
  label: "chap:01-topological-dynamics",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-topological-dynamics-overview", "blocks": ["01-topological-dynamics-overview"]}),
    section({"title": "Definitions", "label": "sec:01-topological-dynamics-definitions", "blocks": ["def-periodic-point"]}),
    section({"title": "Modules", "label": "sec:01-topological-dynamics-modules", "blocks": ["01-topological-dynamics-modules"]}),
  ],
});
