import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Categories",
  label: "chap:01-categories",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-categories-overview", "blocks": ["01-categories-overview"]}),
    section({"title": "Categories, isomorphisms and the shape of a hom-set", "label": "sec:01-categories-basics", "blocks": ["nar-basics-1", "def-category", "nar-basics-2", "guide-basics"]}),
    section({"title": "Concrete categories and first examples", "label": "sec:01-categories-examples", "blocks": ["nar-examples-1", "ex-standard-categories", "nar-examples-2", "ex-small-categories", "nar-examples-3", "guide-examples"]}),
    section({"title": "Groupoids and discrete categories", "label": "sec:01-categories-groupoids", "blocks": ["guide-groupoids"]}),
    section({"title": "Building new categories from old", "label": "sec:01-categories-constructions", "blocks": ["guide-constructions"]}),
    section({"title": "Size and skeletons", "label": "sec:01-categories-size", "blocks": ["guide-size"]}),
    section({"title": "Idempotents and the Karoubi envelope", "label": "sec:01-categories-karoubi", "blocks": ["guide-karoubi"]}),
    section({"title": "Properties of objects as subcategories", "label": "sec:01-categories-objprop", "blocks": ["guide-objprop"]}),
    section({"title": "Modules", "label": "sec:01-categories-modules", "blocks": ["01-categories-modules"]}),
  ],
});
