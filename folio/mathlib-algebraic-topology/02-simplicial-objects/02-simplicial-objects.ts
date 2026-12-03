import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Simplicial objects",
  label: "chap:02-simplicial-objects",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-simplicial-objects-overview", "blocks": ["02-simplicial-objects-overview"]}),
    section({"title": "Definitions", "label": "sec:02-simplicial-objects-definitions", "blocks": ["def-simplicial-object", "def-simplicial-set"]}),
    section({"title": "Modules", "label": "sec:02-simplicial-objects-modules", "blocks": ["02-simplicial-objects-modules"]}),
  ],
});
