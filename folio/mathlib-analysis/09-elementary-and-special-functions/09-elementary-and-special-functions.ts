import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Elementary and special functions",
  label: "chap:09-elementary-and-special-functions",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-elementary-and-special-functions-overview", "blocks": ["09-elementary-and-special-functions-overview"]}),
    section({"title": "Key results", "label": "sec:09-elementary-and-special-functions-key-results", "blocks": ["thm-pi-gt-three", "thm-pi-irrational", "thm-wallis", "thm-stirling", "prf-stirling", "thm-gamma-factorial"]}),
    section({"title": "Examples", "label": "sec:09-elementary-and-special-functions-examples", "blocks": ["ex-stirling-ten", "rem-gamma-history"]}),
    section({"title": "Modules", "label": "sec:09-elementary-and-special-functions-modules", "blocks": ["09-elementary-and-special-functions-modules"]}),
  ],
});
