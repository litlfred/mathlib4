import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Central limit theorems",
  label: "chap:03-central-limit-theorems",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-central-limit-theorems-overview", "blocks": ["03-central-limit-theorems-overview"]}),
    section({"title": "Convergence in distribution and the central limit theorem", "label": "sec:03-central-limit-theorems-clt", "blocks": ["nar-clt-1", "thm-clt", "prf-clt", "nar-clt-2", "ex-de-moivre", "nar-clt-3", "thm-cramer-wold", "prf-cramer-wold", "nar-clt-4", "guide-clt"]}),
    section({"title": "Modules", "label": "sec:03-central-limit-theorems-modules", "blocks": ["03-central-limit-theorems-modules"]}),
  ],
});
