import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Matrices",
  label: "chap:10-matrices",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-matrices-overview", "blocks": ["10-matrices-overview"]}),
    section({"title": "Definitions", "label": "sec:10-matrices-definitions", "blocks": ["def-matrix"]}),
    section({"title": "Modules", "label": "sec:10-matrices-modules", "blocks": ["10-matrices-modules"]}),
  ],
});
