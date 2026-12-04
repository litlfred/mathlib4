import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Valuations",
  label: "chap:10-valuations",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-valuations-overview", "blocks": ["10-valuations-overview"]}),
    section({"title": "Valuations and valuation rings", "label": "sec:10-valuations-valuations", "blocks": ["nar-valuations-1", "def-valuation", "nar-valuations-2", "ex-p-adic-valuation", "nar-valuations-3", "thm-valuation-ring-total", "prf-valuation-ring-total", "nar-valuations-4", "ex-non-noetherian-valuation", "nar-valuations-5", "guide-valuations"]}),
    section({"title": "Discrete valuation rings", "label": "sec:10-valuations-dvr", "blocks": ["nar-dvr-1", "thm-dvr-tfae", "prf-dvr-tfae", "nar-dvr-2", "guide-dvr"]}),
    section({"title": "Modules", "label": "sec:10-valuations-modules", "blocks": ["10-valuations-modules"]}),
  ],
});
