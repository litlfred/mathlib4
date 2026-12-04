import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "p-adic numbers",
  label: "chap:06-p-adic-numbers",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-p-adic-numbers-overview", "blocks": ["06-p-adic-numbers-overview"]}),
    section({"title": "p-adic valuations, numbers and integers", "label": "sec:06-p-adic-numbers-construction", "blocks": ["nar-construction-1", "thm-ostrowski", "prf-ostrowski", "nar-construction-2", "def-padic", "nar-construction-3", "thm-padic-dense", "prf-padic-dense", "nar-construction-4", "thm-padic-ideals", "prf-padic-ideals", "nar-construction-5", "ex-minus-one", "nar-construction-6", "thm-hensel", "prf-hensel", "nar-construction-7", "ex-sqrt-seven", "nar-construction-8", "guide-construction"]}),
    section({"title": "p-adic analysis", "label": "sec:06-p-adic-numbers-analysis", "blocks": ["nar-analysis-1", "guide-analysis"]}),
    section({"title": "Modules", "label": "sec:06-p-adic-numbers-modules", "blocks": ["06-p-adic-numbers-modules"]}),
  ],
});
