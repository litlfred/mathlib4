import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Analysis of algorithms",
  label: "chap:05-analysis-of-algorithms",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-analysis-of-algorithms-overview", "blocks": ["05-analysis-of-algorithms-overview"]}),
    section({"title": "The Akra–Bazzi theorem", "label": "sec:05-analysis-of-algorithms-akra-bazzi", "blocks": ["nar-akra-bazzi-1", "thm-akra-bazzi", "nar-akra-bazzi-2", "ex-mergesort", "nar-akra-bazzi-3", "ex-karatsuba", "nar-akra-bazzi-4", "guide-akra-bazzi"]}),
    section({"title": "Modules", "label": "sec:05-analysis-of-algorithms-modules", "blocks": ["05-analysis-of-algorithms-modules"]}),
  ],
});
