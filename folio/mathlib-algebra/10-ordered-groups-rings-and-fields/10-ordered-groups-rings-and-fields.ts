import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Ordered groups, rings and fields",
  label: "chap:10-ordered-groups-rings-and-fields",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-ordered-groups-rings-and-fields-overview", "blocks": ["10-ordered-groups-rings-and-fields-overview"]}),
    section({"title": "Ordered monoids and groups", "label": "sec:10-ordered-groups-rings-and-fields-monoid", "blocks": ["guide-monoid"]}),
    section({"title": "Ordered rings and fields", "label": "sec:10-ordered-groups-rings-and-fields-ring", "blocks": ["nar-ring-1", "lem-two-mul-le-add-sq", "nar-ring-2", "thm-cauchy-schwarz", "nar-ring-3", "ex-cs-vectors", "nar-ring-4", "rem-cauchy", "nar-ring-5", "guide-ring"]}),
    section({"title": "Archimedean structure, floor and rounding", "label": "sec:10-ordered-groups-rings-and-fields-arch", "blocks": ["guide-arch"]}),
    section({"title": "Ordered modules", "label": "sec:10-ordered-groups-rings-and-fields-module", "blocks": ["guide-module"]}),
    section({"title": "Ordered sums, intervals and antidiagonals", "label": "sec:10-ordered-groups-rings-and-fields-sums", "blocks": ["guide-sums"]}),
    section({"title": "Modules", "label": "sec:10-ordered-groups-rings-and-fields-modules", "blocks": ["10-ordered-groups-rings-and-fields-modules"]}),
  ],
});
