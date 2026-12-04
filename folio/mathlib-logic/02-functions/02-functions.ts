import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Functions",
  label: "chap:02-functions",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-functions-overview", "blocks": ["02-functions-overview"]}),
    section({"title": "Injections, surjections and inverses", "label": "sec:02-functions-basic-functions", "blocks": ["nar-basic-functions-1", "def-injective", "nar-basic-functions-2", "def-surjective", "nar-basic-functions-3", "thm-bijective-inverse", "nar-basic-functions-4", "thm-left-inverse-invfun", "nar-basic-functions-5", "thm-lawvere", "nar-basic-functions-6", "thm-cantor", "nar-basic-functions-7", "ex-diagonal", "nar-basic-functions-8", "guide-basic-functions"]}),
    section({"title": "Iteration and conjugacy", "label": "sec:02-functions-iteration", "blocks": ["nar-iteration-1", "thm-semiconj-iterate", "nar-iteration-2", "ex-doubling", "nar-iteration-3", "guide-iteration"]}),
    section({"title": "Embeddings, coequalizers and fibres", "label": "sec:02-functions-embeddings", "blocks": ["nar-embeddings-1", "guide-embeddings"]}),
    section({"title": "Modules", "label": "sec:02-functions-modules", "blocks": ["02-functions-modules"]}),
  ],
});
