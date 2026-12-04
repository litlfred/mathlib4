import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Complex numbers",
  label: "chap:09-complex-numbers",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-complex-numbers-overview", "blocks": ["09-complex-numbers-overview"]}),
    section({"title": "The complex numbers", "label": "sec:09-complex-numbers-complex", "blocks": ["nar-complex-1", "def-complex", "nar-complex-2", "thm-complex-equiv-prod", "prf-complex-equiv-prod", "nar-complex-3", "thm-i-squared", "prf-i-squared", "nar-complex-4", "thm-mul-conj", "prf-mul-conj", "nar-complex-5", "ex-inverse", "nar-complex-6", "thm-norm-sq-mul", "prf-norm-sq-mul", "nar-complex-7", "ex-two-squares", "nar-complex-8", "thm-fta", "prf-fta", "nar-complex-9", "guide-complex"]}),
    section({"title": "Modules", "label": "sec:09-complex-numbers-modules", "blocks": ["09-complex-numbers-modules"]}),
  ],
});
