import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Sets",
  label: "chap:01-sets",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-sets-overview", "blocks": ["01-sets-overview"]}),
    section({"title": "Definitions", "label": "sec:01-sets-definitions", "blocks": ["def-set"]}),
    section({"title": "Modules", "label": "sec:01-sets-modules", "blocks": ["01-sets-modules"]}),
  ],
});
