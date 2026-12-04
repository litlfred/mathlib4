import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Monotone maps, order embeddings and isomorphisms",
  label: "chap:02-monotone-maps-order-embeddings-and-isomorphisms",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-monotone-maps-order-embeddings-and-isomorphisms-overview", "blocks": ["02-monotone-maps-order-embeddings-and-isomorphisms-overview"]}),
    section({"title": "Order homomorphisms and isomorphisms", "label": "sec:02-monotone-maps-order-embeddings-and-isomorphisms-morphisms", "blocks": ["nar-morphisms-1", "thm-monotone-subsequence", "prf-monotone-subsequence", "nar-morphisms-2", "ex-bolzano", "nar-morphisms-3", "guide-morphisms"]}),
    section({"title": "Monotone functions", "label": "sec:02-monotone-maps-order-embeddings-and-isomorphisms-monotone", "blocks": ["nar-monotone-1", "def-monotone", "nar-monotone-2", "ex-order-iso", "nar-monotone-3", "guide-monotone"]}),
    section({"title": "Modules", "label": "sec:02-monotone-maps-order-embeddings-and-isomorphisms-modules", "blocks": ["02-monotone-maps-order-embeddings-and-isomorphisms-modules"]}),
  ],
});
