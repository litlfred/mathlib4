import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Localisation",
  label: "chap:08-localisation",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-localisation-overview", "blocks": ["08-localisation-overview"]}),
    section({"title": "Definitions", "label": "sec:08-localisation-definitions", "blocks": ["def-localization"]}),
    section({"title": "Modules", "label": "sec:08-localisation-modules", "blocks": ["08-localisation-modules"]}),
  ],
});
