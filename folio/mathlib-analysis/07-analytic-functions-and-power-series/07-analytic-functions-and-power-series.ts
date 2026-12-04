import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Analytic functions and power series",
  label: "chap:07-analytic-functions-and-power-series",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-analytic-functions-and-power-series-overview", "blocks": ["07-analytic-functions-and-power-series-overview"]}),
    section({"title": "Definitions", "label": "sec:07-analytic-functions-and-power-series-definitions", "blocks": ["def-analytic-at"]}),
    section({"title": "Key results", "label": "sec:07-analytic-functions-and-power-series-key-results", "blocks": ["thm-identity"]}),
    section({"title": "Examples", "label": "sec:07-analytic-functions-and-power-series-examples", "blocks": ["ex-smooth-not-analytic"]}),
    section({"title": "Modules", "label": "sec:07-analytic-functions-and-power-series-modules", "blocks": ["07-analytic-functions-and-power-series-modules"]}),
  ],
});
