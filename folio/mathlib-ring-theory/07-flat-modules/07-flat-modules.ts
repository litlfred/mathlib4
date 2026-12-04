import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Flat modules",
  label: "chap:07-flat-modules",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-flat-modules-overview", "blocks": ["07-flat-modules-overview"]}),
    section({"title": "Flat modules", "label": "sec:07-flat-modules-flatness", "blocks": ["nar-flatness-1", "thm-flat-ideal-criterion", "prf-flat-ideal-criterion", "nar-flatness-2", "ex-not-flat", "nar-flatness-3", "thm-localization-flat", "prf-localization-flat", "nar-flatness-4", "guide-flatness"]}),
    section({"title": "Faithful flatness", "label": "sec:07-flat-modules-faithful", "blocks": ["nar-faithful-1", "guide-faithful"]}),
    section({"title": "Modules", "label": "sec:07-flat-modules-modules", "blocks": ["07-flat-modules-modules"]}),
  ],
});
