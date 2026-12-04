import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "The combinatorial Nullstellensatz",
  label: "chap:06-the-combinatorial-nullstellensatz",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-the-combinatorial-nullstellensatz-overview", "blocks": ["06-the-combinatorial-nullstellensatz-overview"]}),
    section({"title": "The polynomial method", "label": "sec:06-the-combinatorial-nullstellensatz-nullstellensatz", "blocks": ["nar-nullstellensatz-1", "thm-grid-vanishing", "prf-grid-vanishing", "nar-nullstellensatz-2", "thm-combinatorial-nullstellensatz", "prf-combinatorial-nullstellensatz", "nar-nullstellensatz-3", "ex-cauchy-davenport-poly", "nar-nullstellensatz-4", "ex-cube-covering", "nar-nullstellensatz-5", "guide-nullstellensatz"]}),
    section({"title": "Modules", "label": "sec:06-the-combinatorial-nullstellensatz-modules", "blocks": ["06-the-combinatorial-nullstellensatz-modules"]}),
  ],
});
