import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Function-like and set-like structures",
  label: "chap:02-function-like-and-set-like-structures",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-function-like-and-set-like-structures-overview", "blocks": ["02-function-like-and-set-like-structures-overview"]}),
    section({"title": "Function-like types", "label": "sec:02-function-like-and-set-like-structures-funlike", "blocks": ["nar-funlike-1", "def-dfun-like", "nar-funlike-2", "thm-dfun-like-ext", "prf-dfun-like-ext", "nar-funlike-3", "ex-homomorphisms-agree", "nar-funlike-4", "def-equiv-like", "nar-funlike-5", "thm-embedding-injective", "prf-embedding-injective", "nar-funlike-6", "guide-funlike"]}),
    section({"title": "Set-like types", "label": "sec:02-function-like-and-set-like-structures-setlike", "blocks": ["nar-setlike-1", "def-set-like", "nar-setlike-2", "thm-set-like-ext", "prf-set-like-ext", "nar-setlike-3", "ex-subgroups-equal", "nar-setlike-4", "guide-setlike"]}),
    section({"title": "Opposites, partial equivalences, relations and signs", "label": "sec:02-function-like-and-set-like-structures-auxiliary", "blocks": ["nar-auxiliary-1", "def-opposite", "nar-auxiliary-2", "def-pequiv", "nar-auxiliary-3", "thm-pequiv-mem", "prf-pequiv-mem", "nar-auxiliary-4", "def-sign-type", "nar-auxiliary-5", "thm-sign-mul", "prf-sign-mul", "nar-auxiliary-6", "ex-sign-product", "nar-auxiliary-7", "guide-auxiliary"]}),
    section({"title": "Modules", "label": "sec:02-function-like-and-set-like-structures-modules", "blocks": ["02-function-like-and-set-like-structures-modules"]}),
  ],
});
