import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite sets and finite types",
  label: "chap:02-finite-sets-and-finite-types",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-finite-sets-and-finite-types-overview", "blocks": ["02-finite-sets-and-finite-types-overview"]}),
    section({"title": "Multisets", "label": "sec:02-finite-sets-and-finite-types-multisets", "blocks": ["nar-multisets-1", "def-multiset", "nar-multisets-2", "ex-roots-multiset", "nar-multisets-3", "guide-multisets"]}),
    section({"title": "Finite sets and counting", "label": "sec:02-finite-sets-and-finite-types-finsets", "blocks": ["nar-finsets-1", "def-finset", "nar-finsets-2", "thm-finset-card-union", "prf-finset-card-union", "nar-finsets-3", "thm-pigeonhole", "prf-pigeonhole", "nar-finsets-4", "ex-birthdays", "nar-finsets-5", "thm-card-powerset", "prf-card-powerset", "nar-finsets-6", "guide-finsets"]}),
    section({"title": "Finite types", "label": "sec:02-finite-sets-and-finite-types-fintypes", "blocks": ["nar-fintypes-1", "def-fintype", "nar-fintypes-2", "thm-card-fun", "prf-card-fun", "nar-fintypes-3", "ex-subsets-functions", "nar-fintypes-4", "thm-card-perm", "prf-card-perm", "nar-fintypes-5", "guide-fintypes"]}),
    section({"title": "The standard finite types", "label": "sec:02-finite-sets-and-finite-types-fin", "blocks": ["nar-fin-1", "guide-fin"]}),
    section({"title": "Symmetric powers", "label": "sec:02-finite-sets-and-finite-types-sym", "blocks": ["nar-sym-1", "guide-sym"]}),
    section({"title": "Modules", "label": "sec:02-finite-sets-and-finite-types-modules", "blocks": ["02-finite-sets-and-finite-types-modules"]}),
  ],
});
