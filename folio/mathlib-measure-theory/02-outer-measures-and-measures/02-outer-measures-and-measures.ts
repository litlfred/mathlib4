import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Outer measures and measures",
  label: "chap:02-outer-measures-and-measures",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-outer-measures-and-measures-overview", "blocks": ["02-outer-measures-and-measures-overview"]}),
    section({"title": "Outer measures, measures and their operations", "label": "sec:02-outer-measures-and-measures-measures", "blocks": ["nar-measures-1", "def-measure", "nar-measures-2", "thm-caratheodory", "prf-caratheodory", "nar-measures-3", "thm-countable-additivity", "nar-measures-4", "thm-borel-cantelli", "prf-borel-cantelli", "nar-measures-5", "guide-measures"]}),
    section({"title": "Lebesgue, Hausdorff and Haar measures", "label": "sec:02-outer-measures-and-measures-concrete", "blocks": ["nar-concrete-1", "thm-lebesgue-interval", "nar-concrete-2", "ex-cantor-null", "nar-concrete-3", "guide-concrete"]}),
    section({"title": "Densities and the decomposition of measures", "label": "sec:02-outer-measures-and-measures-decompositions", "blocks": ["nar-decompositions-1", "thm-radon-nikodym", "prf-radon-nikodym", "nar-decompositions-2", "ex-counting-density", "nar-decompositions-3", "guide-decompositions"]}),
    section({"title": "Covering theorems and differentiation", "label": "sec:02-outer-measures-and-measures-differentiation", "blocks": ["nar-differentiation-1", "thm-lebesgue-differentiation", "nar-differentiation-2", "guide-differentiation"]}),
    section({"title": "Finite measures and weak convergence", "label": "sec:02-outer-measures-and-measures-weak-convergence", "blocks": ["nar-weak-convergence-1", "thm-portmanteau", "nar-weak-convergence-2", "guide-weak-convergence"]}),
    section({"title": "Modules", "label": "sec:02-outer-measures-and-measures-modules", "blocks": ["02-outer-measures-and-measures-modules"]}),
  ],
});
