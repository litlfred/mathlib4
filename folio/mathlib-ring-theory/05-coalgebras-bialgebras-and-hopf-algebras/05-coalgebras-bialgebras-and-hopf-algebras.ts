import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Coalgebras, bialgebras and Hopf algebras",
  label: "chap:05-coalgebras-bialgebras-and-hopf-algebras",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-coalgebras-bialgebras-and-hopf-algebras-overview", "blocks": ["05-coalgebras-bialgebras-and-hopf-algebras-overview"]}),
    section({"title": "Coalgebras", "label": "sec:05-coalgebras-bialgebras-and-hopf-algebras-coalgebras", "blocks": ["nar-coalgebras-1", "guide-coalgebras"]}),
    section({"title": "Bialgebras and Hopf algebras", "label": "sec:05-coalgebras-bialgebras-and-hopf-algebras-bialgebras", "blocks": ["nar-bialgebras-1", "thm-grouplike-independent", "prf-grouplike-independent", "nar-bialgebras-2", "thm-grouplike-units", "prf-grouplike-units", "nar-bialgebras-3", "ex-group-algebra", "nar-bialgebras-4", "guide-bialgebras"]}),
    section({"title": "Modules", "label": "sec:05-coalgebras-bialgebras-and-hopf-algebras-modules", "blocks": ["05-coalgebras-bialgebras-and-hopf-algebras-modules"]}),
  ],
});
