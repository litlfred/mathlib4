import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Metric spaces",
  label: "chap:08-metric-spaces",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-metric-spaces-overview", "blocks": ["08-metric-spaces-overview"]}),
    section({"title": "Definitions", "label": "sec:08-metric-spaces-definitions", "blocks": ["def-metric-space"]}),
    section({"title": "Modules", "label": "sec:08-metric-spaces-modules", "blocks": ["08-metric-spaces-modules"]}),
  ],
});
