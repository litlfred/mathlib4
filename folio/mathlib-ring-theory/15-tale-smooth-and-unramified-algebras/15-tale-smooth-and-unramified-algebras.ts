import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "\u00c9tale, smooth and unramified algebras",
  label: "chap:15-tale-smooth-and-unramified-algebras",
  tabLabel: "15",
  sections: [
    section({"title": "Overview", "label": "sec:15-tale-smooth-and-unramified-algebras-overview", "blocks": ["15-tale-smooth-and-unramified-algebras-overview"]}),
    section({"title": "Presentations and the cotangent complex", "label": "sec:15-tale-smooth-and-unramified-algebras-presentations", "blocks": ["nar-presentations-1", "guide-presentations"]}),
    section({"title": "Smooth algebras", "label": "sec:15-tale-smooth-and-unramified-algebras-smooth", "blocks": ["nar-smooth-1", "thm-smooth-flat", "prf-smooth-flat", "nar-smooth-2", "guide-smooth"]}),
    section({"title": "Étale and unramified algebras", "label": "sec:15-tale-smooth-and-unramified-algebras-etale", "blocks": ["nar-etale-1", "thm-etale-smooth-unramified", "prf-etale-smooth-unramified", "nar-etale-2", "thm-etale-field", "prf-etale-field", "nar-etale-3", "ex-etale-algebra", "nar-etale-4", "guide-etale"]}),
    section({"title": "Modules", "label": "sec:15-tale-smooth-and-unramified-algebras-modules", "blocks": ["15-tale-smooth-and-unramified-algebras-modules"]}),
  ],
});
