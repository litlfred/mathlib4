import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Categories of algebraic objects",
  label: "chap:13-categories-of-algebraic-objects",
  tabLabel: "13",
  sections: [
    section({"title": "Overview", "label": "sec:13-categories-of-algebraic-objects-overview", "blocks": ["13-categories-of-algebraic-objects-overview"]}),
    section({"title": "Bundled algebraic categories", "label": "sec:13-categories-of-algebraic-objects-basics", "blocks": ["nar-basics-1", "ex-free-forgetful", "nar-basics-2"]}),
    section({"title": "Categories of monoids and groups", "label": "sec:13-categories-of-algebraic-objects-grp", "blocks": ["guide-grp"]}),
    section({"title": "Categories of rings and algebras", "label": "sec:13-categories-of-algebraic-objects-ring", "blocks": ["guide-ring"]}),
    section({"title": "Module categories", "label": "sec:13-categories-of-algebraic-objects-modcat", "blocks": ["guide-modcat"]}),
    section({"title": "Presheaves and sheaves of modules", "label": "sec:13-categories-of-algebraic-objects-sheafmod", "blocks": ["guide-sheafmod"]}),
    section({"title": "Coalgebras, bialgebras and Hopf algebras as categories", "label": "sec:13-categories-of-algebraic-objects-hopf", "blocks": ["guide-hopf"]}),
    section({"title": "Modules", "label": "sec:13-categories-of-algebraic-objects-modules", "blocks": ["13-categories-of-algebraic-objects-modules"]}),
  ],
});
