import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Additive, abelian and triangulated categories",
  label: "chap:08-additive-abelian-and-triangulated-categories",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-additive-abelian-and-triangulated-categories-overview", "blocks": ["08-additive-abelian-and-triangulated-categories-overview"]}),
    section({"title": "Definitions", "label": "sec:08-additive-abelian-and-triangulated-categories-definitions", "blocks": ["def-abelian-category"]}),
    section({"title": "Key results", "label": "sec:08-additive-abelian-and-triangulated-categories-key-results", "blocks": ["thm-freyd-mitchell"]}),
    section({"title": "Examples", "label": "sec:08-additive-abelian-and-triangulated-categories-examples", "blocks": ["ex-free-ab-not-abelian"]}),
    section({"title": "How the modules fit together", "label": "sec:08-additive-abelian-and-triangulated-categories-guide", "blocks": ["guide-preadd", "guide-abelian", "guide-graded", "guide-shift", "guide-triangulated", "guide-localization"]}),
    section({"title": "Modules", "label": "sec:08-additive-abelian-and-triangulated-categories-modules", "blocks": ["08-additive-abelian-and-triangulated-categories-modules"]}),
  ],
});
