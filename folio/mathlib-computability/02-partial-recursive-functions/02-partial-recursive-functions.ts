import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Partial recursive functions",
  label: "chap:02-partial-recursive-functions",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-partial-recursive-functions-overview", "blocks": ["02-partial-recursive-functions-overview"]}),
    section({"title": "Partial recursive and computable functions", "label": "sec:02-partial-recursive-functions-partrec", "blocks": ["nar-partrec-1", "def-partrec", "nar-partrec-2", "thm-rfind", "nar-partrec-3", "guide-partrec"]}),
    section({"title": "Codes, the universal function and self-reference", "label": "sec:02-partial-recursive-functions-codes", "blocks": ["nar-codes-1", "thm-exists-code", "nar-codes-2", "thm-universal", "nar-codes-3", "thm-smn", "nar-codes-4", "thm-fixed-point", "nar-codes-5", "ex-quine", "nar-codes-6", "guide-codes"]}),
    section({"title": "Decidability, enumerability and the halting problem", "label": "sec:02-partial-recursive-functions-undecidability", "blocks": ["nar-undecidability-1", "thm-halting", "nar-undecidability-2", "thm-rice", "nar-undecidability-3", "ex-totality", "nar-undecidability-4", "thm-post", "nar-undecidability-5", "thm-halting-not-re", "nar-undecidability-6", "guide-undecidability"]}),
    section({"title": "Reducibility and degrees", "label": "sec:02-partial-recursive-functions-degrees", "blocks": ["nar-degrees-1", "thm-many-one", "nar-degrees-2", "ex-reduction", "nar-degrees-3", "thm-turing-reducible", "nar-degrees-4", "guide-degrees"]}),
    section({"title": "Modules", "label": "sec:02-partial-recursive-functions-modules", "blocks": ["02-partial-recursive-functions-modules"]}),
  ],
});
