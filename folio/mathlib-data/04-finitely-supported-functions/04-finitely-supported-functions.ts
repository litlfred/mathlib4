import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finitely supported functions",
  label: "chap:04-finitely-supported-functions",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-finitely-supported-functions-overview", "blocks": ["04-finitely-supported-functions-overview"]}),
    section({"title": "Finitely supported functions", "label": "sec:04-finitely-supported-functions-finsupp", "blocks": ["nar-finsupp-1", "def-finsupp", "nar-finsupp-2", "thm-finsupp-induction", "prf-finsupp-induction", "nar-finsupp-3", "thm-sum-add-index", "prf-sum-add-index", "nar-finsupp-4", "thm-equiv-fun-on-finite", "prf-equiv-fun-on-finite", "nar-finsupp-5", "ex-polynomials", "nar-finsupp-6", "guide-finsupp"]}),
    section({"title": "Dependent finitely supported functions", "label": "sec:04-finitely-supported-functions-dfinsupp", "blocks": ["nar-dfinsupp-1", "def-dfinsupp", "nar-dfinsupp-2", "guide-dfinsupp"]}),
    section({"title": "Orders on finitely supported functions", "label": "sec:04-finitely-supported-functions-orders", "blocks": ["nar-orders-1", "thm-lex-well-founded", "prf-lex-well-founded", "nar-orders-2", "ex-monomial-order", "nar-orders-3", "guide-orders"]}),
    section({"title": "Modules", "label": "sec:04-finitely-supported-functions-modules", "blocks": ["04-finitely-supported-functions-modules"]}),
  ],
});
