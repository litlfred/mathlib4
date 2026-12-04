import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Specific groups",
  label: "chap:10-specific-groups",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-specific-groups-overview", "blocks": ["10-specific-groups-overview"]}),
    section({"title": "Cyclic groups", "label": "sec:10-specific-groups-cyclic", "blocks": ["nar-cyclic-1", "thm-prime-simple", "nar-cyclic-2", "guide-cyclic"]}),
    section({"title": "Dihedral, quaternion and Klein groups", "label": "sec:10-specific-groups-families", "blocks": ["nar-families-1", "thm-dihedral-card", "nar-families-2", "ex-quaternion", "nar-families-3", "guide-families"]}),
    section({"title": "Alternating groups", "label": "sec:10-specific-groups-alternating", "blocks": ["nar-alternating-1", "thm-alternating-simple", "nar-alternating-2", "ex-a4-not-simple", "nar-alternating-3", "guide-alternating"]}),
    section({"title": "Modules", "label": "sec:10-specific-groups-modules", "blocks": ["10-specific-groups-modules"]}),
  ],
});
