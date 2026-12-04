import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Derivations and differentials",
  label: "chap:14-derivations-and-differentials",
  tabLabel: "14",
  sections: [
    section({"title": "Overview", "label": "sec:14-derivations-and-differentials-overview", "blocks": ["14-derivations-and-differentials-overview"]}),
    section({"title": "Derivations and Kähler differentials", "label": "sec:14-derivations-and-differentials-differentials", "blocks": ["nar-differentials-1", "thm-kaehler-universal", "prf-kaehler-universal", "nar-differentials-2", "ex-polynomial-differentials", "nar-differentials-3", "guide-differentials"]}),
    section({"title": "Modules", "label": "sec:14-derivations-and-differentials-modules", "blocks": ["14-derivations-and-differentials-modules"]}),
  ],
});
