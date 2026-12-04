import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Dimension",
  label: "chap:12-dimension",
  tabLabel: "12",
  sections: [
    section({"title": "Overview", "label": "sec:12-dimension-overview", "blocks": ["12-dimension-overview"]}),
    section({"title": "Krull dimension", "label": "sec:12-dimension-dimension", "blocks": ["nar-dimension-1", "thm-krull-pit", "prf-krull-pit", "nar-dimension-2", "thm-pid-dimension-one", "prf-pid-dimension-one", "nar-dimension-3", "ex-polynomial-dimension", "nar-dimension-4", "guide-dimension"]}),
    section({"title": "Modules", "label": "sec:12-dimension-modules", "blocks": ["12-dimension-modules"]}),
  ],
});
