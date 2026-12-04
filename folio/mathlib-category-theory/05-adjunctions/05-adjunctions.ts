import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Adjunctions",
  label: "chap:05-adjunctions",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-adjunctions-overview", "blocks": ["05-adjunctions-overview"]}),
    section({"title": "Adjunctions", "label": "sec:05-adjunctions-adj", "blocks": ["nar-adj-1", "def-adjunction", "nar-adj-2", "thm-adjoint-unique", "nar-adj-3", "thm-rapl", "prf-rapl", "nar-adj-4", "ex-floor", "nar-adj-5", "ex-free-group-adj", "nar-adj-6", "guide-adj"]}),
    section({"title": "Locally cartesian closed categories", "label": "sec:05-adjunctions-lcc", "blocks": ["guide-lcc"]}),
    section({"title": "Modules", "label": "sec:05-adjunctions-modules", "blocks": ["05-adjunctions-modules"]}),
  ],
});
