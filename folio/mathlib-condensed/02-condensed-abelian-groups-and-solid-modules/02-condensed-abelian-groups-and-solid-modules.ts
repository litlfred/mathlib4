import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Condensed abelian groups and solid modules",
  label: "chap:02-condensed-abelian-groups-and-solid-modules",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-condensed-abelian-groups-and-solid-modules-overview", "blocks": ["02-condensed-abelian-groups-and-solid-modules-overview"]}),
    section({"title": "Condensed modules", "label": "sec:02-condensed-abelian-groups-and-solid-modules-condensed-modules", "blocks": ["nar-condensed-modules-1", "thm-free-forget", "prf-free-forget", "nar-condensed-modules-2", "ex-real-quotient", "nar-condensed-modules-3", "guide-condensed-modules"]}),
    section({"title": "Solid modules", "label": "sec:02-condensed-abelian-groups-and-solid-modules-solid", "blocks": ["nar-solid-1", "ex-solid", "nar-solid-2", "guide-solid"]}),
    section({"title": "Modules", "label": "sec:02-condensed-abelian-groups-and-solid-modules-modules", "blocks": ["02-condensed-abelian-groups-and-solid-modules-modules"]}),
  ],
});
