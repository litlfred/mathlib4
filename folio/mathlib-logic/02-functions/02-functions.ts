import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Functions",
  label: "chap:02-functions",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-functions-overview", "blocks": ["02-functions-overview"]}),
    section({"title": "Definitions", "label": "sec:02-functions-definitions", "blocks": ["def-injective", "def-surjective"]}),
    section({"title": "Modules", "label": "sec:02-functions-modules", "blocks": ["02-functions-modules"]}),
  ],
});
