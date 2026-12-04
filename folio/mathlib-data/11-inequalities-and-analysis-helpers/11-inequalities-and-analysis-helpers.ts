import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Inequalities and analysis helpers",
  label: "chap:11-inequalities-and-analysis-helpers",
  tabLabel: "11",
  sections: [
    section({"title": "Overview", "label": "sec:11-inequalities-and-analysis-helpers-overview", "blocks": ["11-inequalities-and-analysis-helpers-overview"]}),
    section({"title": "Inequalities for automation", "label": "sec:11-inequalities-and-analysis-helpers-automation", "blocks": ["nar-automation-1", "def-ineq", "nar-automation-2", "ex-linarith", "nar-automation-3", "guide-automation"]}),
    section({"title": "Realizers of filters and topologies", "label": "sec:11-inequalities-and-analysis-helpers-realizers", "blocks": ["nar-realizers-1", "def-filter-realizer", "nar-realizers-2", "thm-realizer-mem", "prf-realizer-mem", "nar-realizers-3", "ex-at-top", "nar-realizers-4", "thm-ctop-open", "prf-ctop-open", "nar-realizers-5", "guide-realizers"]}),
    section({"title": "Modules", "label": "sec:11-inequalities-and-analysis-helpers-modules", "blocks": ["11-inequalities-and-analysis-helpers-modules"]}),
  ],
});
