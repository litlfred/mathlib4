import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Algebras",
  label: "chap:07-algebras",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-algebras-overview", "blocks": ["07-algebras-overview"]}),
    section({"title": "Definitions", "label": "sec:07-algebras-definitions", "blocks": ["def-algebra"]}),
    section({"title": "Key results", "label": "sec:07-algebras-key-results", "blocks": ["thm-algebra-commutes", "lem-algebra-map-smul-one"]}),
    section({"title": "Examples", "label": "sec:07-algebras-examples", "blocks": ["ex-complex-real"]}),
    section({"title": "Modules", "label": "sec:07-algebras-modules", "blocks": ["07-algebras-modules"]}),
  ],
});
