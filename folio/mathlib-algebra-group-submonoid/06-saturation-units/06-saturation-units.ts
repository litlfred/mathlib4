import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Saturation, units and supports",
  label: "chap:sm-saturation-units",
  tabLabel: "6",
  sections: [
    section({"title": "Saturated submonoids", "label": "sec:sm-saturation", "blocks": ["sm-sat-1", "def-sm-mul-saturated", "sm-sat-2", "thm-sm-mem-saturation-iff", "prf-sm-mem-saturation-iff", "sm-sat-3"]}),
  ],
});
