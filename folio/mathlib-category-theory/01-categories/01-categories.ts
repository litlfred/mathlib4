import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Categories",
  label: "chap:01-categories",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-categories-overview", "blocks": ["01-categories-overview"]}),
    section({"title": "Definitions", "label": "sec:01-categories-definitions", "blocks": ["def-category"]}),
    section({"title": "Examples", "label": "sec:01-categories-examples", "blocks": ["ex-standard-categories", "ex-small-categories"]}),
    section({"title": "How the modules fit together", "label": "sec:01-categories-guide", "blocks": ["guide-basics", "guide-examples", "guide-groupoids", "guide-constructions", "guide-size", "guide-karoubi", "guide-objprop"]}),
    section({"title": "Modules", "label": "sec:01-categories-modules", "blocks": ["01-categories-modules"]}),
  ],
});
