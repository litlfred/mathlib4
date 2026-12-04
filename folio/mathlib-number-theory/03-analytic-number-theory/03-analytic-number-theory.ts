import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Analytic number theory",
  label: "chap:03-analytic-number-theory",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-analytic-number-theory-overview", "blocks": ["03-analytic-number-theory-overview"]}),
    section({"title": "Arithmetic functions and elementary estimates", "label": "sec:03-analytic-number-theory-arithmetic-functions", "blocks": ["nar-arithmetic-functions-1", "thm-moebius-inversion", "prf-moebius-inversion", "nar-arithmetic-functions-2", "ex-totient", "nar-arithmetic-functions-3", "thm-prime-reciprocals", "prf-prime-reciprocals", "nar-arithmetic-functions-4", "guide-arithmetic-functions"]}),
    section({"title": "L-series, the zeta function and primes in progressions", "label": "sec:03-analytic-number-theory-l-series", "blocks": ["nar-l-series-1", "thm-euler-product", "prf-euler-product", "nar-l-series-2", "thm-zeta-two", "prf-zeta-two", "nar-l-series-3", "thm-zeta-nonvanishing", "prf-zeta-nonvanishing", "nar-l-series-4", "thm-dirichlet-primes", "prf-dirichlet-primes", "nar-l-series-5", "ex-two-progressions", "nar-l-series-6", "guide-l-series"]}),
    section({"title": "Modules", "label": "sec:03-analytic-number-theory-modules", "blocks": ["03-analytic-number-theory-modules"]}),
  ],
});
