import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "p-adic numbers",
  label: "chap:06-p-adic-numbers",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-p-adic-numbers-overview", "blocks": ["06-p-adic-numbers-overview"]}),
    section({"title": "Definitions", "label": "sec:06-p-adic-numbers-definitions", "blocks": ["def-padic"]}),
    section({"title": "Modules", "label": "sec:06-p-adic-numbers-modules", "blocks": ["06-p-adic-numbers-modules"]}),
  ],
});
