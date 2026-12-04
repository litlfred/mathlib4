import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Nonemptiness, uniqueness and finiteness",
  label: "chap:01-nonemptiness-uniqueness-and-finiteness",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-nonemptiness-uniqueness-and-finiteness-overview", "blocks": ["01-nonemptiness-uniqueness-and-finiteness-overview"]}),
    section({"title": "Emptiness, uniqueness and logic", "label": "sec:01-nonemptiness-uniqueness-and-finiteness-emptiness", "blocks": ["nar-emptiness-1", "def-nonempty", "nar-emptiness-2", "def-is-empty", "nar-emptiness-3", "thm-empty-or-nonempty", "prf-empty-or-nonempty", "nar-emptiness-4", "ex-empty-functions", "nar-emptiness-5", "def-subsingleton", "nar-emptiness-6", "def-unique", "nar-emptiness-7", "thm-unique-iff", "prf-unique-iff", "nar-emptiness-8", "thm-unique-exists-unique", "prf-unique-exists-unique", "nar-emptiness-9", "guide-emptiness"]}),
    section({"title": "Nontrivial types and universes", "label": "sec:01-nonemptiness-uniqueness-and-finiteness-nontriviality", "blocks": ["nar-nontriviality-1", "def-nontrivial", "nar-nontriviality-2", "thm-nontrivial-iff", "prf-nontrivial-iff", "nar-nontriviality-3", "ex-two-points", "nar-nontriviality-4", "guide-nontriviality"]}),
    section({"title": "Finite types", "label": "sec:01-nonemptiness-uniqueness-and-finiteness-finiteness", "blocks": ["nar-finiteness-1", "def-finite", "nar-finiteness-2", "thm-finite-injective", "prf-finite-injective", "nar-finiteness-3", "guide-finiteness"]}),
    section({"title": "Countable and denumerable types", "label": "sec:01-nonemptiness-uniqueness-and-finiteness-countability", "blocks": ["nar-countability-1", "def-countable", "nar-countability-2", "thm-countable-injective", "prf-countable-injective", "nar-countability-3", "ex-pairs-countable", "nar-countability-4", "def-denumerable", "nar-countability-5", "thm-denumerable-eqv", "prf-denumerable-eqv", "nar-countability-6", "guide-countability"]}),
    section({"title": "Modules", "label": "sec:01-nonemptiness-uniqueness-and-finiteness-modules", "blocks": ["01-nonemptiness-uniqueness-and-finiteness-modules"]}),
  ],
});
