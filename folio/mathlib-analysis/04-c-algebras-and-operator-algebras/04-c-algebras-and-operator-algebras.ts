import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "C*-algebras and operator algebras",
  label: "chap:04-c-algebras-and-operator-algebras",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-c-algebras-and-operator-algebras-overview", "blocks": ["04-c-algebras-and-operator-algebras-overview"]}),
    section({"title": "C*-algebras", "label": "sec:04-c-algebras-and-operator-algebras-cstar", "blocks": ["nar-cstar-1", "thm-cstar-identity", "nar-cstar-2", "ex-matrices-cstar", "nar-cstar-3", "guide-cstar"]}),
    section({"title": "Gelfand duality and states", "label": "sec:04-c-algebras-and-operator-algebras-gelfand", "blocks": ["nar-gelfand-1", "thm-gelfand", "nar-gelfand-2", "guide-gelfand"]}),
    section({"title": "The continuous functional calculus", "label": "sec:04-c-algebras-and-operator-algebras-cfc", "blocks": ["guide-cfc"]}),
    section({"title": "Modules", "label": "sec:04-c-algebras-and-operator-algebras-modules", "blocks": ["04-c-algebras-and-operator-algebras-modules"]}),
  ],
});
