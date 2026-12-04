import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Theories of particular structures",
  label: "chap:04-theories-of-particular-structures",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-theories-of-particular-structures-overview", "blocks": ["04-theories-of-particular-structures-overview"]}),
    section({"title": "Orders and graphs", "label": "sec:04-theories-of-particular-structures-orders-graphs", "blocks": ["nar-orders-graphs-1", "thm-dlo-categorical", "prf-dlo-categorical", "nar-orders-graphs-2", "ex-reals-rationals", "nar-orders-graphs-3", "guide-orders-graphs"]}),
    section({"title": "Rings and fields", "label": "sec:04-theories-of-particular-structures-algebra", "blocks": ["nar-algebra-1", "thm-acf-categorical", "prf-acf-categorical", "nar-algebra-2", "thm-lefschetz", "prf-lefschetz", "nar-algebra-3", "thm-ax-grothendieck", "prf-ax-grothendieck", "nar-algebra-4", "guide-algebra"]}),
    section({"title": "Presburger arithmetic", "label": "sec:04-theories-of-particular-structures-presburger", "blocks": ["nar-presburger-1", "thm-presburger-semilinear", "prf-presburger-semilinear", "nar-presburger-2", "ex-even-presburger", "nar-presburger-3", "thm-mul-not-definable", "prf-mul-not-definable", "nar-presburger-4", "guide-presburger"]}),
    section({"title": "Modules", "label": "sec:04-theories-of-particular-structures-modules", "blocks": ["04-theories-of-particular-structures-modules"]}),
  ],
});
