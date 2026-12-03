import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Cardinal numbers",
  label: "chap:01-cardinal-numbers",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-cardinal-numbers-overview", "blocks": ["01-cardinal-numbers-overview"]}),
    section({"title": "Definitions", "label": "sec:01-cardinal-numbers-definitions", "blocks": ["def-cardinal"]}),
    section({"title": "Modules", "label": "sec:01-cardinal-numbers-modules", "blocks": ["01-cardinal-numbers-modules"]}),
  ],
});
