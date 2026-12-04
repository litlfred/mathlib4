import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Enumerative combinatorics",
  label: "chap:01-enumerative-combinatorics",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-enumerative-combinatorics-overview", "blocks": ["01-enumerative-combinatorics-overview"]}),
    section({"title": "Counting principles and classical numbers", "label": "sec:01-enumerative-combinatorics-counting", "blocks": ["nar-counting-1", "thm-pigeonhole", "prf-pigeonhole", "nar-counting-2", "thm-double-counting", "prf-double-counting", "nar-counting-3", "thm-inclusion-exclusion", "prf-inclusion-exclusion", "nar-counting-4", "thm-derangements", "prf-derangements", "nar-counting-5", "ex-hat-check", "nar-counting-6", "def-catalan-number", "nar-counting-7", "thm-catalan", "prf-catalan", "nar-counting-8", "ex-dyck", "nar-counting-9", "guide-counting"]}),
    section({"title": "Integer partitions and Young diagrams", "label": "sec:01-enumerative-combinatorics-partitions", "blocks": ["nar-partitions-1", "thm-glaisher", "prf-glaisher", "nar-partitions-2", "ex-partitions-of-five", "nar-partitions-3", "guide-partitions"]}),
    section({"title": "Extremal set theory", "label": "sec:01-enumerative-combinatorics-set-families", "blocks": ["nar-set-families-1", "thm-lym", "prf-lym", "nar-set-families-2", "ex-sperner-four", "nar-set-families-3", "thm-erdos-ko-rado", "prf-erdos-ko-rado", "nar-set-families-4", "ex-ekr-star", "nar-set-families-5", "thm-harris-kleitman", "prf-harris-kleitman", "nar-set-families-6", "guide-set-families"]}),
    section({"title": "Matchings, designs and configurations", "label": "sec:01-enumerative-combinatorics-matchings", "blocks": ["nar-matchings-1", "thm-hall", "prf-hall", "nar-matchings-2", "guide-matchings"]}),
    section({"title": "Modules", "label": "sec:01-enumerative-combinatorics-modules", "blocks": ["01-enumerative-combinatorics-modules"]}),
  ],
});
