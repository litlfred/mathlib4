import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Algebras",
  label: "chap:07-algebras",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-algebras-overview", "blocks": ["07-algebras-overview"]}),
    section({"title": "Algebras over a commutative ring", "label": "sec:07-algebras-algebra", "blocks": ["nar-algebra-1", "def-algebra", "nar-algebra-2", "thm-algebra-commutes", "nar-algebra-3", "lem-algebra-map-smul-one", "nar-algebra-4", "ex-complex-real", "nar-algebra-5", "guide-algebra"]}),
    section({"title": "Subalgebras", "label": "sec:07-algebras-subalg", "blocks": ["guide-subalg"]}),
    section({"title": "Monoid algebras and free algebras", "label": "sec:07-algebras-monoidalg", "blocks": ["guide-monoidalg"]}),
    section({"title": "Spectrum and resolvent", "label": "sec:07-algebras-spectrum", "blocks": ["guide-spectrum"]}),
    section({"title": "Azumaya algebras and the Brauer group", "label": "sec:07-algebras-brauer", "blocks": ["guide-brauer"]}),
    section({"title": "Vertex algebras", "label": "sec:07-algebras-vertex", "blocks": ["guide-vertex"]}),
    section({"title": "Modules", "label": "sec:07-algebras-modules", "blocks": ["07-algebras-modules"]}),
  ],
});
