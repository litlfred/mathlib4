import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Measurable spaces and set systems",
  label: "chap:01-measurable-spaces-and-set-systems",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-measurable-spaces-and-set-systems-overview", "blocks": ["01-measurable-spaces-and-set-systems-overview"]}),
    section({"title": "Measurable spaces and measurable maps", "label": "sec:01-measurable-spaces-and-set-systems-sigma-algebras", "blocks": ["nar-sigma-algebras-1", "def-measurable-space", "nar-sigma-algebras-2", "guide-sigma-algebras"]}),
    section({"title": "Generating $\\sigma$-algebras", "label": "sec:01-measurable-spaces-and-set-systems-generators", "blocks": ["nar-generators-1", "thm-pi-lambda", "prf-pi-lambda", "nar-generators-2", "ex-borel-intervals", "nar-generators-3", "guide-generators"]}),
    section({"title": "Modules", "label": "sec:01-measurable-spaces-and-set-systems-modules", "blocks": ["01-measurable-spaces-and-set-systems-modules"]}),
  ],
});
