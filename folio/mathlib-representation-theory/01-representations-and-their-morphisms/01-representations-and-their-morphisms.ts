import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Representations and their morphisms",
  label: "chap:01-representations-and-their-morphisms",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-representations-and-their-morphisms-overview", "blocks": ["01-representations-and-their-morphisms-overview"]}),
    section({"title": "Representations and intertwining maps", "label": "sec:01-representations-and-their-morphisms-representations", "blocks": ["nar-representations-1", "def-representation", "nar-representations-2", "guide-representations"]}),
    section({"title": "Irreducible and semisimple representations", "label": "sec:01-representations-and-their-morphisms-irreducible", "blocks": ["nar-irreducible-1", "thm-schur", "nar-irreducible-2", "thm-schur-closed", "nar-irreducible-3", "ex-sign", "nar-irreducible-4", "thm-abelian-one-dim", "nar-irreducible-5", "ex-rotation", "nar-irreducible-6", "guide-irreducible"]}),
    section({"title": "Categories of representations", "label": "sec:01-representations-and-their-morphisms-categories", "blocks": ["nar-categories-1", "guide-categories"]}),
    section({"title": "Continuous representations", "label": "sec:01-representations-and-their-morphisms-continuous", "blocks": ["nar-continuous-1", "guide-continuous"]}),
    section({"title": "Modules", "label": "sec:01-representations-and-their-morphisms-modules", "blocks": ["01-representations-and-their-morphisms-modules"]}),
  ],
});
