import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Divisors and Dedekind domains",
  label: "chap:11-divisors-and-dedekind-domains",
  tabLabel: "11",
  sections: [
    section({"title": "Overview", "label": "sec:11-divisors-and-dedekind-domains-overview", "blocks": ["11-divisors-and-dedekind-domains-overview"]}),
    section({"title": "Dedekind domains and fractional ideals", "label": "sec:11-divisors-and-dedekind-domains-dedekind", "blocks": ["nar-dedekind-1", "def-dedekind-domain", "nar-dedekind-2", "thm-dedekind-invertible", "prf-dedekind-invertible", "nar-dedekind-3", "thm-ideal-factorisation", "prf-ideal-factorisation", "nar-dedekind-4", "ex-sqrt-minus-five-ideals", "nar-dedekind-5", "guide-dedekind"]}),
    section({"title": "Ramification and inertia", "label": "sec:11-divisors-and-dedekind-domains-ramification", "blocks": ["nar-ramification-1", "thm-sum-ef", "prf-sum-ef", "nar-ramification-2", "ex-gaussian-splitting", "nar-ramification-3", "guide-ramification"]}),
    section({"title": "Modules", "label": "sec:11-divisors-and-dedekind-domains-modules", "blocks": ["11-divisors-and-dedekind-domains-modules"]}),
  ],
});
