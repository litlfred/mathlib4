import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Complex analysis",
  label: "chap:10-complex-analysis",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-complex-analysis-overview", "blocks": ["10-complex-analysis-overview"]}),
    section({"title": "The complex plane as a normed field", "label": "sec:10-complex-analysis-basics", "blocks": ["guide-basics"]}),
    section({"title": "Cauchy's integral formula and its consequences", "label": "sec:10-complex-analysis-cauchy", "blocks": ["nar-cauchy-1", "thm-cauchy-integral", "nar-cauchy-2", "ex-circle-integral", "nar-cauchy-3", "thm-liouville", "prf-liouville", "nar-cauchy-4", "ex-sine-unbounded", "nar-cauchy-5", "thm-fta", "prf-fta", "nar-cauchy-6", "guide-cauchy"]}),
    section({"title": "The upper half-plane", "label": "sec:10-complex-analysis-uhp", "blocks": ["guide-uhp"]}),
    section({"title": "Value distribution", "label": "sec:10-complex-analysis-nevanlinna", "blocks": ["guide-nevanlinna"]}),
    section({"title": "Modules", "label": "sec:10-complex-analysis-modules", "blocks": ["10-complex-analysis-modules"]}),
  ],
});
