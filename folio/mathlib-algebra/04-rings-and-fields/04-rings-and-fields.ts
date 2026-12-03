import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Rings and fields",
  label: "chap:04-rings-and-fields",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-rings-and-fields-overview", "blocks": ["04-rings-and-fields-overview"]}),
    section({"title": "Definitions", "label": "sec:04-rings-and-fields-definitions", "blocks": ["def-ring", "def-commutative-ring", "def-field", "def-ring-hom"]}),
    section({"title": "Modules", "label": "sec:04-rings-and-fields-modules", "blocks": ["04-rings-and-fields-modules"]}),
  ],
});
