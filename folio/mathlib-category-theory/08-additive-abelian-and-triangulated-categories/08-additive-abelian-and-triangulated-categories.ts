import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Additive, abelian and triangulated categories",
  label: "chap:08-additive-abelian-and-triangulated-categories",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-additive-abelian-and-triangulated-categories-overview", "blocks": ["08-additive-abelian-and-triangulated-categories-overview"]}),
    section({"title": "Preadditive and additive categories", "label": "sec:08-additive-abelian-and-triangulated-categories-preadd", "blocks": ["guide-preadd"]}),
    section({"title": "Abelian categories", "label": "sec:08-additive-abelian-and-triangulated-categories-abelian", "blocks": ["nar-abelian-1", "def-abelian-category", "nar-abelian-2", "ex-free-ab-not-abelian", "nar-abelian-3", "thm-freyd-mitchell", "nar-abelian-4", "guide-abelian"]}),
    section({"title": "Graded and filtered objects", "label": "sec:08-additive-abelian-and-triangulated-categories-graded", "blocks": ["guide-graded"]}),
    section({"title": "Shifts", "label": "sec:08-additive-abelian-and-triangulated-categories-shift", "blocks": ["guide-shift"]}),
    section({"title": "Triangulated categories and t-structures", "label": "sec:08-additive-abelian-and-triangulated-categories-triangulated", "blocks": ["guide-triangulated"]}),
    section({"title": "Localization of categories", "label": "sec:08-additive-abelian-and-triangulated-categories-localization", "blocks": ["guide-localization"]}),
    section({"title": "Modules", "label": "sec:08-additive-abelian-and-triangulated-categories-modules", "blocks": ["08-additive-abelian-and-triangulated-categories-modules"]}),
  ],
});
