import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Elementary and special functions",
  label: "chap:09-elementary-and-special-functions",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-elementary-and-special-functions-overview", "blocks": ["09-elementary-and-special-functions-overview"]}),
    section({"title": "Exponential and logarithm", "label": "sec:09-elementary-and-special-functions-explog", "blocks": ["guide-explog"]}),
    section({"title": "Real and complex powers", "label": "sec:09-elementary-and-special-functions-pow", "blocks": ["guide-pow"]}),
    section({"title": "Trigonometric and hyperbolic functions", "label": "sec:09-elementary-and-special-functions-trig", "blocks": ["nar-trig-1", "thm-pi-gt-three", "nar-trig-2", "thm-pi-irrational", "nar-trig-3", "thm-wallis", "nar-trig-4", "guide-trig"]}),
    section({"title": "The complex logarithm, argument and circle", "label": "sec:09-elementary-and-special-functions-complex", "blocks": ["guide-complex"]}),
    section({"title": "The Gamma function and its relatives", "label": "sec:09-elementary-and-special-functions-gamma", "blocks": ["nar-gamma-1", "thm-gamma-factorial", "nar-gamma-2", "rem-gamma-history", "nar-gamma-3", "thm-stirling", "prf-stirling", "nar-gamma-4", "ex-stirling-ten", "nar-gamma-5", "guide-gamma"]}),
    section({"title": "Integrals of elementary functions", "label": "sec:09-elementary-and-special-functions-integrals", "blocks": ["guide-integrals"]}),
    section({"title": "Special functions of operators", "label": "sec:09-elementary-and-special-functions-cfcfun", "blocks": ["guide-cfcfun"]}),
    section({"title": "Modules", "label": "sec:09-elementary-and-special-functions-modules", "blocks": ["09-elementary-and-special-functions-modules"]}),
  ],
});
