import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Boolean and Heyting algebras",
  label: "chap:09-boolean-and-heyting-algebras",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-boolean-and-heyting-algebras-overview", "blocks": ["09-boolean-and-heyting-algebras-overview"]}),
    section({"title": "Boolean algebras and Birkhoff duality", "label": "sec:09-boolean-and-heyting-algebras-boolean", "blocks": ["nar-boolean-1", "def-boolean-algebra", "nar-boolean-2", "thm-birkhoff", "prf-birkhoff", "nar-boolean-3", "ex-finite-boolean", "nar-boolean-4", "thm-de-morgan", "prf-de-morgan", "nar-boolean-5", "guide-boolean"]}),
    section({"title": "Heyting algebras", "label": "sec:09-boolean-and-heyting-algebras-heyting", "blocks": ["nar-heyting-1", "thm-heyting-adjunction", "prf-heyting-adjunction", "nar-heyting-2", "ex-open-sets", "nar-heyting-3", "guide-heyting"]}),
    section({"title": "Modules", "label": "sec:09-boolean-and-heyting-algebras-modules", "blocks": ["09-boolean-and-heyting-algebras-modules"]}),
  ],
});
