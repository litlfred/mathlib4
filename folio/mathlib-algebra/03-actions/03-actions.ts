import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Actions",
  label: "chap:03-actions",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-actions-overview", "blocks": ["03-actions-overview"]}),
    section({"title": "Definitions", "label": "sec:03-actions-definitions", "blocks": ["def-mul-action"]}),
    section({"title": "Key results", "label": "sec:03-actions-key-results", "blocks": ["lem-smul-smul"]}),
    section({"title": "Examples", "label": "sec:03-actions-examples", "blocks": ["ex-square"]}),
    section({"title": "Modules", "label": "sec:03-actions-modules", "blocks": ["03-actions-modules"]}),
  ],
});
