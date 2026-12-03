import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Compactness",
  label: "chap:05-compactness",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-compactness-overview", "blocks": ["05-compactness-overview"]}),
    section({"title": "Definitions", "label": "sec:05-compactness-definitions", "blocks": ["def-compact-set"]}),
    section({"title": "Modules", "label": "sec:05-compactness-modules", "blocks": ["05-compactness-modules"]}),
  ],
});
