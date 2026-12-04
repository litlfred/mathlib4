import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Duality",
  label: "chap:02-duality",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-duality-overview", "blocks": ["02-duality-overview"]}),
    section({"title": "Dual spaces and perfect pairings", "label": "sec:02-duality-dual", "blocks": ["nar-dual-1", "thm-double-dual", "prf-double-dual", "nar-dual-2", "ex-dual-basis", "nar-dual-3", "ex-infinite-dual", "nar-dual-4", "thm-annihilator-dim", "prf-annihilator-dim", "nar-dual-5", "thm-row-column-rank", "prf-row-column-rank", "nar-dual-6", "guide-dual"]}),
    section({"title": "Modules", "label": "sec:02-duality-modules", "blocks": ["02-duality-modules"]}),
  ],
});
