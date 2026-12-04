import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Root systems",
  label: "chap:09-root-systems",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-root-systems-overview", "blocks": ["09-root-systems-overview"]}),
    section({"title": "Root pairings and root systems", "label": "sec:09-root-systems-rootsystems", "blocks": ["nar-rootsystems-1", "thm-coxeter-weight-le-four", "prf-coxeter-weight-le-four", "nar-rootsystems-2", "ex-rank-two", "nar-rootsystems-3", "thm-root-sum", "prf-root-sum", "nar-rootsystems-4", "ex-a2", "nar-rootsystems-5", "guide-rootsystems"]}),
    section({"title": "Bases, Cartan matrices and Lie algebras", "label": "sec:09-root-systems-bases", "blocks": ["nar-bases-1", "nar-bases-2", "guide-bases"]}),
    section({"title": "Modules", "label": "sec:09-root-systems-modules", "blocks": ["09-root-systems-modules"]}),
  ],
});
