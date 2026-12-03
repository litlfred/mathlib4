import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Finite fields",
  label: "chap:05-finite-fields",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-finite-fields-overview", "blocks": ["05-finite-fields-overview"]}),
    section({"title": "Definitions", "label": "sec:05-finite-fields-definitions", "blocks": ["def-finite-field-card"]}),
    section({"title": "Modules", "label": "sec:05-finite-fields-modules", "blocks": ["05-finite-fields-modules"]}),
  ],
});
