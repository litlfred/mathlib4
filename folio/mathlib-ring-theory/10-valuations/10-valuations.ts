import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Valuations",
  label: "chap:10-valuations",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-valuations-overview", "blocks": ["10-valuations-overview"]}),
    section({"title": "Definitions", "label": "sec:10-valuations-definitions", "blocks": ["def-valuation"]}),
    section({"title": "Modules", "label": "sec:10-valuations-modules", "blocks": ["10-valuations-modules"]}),
  ],
});
