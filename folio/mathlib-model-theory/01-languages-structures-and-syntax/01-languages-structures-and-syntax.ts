import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Languages, structures and syntax",
  label: "chap:01-languages-structures-and-syntax",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-languages-structures-and-syntax-overview", "blocks": ["01-languages-structures-and-syntax-overview"]}),
    section({"title": "Languages, structures and maps", "label": "sec:01-languages-structures-and-syntax-languages", "blocks": ["nar-languages-1", "def-first-order-language", "nar-languages-2", "def-structure", "nar-languages-3", "ex-ring-language", "nar-languages-4", "guide-languages"]}),
    section({"title": "Terms, formulas and their complexity", "label": "sec:01-languages-structures-and-syntax-syntax", "blocks": ["nar-syntax-1", "thm-prenex-normal-form", "prf-prenex-normal-form", "nar-syntax-2", "thm-count-formulas", "prf-count-formulas", "nar-syntax-3", "guide-syntax"]}),
    section({"title": "Modules", "label": "sec:01-languages-structures-and-syntax-modules", "blocks": ["01-languages-structures-and-syntax-modules"]}),
  ],
});
