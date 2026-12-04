import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Equivalences between types",
  label: "chap:03-equivalences-between-types",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-equivalences-between-types-overview", "blocks": ["03-equivalences-between-types-overview"]}),
    section({"title": "Equivalences and permutations", "label": "sec:03-equivalences-between-types-equiv-core", "blocks": ["nar-equiv-core-1", "def-equiv", "nar-equiv-core-2", "guide-equiv-core"]}),
    section({"title": "The arithmetic of types", "label": "sec:03-equivalences-between-types-type-arithmetic", "blocks": ["nar-type-arithmetic-1", "thm-exponent-laws", "nar-type-arithmetic-2", "ex-bool-arrow", "nar-type-arithmetic-3", "thm-nat-sum-nat", "nar-type-arithmetic-4", "ex-integers", "nar-type-arithmetic-5", "thm-fin-rotate", "nar-type-arithmetic-6", "guide-type-arithmetic"]}),
    section({"title": "Partial equivalences", "label": "sec:03-equivalences-between-types-partial-equiv", "blocks": ["nar-partial-equiv-1", "guide-partial-equiv"]}),
    section({"title": "Modules", "label": "sec:03-equivalences-between-types-modules", "blocks": ["03-equivalences-between-types-modules"]}),
  ],
});
