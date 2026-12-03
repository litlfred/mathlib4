import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Modules",
  label: "chap:06-modules",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-modules-overview", "blocks": ["06-modules-overview"]}),
    section({"title": "Definitions", "label": "sec:06-modules-definitions", "blocks": ["def-module"]}),
    section({"title": "Modules", "label": "sec:06-modules-modules", "blocks": ["06-modules-modules"]}),
  ],
});
