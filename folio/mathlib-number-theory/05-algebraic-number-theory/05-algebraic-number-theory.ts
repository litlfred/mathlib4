import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Algebraic number theory",
  label: "chap:05-algebraic-number-theory",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-algebraic-number-theory-overview", "blocks": ["05-algebraic-number-theory-overview"]}),
    section({"title": "Definitions", "label": "sec:05-algebraic-number-theory-definitions", "blocks": ["def-number-field"]}),
    section({"title": "Modules", "label": "sec:05-algebraic-number-theory-modules", "blocks": ["05-algebraic-number-theory-modules"]}),
  ],
});
