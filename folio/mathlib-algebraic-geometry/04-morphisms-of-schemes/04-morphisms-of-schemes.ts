import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Morphisms of schemes",
  label: "chap:04-morphisms-of-schemes",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-morphisms-of-schemes-overview", "blocks": ["04-morphisms-of-schemes-overview"]}),
    section({"title": "Properties of morphisms", "label": "sec:04-morphisms-of-schemes-framework", "blocks": ["nar-framework-1", "guide-framework"]}),
    section({"title": "Finiteness conditions", "label": "sec:04-morphisms-of-schemes-finiteness", "blocks": ["nar-finiteness-1", "guide-finiteness"]}),
    section({"title": "Separated and proper morphisms", "label": "sec:04-morphisms-of-schemes-proper", "blocks": ["nar-proper-1", "thm-valuative-closed", "prf-valuative-closed", "nar-proper-2", "thm-valuative-separated", "prf-valuative-separated", "nar-proper-3", "ex-line-doubled", "nar-proper-4", "thm-valuative-proper", "prf-valuative-proper", "nar-proper-5", "ex-affine-not-proper", "nar-proper-6", "thm-zariski-main", "prf-zariski-main", "nar-proper-7", "thm-finite-proper", "prf-finite-proper", "nar-proper-8", "ex-quasi-finite", "nar-proper-9", "guide-proper"]}),
    section({"title": "Flat, smooth and étale morphisms", "label": "sec:04-morphisms-of-schemes-smooth", "blocks": ["nar-smooth-1", "thm-etale-smooth", "prf-etale-smooth", "nar-smooth-2", "guide-smooth"]}),
    section({"title": "Immersions and isomorphisms", "label": "sec:04-morphisms-of-schemes-immersions", "blocks": ["nar-immersions-1", "thm-flat-mono", "prf-flat-mono", "nar-immersions-2", "guide-immersions"]}),
    section({"title": "Rational maps and birationality", "label": "sec:04-morphisms-of-schemes-birational", "blocks": ["nar-birational-1", "guide-birational"]}),
    section({"title": "Modules", "label": "sec:04-morphisms-of-schemes-modules", "blocks": ["04-morphisms-of-schemes-modules"]}),
  ],
});
