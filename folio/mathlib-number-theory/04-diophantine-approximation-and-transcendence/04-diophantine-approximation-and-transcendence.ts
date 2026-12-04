import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Diophantine approximation and transcendence",
  label: "chap:04-diophantine-approximation-and-transcendence",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-diophantine-approximation-and-transcendence-overview", "blocks": ["04-diophantine-approximation-and-transcendence-overview"]}),
    section({"title": "Rational approximation", "label": "sec:04-diophantine-approximation-and-transcendence-approximation", "blocks": ["nar-approximation-1", "thm-dirichlet-approximation", "prf-dirichlet-approximation", "nar-approximation-2", "thm-legendre-convergent", "prf-legendre-convergent", "nar-approximation-3", "ex-sqrt-two-convergents", "nar-approximation-4", "thm-siegel", "prf-siegel", "nar-approximation-5", "guide-approximation"]}),
    section({"title": "Transcendental numbers", "label": "sec:04-diophantine-approximation-and-transcendence-transcendence", "blocks": ["nar-transcendence-1", "thm-liouville", "prf-liouville", "nar-transcendence-2", "ex-liouville-constant", "nar-transcendence-3", "guide-transcendence"]}),
    section({"title": "Heights", "label": "sec:04-diophantine-approximation-and-transcendence-heights", "blocks": ["nar-heights-1", "guide-heights"]}),
    section({"title": "Modules", "label": "sec:04-diophantine-approximation-and-transcendence-modules", "blocks": ["04-diophantine-approximation-and-transcendence-modules"]}),
  ],
});
