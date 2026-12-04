import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Continuous maps and homeomorphisms",
  label: "chap:02-continuous-maps-and-homeomorphisms",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-continuous-maps-and-homeomorphisms-overview", "blocks": ["02-continuous-maps-and-homeomorphisms-overview"]}),
    section({"title": "Continuous maps", "label": "sec:02-continuous-maps-and-homeomorphisms-continuity", "blocks": ["nar-continuity-1", "def-continuous", "nar-continuity-2", "thm-continuous-iff-at", "nar-continuity-3", "guide-continuity"]}),
    section({"title": "Embeddings, quotient maps and proper maps", "label": "sec:02-continuous-maps-and-homeomorphisms-embeddings", "blocks": ["guide-embeddings"]}),
    section({"title": "Homeomorphisms and partial homeomorphisms", "label": "sec:02-continuous-maps-and-homeomorphisms-homeomorphisms", "blocks": ["nar-homeomorphisms-1", "ex-continuous-bijection", "nar-homeomorphisms-2", "guide-homeomorphisms"]}),
    section({"title": "Modules", "label": "sec:02-continuous-maps-and-homeomorphisms-modules", "blocks": ["02-continuous-maps-and-homeomorphisms-modules"]}),
  ],
});
