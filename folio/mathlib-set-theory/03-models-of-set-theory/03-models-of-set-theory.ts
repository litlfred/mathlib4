import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Models of set theory",
  label: "chap:03-models-of-set-theory",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-models-of-set-theory-overview", "blocks": ["03-models-of-set-theory-overview"]}),
    section({"title": "A model of ZFC", "label": "sec:03-models-of-set-theory-zfc", "blocks": ["nar-zfc-1", "thm-regularity", "prf-regularity", "nar-zfc-2", "thm-universe-not-set", "prf-universe-not-set", "nar-zfc-3", "thm-burali-forti-zfc", "prf-burali-forti-zfc", "nar-zfc-4", "ex-von-neumann", "nar-zfc-5", "guide-zfc"]}),
    section({"title": "Modules", "label": "sec:03-models-of-set-theory-modules", "blocks": ["03-models-of-set-theory-modules"]}),
  ],
});
