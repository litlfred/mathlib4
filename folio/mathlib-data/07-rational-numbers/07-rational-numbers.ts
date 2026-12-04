import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Rational numbers",
  label: "chap:07-rational-numbers",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-rational-numbers-overview", "blocks": ["07-rational-numbers-overview"]}),
    section({"title": "The rational numbers", "label": "sec:07-rational-numbers-rationals", "blocks": ["nar-rationals-1", "def-rat", "nar-rationals-2", "thm-num-div-den", "prf-num-div-den", "nar-rationals-3", "ex-six-fourths", "nar-rationals-4", "thm-rat-denumerable", "prf-rat-denumerable", "nar-rationals-5", "thm-cast-injective", "prf-cast-injective", "nar-rationals-6", "thm-rat-square", "prf-rat-square", "nar-rationals-7", "ex-sqrt-two", "nar-rationals-8", "guide-rationals"]}),
    section({"title": "Nonnegative and dyadic rationals", "label": "sec:07-rational-numbers-nonnegative", "blocks": ["nar-nonnegative-1", "guide-nonnegative"]}),
    section({"title": "Modules", "label": "sec:07-rational-numbers-modules", "blocks": ["07-rational-numbers-modules"]}),
  ],
});
