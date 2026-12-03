import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Asymptotic comparison",
  label: "chap:05-asymptotic-comparison",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-asymptotic-comparison-overview", "blocks": ["05-asymptotic-comparison-overview"]}),
    section({"title": "Definitions", "label": "sec:05-asymptotic-comparison-definitions", "blocks": ["def-is-big-o"]}),
    section({"title": "Modules", "label": "sec:05-asymptotic-comparison-modules", "blocks": ["05-asymptotic-comparison-modules"]}),
  ],
});
