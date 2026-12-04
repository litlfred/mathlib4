import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Functors and natural transformations",
  label: "chap:02-functors-and-natural-transformations",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-functors-and-natural-transformations-overview", "blocks": ["02-functors-and-natural-transformations-overview"]}),
    section({"title": "Definitions", "label": "sec:02-functors-and-natural-transformations-definitions", "blocks": ["def-functor", "def-nat-trans"]}),
    section({"title": "Examples", "label": "sec:02-functors-and-natural-transformations-examples", "blocks": ["ex-forgetful", "ex-double-dual"]}),
    section({"title": "How the modules fit together", "label": "sec:02-functors-and-natural-transformations-guide", "blocks": ["guide-functors", "guide-equivalence", "guide-comma", "guide-kan", "guide-action", "guide-connected"]}),
    section({"title": "Modules", "label": "sec:02-functors-and-natural-transformations-modules", "blocks": ["02-functors-and-natural-transformations-modules"]}),
  ],
});
