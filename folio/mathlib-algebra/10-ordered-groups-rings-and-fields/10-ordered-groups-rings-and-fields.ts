import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ordered groups, rings and fields",
  label: "chap:10-ordered-groups-rings-and-fields",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-ordered-groups-rings-and-fields-overview", "blocks": ["10-ordered-groups-rings-and-fields-overview"]}),
    section({"title": "Key results", "label": "sec:10-ordered-groups-rings-and-fields-key-results", "blocks": ["lem-two-mul-le-add-sq", "thm-cauchy-schwarz"]}),
    section({"title": "Examples", "label": "sec:10-ordered-groups-rings-and-fields-examples", "blocks": ["ex-cs-vectors", "rem-cauchy"]}),
    section({"title": "Modules", "label": "sec:10-ordered-groups-rings-and-fields-modules", "blocks": ["10-ordered-groups-rings-and-fields-modules"]}),
  ],
});
