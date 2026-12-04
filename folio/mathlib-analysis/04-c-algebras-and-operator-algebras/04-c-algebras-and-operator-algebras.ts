import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "C*-algebras and operator algebras",
  label: "chap:04-c-algebras-and-operator-algebras",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-c-algebras-and-operator-algebras-overview", "blocks": ["04-c-algebras-and-operator-algebras-overview"]}),
    section({"title": "Key results", "label": "sec:04-c-algebras-and-operator-algebras-key-results", "blocks": ["thm-cstar-identity", "thm-gelfand"]}),
    section({"title": "Examples", "label": "sec:04-c-algebras-and-operator-algebras-examples", "blocks": ["ex-matrices-cstar"]}),
    section({"title": "Modules", "label": "sec:04-c-algebras-and-operator-algebras-modules", "blocks": ["04-c-algebras-and-operator-algebras-modules"]}),
  ],
});
