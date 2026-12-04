import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Martingales",
  label: "chap:05-martingales",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-martingales-overview", "blocks": ["05-martingales-overview"]}),
    section({"title": "Martingales, stopping and convergence", "label": "sec:05-martingales-martingales", "blocks": ["nar-martingales-1", "def-martingale", "nar-martingales-2", "thm-optional-stopping", "prf-optional-stopping", "nar-martingales-3", "ex-gamblers-ruin", "nar-martingales-4", "ex-doubling", "nar-martingales-5", "thm-doob-maximal", "prf-doob-maximal", "nar-martingales-6", "thm-martingale-convergence", "prf-martingale-convergence", "nar-martingales-7", "thm-levy-upward", "nar-martingales-8", "guide-martingales"]}),
    section({"title": "Modules", "label": "sec:05-martingales-modules", "blocks": ["05-martingales-modules"]}),
  ],
});
