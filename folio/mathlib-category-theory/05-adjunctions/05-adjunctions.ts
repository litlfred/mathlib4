import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Adjunctions",
  label: "chap:05-adjunctions",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-adjunctions-overview", "blocks": ["05-adjunctions-overview"]}),
    section({"title": "Definitions", "label": "sec:05-adjunctions-definitions", "blocks": ["def-adjunction"]}),
    section({"title": "Key results", "label": "sec:05-adjunctions-key-results", "blocks": ["thm-rapl", "prf-rapl", "thm-adjoint-unique"]}),
    section({"title": "Examples", "label": "sec:05-adjunctions-examples", "blocks": ["ex-floor", "ex-free-group-adj"]}),
    section({"title": "How the modules fit together", "label": "sec:05-adjunctions-guide", "blocks": ["guide-adj", "guide-lcc"]}),
    section({"title": "Modules", "label": "sec:05-adjunctions-modules", "blocks": ["05-adjunctions-modules"]}),
  ],
});
