import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Permutation groups",
  label: "chap:06-permutation-groups",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-permutation-groups-overview", "blocks": ["06-permutation-groups-overview"]}),
    section({"title": "Permutations, supports and signs", "label": "sec:06-permutation-groups-sign", "blocks": ["nar-sign-1", "def-sign-of-permutation", "nar-sign-2", "thm-sign-swap", "nar-sign-3", "ex-fifteen", "nar-sign-4", "thm-swaps-generate", "nar-sign-5", "guide-sign"]}),
    section({"title": "Cycles and cycle types", "label": "sec:06-permutation-groups-cycles", "blocks": ["nar-cycles-1", "thm-conj-cycle-type", "nar-cycles-2", "ex-s4-classes", "nar-cycles-3", "guide-cycles"]}),
    section({"title": "Modules", "label": "sec:06-permutation-groups-modules", "blocks": ["06-permutation-groups-modules"]}),
  ],
});
