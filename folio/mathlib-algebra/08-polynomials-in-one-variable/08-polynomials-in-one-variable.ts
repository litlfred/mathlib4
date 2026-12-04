import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Polynomials in one variable",
  label: "chap:08-polynomials-in-one-variable",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-polynomials-in-one-variable-overview", "blocks": ["08-polynomials-in-one-variable-overview"]}),
    section({"title": "Polynomials in one variable", "label": "sec:08-polynomials-in-one-variable-poly", "blocks": ["nar-poly-1", "def-polynomial", "nar-poly-2", "lem-degree-mul", "nar-poly-3", "thm-division-monic", "nar-poly-4", "thm-factor-theorem", "prf-factor-theorem", "nar-poly-5", "ex-factor", "nar-poly-6", "thm-card-roots", "prf-card-roots", "nar-poly-7", "ex-roots-z8", "nar-poly-8", "rem-descartes", "nar-poly-9", "guide-poly"]}),
    section({"title": "Degree and leading coefficients", "label": "sec:08-polynomials-in-one-variable-degree", "blocks": ["guide-degree"]}),
    section({"title": "Evaluation and algebra maps", "label": "sec:08-polynomials-in-one-variable-eval", "blocks": ["guide-eval"]}),
    section({"title": "Division, roots and splitting", "label": "sec:08-polynomials-in-one-variable-roots", "blocks": ["guide-roots"]}),
    section({"title": "Derivatives and Taylor expansion", "label": "sec:08-polynomials-in-one-variable-deriv", "blocks": ["guide-deriv"]}),
    section({"title": "Polynomials and modules", "label": "sec:08-polynomials-in-one-variable-module", "blocks": ["guide-module"]}),
    section({"title": "Modules", "label": "sec:08-polynomials-in-one-variable-modules", "blocks": ["08-polynomials-in-one-variable-modules"]}),
  ],
});
