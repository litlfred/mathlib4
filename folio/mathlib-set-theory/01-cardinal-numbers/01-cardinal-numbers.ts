import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Cardinal numbers",
  label: "chap:01-cardinal-numbers",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-cardinal-numbers-overview", "blocks": ["01-cardinal-numbers-overview"]}),
    section({"title": "Cardinals and their order", "label": "sec:01-cardinal-numbers-cardinals", "blocks": ["nar-cardinals-1", "def-cardinal", "nar-cardinals-2", "thm-schroeder-bernstein", "prf-schroeder-bernstein", "nar-cardinals-3", "thm-cantor", "prf-cantor", "nar-cardinals-4", "guide-cardinals"]}),
    section({"title": "Infinite arithmetic and the alephs", "label": "sec:01-cardinal-numbers-arithmetic", "blocks": ["nar-arithmetic-1", "thm-mul-eq-self", "prf-mul-eq-self", "nar-arithmetic-2", "ex-hilbert-hotel", "nar-arithmetic-3", "thm-continuum", "prf-continuum", "nar-arithmetic-4", "guide-arithmetic"]}),
    section({"title": "Cofinality, regularity and König's theorem", "label": "sec:01-cardinal-numbers-cofinality", "blocks": ["nar-cofinality-1", "thm-konig", "prf-konig", "nar-cofinality-2", "thm-power-cof", "nar-cofinality-3", "ex-aleph-omega", "nar-cofinality-4", "thm-regular-succ", "prf-regular-succ", "nar-cofinality-5", "guide-cofinality"]}),
    section({"title": "Modules", "label": "sec:01-cardinal-numbers-modules", "blocks": ["01-cardinal-numbers-modules"]}),
  ],
});
