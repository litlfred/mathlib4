import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Natural numbers",
  label: "chap:05-natural-numbers",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-natural-numbers-overview", "blocks": ["05-natural-numbers-overview"]}),
    section({"title": "Definitions", "label": "sec:05-natural-numbers-definitions", "blocks": ["def-nat-prime"]}),
    section({"title": "Modules", "label": "sec:05-natural-numbers-modules", "blocks": ["05-natural-numbers-modules"]}),
  ],
});
