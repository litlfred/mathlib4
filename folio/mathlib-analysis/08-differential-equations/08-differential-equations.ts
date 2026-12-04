import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Differential equations",
  label: "chap:08-differential-equations",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-differential-equations-overview", "blocks": ["08-differential-equations-overview"]}),
    section({"title": "Key results", "label": "sec:08-differential-equations-key-results", "blocks": ["thm-picard-lindelof", "thm-ode-unique", "prf-ode-unique"]}),
    section({"title": "Examples", "label": "sec:08-differential-equations-examples", "blocks": ["ex-non-unique"]}),
    section({"title": "Modules", "label": "sec:08-differential-equations-modules", "blocks": ["08-differential-equations-modules"]}),
  ],
});
