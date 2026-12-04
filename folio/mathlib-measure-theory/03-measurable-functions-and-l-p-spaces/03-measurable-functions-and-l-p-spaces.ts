import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Measurable functions and L^p spaces",
  label: "chap:03-measurable-functions-and-l-p-spaces",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-measurable-functions-and-l-p-spaces-overview", "blocks": ["03-measurable-functions-and-l-p-spaces-overview"]}),
    section({"title": "Measurable functions and modes of convergence", "label": "sec:03-measurable-functions-and-l-p-spaces-measurable-functions", "blocks": ["nar-measurable-functions-1", "thm-egorov", "prf-egorov", "nar-measurable-functions-2", "guide-measurable-functions"]}),
    section({"title": "The $L^p$ spaces", "label": "sec:03-measurable-functions-and-l-p-spaces-lp-spaces", "blocks": ["nar-lp-spaces-1", "thm-holder", "prf-holder", "nar-lp-spaces-2", "thm-lp-complete", "prf-lp-complete", "nar-lp-spaces-3", "ex-lp-not-nested", "nar-lp-spaces-4", "guide-lp-spaces"]}),
    section({"title": "Conditional expectation", "label": "sec:03-measurable-functions-and-l-p-spaces-conditional-expectation", "blocks": ["guide-conditional-expectation"]}),
    section({"title": "Modules", "label": "sec:03-measurable-functions-and-l-p-spaces-modules", "blocks": ["03-measurable-functions-and-l-p-spaces-modules"]}),
  ],
});
