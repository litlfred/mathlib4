import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "The category of ordered sets",
  label: "chap:11-the-category-of-ordered-sets",
  tabLabel: "11",
  sections: [
    section({"title": "Overview", "label": "sec:11-the-category-of-ordered-sets-overview", "blocks": ["11-the-category-of-ordered-sets-overview"]}),
    section({"title": "Categories of ordered structures", "label": "sec:11-the-category-of-ordered-sets-categories", "blocks": ["nar-categories-1", "thm-antisymmetrization-adjoint", "prf-antisymmetrization-adjoint", "nar-categories-2", "ex-dual-functor", "nar-categories-3", "guide-categories"]}),
    section({"title": "Modules", "label": "sec:11-the-category-of-ordered-sets-modules", "blocks": ["11-the-category-of-ordered-sets-modules"]}),
  ],
});
