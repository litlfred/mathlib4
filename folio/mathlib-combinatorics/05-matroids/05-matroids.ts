import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Matroids",
  label: "chap:05-matroids",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-matroids-overview", "blocks": ["05-matroids-overview"]}),
    section({"title": "Definitions", "label": "sec:05-matroids-definitions", "blocks": ["def-matroid"]}),
    section({"title": "Modules", "label": "sec:05-matroids-modules", "blocks": ["05-matroids-modules"]}),
  ],
});
