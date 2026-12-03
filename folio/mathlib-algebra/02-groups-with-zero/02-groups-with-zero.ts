import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Groups with zero",
  label: "chap:02-groups-with-zero",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-groups-with-zero-overview", "blocks": ["02-groups-with-zero-overview"]}),
    section({"title": "Definitions", "label": "sec:02-groups-with-zero-definitions", "blocks": ["def-group-with-zero"]}),
    section({"title": "Modules", "label": "sec:02-groups-with-zero-modules", "blocks": ["02-groups-with-zero-modules"]}),
  ],
});
