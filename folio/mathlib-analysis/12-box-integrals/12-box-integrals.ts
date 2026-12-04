import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Box integrals",
  label: "chap:12-box-integrals",
  tabLabel: "12",
  sections: [
    section({"title": "Overview", "label": "sec:12-box-integrals-overview", "blocks": ["12-box-integrals-overview"]}),
    section({"title": "Key results", "label": "sec:12-box-integrals-key-results", "blocks": ["thm-box-integrable", "thm-divergence"]}),
    section({"title": "Examples", "label": "sec:12-box-integrals-examples", "blocks": ["ex-divergence-square"]}),
    section({"title": "Modules", "label": "sec:12-box-integrals-modules", "blocks": ["12-box-integrals-modules"]}),
  ],
});
