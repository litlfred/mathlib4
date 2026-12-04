import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Differential calculus",
  label: "chap:06-differential-calculus",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-differential-calculus-overview", "blocks": ["06-differential-calculus-overview"]}),
    section({"title": "Definitions", "label": "sec:06-differential-calculus-definitions", "blocks": ["def-fderiv"]}),
    section({"title": "Key results", "label": "sec:06-differential-calculus-key-results", "blocks": ["thm-chain-rule", "thm-mvt", "prf-mvt", "thm-taylor-lagrange", "thm-inverse-function"]}),
    section({"title": "Examples", "label": "sec:06-differential-calculus-examples", "blocks": ["ex-mvt-cube", "ex-taylor-e"]}),
    section({"title": "Modules", "label": "sec:06-differential-calculus-modules", "blocks": ["06-differential-calculus-modules"]}),
  ],
});
