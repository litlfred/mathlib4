import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Sylow theory and p-groups",
  label: "chap:05-sylow-theory-and-p-groups",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-sylow-theory-and-p-groups-overview", "blocks": ["05-sylow-theory-and-p-groups-overview"]}),
    section({"title": "Sylow theorems and p-groups", "label": "sec:05-sylow-theory-and-p-groups-sylow", "blocks": ["nar-sylow-1", "def-sylow-subgroup", "nar-sylow-2", "thm-cauchy", "nar-sylow-3", "thm-sylow-exists", "nar-sylow-4", "thm-sylow-conjugate", "nar-sylow-5", "thm-sylow-count", "nar-sylow-6", "ex-order-15", "nar-sylow-7", "thm-p-group-center", "nar-sylow-8", "ex-order-p2", "nar-sylow-9", "guide-sylow"]}),
    section({"title": "Transfer, Schreier and Schur–Zassenhaus", "label": "sec:05-sylow-theory-and-p-groups-transfer", "blocks": ["nar-transfer-1", "thm-schur-zassenhaus", "nar-transfer-2", "guide-transfer"]}),
    section({"title": "Modules", "label": "sec:05-sylow-theory-and-p-groups-modules", "blocks": ["05-sylow-theory-and-p-groups-modules"]}),
  ],
});
