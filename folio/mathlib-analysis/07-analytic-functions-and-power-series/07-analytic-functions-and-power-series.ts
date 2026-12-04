import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Analytic functions and power series",
  label: "chap:07-analytic-functions-and-power-series",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-analytic-functions-and-power-series-overview", "blocks": ["07-analytic-functions-and-power-series-overview"]}),
    section({"title": "Power series and analytic functions", "label": "sec:07-analytic-functions-and-power-series-series", "blocks": ["nar-series-1", "def-analytic-at", "nar-series-2", "thm-identity", "nar-series-3", "ex-smooth-not-analytic", "nar-series-4", "guide-series"]}),
    section({"title": "Meromorphic functions and divisors", "label": "sec:07-analytic-functions-and-power-series-meromorphic", "blocks": ["guide-meromorphic"]}),
    section({"title": "Polynomials as functions", "label": "sec:07-analytic-functions-and-power-series-polynomials", "blocks": ["guide-polynomials"]}),
    section({"title": "Modules", "label": "sec:07-analytic-functions-and-power-series-modules", "blocks": ["07-analytic-functions-and-power-series-modules"]}),
  ],
});
