import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Specific groups",
  label: "chap:10-specific-groups",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-specific-groups-overview", "blocks": ["10-specific-groups-overview"]}),
    section({"title": "Modules", "label": "sec:10-specific-groups-modules", "blocks": ["10-specific-groups-modules"]}),
  ],
});
