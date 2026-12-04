import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Polynomials in one variable",
  label: "chap:08-polynomials-in-one-variable",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-polynomials-in-one-variable-overview", "blocks": ["08-polynomials-in-one-variable-overview"]}),
    section({"title": "Definitions", "label": "sec:08-polynomials-in-one-variable-definitions", "blocks": ["def-polynomial"]}),
    section({"title": "Key results", "label": "sec:08-polynomials-in-one-variable-key-results", "blocks": ["lem-degree-mul", "thm-division-monic", "thm-factor-theorem", "prf-factor-theorem", "thm-card-roots", "prf-card-roots"]}),
    section({"title": "Examples", "label": "sec:08-polynomials-in-one-variable-examples", "blocks": ["ex-roots-z8", "ex-factor", "rem-descartes"]}),
    section({"title": "Modules", "label": "sec:08-polynomials-in-one-variable-modules", "blocks": ["08-polynomials-in-one-variable-modules"]}),
  ],
});
