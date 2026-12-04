import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Spaces of continuous maps",
  label: "chap:10-spaces-of-continuous-maps",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-spaces-of-continuous-maps-overview", "blocks": ["10-spaces-of-continuous-maps-overview"]}),
    section({"title": "Continuous maps and the compact-open topology", "label": "sec:10-spaces-of-continuous-maps-cmaps", "blocks": ["guide-cmaps"]}),
    section({"title": "Uniform approximation and compactness", "label": "sec:10-spaces-of-continuous-maps-approximation", "blocks": ["nar-approximation-1", "thm-weierstrass", "prf-weierstrass", "nar-approximation-2", "ex-bernstein", "nar-approximation-3", "thm-stone-weierstrass", "nar-approximation-4", "ex-trig-stone", "nar-approximation-5", "thm-arzela-ascoli", "nar-approximation-6", "guide-approximation"]}),
    section({"title": "Convenient categories of spaces", "label": "sec:10-spaces-of-continuous-maps-convenient", "blocks": ["guide-convenient"]}),
    section({"title": "Modules", "label": "sec:10-spaces-of-continuous-maps-modules", "blocks": ["10-spaces-of-continuous-maps-modules"]}),
  ],
});
