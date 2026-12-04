import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Conditional expectation and kernels",
  label: "chap:04-conditional-expectation-and-kernels",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-conditional-expectation-and-kernels-overview", "blocks": ["04-conditional-expectation-and-kernels-overview"]}),
    section({"title": "Conditional expectation and conditional distributions", "label": "sec:04-conditional-expectation-and-kernels-conditioning", "blocks": ["nar-conditioning-1", "guide-conditioning"]}),
    section({"title": "Markov kernels and their composition", "label": "sec:04-conditional-expectation-and-kernels-kernels", "blocks": ["nar-kernels-1", "def-kernel", "nar-kernels-2", "guide-kernels"]}),
    section({"title": "Disintegration", "label": "sec:04-conditional-expectation-and-kernels-disintegration", "blocks": ["nar-disintegration-1", "thm-disintegration", "prf-disintegration", "nar-disintegration-2", "ex-gaussian-conditional", "nar-disintegration-3", "guide-disintegration"]}),
    section({"title": "Modules", "label": "sec:04-conditional-expectation-and-kernels-modules", "blocks": ["04-conditional-expectation-and-kernels-modules"]}),
  ],
});
