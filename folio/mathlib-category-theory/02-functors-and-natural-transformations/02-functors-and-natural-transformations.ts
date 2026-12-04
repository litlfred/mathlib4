import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Functors and natural transformations",
  label: "chap:02-functors-and-natural-transformations",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-functors-and-natural-transformations-overview", "blocks": ["02-functors-and-natural-transformations-overview"]}),
    section({"title": "Functors and natural transformations", "label": "sec:02-functors-and-natural-transformations-functors", "blocks": ["nar-functors-1", "def-functor", "nar-functors-2", "ex-forgetful", "nar-functors-3", "def-nat-trans", "nar-functors-4", "ex-double-dual", "nar-functors-5", "guide-functors"]}),
    section({"title": "Equivalences of categories", "label": "sec:02-functors-and-natural-transformations-equivalence", "blocks": ["guide-equivalence"]}),
    section({"title": "Comma categories, slices and elements", "label": "sec:02-functors-and-natural-transformations-comma", "blocks": ["guide-comma"]}),
    section({"title": "Kan extensions and derived functors", "label": "sec:02-functors-and-natural-transformations-kan", "blocks": ["guide-kan"]}),
    section({"title": "Actions, centres and other functor-valued structures", "label": "sec:02-functors-and-natural-transformations-action", "blocks": ["guide-action"]}),
    section({"title": "Connectedness and cofiltered systems", "label": "sec:02-functors-and-natural-transformations-connected", "blocks": ["guide-connected"]}),
    section({"title": "Modules", "label": "sec:02-functors-and-natural-transformations-modules", "blocks": ["02-functors-and-natural-transformations-modules"]}),
  ],
});
