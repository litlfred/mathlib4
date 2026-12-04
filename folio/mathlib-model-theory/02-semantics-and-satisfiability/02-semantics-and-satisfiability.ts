import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Semantics and satisfiability",
  label: "chap:02-semantics-and-satisfiability",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-semantics-and-satisfiability-overview", "blocks": ["02-semantics-and-satisfiability-overview"]}),
    section({"title": "Satisfaction and equivalence", "label": "sec:02-semantics-and-satisfiability-semantics", "blocks": ["nar-semantics-1", "def-theory", "nar-semantics-2", "guide-semantics"]}),
    section({"title": "Compactness and Löwenheim–Skolem", "label": "sec:02-semantics-and-satisfiability-satisfiability", "blocks": ["nar-satisfiability-1", "thm-compactness", "prf-compactness", "nar-satisfiability-2", "ex-finiteness", "nar-satisfiability-3", "ex-nonstandard-arithmetic", "nar-satisfiability-4", "thm-downward-ls", "prf-downward-ls", "nar-satisfiability-5", "thm-lowenheim-skolem", "prf-lowenheim-skolem", "nar-satisfiability-6", "thm-los-vaught", "prf-los-vaught", "nar-satisfiability-7", "guide-satisfiability"]}),
    section({"title": "Definable sets and types", "label": "sec:02-semantics-and-satisfiability-definability", "blocks": ["nar-definability-1", "guide-definability"]}),
    section({"title": "Modules", "label": "sec:02-semantics-and-satisfiability-modules", "blocks": ["02-semantics-and-satisfiability-modules"]}),
  ],
});
