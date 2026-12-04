import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Groups with zero",
  label: "chap:02-groups-with-zero",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-groups-with-zero-overview", "blocks": ["02-groups-with-zero-overview"]}),
    section({"title": "Monoids and groups with zero", "label": "sec:02-groups-with-zero-gwz", "blocks": ["nar-gwz-1", "def-group-with-zero", "nar-gwz-2", "lem-mul-inv-cancel0", "nar-gwz-3", "lem-mul-self-eq-zero", "nar-gwz-4", "ex-zmod6", "nar-gwz-5", "guide-gwz"]}),
    section({"title": "Actions of groups with zero", "label": "sec:02-groups-with-zero-action", "blocks": ["guide-action"]}),
    section({"title": "Modules", "label": "sec:02-groups-with-zero-modules", "blocks": ["02-groups-with-zero-modules"]}),
  ],
});
