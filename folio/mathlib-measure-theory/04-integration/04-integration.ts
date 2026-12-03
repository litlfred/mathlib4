import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Integration",
  label: "chap:04-integration",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-integration-overview", "blocks": ["04-integration-overview"]}),
    section({"title": "Definitions", "label": "sec:04-integration-definitions", "blocks": ["def-bochner-integral"]}),
    section({"title": "Modules", "label": "sec:04-integration-modules", "blocks": ["04-integration-modules"]}),
  ],
});
