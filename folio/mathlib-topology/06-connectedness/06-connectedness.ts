import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Connectedness",
  label: "chap:06-connectedness",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-connectedness-overview", "blocks": ["06-connectedness-overview"]}),
    section({"title": "Definitions", "label": "sec:06-connectedness-definitions", "blocks": ["def-connected-space"]}),
    section({"title": "Modules", "label": "sec:06-connectedness-modules", "blocks": ["06-connectedness-modules"]}),
  ],
});
