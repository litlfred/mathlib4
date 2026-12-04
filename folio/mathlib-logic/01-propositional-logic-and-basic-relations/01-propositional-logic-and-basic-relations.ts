import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Relations and rewriting",
  label: "chap:01-propositional-logic-and-basic-relations",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-propositional-logic-and-basic-relations-overview", "blocks": ["01-propositional-logic-and-basic-relations-overview"]}),
    section({"title": "Closures of relations and the Church–Rosser property", "label": "sec:01-propositional-logic-and-basic-relations-closures", "blocks": ["nar-closures-1", "thm-church-rosser", "nar-closures-2", "ex-free-group-words", "nar-closures-3", "ex-local-not-global", "nar-closures-4", "thm-join-equivalence", "nar-closures-5", "guide-closures"]}),
    section({"title": "Pairwise families and symmetric operations", "label": "sec:01-propositional-logic-and-basic-relations-pairwise", "blocks": ["nar-pairwise-1", "guide-pairwise"]}),
    section({"title": "Modules", "label": "sec:01-propositional-logic-and-basic-relations-modules", "blocks": ["01-propositional-logic-and-basic-relations-modules"]}),
  ],
});
