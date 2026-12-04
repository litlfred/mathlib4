import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Preorders and partial orders",
  label: "chap:01-preorders-and-partial-orders",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-preorders-and-partial-orders-overview", "blocks": ["01-preorders-and-partial-orders-overview"]}),
    section({"title": "The hierarchy of order classes", "label": "sec:01-preorders-and-partial-orders-hierarchy", "blocks": ["nar-hierarchy-1", "def-partial-order", "nar-hierarchy-2", "thm-antisymmetrization", "prf-antisymmetrization", "nar-hierarchy-3", "ex-divisibility", "nar-hierarchy-4", "ex-lex", "nar-hierarchy-5", "guide-hierarchy"]}),
    section({"title": "Duals, products, sums and order types", "label": "sec:01-preorders-and-partial-orders-constructions", "blocks": ["nar-constructions-1", "guide-constructions"]}),
    section({"title": "Modules", "label": "sec:01-preorders-and-partial-orders-modules", "blocks": ["01-preorders-and-partial-orders-modules"]}),
  ],
});
