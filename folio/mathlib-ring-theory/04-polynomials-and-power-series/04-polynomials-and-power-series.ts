import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Polynomials and power series",
  label: "chap:04-polynomials-and-power-series",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-polynomials-and-power-series-overview", "blocks": ["04-polynomials-and-power-series-overview"]}),
    section({"title": "Polynomials in one variable", "label": "sec:04-polynomials-and-power-series-polynomials", "blocks": ["nar-polynomials-1", "thm-hilbert-basis", "prf-hilbert-basis", "nar-polynomials-2", "thm-gauss-ufd", "prf-gauss-ufd", "nar-polynomials-3", "thm-eisenstein", "prf-eisenstein", "nar-polynomials-4", "ex-eisenstein", "nar-polynomials-5", "thm-cyclotomic-irreducible", "prf-cyclotomic-irreducible", "nar-polynomials-6", "guide-polynomials"]}),
    section({"title": "Polynomials in several variables", "label": "sec:04-polynomials-and-power-series-multivariate", "blocks": ["nar-multivariate-1", "thm-symmetric-polynomials", "prf-symmetric-polynomials", "nar-multivariate-2", "ex-newton", "nar-multivariate-3", "guide-multivariate"]}),
    section({"title": "Power series", "label": "sec:04-polynomials-and-power-series-power-series", "blocks": ["nar-power-series-1", "thm-power-series-units", "prf-power-series-units", "nar-power-series-2", "ex-geometric-series", "nar-power-series-3", "guide-power-series"]}),
    section({"title": "Witt vectors", "label": "sec:04-polynomials-and-power-series-witt", "blocks": ["nar-witt-1", "guide-witt"]}),
    section({"title": "Modules", "label": "sec:04-polynomials-and-power-series-modules", "blocks": ["04-polynomials-and-power-series-modules"]}),
  ],
});
