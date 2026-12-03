import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Categories",
  label: "chap:01-categories",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-categories-overview", "blocks": ["01-categories-overview"]}),
    section({"title": "Modules", "label": "sec:01-categories-modules", "blocks": ["01-categories-modules"]}),
  ],
});
