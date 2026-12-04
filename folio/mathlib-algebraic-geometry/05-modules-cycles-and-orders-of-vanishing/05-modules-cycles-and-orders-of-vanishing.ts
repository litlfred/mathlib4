import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Modules, cycles and orders of vanishing",
  label: "chap:05-modules-cycles-and-orders-of-vanishing",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-modules-cycles-and-orders-of-vanishing-overview", "blocks": ["05-modules-cycles-and-orders-of-vanishing-overview"]}),
    section({"title": "Sheaves of modules", "label": "sec:05-modules-cycles-and-orders-of-vanishing-modules", "blocks": ["nar-modules-1", "def-tilde", "nar-modules-2", "thm-tilde-adjunction", "prf-tilde-adjunction", "nar-modules-3", "thm-tilde-fully-faithful", "prf-tilde-fully-faithful", "nar-modules-4", "ex-tilde-ideal", "nar-modules-5", "guide-modules"]}),
    section({"title": "Cycles and orders of vanishing", "label": "sec:05-modules-cycles-and-orders-of-vanishing-divisors", "blocks": ["nar-divisors-1", "def-order-of-vanishing", "nar-divisors-2", "thm-ord-mul", "prf-ord-mul", "nar-divisors-3", "ex-ord-line", "nar-divisors-4", "guide-divisors"]}),
    section({"title": "Modules", "label": "sec:05-modules-cycles-and-orders-of-vanishing-modules", "blocks": ["05-modules-cycles-and-orders-of-vanishing-modules"]}),
  ],
});
