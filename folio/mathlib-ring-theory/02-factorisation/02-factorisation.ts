import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Factorisation",
  label: "chap:02-factorisation",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-factorisation-overview", "blocks": ["02-factorisation-overview"]}),
    section({"title": "Definitions", "label": "sec:02-factorisation-definitions", "blocks": ["def-noetherian-ring"]}),
    section({"title": "Modules", "label": "sec:02-factorisation-modules", "blocks": ["02-factorisation-modules"]}),
  ],
});
