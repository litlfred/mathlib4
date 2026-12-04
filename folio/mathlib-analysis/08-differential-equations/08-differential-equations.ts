import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Differential equations",
  label: "chap:08-differential-equations",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-differential-equations-overview", "blocks": ["08-differential-equations-overview"]}),
    section({"title": "Existence, uniqueness and Gronwall", "label": "sec:08-differential-equations-ode", "blocks": ["nar-ode-1", "thm-picard-lindelof", "nar-ode-2", "thm-ode-unique", "prf-ode-unique", "nar-ode-3", "ex-non-unique", "nar-ode-4", "guide-ode"]}),
    section({"title": "Modules", "label": "sec:08-differential-equations-modules", "blocks": ["08-differential-equations-modules"]}),
  ],
});
