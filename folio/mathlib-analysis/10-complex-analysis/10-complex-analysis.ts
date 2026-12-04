import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Complex analysis",
  label: "chap:10-complex-analysis",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-complex-analysis-overview", "blocks": ["10-complex-analysis-overview"]}),
    section({"title": "Key results", "label": "sec:10-complex-analysis-key-results", "blocks": ["thm-cauchy-integral", "thm-liouville", "prf-liouville", "thm-fta", "prf-fta"]}),
    section({"title": "Examples", "label": "sec:10-complex-analysis-examples", "blocks": ["ex-circle-integral", "ex-sine-unbounded"]}),
    section({"title": "Modules", "label": "sec:10-complex-analysis-modules", "blocks": ["10-complex-analysis-modules"]}),
  ],
});
