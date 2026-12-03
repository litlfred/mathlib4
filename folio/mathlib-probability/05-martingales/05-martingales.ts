import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Martingales",
  label: "chap:05-martingales",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-martingales-overview", "blocks": ["05-martingales-overview"]}),
    section({"title": "Definitions", "label": "sec:05-martingales-definitions", "blocks": ["def-martingale"]}),
    section({"title": "Modules", "label": "sec:05-martingales-modules", "blocks": ["05-martingales-modules"]}),
  ],
});
