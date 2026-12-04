import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Connectedness",
  label: "chap:06-connectedness",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-connectedness-overview", "blocks": ["06-connectedness-overview"]}),
    section({"title": "Connected sets and components", "label": "sec:06-connectedness-connected", "blocks": ["nar-connected-1", "def-connected-space", "nar-connected-2", "thm-connected-image", "nar-connected-3", "thm-interval-connected", "prf-interval-connected", "nar-connected-4", "thm-ivt", "prf-ivt", "nar-connected-5", "ex-quintic", "nar-connected-6", "guide-connected"]}),
    section({"title": "Path-connectedness", "label": "sec:06-connectedness-paths", "blocks": ["nar-paths-1", "ex-topologist-sine", "nar-paths-2", "guide-paths"]}),
    section({"title": "Modules", "label": "sec:06-connectedness-modules", "blocks": ["06-connectedness-modules"]}),
  ],
});
