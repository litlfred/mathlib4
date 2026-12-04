import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Cosets, quotients and normal subgroups",
  label: "chap:02-cosets-quotients-and-normal-subgroups",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-cosets-quotients-and-normal-subgroups-overview", "blocks": ["02-cosets-quotients-and-normal-subgroups-overview"]}),
    section({"title": "Cosets, index and Lagrange’s theorem", "label": "sec:02-cosets-quotients-and-normal-subgroups-cosets", "blocks": ["nar-cosets-1", "thm-lagrange", "nar-cosets-2", "thm-index-mul", "nar-cosets-3", "ex-a4-no-six", "nar-cosets-4", "guide-cosets"]}),
    section({"title": "Quotients and the isomorphism theorems", "label": "sec:02-cosets-quotients-and-normal-subgroups-quotients", "blocks": ["nar-quotients-1", "def-normal-subgroup", "nar-quotients-2", "thm-first-iso", "nar-quotients-3", "ex-det", "nar-quotients-4", "thm-second-iso", "nar-quotients-5", "thm-third-iso", "nar-quotients-6", "thm-goursat", "nar-quotients-7", "guide-quotients"]}),
    section({"title": "Congruences on monoids", "label": "sec:02-cosets-quotients-and-normal-subgroups-congruences", "blocks": ["nar-congruences-1", "guide-congruences"]}),
    section({"title": "Modules", "label": "sec:02-cosets-quotients-and-normal-subgroups-modules", "blocks": ["02-cosets-quotients-and-normal-subgroups-modules"]}),
  ],
});
