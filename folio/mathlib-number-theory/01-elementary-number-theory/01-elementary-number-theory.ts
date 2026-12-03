import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Elementary number theory",
  label: "chap:01-elementary-number-theory",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-elementary-number-theory-overview", "blocks": ["01-elementary-number-theory-overview"]}),
    section({"title": "Definitions", "label": "sec:01-elementary-number-theory-definitions", "blocks": ["def-legendre-symbol"]}),
    section({"title": "Modules", "label": "sec:01-elementary-number-theory-modules", "blocks": ["01-elementary-number-theory-modules"]}),
  ],
});
