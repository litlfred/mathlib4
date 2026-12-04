import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Asymptotic comparison",
  label: "chap:05-asymptotic-comparison",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-asymptotic-comparison-overview", "blocks": ["05-asymptotic-comparison-overview"]}),
    section({"title": "Landau notation", "label": "sec:05-asymptotic-comparison-landau", "blocks": ["nar-landau-1", "def-is-big-o", "nar-landau-2", "thm-big-o-iff", "nar-landau-3", "ex-polynomial-exponential", "nar-landau-4", "guide-landau"]}),
    section({"title": "Specific limits and series", "label": "sec:05-asymptotic-comparison-limits", "blocks": ["guide-limits"]}),
    section({"title": "Modules", "label": "sec:05-asymptotic-comparison-modules", "blocks": ["05-asymptotic-comparison-modules"]}),
  ],
});
