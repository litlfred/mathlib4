import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Separation axioms",
  label: "chap:04-separation-axioms",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-separation-axioms-overview", "blocks": ["04-separation-axioms-overview"]}),
    section({"title": "The separation axioms", "label": "sec:04-separation-axioms-axioms", "blocks": ["nar-axioms-1", "def-hausdorff", "nar-axioms-2", "thm-limits-unique", "prf-limits-unique", "nar-axioms-3", "ex-line-two-origins", "nar-axioms-4", "guide-axioms"]}),
    section({"title": "Continuous functions on normal spaces", "label": "sec:04-separation-axioms-functions", "blocks": ["nar-functions-1", "thm-urysohn", "prf-urysohn", "nar-functions-2", "thm-tietze", "nar-functions-3", "guide-functions"]}),
    section({"title": "Modules", "label": "sec:04-separation-axioms-modules", "blocks": ["04-separation-axioms-modules"]}),
  ],
});
