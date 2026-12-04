import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Commutators, solvable and nilpotent groups",
  label: "chap:03-commutators-solvable-and-nilpotent-groups",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-commutators-solvable-and-nilpotent-groups-overview", "blocks": ["03-commutators-solvable-and-nilpotent-groups-overview"]}),
    section({"title": "Commutators and abelianisation", "label": "sec:03-commutators-solvable-and-nilpotent-groups-commutators", "blocks": ["nar-commutators-1", "def-solvable-group", "nar-commutators-2", "thm-abelianization", "nar-commutators-3", "guide-commutators"]}),
    section({"title": "Solvable and nilpotent groups", "label": "sec:03-commutators-solvable-and-nilpotent-groups-solvable", "blocks": ["nar-solvable-1", "thm-solvable-extension", "nar-solvable-2", "ex-s4-solvable", "nar-solvable-3", "thm-s5-not-solvable", "nar-solvable-4", "thm-p-group-nilpotent", "nar-solvable-5", "ex-q8-nilpotent", "nar-solvable-6", "guide-solvable"]}),
    section({"title": "Modules", "label": "sec:03-commutators-solvable-and-nilpotent-groups-modules", "blocks": ["03-commutators-solvable-and-nilpotent-groups-modules"]}),
  ],
});
