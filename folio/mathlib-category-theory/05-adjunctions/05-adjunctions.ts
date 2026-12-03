import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Adjunctions",
  label: "chap:05-adjunctions",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-adjunctions-overview", "blocks": ["05-adjunctions-overview"]}),
    section({"title": "Definitions", "label": "sec:05-adjunctions-definitions", "blocks": ["def-adjunction"]}),
    section({"title": "Modules", "label": "sec:05-adjunctions-modules", "blocks": ["05-adjunctions-modules"]}),
  ],
});
