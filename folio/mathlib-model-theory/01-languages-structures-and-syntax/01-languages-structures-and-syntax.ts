import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Languages, structures and syntax",
  label: "chap:01-languages-structures-and-syntax",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-languages-structures-and-syntax-overview", "blocks": ["01-languages-structures-and-syntax-overview"]}),
    section({"title": "Definitions", "label": "sec:01-languages-structures-and-syntax-definitions", "blocks": ["def-first-order-language", "def-structure"]}),
    section({"title": "Modules", "label": "sec:01-languages-structures-and-syntax-modules", "blocks": ["01-languages-structures-and-syntax-modules"]}),
  ],
});
