import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Differential calculus",
  label: "chap:06-differential-calculus",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-differential-calculus-overview", "blocks": ["06-differential-calculus-overview"]}),
    section({"title": "The Fréchet derivative", "label": "sec:06-differential-calculus-fderiv", "blocks": ["nar-fderiv-1", "def-fderiv", "nar-fderiv-2", "thm-chain-rule", "nar-fderiv-3", "guide-fderiv"]}),
    section({"title": "Mean value theorems and their consequences", "label": "sec:06-differential-calculus-meanvalue", "blocks": ["nar-meanvalue-1", "thm-mvt", "prf-mvt", "nar-meanvalue-2", "ex-mvt-cube", "nar-meanvalue-3", "guide-meanvalue"]}),
    section({"title": "Higher derivatives and smoothness", "label": "sec:06-differential-calculus-contdiff", "blocks": ["nar-contdiff-1", "thm-taylor-lagrange", "nar-contdiff-2", "ex-taylor-e", "nar-contdiff-3", "guide-contdiff"]}),
    section({"title": "Inverse and implicit functions", "label": "sec:06-differential-calculus-inverse", "blocks": ["nar-inverse-1", "thm-inverse-function", "nar-inverse-2", "guide-inverse"]}),
    section({"title": "Modules", "label": "sec:06-differential-calculus-modules", "blocks": ["06-differential-calculus-modules"]}),
  ],
});
