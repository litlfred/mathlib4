import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Coxeter groups",
  label: "chap:09-coxeter-groups",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-coxeter-groups-overview", "blocks": ["09-coxeter-groups-overview"]}),
    section({"title": "Coxeter systems", "label": "sec:09-coxeter-groups-coxeter", "blocks": ["nar-coxeter-1", "thm-length-parity", "nar-coxeter-2", "ex-sn-coxeter", "nar-coxeter-3", "thm-reflection-odd", "nar-coxeter-4", "thm-descent-exists", "nar-coxeter-5", "ex-infinite-dihedral", "nar-coxeter-6", "guide-coxeter"]}),
    section({"title": "Modules", "label": "sec:09-coxeter-groups-modules", "blocks": ["09-coxeter-groups-modules"]}),
  ],
});
